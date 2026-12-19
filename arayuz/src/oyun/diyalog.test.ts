import { describe, expect, it } from "vitest";
import {
  diyalogUyarilari, dugumAdiDegistir, dugumEkle, dugumSil, gelenler, gorevKimlikleri, kosulCoz, kosulYap, ortakDugumler, ulasilanlar,
} from "./diyalog";
import { ORNEK_ICERIK } from "./ornekIcerik";

const kopya = (y = "diyaloglar/yolcu.json") => JSON.parse(JSON.stringify(ORNEK_ICERIK[y]));

describe("konuşma ağacı", () => {
  it("örnek konuşmalarda uyarı yok; ulaşılan düğümler ve gelen seçenekler bulunur", () => {
    for (const y of Object.keys(ORNEK_ICERIK).filter(k => k.startsWith("diyaloglar/"))) expect(diyalogUyarilari(ORNEK_ICERIK[y], ortakDugumler(ORNEK_ICERIK, y).adlar), y).toEqual([]);
    const d = kopya();
    expect([...ulasilanlar(d)].sort()).toEqual(["merak", "plan", "selam"]);
    expect(gelenler(d, "merak")).toEqual([["selam", 0]]);
  });

  it("düğüm adı değişince gelen seçenekler, başlangıç ve koşullu başlangıçlar da güncellenir; sıra korunur", () => {
    const d = kopya();
    d.baslangiclar = [{ kosul: { gorev_aktif: "x" }, dugum: "merak" }];
    dugumAdiDegistir(d, "merak", "fener");
    expect(Object.keys(d.dugumler)).toEqual(["selam", "fener", "plan"]);
    expect(d.dugumler.selam.secenekler[0].sonraki).toBe("fener");
    expect(d.baslangiclar[0].dugum).toBe("fener");
    dugumAdiDegistir(d, "selam", "giris");
    expect(d.baslangic).toBe("giris");
    dugumAdiDegistir(d, "plan", "giris");   // var olan ada çevrilmez
    expect("plan" in d.dugumler).toBe(true);
  });

  it("düğüm silinince ona giden cevaplar konuşmayı bitirir; ekleme benzersiz ad verir ve seçeneği bağlar", () => {
    const d = kopya();
    dugumSil(d, "plan");
    expect(d.dugumler.selam.secenekler[1].sonraki).toBe("");
    const ad = dugumEkle(d, "selam", 1);
    expect(ad).toBe("yeni_dugum");
    expect(d.dugumler.selam.secenekler[1].sonraki).toBe("yeni_dugum");
    expect(dugumEkle(d)).toBe("yeni_dugum_2");
    dugumSil(d, "selam");
    expect(d.baslangic).toBe("merak");
  });

  it("uyarılar: kopuk bağlantı, ulaşılamayan düğüm, boş söz, seçeneksiz düğüm, boş cevap; ortak düğüme bağlantı kopuk sayılmaz", () => {
    const d = kopya();
    d.dugumler.selam.secenekler[0].sonraki = "yok_boyle";
    d.dugumler.yalniz = { metin: "", secenekler: [] };
    d.dugumler.plan.secenekler[0].metin = " ";
    const m = diyalogUyarilari(d).map(u => u.metin).join("\n");
    for (const p of ["\"yok_boyle\" yok", "hiçbir yerden gelinmiyor", "sözü boş", "hiç cevap seçeneği yok", "yazısı boş"]) expect(m).toContain(p);
    expect(diyalogUyarilari(d, ["yok_boyle"]).some(u => u.metin.includes("yok_boyle"))).toBe(false);
    delete d.baslangic;
    expect(diyalogUyarilari(d).some(u => u.metin.includes("Başlangıç düğümü seçilmemiş"))).toBe(true);
  });

  it("koşul çözme/yapma, görev kimlikleri, ortak düğümler", () => {
    expect(kosulCoz({ gorev_aktif: "nene" })).toEqual({ tur: "gorev_aktif", deger: "nene", adet: undefined });
    expect(kosulCoz({ esya: "yumurta", adet: 3 })).toEqual({ tur: "esya", deger: "yumurta", adet: 3 });
    expect(kosulYap("esya", "yumurta", 3)).toEqual({ esya: "yumurta", adet: 3 });
    expect(kosulYap("gorev_bitti", "x")).toEqual({ gorev_bitti: "x" });
    expect(gorevKimlikleri(ORNEK_ICERIK).length).toBeGreaterThan(0);
    const tum = { "yerlesim/halk.json": { diyalog_ortak: "diyaloglar/yerlesim/ortak.json" }, "diyaloglar/yerlesim/ortak.json": { dugumler: { yer: {}, yol: {} } } };
    expect(ortakDugumler(tum, "diyaloglar/yerlesim/ciftci.json").adlar).toEqual(["yer", "yol"]);
    expect(ortakDugumler(tum, "diyaloglar/yerlesim/ortak.json").adlar).toEqual([]);
    expect(ortakDugumler(tum, "diyaloglar/yolcu.json").adlar).toEqual([]);
  });
});

describe("konuşma ağacı yerleşimi", () => {
  it("sütun başlangıçtan uzaklık; yetim düğüm en sağda; koşullu başlangıç 0. sütunda", async () => {
    const { agacYerlesimi } = await import("./diyalog");
    const d = kopya();
    let y = agacYerlesimi(d);
    expect(y.yer.selam).toEqual({ sutun: 0, satir: 0 });
    expect(y.yer.merak).toEqual({ sutun: 1, satir: 0 });
    expect(y.yer.plan).toEqual({ sutun: 1, satir: 1 });
    expect([y.sutunSayisi, y.enCokSatir]).toEqual([2, 2]);
    d.dugumler.yalniz = { metin: "x", secenekler: [] };
    d.dugumler.gorevde = { metin: "y", secenekler: [{ metin: "a", sonraki: "plan" }] };
    d.baslangiclar = [{ kosul: { gorev_aktif: "g" }, dugum: "gorevde" }];
    y = agacYerlesimi(d);
    expect(y.yer.gorevde).toEqual({ sutun: 0, satir: 1 });
    expect(y.yer.yalniz).toEqual({ sutun: 2, satir: 0 });
  });
});
