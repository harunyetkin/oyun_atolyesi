import { describe, expect, it } from "vitest";
import { adimBol, dilimler, programAdiDegistir, programKullananlar, programlariAl, programUyarilari, saatYaz, yeniProgramAdi, type Adim } from "./halk";
import { ORNEK_ICERIK } from "./ornekIcerik";

const kopya = (x: any) => JSON.parse(JSON.stringify(x));

describe("halkın günlük programları", () => {
  it("dilimler: her adım bir sonrakine kadar, son adım gece yarısına kadar sürer (sırasız gelse de)", () => {
    const a: Adim[] = [{ saat: 20.5, is: "ev", yer: "ev" }, { saat: 0, is: "ev", yer: "ev" }, { saat: 7, is: "calis", yer: "is" }];
    expect(dilimler(a).map(d => [d.i, d.bas, d.son])).toEqual([[1, 0, 7], [2, 7, 20.5], [0, 20.5, 24]]);
    expect(saatYaz(7.5)).toBe("07:30");
    expect(saatYaz(18.25)).toBe("18:15");
  });

  it("adım bölme: dilimin ortasından (çeyrek saate yuvarlı) aynı iş ve yerle yeni adım açar", () => {
    const a: Adim[] = [{ saat: 0, is: "ev", yer: "ev" }, { saat: 7, is: "calis", yer: "is" }];
    const k = adimBol(a, 1);   // 7–24 → 15.5
    expect(a.map(x => x.saat)).toEqual([0, 7, 15.5]);
    expect(a[k]).toEqual({ saat: 15.5, is: "calis", yer: "is" });
    const b: Adim[] = [{ saat: 0, is: "ev", yer: "ev" }, { saat: 0.25, is: "calis", yer: "is" }];
    expect(adimBol(b, 0)).toBe(-1);   // çok kısa dilim bölünmez
  });

  it("program adı değişince onu kullanan roller de güncellenir; sıra korunur", () => {
    const h = kopya(ORNEK_ICERIK["yerlesim/halk.json"]);
    expect(programKullananlar(h, "koylu").length).toBeGreaterThan(0);
    const sira = Object.keys(programlariAl(h));
    programAdiDegistir(h, "koylu", "koy_halki");
    expect(Object.keys(programlariAl(h))).toEqual(sira.map(k => (k === "koylu" ? "koy_halki" : k)));
    expect(programKullananlar(h, "koylu")).toEqual([]);
    expect(h.roller.find((r: any) => r.id === "koylu").program).toBe("koy_halki");
    expect(yeniProgramAdi({ program_1: 1 })).toBe("program_2");
  });

  it("uyarılar: örnek dosyada yok; boş program, gece yarısında başlamayan gün, aynı saat, bilinmeyen program yakalanır", () => {
    const h = kopya(ORNEK_ICERIK["yerlesim/halk.json"]);
    expect(programUyarilari(h)).toEqual([]);
    h.programlar.bos = [];
    h.programlar.gec = [{ saat: 6, is: "ev", yer: "ev" }, { saat: 6, is: "calis", yer: "is" }];
    h.roller.push({ id: "x", ad: "Deneme", program: "yok_boyle" });
    const m = programUyarilari(h).map(u => u.metin).join("\n");
    expect(m).toContain("hiç adım yok");
    expect(m).toContain("gece yarısında");
    expect(m).toContain("aynı saatte");
    expect(m).toContain("yok_boyle");
  });
});
