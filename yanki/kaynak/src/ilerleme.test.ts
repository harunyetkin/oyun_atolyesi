import { describe, expect, it } from "vitest";
import { bitirilenSayisi, bosIlerleme, ilerlemeCoz, mesafeYaz, sureYaz, ucusuIsle } from "./ilerleme";

const ucus = (o: Partial<Parameters<typeof ucusuIsle>[1]>) =>
  ({ bolumId: null, son: "carpma", mesafe: 0, bocek: 0, buyukYanki: 0, sure: 0, skor: 0, ...o } as Parameters<typeof ucusuIsle>[1]);

describe("ilerleme kaydı", () => {
  it("sonsuz mağara: rekor yalnız aşılınca değişir, toplamlar birikir", () => {
    const il = bosIlerleme();
    expect(ucusuIsle(il, ucus({ skor: 40, mesafe: 3000, bocek: 2, buyukYanki: 1, sure: 12 })).yeniRekor).toBe(true);
    expect(ucusuIsle(il, ucus({ skor: 25, mesafe: 2000, bocek: 1, sure: 8 })).yeniRekor).toBe(false);
    expect(il.rekor).toBe(40);
    expect(il.toplam).toEqual({ ucus: 2, mesafe: 5000, bocek: 3, carpma: 2, buyukYanki: 1, sure: 20 });
  });

  it("bölüm: deneme, bitirme ve en iyi süre (küçük daha iyi)", () => {
    const il = bosIlerleme();
    ucusuIsle(il, ucus({ bolumId: "a", son: "carpma", sure: 5 }));
    expect(il.bolumler.a).toEqual({ enIyi: 0, bitirme: 0, deneme: 1 });
    expect(ucusuIsle(il, ucus({ bolumId: "a", son: "tamam", sure: 20.123 })).yeniEnIyi).toBe(true);
    expect(ucusuIsle(il, ucus({ bolumId: "a", son: "tamam", sure: 22 })).yeniEnIyi).toBe(false);
    const r = ucusuIsle(il, ucus({ bolumId: "a", son: "tamam", sure: 18 }));
    expect(r).toEqual({ yeniRekor: false, yeniEnIyi: true, enIyi: 18 });
    expect(il.bolumler.a).toEqual({ enIyi: 18, bitirme: 3, deneme: 4 });
    expect(il.rekor).toBe(0);   // bölüm puanı sonsuz mağara rekoruna sayılmaz
    expect(il.toplam.carpma).toBe(1);
    expect(bitirilenSayisi(il, ["a", "b"])).toBe(1);
  });

  it("kaydedip yeniden okuyunca aynı; bozuk alanlar sıfıra döner", () => {
    const il = bosIlerleme();
    ucusuIsle(il, ucus({ bolumId: "x", son: "tamam", sure: 30, mesafe: 7000 }));
    il.nisan = 6;
    expect(ilerlemeCoz(JSON.stringify(il))).toEqual(il);
    expect(ilerlemeCoz(JSON.stringify({ rekor: 5 })).nisan).toBe(0);   // eski kayıtta nişan yok: 0
    expect(ilerlemeCoz(JSON.stringify({ nisan: -2 })).nisan).toBe(0);
    const bozuk = ilerlemeCoz(JSON.stringify({ rekor: "çok", bolumler: { y: { enIyi: -3, bitirme: 2 }, z: 5 }, toplam: { ucus: NaN, bocek: 4 } }));
    expect(bozuk.rekor).toBe(0);
    expect(bozuk.bolumler).toEqual({ y: { enIyi: 0, bitirme: 2, deneme: 0 } });
    expect(bozuk.toplam.bocek).toBe(4);
    expect(bozuk.toplam.ucus).toBe(0);
    expect(ilerlemeCoz("{bozuk json")).toEqual(bosIlerleme());
  });

  it("eski ayrı anahtarlardan taşınır (rekor ve bölüm süreleri kaybolmaz)", () => {
    const il = ilerlemeCoz(null, { rekor: "57", bolumler: { ilk_ucus: "21.40", dar_gecit: null, bos: "0" } });
    expect(il.rekor).toBe(57);
    expect(il.bolumler).toEqual({ ilk_ucus: { enIyi: 21.4, bitirme: 1, deneme: 1 } });
    // yeni kayıt varsa eskiler yok sayılır
    expect(ilerlemeCoz(JSON.stringify(bosIlerleme()), { rekor: "99" }).rekor).toBe(0);
  });

  it("süre ve yol okunur yazılır", () => {
    expect(sureYaz(42)).toBe("42 sn");
    expect(sureYaz(75)).toBe("1 dk 15 sn");
    expect(sureYaz(3725)).toBe("1 sa 2 dk");
    expect(mesafeYaz(4560)).toBe("46 m");
    expect(mesafeYaz(123456)).toBe("1,2 km");
  });
});
