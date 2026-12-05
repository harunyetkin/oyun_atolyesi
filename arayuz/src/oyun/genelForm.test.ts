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
