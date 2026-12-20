import { describe, expect, it } from "vitest";
import { kaynakTuru, olcekOzetleri, puanKaynaklari, puanUyarilari, type PuanKaynagi } from "./puan";
import { ORNEK_ICERIK } from "./ornekIcerik";

describe("puan önizleme", () => {
  it("konuşma, karakter oluşturma ve harita seçimlerinin puanlarını başlıklarıyla toplar; sıfır puanları atlar", () => {
    const l = puanKaynaklari(ORNEK_ICERIK);
    const yolcu = l.filter(k => k.dosya === "diyaloglar/yolcu.json");
    expect(yolcu.find(k => k.baslik.startsWith("selam › Bilmiyorum"))!.puanlar).toEqual({ ornek_c: 1 });
    const soru = l.find(k => k.dosya === "karakter_olusturma.json" && k.yol.startsWith("adimlar.0.secenekler.0"))!;
    expect(soru.baslik).toMatch(/ › /);
    expect(Object.keys(soru.puanlar).length).toBeGreaterThan(0);
    expect(l.every(k => !k.dosya.startsWith("strateji/"))).toBe(true);
    expect(l.some(k => Object.values(k.puanlar).includes(0))).toBe(false);
    expect([kaynakTuru("diyaloglar/x.json"), kaynakTuru("karakter_olusturma.json"), kaynakTuru("haritalar/a.json"), kaynakTuru("oyun.json")])
      .toEqual(["konusma", "karakter", "harita", "diger"]);
  });

  it("ölçek özeti ve uyarılar: puan vermeyen ölçek, tanımsız ölçek", () => {
    const k: PuanKaynagi[] = [{ dosya: "d", yol: "a", baslik: "a", puanlar: { x: 2, y: -1 } }, { dosya: "d", yol: "b", baslik: "b", puanlar: { x: 1, zz: 3 } }];
    const o = olcekOzetleri(k, [{ id: "x", ad: "X" }, { id: "y", ad: "Y" }, { id: "bos", ad: "Boş" }]);
    expect(o.find(z => z.id === "x")).toMatchObject({ kaynak: 2, arti: 3, eksi: 0 });
    expect(o.find(z => z.id === "y")).toMatchObject({ kaynak: 1, arti: 0, eksi: -1 });
    const u = puanUyarilari(o).join("\n");
    expect(u).toContain("\"Boş\" ölçeğine hiçbir seçim puan vermiyor");
    expect(u).toContain("\"zz\" ölçeği oyun.json'da tanımlı değil");
    expect(puanUyarilari(olcekOzetleri(puanKaynaklari(ORNEK_ICERIK), ORNEK_ICERIK["oyun.json"].olcekler))).toEqual([]);
  });
});
