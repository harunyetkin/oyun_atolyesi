import { describe, expect, it } from "vitest";
import { ORNEK_ICERIK } from "./ornekIcerik";
import { ardillar, cagSayisi, etkiOzeti, oncullar, yenilikKimligiDegistir, yenilikleriAl, yenilikSil, yenilikUyarilari, yeniYenilikKimligi } from "./yenilikler";

const kurallar = () => structuredClone((ORNEK_ICERIK as any)["strateji/kurallar.json"]);

describe("yenilik ağacı", () => {
  it("örnekte uyarı yok; çağ sayısı; öncüller ve ardıllar dolaylı olanlarla", () => {
    const k = kurallar(), l = yenilikleriAl(k);
    expect(yenilikUyarilari(k)).toEqual([]);
    expect(cagSayisi(k)).toBe(3);
    expect([...oncullar(l, "zirhli_suvari")].sort()).toEqual(["kusatma_makineleri", "uzengi"]);
    expect([...ardillar(l, "uzengi")].sort()).toEqual(["kusatma_makineleri", "zirhli_suvari"]);
  });

  it("uyarılar: aynı kimlik, bilinmeyen gereklilik, sonraki çağdan gereklilik, döngü, bilinmeyen etki", () => {
    const k = kurallar(), l = yenilikleriAl(k);
    l.push({ id: "tas_kaleler", ad: "İkinci kale", cag: 2 });
    l[0].gerekli = ["yok_boyle"];
    l[1].gerekli = ["zirhli_suvari"];                  // 1. çağ, 3. çağı gerektiriyor + döngü
    l[2].etkiler = { uçmak: 1 } as any;
    const u = yenilikUyarilari(k).map(x => x.metin).join("\n");
    for (const p of ["birden çok", "\"yok_boyle\" yeniliği yok", "daha sonraki bir çağda", "döngü", "\"uçmak\" etkisini"]) expect(u).toContain(p);
  });

  it("kimlik değişince gereklilikler güncellenir; silinince gereklilik listelerinden çıkar", () => {
    const k = kurallar();
    yenilikKimligiDegistir(k, "uzengi", "uzengi_2");
    expect(yenilikleriAl(k).find(y => y.id === "zirhli_suvari")!.gerekli).toEqual(["uzengi_2", "kusatma_makineleri"]);
    yenilikSil(k, "yol_aglari");
    expect(yenilikleriAl(k).some(y => y.id === "yol_aglari")).toBe(false);
    expect(yenilikleriAl(k).find(y => y.id === "tas_kaleler")!.gerekli).toBeUndefined();
    expect(yeniYenilikKimligi(yenilikleriAl(k), "uzengi_2")).toBe("uzengi_2_2");
  });

  it("etki özeti okunur", () => {
    expect(etkiOzeti({ vergi: 0.05, erzak: 2, faiz: -0.3 })).toBe("Vergi +5%, Kale erzakı +2 ay, Borç faizi -30%");
  });
});
