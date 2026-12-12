import { describe, expect, it } from "vitest";
import { AKORLAR, AKOR_SURESI, akorSirasi, damlaAraligi, DAMLA_NOTALARI, frekans, haritaMuzigi, muzikKazanci } from "./muzik";
import { tercihleriCoz, VARSAYILAN_TERCIH } from "./tercihler";

describe("mağara müziği", () => {
  it("nota frekansları doğru (A4 = 440, A2 = 110, C4 ≈ 261.6)", () => {
    expect(frekans("A4")).toBeCloseTo(440);
    expect(frekans("A2")).toBeCloseTo(110);
    expect(frekans("C4")).toBeCloseTo(261.63, 1);
    expect(frekans("E6")).toBeCloseTo(1318.5, 0);
    for (const a of AKORLAR) for (const n of a) expect(frekans(n)).toBeLessThan(250);   // akorlar alçak ve yumuşak
    for (const n of DAMLA_NOTALARI) expect(frekans(n)).toBeGreaterThan(800);
    expect(() => frekans("H9")).toThrow();
  });
  it("akorlar sırayla döner; damlalar oyunda menüden sık", () => {
    expect([0, AKOR_SURESI, 2 * AKOR_SURESI, 3 * AKOR_SURESI, 4 * AKOR_SURESI].map(akorSirasi)).toEqual([0, 1, 2, 3, 0]);
    expect(damlaAraligi(true, 1)).toBeLessThan(damlaAraligi(false, 0) + 1.5);
    expect(damlaAraligi(true, 0.5)).toBeLessThan(damlaAraligi(false, 0.5));
  });
  it("kazanç: düzeyle orantılı; menüde ve duraklatınca kısık; 0 = sessiz", () => {
    expect(muzikKazanci(0, "oyun")).toBe(0);
    expect(muzikKazanci(1, "oyun")).toBeGreaterThan(muzikKazanci(1, "menu"));
    expect(muzikKazanci(1, "menu")).toBeGreaterThan(muzikKazanci(1, "durakli"));
    expect(muzikKazanci(2, "oyun")).toBe(muzikKazanci(1, "oyun"));
  });
  it("müzik düzeyi tercihlerde saklanır; eski kayıtta varsayılan", () => {
    expect(VARSAYILAN_TERCIH.muzik).toBe(0.5);
    expect(tercihleriCoz(JSON.stringify({ ses: 0.3 })).muzik).toBe(0.5);
    expect(tercihleriCoz(JSON.stringify({ muzik: 0.2 })).muzik).toBe(0.2);
    expect(tercihleriCoz(JSON.stringify({ muzik: 5 })).muzik).toBe(0.5);
  });
  it("haritaya göre müzik: buz yüksek ve seyrek, ateş pes ve sık, standart değişmez", () => {
    expect(haritaMuzigi("standart")).toEqual({ perde: 1, damla: 1, dalga: "sine" });
    expect(haritaMuzigi("buz").perde).toBeGreaterThan(1);
    expect(haritaMuzigi("ates").perde).toBeLessThan(1);
    expect(haritaMuzigi("ates").damla).toBeGreaterThan(haritaMuzigi("buz").damla);
  });
});
