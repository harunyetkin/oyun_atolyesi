import { describe, expect, it } from "vitest";
import { HASSASIYET_CARPANI, tercihleriCoz, VARSAYILAN_TERCIH } from "./tercihler";
import { OGRETICI_BITTI, ogreticiBaslat, ogreticiIlerle } from "./ogretici";
import { AYAR, Oyun } from "./oyun/dunya";

describe("oyuncu tercihleri", () => {
  it("boş, bozuk ya da eksik kayıt varsayılana döner; eski 'sessiz' ayarı alınır", () => {
    expect(tercihleriCoz(null)).toEqual(VARSAYILAN_TERCIH);
    expect(tercihleriCoz("{bozuk")).toEqual(VARSAYILAN_TERCIH);
    expect(tercihleriCoz(null, "1").sessiz).toBe(true);
    const t = tercihleriCoz(JSON.stringify({ ses: 0.3, titresim: false, hassasiyet: "uzun", el: "sol", ogreticiGoruldu: true, fazla: 1 }));
    expect(t).toEqual({ ...VARSAYILAN_TERCIH, ses: 0.3, titresim: false, hassasiyet: "uzun", el: "sol", ogreticiGoruldu: true });
    const k = tercihleriCoz(JSON.stringify({ ses: 7, hassasiyet: "çok", el: "orta", titresim: "evet" }));
    expect(k).toEqual(VARSAYILAN_TERCIH);
  });

  it("basılı tutma hassasiyeti büyük yankının eşiğini değiştirir", () => {
    const uzun = new Oyun(1), kisa = new Oyun(1);
    uzun.esikCarpani = HASSASIYET_CARPANI.uzun; kisa.esikCarpani = HASSASIYET_CARPANI.kisa;
    for (const o of [uzun, kisa]) { o.dokun(); }   // menüde dokun: başlar ve basılı kalır
    const sure = AYAR.buyukSonarEsigi * 0.8;
    for (const o of [uzun, kisa]) for (let t = 0; t < sure; t += 1 / 120) o.adim(1 / 120);
    expect(kisa.dalgalar.some(d => d.buyuk)).toBe(true);
    expect(uzun.dalgalar.some(d => d.buyuk)).toBe(false);
  });
});

describe("ilk açılış öğreticisi", () => {
  it("3 çırpış → basılı tut → böcek topla; her adım yalnız kendi olayıyla ilerler", () => {
    const o = ogreticiBaslat();
    expect(ogreticiIlerle(o, ["bocek", "buyuk_sonar"], 0.1)).toBe(false);
    expect(o.adim).toBe(0);
    ogreticiIlerle(o, ["cirp", "cirp"], 0.1);
    expect([o.adim, o.sayac]).toEqual([0, 2]);
    ogreticiIlerle(o, ["cirp"], 0.1);
    expect(o.adim).toBe(1);
    ogreticiIlerle(o, ["cirp", "bocek"], 0.1);
    expect(o.adim).toBe(1);
    ogreticiIlerle(o, ["buyuk_sonar"], 0.1);
    expect(o.adim).toBe(2);
    expect(ogreticiIlerle(o, ["bocek"], 0.1)).toBe(true);
    expect(o.adim).toBe(OGRETICI_BITTI);
    expect(ogreticiIlerle(o, ["bocek"], 0.1)).toBe(false);
  });

  it("basılı tutmayı ya da böceği bulamayan oyuncu takılı kalmaz (süreyle ilerler)", () => {
    const o = ogreticiBaslat();
    ogreticiIlerle(o, ["cirp", "cirp", "cirp"], 0);
    for (let i = 0; i < 25; i++) ogreticiIlerle(o, [], 1);
    expect(o.adim).toBe(2);
    let bitti = false;
    for (let i = 0; i < 13 && !bitti; i++) bitti = ogreticiIlerle(o, [], 1);
    expect(bitti).toBe(true);
  });
});
