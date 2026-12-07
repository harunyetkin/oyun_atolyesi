import { describe, expect, it } from "vitest";
import { ORNEK_ICERIK } from "./ornekIcerik";
import { haritaPikselleri, ilMerkezleri, ilRenkleri, izgaraGecerli, senaryoMu, senaryoUyarilari, ulkeIlSayilari, ulkeKimligiDegistir, yedekRenk } from "./senaryo";

const tum = ORNEK_ICERIK as Record<string, any>;
const senaryo = () => structuredClone(tum["strateji/haritalar/deneme/senaryo.json"]);
const iz = tum["strateji/haritalar/deneme/harita.json"];

describe("senaryo haritası", () => {
  it("dosya yolu, ızgara ve örnekte uyarı yok", () => {
    expect(senaryoMu("strateji/haritalar/deneme/senaryo.json")).toBe(true);
    expect(senaryoMu("strateji/haritalar/deneme/harita.json")).toBe(false);
    expect(izgaraGecerli(iz)).toBe(true);
    expect(izgaraGecerli({ genislik: 3, yukseklik: 3, iller: [1] })).toBe(false);
    expect(senaryoUyarilari(senaryo(), tum, iz)).toEqual([]);
  });

  it("renkler kipe göre: ülke, kültür, din; bilinmeyen kimliğe sabit yedek renk", () => {
    const s = senaryo();
    expect(ilRenkleri(s, "ulke", tum)[0]).toEqual([0x6e, 0x8c, 0xaa]);
    expect(ilRenkleri(s, "kultur", tum)[2]).toEqual([0xb0, 0x5a, 0x4a]);
    expect(ilRenkleri(s, "din", tum)[3]).toEqual([0x8a, 0x6a, 0x4a]);
    s.bolgeler[1].kultur = "uydurma";
    expect(ilRenkleri(s, "kultur", tum)[1]).toEqual(yedekRenk("uydurma"));
    expect(yedekRenk("uydurma")).toEqual(yedekRenk("uydurma"));
  });

  it("pikseller: su koyu, il sınırı koyu, seçili il açık", () => {
    const r = ilRenkleri(senaryo(), "ulke", tum);
    const p = haritaPikselleri(iz, r);
    const px = (x: number, y: number, d = p) => Array.from(d.slice((y * 12 + x) * 4, (y * 12 + x) * 4 + 3));
    expect(px(0, 0)).toEqual([22, 36, 52]);                    // su
    expect(px(2, 1)).toEqual([0x6e, 0x8c, 0xaa]);              // il içi
    expect(px(5, 1)[0]).toBeLessThan(0x6e);                     // sınır
    const s = haritaPikselleri(iz, r, 0);
    expect(px(2, 1, s)[0]).toBeGreaterThan(0x6e);              // seçili
  });

  it("il merkezleri ve ülke il sayıları", () => {
    const m = ilMerkezleri(iz, 5);
    expect(m[0]).toEqual([3.5, 2]);
    expect(m[4]).toBeNull();
    expect(ulkeIlSayilari(senaryo())).toEqual(new Map([["kuzey", 2], ["guney", 2]]));
  });

  it("uyarılar: bilinmeyen ülke/kültür/kaynak, başkentsiz ve ilsiz ülke, ızgarayla tutmayan il sayısı", () => {
    const s = senaryo();
    s.bolgeler[0].ulke = "yok_ulke"; s.bolgeler[1].kultur = "x"; s.bolgeler[3].kaynaklar = ["elmas"];
    s.ulkeler.push({ id: "bos", ad: "Boş", renk: "#ffffff" });
    s.bolgeler[2].baskent = false;
    s.bolgeler.pop();
    const u = senaryoUyarilari(s, tum, iz).map(x => x.metin).join("\n");
    for (const p of ["\"yok_ulke\" ülkesi", "\"x\" kültürü", "Boş: hiç ili yok", "Güney Krallığı: başkenti yok", "Harita 4 il bekliyor"]) expect(u).toContain(p);
  });

  it("ülke kimliği değişince iller ve tarihî olaylar da güncellenir", () => {
    const s = senaryo();
    ulkeKimligiDegistir(s, "kuzey", "dag");
    expect(s.ulkeler[0].id).toBe("dag");
    expect(s.bolgeler.filter((b: any) => b.ulke === "dag").length).toBe(2);
    expect(s.tarihi_olaylar[0].saldiran).toBe("dag");
  });
});
