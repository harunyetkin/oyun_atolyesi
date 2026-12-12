import { describe, expect, it } from "vitest";
import { AYAR } from "./oyun/dunya";
import { tanitimAtla, tanitimBaslat, tanitimGeri, tanitimIleri, tanitimSayfalari } from "./tanitim";
import { tercihleriCoz } from "./tercihler";

describe("giriş tanıtımı", () => {
  it("oyundaki bütün nesneleri ve mekanikleri tanıtır; sayılar ayarlardan gelir", () => {
    const s = tanitimSayfalari();
    expect(s.map(x => x.cizim)).toEqual(["yanki", "sonik", "bocek", "nisan", "sivri", "ag", "damla", "yosun", "suru", "portal", "buz", "ates", "ruzgar", "simsek", "toprak", "tek_etki"]);
    for (const x of s) { expect(x.baslik.length).toBeGreaterThan(3); expect(x.metin.length).toBeGreaterThan(30); }
    const eski = AYAR.agSuresi;
    AYAR.agSuresi = 3.5;
    expect(tanitimSayfalari()[5].metin).toContain("3,5 saniye");
    expect(s[3].metin).toContain(`1. canlanma ${AYAR.canlanmaBedeli.ilk}`);
    AYAR.agSuresi = eski;
    expect(s[1].metin).toContain(`${Math.round(1 / AYAR.bocekBasinaEnerji)} ateş böceği`);
  });

  it("İleri / Geri / Atla: son sayfada İleri bitirir, Geri ilk sayfanın gerisine gitmez", () => {
    const t = tanitimBaslat(), n = tanitimSayfalari().length;
    tanitimGeri(t); expect(t.sayfa).toBe(0);
    for (let i = 0; i < n - 1; i++) tanitimIleri(t);
    expect([t.sayfa, t.bitti]).toEqual([n - 1, false]);
    tanitimGeri(t); expect(t.sayfa).toBe(n - 2);
    tanitimIleri(t); tanitimIleri(t);
    expect(t.bitti).toBe(true);
    const a = tanitimBaslat(); tanitimAtla(a); expect(a.bitti).toBe(true);
  });

  it("tanıtımın görüldüğü saklanır; eski tercih kayıtlarında görülmemiş sayılır", () => {
    expect(tercihleriCoz(JSON.stringify({ ses: 0.5 })).tanitimGoruldu).toBe(false);
    expect(tercihleriCoz(JSON.stringify({ tanitimGoruldu: true })).tanitimGoruldu).toBe(true);
  });
});
