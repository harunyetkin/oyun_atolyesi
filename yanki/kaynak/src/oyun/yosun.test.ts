import { afterEach, describe, expect, it } from "vitest";
import { AYAR, Oyun } from "./dunya";
import { ayarlariUygula, bolumleriDogrula } from "./icerik";

afterEach(() => ayarlariUygula(undefined));

/** Yarasanın önündeki duvarı büyük yankıyla aydınlatır ve bir x'teki tavan/taban ışığını döndürür. */
function isikAl(o: Oyun, x: number, k: 0 | 1): number {
  o.enerji = 1; o.sonar(true);
  let en = 0;
  for (let t = 0; t < 1.2; t += 1 / 120) { o.adim(1 / 120); const v = o.isik.get(Math.round(x / AYAR.ornekAraligi)); if (v) en = Math.max(en, v[k]); }
  return en;
}

describe("yankıyı yutan yosun", () => {
  const bolum = (kenar: "ust" | "alt" | "ikisi") => bolumleriDogrula([{ id: "y", ad: "Y", uzunluk: 4000,
    duvar: { noktalar: [{ x: 0, ust: 250, alt: 750 }, { x: 4000, ust: 250, alt: 750 }] }, yosunlar: [{ x: 500, uzunluk: 400, kenar }] }]).bolumler[0];

  it("bölüm dosyasındaki yosunlar okunur; kenar bilinmiyorsa ikisi, uzunluk sınırlanır, hatalı atlanır", () => {
    const { bolumler } = bolumleriDogrula([{ id: "a", uzunluk: 2000, duvar: { tohum: 1 },
      yosunlar: [{ x: 100, uzunluk: 99999, kenar: "?" }, { x: "?", uzunluk: 5 }, { x: 10, uzunluk: 50, kenar: "ust" }] }]);
    expect(bolumler[0].yosunlar).toEqual([{ x: 100, uzunluk: 5000, kenar: "ikisi" }, { x: 10, uzunluk: 50, kenar: "ust" }]);
  });

  it("yosunlu tavan yankıyı yutar (çok soluk), yosunsuz taban ve yosun dışı tavan normal parlar", () => {
    const o = new Oyun(1); o.bolumBaslat(bolum("ust"));
    o.y = 500; o.vy = 0;
    const ustYosun = isikAl(o, 700, 0), altYosun = isikAl(o, 700, 1);
    expect(o.yosundaMi(700, 0)).toBe(true); expect(o.yosundaMi(700, 1)).toBe(false); expect(o.yosundaMi(950, 0)).toBe(false);
    expect(altYosun).toBeGreaterThan(0.3);
    expect(ustYosun).toBeLessThan(altYosun * (1 - AYAR.yosunYutma) + 0.02);
    expect(ustYosun).toBeGreaterThan(0);
  });

  it("yutma 1 ise yosunlu duvar hiç görünmez", () => {
    ayarlariUygula({ yosunYutma: 1 });
    const o = new Oyun(1); o.bolumBaslat(bolum("ikisi"));
    o.y = 500;
    expect(isikAl(o, 700, 0)).toBe(0);
    expect(isikAl(o, 700, 1)).toBe(0);
  });

  it("sonsuz mağarada yosun başlangıçtan sonra üretilir, geride kalanlar silinir; bölümde rastgele yosun yok", () => {
    const o = new Oyun(3);
    o.dokun();
    o.kam = AYAR.yosunBaslangic - 200;
    for (let t = 0; t < 0.05; t += 1 / 120) o.adim(1 / 120);
    expect(o.yosunlar.length).toBeGreaterThan(0);
    expect(o.yosunlar.every(y => y.x >= AYAR.yosunBaslangic)).toBe(true);
    o.kam += 40000;
    o.durum = "oyun"; o.y = 500;
    for (let t = 0; t < 0.05; t += 1 / 120) o.adim(1 / 120);
    expect(o.yosunlar.every(y => y.x + y.uzunluk > o.kam - 100)).toBe(true);
    const b = new Oyun(3); b.bolumBaslat(bolum("ust"));
    b.kam = 300; for (let t = 0; t < 0.05; t += 1 / 120) b.adim(1 / 120);
    expect(b.yosunlar.length).toBe(1);
  });
});
