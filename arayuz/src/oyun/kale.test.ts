import { describe, expect, it } from "vitest";
import { kaleAl, kalesizTemalar, kaleUyarilari, kaleYerleri, parcaEkle, parcaIzi, parcalaraCevir, yuvarla } from "./kale";
import { ORNEK_ICERIK } from "./ornekIcerik";

const kopya = () => JSON.parse(JSON.stringify(ORNEK_ICERIK["strateji/harita3d.json"]));

describe("kale krokisi", () => {
  it("kaleler: önce varsayılan, sonra kalesi olan temalar; kalesiz temalar ayrı", () => {
    const h = kopya();
    expect(kaleYerleri(h).map(k => k.anahtar)).toEqual(["varsayilan", "orman", "dag"]);
    expect(kalesizTemalar(h)).toEqual(["kiyi"]);
    expect(kaleAl(h, ["temalar", "dag", "kale"])!.parcalar!.length).toBeGreaterThan(3);
  });

  it("örnek (oyundaki) kalelerde uyarı yok; boş model, Unreal dışı yol, taşan parça ve parçasız kale yakalanır", () => {
    const h = kopya();
    expect(kaleUyarilari(h)).toEqual([]);
    const k = kaleAl(h, ["yerlesim", "kale"])!;
    k.parcalar![0].model = "";
    k.parcalar![1].model = "C:/modeller/kule.fbx";
    k.parcalar![2].konum = [2, 2];
    h.temalar.kiyi.kale = { yaw: 0, parcalar: [] };
    const m = kaleUyarilari(h).map(u => u.metin).join("\n");
    expect(m).toContain("model yok");
    expect(m).toContain("Unreal yolu değil");
    expect(m).toContain("dışına taşıyor");
    expect(m).toContain("hiç parçası yok");
  });

  it("parça ekleme seçilenin kopyasını biraz kaydırır; tek modelli kale parçalara çevrilir; iz ve yuvarlama", () => {
    const h = kopya();
    const k = kaleAl(h, ["yerlesim", "kale"])!;
    const n = k.parcalar!.length;
    const i = parcaEkle(k, 1);
    expect(i).toBe(n);
    expect(k.parcalar![i].konum).toEqual([-0.3, -0.6]);
    expect(k.parcalar![i].model).toBe(k.parcalar![1].model);
    const eski: any = { yaw: 0, model: "/Game/X.X", boy_cm: 300 };
    parcalaraCevir(eski);
    expect(eski).toEqual({ yaw: 0, parcalar: [{ model: "/Game/X.X", olcu: "taban", boy_cm: 300, konum: [0, 0] }] });
    expect(parcaIzi({ model: "", olcu: "taban", boy_cm: 300, konum: [0, 0] })).toBe(1.5);
    expect(parcaIzi({ model: "", olcu: "yukseklik", boy_cm: 200, konum: [0, 0] })).toBe(0.5);
    expect(yuvarla(0.6234)).toBe(0.6);
    expect(yuvarla(-0.2749)).toBe(-0.25);
  });
});
