import { describe, expect, it } from "vitest";
import { ORNEK_ICERIK } from "./ornekIcerik";
import { bilinmeyenYerTutucular, hedefKatalogu, meslekKatalogu, olayOzeti, olayUyarilari, yeniOlay } from "./olaylar";

const tum = ORNEK_ICERIK as Record<string, any>;
const dosya = () => structuredClone(tum["strateji/olaylar.json"]);

describe("strateji olayları", () => {
  it("örnek dosyada uyarı yok; kataloglar oyunun dosyalarından gelir", () => {
    expect(olayUyarilari(dosya(), tum)).toEqual([]);
    expect(hedefKatalogu("ozellik", tum).map(x => x[0])).toEqual(["cesur", "temkinli", "comert", "hirsli"]);
    expect(hedefKatalogu("afet", tum)[0]).toEqual(["kuraklik", "Kuraklık (kuraklik)"]);
    expect(hedefKatalogu("karsilasma", tum)).toEqual([["eskiya", "Yol kesenler (eskiya)"]]);   // "not" katalogda değil
    expect(meslekKatalogu(tum).slice(0, 3).map(x => x[0])).toEqual(["*", "yok", "demirci"]);
  });

  it("sorunları yakalar: kimlik, seçeneksiz, hedefsiz, bilinmeyen tür ve hedef, yol olayının olasılığı", () => {
    const d = dosya();
    d.olaylar.push({ ...yeniOlay("hasat_bayrami"), secenekler: [] });                           // aynı kimlik + seçeneksiz
    d.olaylar[0].secenekler[0].sonuclar.push({ tur: "nitelik", deger: 2 });                      // hedefsiz
    d.olaylar[0].secenekler[1].sonuclar.push({ tur: "uç" });                                     // bilinmeyen tür
    d.olaylar[0].secenekler[2].sonuclar[1].hedef = "yok_boyle";                                  // bilinmeyen özellik
    d.olaylar[1].aylik_olasilik = 0.1;                                                           // yol olayı > 0
    d.olaylar[1].metin = "{ad} ve {kedi}";
    d.olaylar[0].kosullar.afet = ["deprem"];
    const u = olayUyarilari(d, tum).map(x => x.metin).join("\n");
    for (const parca of ["birden çok", "hiç seçenek yok", "hedefi seçilmemiş", "\"uç\" sonuç türü", "\"yok_boyle\" hedefi", "yol olayının", "{kedi}", "\"deprem\" afeti"])
      expect(u).toContain(parca);
    expect(u).not.toContain("{ad}");
  });

  it("katalog yoksa kimlikler denetlenmez (oyunun dosyası açılmamış olabilir)", () => {
    const d = dosya();
    d.olaylar[0].secenekler[2].sonuclar[1].hedef = "herhangi";
    expect(olayUyarilari(d, { "strateji/olaylar.json": d })).toEqual([]);
  });

  it("yer tutucular ve özet", () => {
    expect(bilinmeyenYerTutucular("{ad} {bolge} {x} {x}")).toEqual(["{x}"]);
    const d = dosya();
    expect(olayOzeti(d.olaylar[0])).toBe("ayda %2.8 · Vasal bey/Hükümdar · 3 seçenek");
    expect(olayOzeti(d.olaylar[1])).toBe("yolda · 2 seçenek");
  });
});
