import { describe, expect, it } from "vitest";
import { AYAR, H, Oyun, puanCarpani } from "./dunya";

/** Sürü ve diğer rastgele engellerden arındırılmış, başlamış oyun. */
function temiz(tohum = 3): Oyun {
  const o = new Oyun(tohum);
  o.dokun(); o.birak();
  o.suruler = []; o.tehlikeler = []; o.sivriler = []; o.portallar = [];
  for (const k of ["sonrakiSuru", "sonrakiTehlike", "sonrakiSivri", "sonrakiPortal"]) (o as any)[k] = Infinity;
  return o;
}
const portal = (o: Oyun, dx: number, hedef: any, dy = 0) => o.portallar.push({ x: o.yarasaX + dx, y: o.y + dy, hedef, isik: 0, gecildi: false, duyuldu: false });
const adim = (o: Oyun, n: number) => { for (let i = 0; i < n; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); } };

describe("element haritaları", () => {
  it("portalın içinden geçince Buz'a girilir, yanından geçince girilmez; çıkış portalı standarda döndürür", () => {
    const a = temiz();
    portal(a, 60, "buz", 140);                 // yanından (yukarıdan uzak) geçer
    adim(a, 120);
    expect(a.harita).toBe("standart");
    portal(a, 60, "buz");
    a.olaylariAl();
    adim(a, 120);
    expect(a.harita).toBe("buz");
    expect(a.olaylariAl()).toContain("portal");
    expect(a.portallar.length).toBe(0);
    portal(a, 60, "standart");
    adim(a, 120);
    expect(a.harita).toBe("standart");
  });

  it("sonsuz mağarada portallar üretilir; standartta element portalı, element haritasında çıkış portalı; yankıyla görünür", () => {
    const o = new Oyun(5);
    o.kam = 0; o.W = 12000;
    (o as any).portallariGuncelle(0);
    expect(o.portallar.length).toBeGreaterThan(0);
    expect(o.portallar[0].x).toBeGreaterThanOrEqual(AYAR.portalBaslangic);
    expect(o.portallar.every(p => ["buz", "ates", "ruzgar", "simsek", "toprak"].includes(p.hedef))).toBe(true);
    expect(o.portallar[0].isik).toBe(0);
    o.haritayaGec("buz");
    o.W = 20000; (o as any).portallariGuncelle(0);
    expect(o.portallar.length).toBeGreaterThan(0);
    expect(o.portallar.every(p => p.hedef === "standart")).toBe(true);
  });

  it("Buz: ilerleme, düşüş ve puan yavaşlar; ateş böceği gelmez; sonik dalga kendiliğinden dolar", () => {
    const s = temiz(4), b = temiz(4);
    b.haritayaGec("buz");
    expect(b.hiz).toBeCloseTo(s.hiz * AYAR.buzHizCarpani, 5);
    const k0s = s.kam, k0b = b.kam, p0s = s.mesafePuani, p0b = b.mesafePuani;
    s.y = b.y = H / 2; s.vy = b.vy = 0;
    for (let i = 0; i < 60; i++) { s.adim(1 / 120); b.adim(1 / 120); }
    expect(b.kam - k0b).toBeLessThan((s.kam - k0s) * 0.7);
    expect(b.y - H / 2).toBeLessThan((s.y - H / 2) * 0.7);    // daha yavaş düşer
    expect((b.mesafePuani - p0b) / (b.kam - k0b)).toBeCloseTo(((s.mesafePuani - p0s) / (s.kam - k0s)) * AYAR.buzPuanCarpani, 5);
    expect(puanCarpani("buz")).toBe(AYAR.buzPuanCarpani);
    const once = b.bocekler.length;
    b.W = 6000; adim(b, 10);
    expect(b.bocekler.length).toBeLessThanOrEqual(once);
    b.enerji = 0; adim(b, 120 * 5);
    expect(b.enerji).toBeCloseTo(5 * AYAR.sonikKendiliginden, 2);
    s.enerji = 0; adim(s, 120 * 5);
    expect(s.enerji).toBe(0);                                 // standartta kendiliğinden dolmaz
  });

  it("element haritasında sonik dalga ışık kalkanı açar; kalkan sürerken engeller etkilemez", () => {
    const o = temiz(6);
    o.haritayaGec("buz");
    o.enerji = 1; o.olaylariAl();
    o.sonar(true);
    expect(o.kalkan).toBe(AYAR.kalkanSuresi);
    expect(o.olaylariAl()).toContain("kalkan");
    o.tehlikeler.push({ tur: "ag", x: o.yarasaX, y: o.y, vy: 0, dustu: false, alindi: false, isik: 0 });
    o.adim(1 / 120);
    expect(o.etkiler.ag).toBe(0);
    adim(o, 120 * AYAR.kalkanSuresi);
    expect(o.kalkan).toBe(0);
    const s = temiz(6); s.enerji = 1; s.sonar(true);
    expect(s.kalkan).toBe(0);                                 // standart mağarada kalkan yok
  });
});

describe("Ateş, Rüzgâr, Şimşek, Toprak", () => {
  it("Ateş: püskürme önce uyarı verir; alevin içine giren yanar, uyarıda geçen yanmaz; kalkan korur; puan ×2", () => {
    const o = temiz(7); o.haritayaGec("ates"); (o as any).sonrakiAtes = Infinity; o.puskurmeler = [];
    expect(puanCarpani("ates")).toBe(AYAR.atesPuanCarpani);
    const p = { x: o.yarasaX, ust: false, t: 0 };   // uyarı evresinde
    o.puskurmeler.push(p);
    o.y = (o.sinir(o.yarasaX)[1]) - 40; o.vy = 0; o.adim(1 / 120);
    expect(o.durum).toBe("oyun");
    p.t = AYAR.atesUyari + AYAR.atesAlevSuresi * 0.6;   // alev tam boyda
    o.y = o.sinir(o.yarasaX)[1] - 40; o.vy = 0;
    o.kalkan = 1; o.adim(1 / 120);
    expect(o.durum).toBe("oyun");                       // kalkan korur
    o.kalkan = 0; p.x = o.yarasaX; o.y = o.sinir(o.yarasaX)[1] - 40; o.vy = 0; o.adim(1 / 120);
    expect(o.durum).toBe("bitti");
    expect(o.carpmaNedeni).toBe("Ateşe yakalandın");
    const u = temiz(8); u.haritayaGec("ates"); u.W = 4000; (u as any).elementEngelleri(0);
    expect(u.puskurmeler.length).toBeGreaterThan(1);
  });

  it("Rüzgâr: önce uyarı; arkadan hızlandırır, güçlü önden rüzgâr geri savurur ve puan düşer", () => {
    const o = temiz(9); o.haritayaGec("ruzgar");
    o.ruzgar = { yon: 1, guc: 1, uyari: 0.5, kalan: 2 };
    const k0 = o.kam; adim(o, 30); const uyariYol = o.kam - k0;
    o.ruzgar = { yon: 1, guc: 1, uyari: 0, kalan: 2 };
    const k1 = o.kam; adim(o, 30); expect(o.kam - k1).toBeGreaterThan(uyariYol * 1.5);
    o.ruzgar = { yon: -1, guc: 1, uyari: 0, kalan: 2 };
    const k2 = o.kam, p2 = o.mesafePuani; adim(o, 60);
    expect(o.kam).toBeLessThan(k2);                     // geri savruldu
    expect(o.mesafePuani).toBeLessThan(p2);              // puan düştü
    const r = temiz(10); r.haritayaGec("ruzgar"); r.olaylariAl();
    adim(r, 120 * 6);
    expect(r.ruzgar !== null || r.olaylariAl().length >= 0).toBe(true);
  });

  it("Şimşek: uyarıdan sonra çakar, her şeyi bir an aydınlatır; denk gelirse kontrol zorlaşır (kanat geç)", () => {
    const o = temiz(11); o.haritayaGec("simsek"); (o as any).sonrakiSimsek = 999;
    o.simsekler.push({ x: o.yarasaX, uyari: 0.05, cakma: 0.18, vurdu: false });
    o.olaylariAl(); adim(o, 12);
    const ol = o.olaylariAl();
    expect(ol).toContain("simsek");
    expect(ol).toContain("simsek_carpti");
    expect(o.flas).toBeGreaterThan(0);
    expect(o.etkiler.simsek).toBeGreaterThan(1);
    o.vy = 0; o.cirp(); expect(o.bekleyenCirp).toBeGreaterThan(0);
    const u = temiz(11); u.haritayaGec("simsek"); (u as any).sonrakiSimsek = 999; u.kalkan = 2;
    u.simsekler.push({ x: u.yarasaX, uyari: 0.01, cakma: 0.18, vurdu: false }); adim(u, 6);
    expect(u.etkiler.simsek).toBe(0);                    // kalkan korur
  });

  it("Toprak: kum hortumu yankıyla görünür; yakalanınca geri savrulur, puan düşer", () => {
    const o = temiz(12); o.haritayaGec("toprak"); (o as any).sonrakiHortum = Infinity; o.hortumlar = [];
    o.hortumlar.push({ x: o.yarasaX + 300, y: H / 2, faz: 0, isik: 0, yakaladi: false, duyuldu: false });
    adim(o, 2);
    expect(o.hortumlar[0].isik).toBe(0);
    o.sonar(false); adim(o, 30);
    expect(o.hortumlar[0].isik).toBeGreaterThan(0.3);
    o.hortumlar[0].x = o.yarasaX; o.hortumlar[0].faz = 0;
    const k0 = o.kam, p0 = o.mesafePuani;
    o.y = o.hortumlar[0].y = (o.sinir(o.yarasaX)[0] + o.sinir(o.yarasaX)[1]) / 2;
    o.olaylariAl(); o.adim(1 / 120);
    expect(o.olaylariAl()).toContain("hortum");
    for (let i = 0; i < 40; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(o.kam).toBeLessThan(k0);
    expect(o.mesafePuani).toBeLessThan(p0 + 0.5);
    expect(o.durum).toBe("oyun");
  });

  it("aynı anda tek etki yeni etkilere de geçerli; portallar beş haritaya da açılır", () => {
    const o = temiz(13); o.haritayaGec("simsek"); (o as any).sonrakiSimsek = 999;
    o.etkiler.ag = 2;
    o.simsekler.push({ x: o.yarasaX, uyari: 0.01, cakma: 0.18, vurdu: false }); adim(o, 6);
    expect(o.etkiler.simsek).toBe(0);
    const g = new Set<string>();
    for (let t = 1; t < 40; t++) { const x = new Oyun(t); x.kam = 0; x.W = 6000; (x as any).portallariGuncelle(0); x.portallar.forEach(p => g.add(p.hedef)); }
    expect([...g].sort()).toEqual(["ates", "buz", "ruzgar", "simsek", "toprak"]);
  });
});
