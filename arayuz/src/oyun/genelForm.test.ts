import { describe, expect, it } from "vitest";
import { alanAdi, aramaUyar, notMu, ogeBasligi, tur, uretilmisMi } from "./genelForm";

describe("genel form düzenleyicisi", () => {
  it("alan türleri", () => {
    expect(tur(3)).toBe("sayi"); expect(tur(true)).toBe("mantik"); expect(tur("#8fa65a")).toBe("renk"); expect(tur("#8fa65aff")).toBe("renk");
    expect(tur("Ova")).toBe("yazi"); expect(tur([24, 36])).toBe("aralik"); expect(tur([1, 0.9, 1.6])).toBe("sayiListesi");
    expect(tur(["a", "b"])).toBe("yaziListesi"); expect(tur([[16, 0.01], [40, 0.03]])).toBe("tablo");
    expect(tur([{ id: "a" }])).toBe("nesneListesi"); expect(tur({ a: 1 })).toBe("nesne"); expect(tur(null)).toBe("bos");
    expect(tur([1, "a"])).toBe("karisik");
  });
  it("notlar, adlar ve başlıklar", () => {
    expect([notMu("not"), notMu("israf_not"), notMu("_aciklama"), notMu("aciklama"), notMu("nota")]).toEqual([true, true, true, false, false]);
    expect(alanAdi("kara_orani")).toBe("Kara orani");
    expect(alanAdi("inanc")).toBe("İnanç");
    expect(ogeBasligi({ id: "sansolye", ad: "Şansölye" }, 0)).toBe("Şansölye (sansolye)");
    expect(ogeBasligi({ x: 1 }, 2)).toBe("3.");
  });
  it("arama: yolda ya da yazı değerinde geçen alanlar ve onları içeren kaplar", () => {
    const v = { ekonomi: { vergi_orani: 0.002, yapilar: [{ ad: "Kervansaray" }] }, askeri: { bakim: 1 } };
    expect(aramaUyar("vergi", ["ekonomi"], v.ekonomi)).toBe(true);
    expect(aramaUyar("kervan", ["ekonomi"], v.ekonomi)).toBe(true);
    expect(aramaUyar("vergi", ["askeri"], v.askeri)).toBe(false);
    expect(aramaUyar("", ["askeri"], v.askeri)).toBe(true);
  });
  it("üretilmiş büyük veri dosyaları gizlenir", () => {
    expect(uretilmisMi("strateji/haritalar/ic_deniz/harita.json")).toBe(true);
    expect(uretilmisMi("strateji/haritalar/ic_deniz/senaryo.json")).toBe(false);
    expect(uretilmisMi("ekipman/Savasci_pisirilmis.json")).toBe(true);
    expect(uretilmisMi("strateji/kurallar.json")).toBe(false);
  });
});

describe("kimlik alanlarında açılır listeler", () => {
  it("halk rollerinin programı, binaları, satılan eşyaları ve genel rol kaynaklarını bulur; bilinmeyeni uyarır", async () => {
    const { kimlikKaynagi, kimlikUyarisi } = await import("./genelForm");
    const { ORNEK_ICERIK } = await import("./ornekIcerik");
    const v = ORNEK_ICERIK;
    const p = kimlikKaynagi("yerlesim/halk.json", ["roller", 2, "program"])!;
    expect(p.liste(v)).toContain("isci");
    expect(kimlikKaynagi("yerlesim/halk.json", ["roller", 0, "binalar"])!.liste(v)).toContain("kisla");
    const e = kimlikKaynagi("yerlesim/halk.json", ["roller", 1, "satici", "urunler"])!;
    expect(e.liste(v)).toEqual(expect.arrayContaining(["ekmek", "sifa_otu"]));
    expect(kimlikKaynagi("yerlesim/halk.json", ["genel_rol", "koy"])!.liste(v)).toContain("koylu");
    expect(kimlikKaynagi("esyalar.json", ["ekonomi", "baslangic_esyalari"])).not.toBeNull();
    expect(kimlikKaynagi("yerlesim/halk.json", ["roller", 0, "ad"])).toBeNull();
    expect(kimlikKaynagi("strateji/kurallar.json", ["roller", 0, "program"])).toBeNull();
    // örnek dosyalarda her bağlantı geçerli; bilinmeyen değer uyarılır, kaynak yüklü değilse uyarı yok
    const h = v["yerlesim/halk.json"];
    for (const r of h.roller) {
      expect(kimlikUyarisi(p, p.liste(v), r.program)).toBeUndefined();
      for (const b of r.binalar || []) expect(kimlikUyarisi(p, kimlikKaynagi("yerlesim/halk.json", ["roller", 0, "binalar"])!.liste(v), b)).toBeUndefined();
    }
    expect(kimlikUyarisi(p, p.liste(v), "yok_boyle")).toContain("yok");
    expect(kimlikUyarisi(p, undefined, "yok_boyle")).toBeUndefined();
    expect(kimlikUyarisi(p, p.liste(v), "")).toBeUndefined();
  });
});
