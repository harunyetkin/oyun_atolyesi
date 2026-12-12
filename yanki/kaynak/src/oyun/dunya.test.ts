import { describe, expect, it } from "vitest";
import { AYAR, H, isinmaEgrisi, Oyun, rastgeleUretici, sonikKalanBocek } from "./dunya";

const VARSAYILAN_SURU = AYAR.suruBaslangic, VARSAYILAN_PORTAL = AYAR.portalBaslangic;

/** Oyunu sabit adımlarla ilerletir. */
function ilerlet(o: Oyun, sn: number, adim = 1 / 120) {
  for (let t = 0; t < sn; t += adim) o.adim(adim);
}

/** Yarasayı önündeki serbest geçidin ortasında tutan "otomatik pilot": düşüyorsa ve ortanın altındaysa çırpar. */
function pilot(o: Oyun, sn: number, adim = 1 / 120) {
  for (let t = 0; t < sn && o.durum === "oyun"; t += adim) {
    let ust = -1e9, alt = 1e9;
    for (let dx = 0; dx <= 160; dx += 20) { const [u, a] = o.serbestAralik(o.yarasaX + dx); ust = Math.max(ust, u); alt = Math.min(alt, a); }
    const hedef = (ust + alt) / 2;
    if (o.y > hedef + 10 && o.vy > -100) { o.dokun(); o.birak(); }
    o.adim(adim);
  }
}

describe("Yankı oyun mantığı", () => {
  it("aynı tohum aynı mağarayı üretir, farklı tohum farklısını", () => {
    const a = new Oyun(42), b = new Oyun(42), c = new Oyun(7);
    for (const x of [0, 1200, 5000, 20000]) expect(a.sinir(x)).toEqual(b.sinir(x));
    expect(a.sinir(5000)).not.toEqual(c.sinir(5000));
    const r = rastgeleUretici(1);
    const s = Array.from({ length: 100 }, r);
    expect(Math.min(...s)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...s)).toBeLessThan(1);
  });

  it("mağara başta düz ve geniş, ilerledikçe daralır ama hiçbir yerde kapanmaz ve ekranda kalır", () => {
    const o = new Oyun(3);
    const [u0, a0] = o.sinir(100);
    expect(a0 - u0).toBe(AYAR.bosluk);
    expect((u0 + a0) / 2).toBe(H / 2);
    for (let x = 0; x < 60000; x += 37) {
      const [u, a] = o.sinir(x);
      expect(a - u).toBeGreaterThanOrEqual(AYAR.enDarBosluk - 1e-9);
      expect(u).toBeGreaterThan(0);
      expect(a).toBeLessThan(H);
    }
    const [u1, a1] = o.sinir(40000);
    expect(a1 - u1).toBeLessThan(AYAR.bosluk);
  });

  it("menüde dokununca oyun başlar ve yarasa yükselir", () => {
    const o = new Oyun(1);
    ilerlet(o, 1);
    expect(o.durum).toBe("menu");
    const y0 = o.y;
    o.dokun(); o.birak();
    expect(o.durum).toBe("oyun");
    expect(o.olaylariAl()).toEqual(["basla", "cirp"]);
    ilerlet(o, 0.15);
    expect(o.y).toBeLessThan(y0 - 40);
  });

  it("hiç dokunmazsan yarasa düşer, yere çarpar, skor rekor olur; bekleyince yeniden başlar", () => {
    const o = new Oyun(5);
    o.dokun(); o.birak();
    ilerlet(o, 3);
    expect(o.durum).toBe("bitti");
    expect(o.carpmaNedeni).toBe("Yere çarptın");
    expect(o.olaylariAl()).toContain("carpma");
    expect(o.rekor).toBe(o.skor);
    // hemen dokunmak yeniden başlatmaz (yanlışlıkla geçmesin)
    o.bitisT = 0.1; o.dokun(); o.birak();
    expect(o.durum).toBe("bitti");
    ilerlet(o, 1);
    const eskiTohum = o.tohum;
    o.dokun(); o.birak();
    expect(o.durum).toBe("oyun");
    expect(o.kam).toBe(0);
    expect(o.tohum).not.toBe(eskiTohum);   // her seferinde yeni mağara
  });

  it("sürekli çırpan yarasa tavana çarpar", () => {
    const o = new Oyun(5);
    o.dokun(); o.birak();
    for (let i = 0; i < 200 && o.durum === "oyun"; i++) { o.dokun(); o.birak(); ilerlet(o, 0.05); }
    expect(o.carpmaNedeni).toBe("Tavana çarptın");
  });

  it("iyi uçan yarasa uzun süre yaşar, skor artar, ateş böceği toplar", () => {
    AYAR.suruBaslangic = Infinity; AYAR.portalBaslangic = Infinity;   // bu test mağaranın geçilebilirliği için; sürünün etkisi ayrı testte
    const o = new Oyun(11);
    o.dokun(); o.birak();
    pilot(o, 40);
    expect(o.durum).toBe("oyun");
    expect(o.skor).toBeGreaterThan(100);
    expect(o.hiz).toBeGreaterThan(AYAR.hiz);
    AYAR.suruBaslangic = VARSAYILAN_SURU; AYAR.portalBaslangic = VARSAYILAN_PORTAL;
  });

  it("ısınma: zorluk ilk ~6000 birimde yumuşak başlar, sonra eski hızında artar", () => {
    expect(isinmaEgrisi(0)).toBe(0);
    expect(isinmaEgrisi(1000)).toBeLessThan(100);         // eskiden 1000 olurdu
    expect(isinmaEgrisi(6000)).toBe(3000);
    expect(isinmaEgrisi(10000) - isinmaEgrisi(9000)).toBe(1000);
    const o = new Oyun(3);
    const [u, a] = o.sinir(AYAR.guvenliBaslangic + 3000);
    expect(a - u).toBeGreaterThan(AYAR.bosluk - 10);         // ilk 3000 birimde neredeyse hiç daralmaz
  });

  it("sarkıt ve dikitler: her birinin yanında geçit kalır, iyi uçan yarasa 50 sn yaşar", () => {
    AYAR.suruBaslangic = Infinity; AYAR.portalBaslangic = Infinity;
    for (const tohum of [21, 3, 5, 7]) {
      const o = new Oyun(tohum);
      o.dokun(); o.birak();
      pilot(o, 50);
      expect(o.durum, `tohum ${tohum}: ${o.carpmaNedeni}`).toBe("oyun");
    }
    AYAR.suruBaslangic = VARSAYILAN_SURU; AYAR.portalBaslangic = VARSAYILAN_PORTAL;
    const o2 = new Oyun(21);
    o2.kam = 30000; o2.W = 6000;
    (o2 as any).sivrileriUret();
    expect(o2.sivriler.length).toBeGreaterThan(5);
    for (const sv of o2.sivriler) {
      const [u, a] = o2.serbestAralik(sv.x);
      expect(a - u).toBeGreaterThanOrEqual(AYAR.sivriGecit - 1e-6);
      expect(sv.boy).toBeGreaterThanOrEqual(45);
    }
    expect(o2.sivriler.some(s => s.ust) && o2.sivriler.some(s => !s.ust)).toBe(true);
  });

  it("sarkıta çarpınca oyun biter", () => {
    const o = new Oyun(2);
    o.dokun(); o.birak();
    const x = o.yarasaX, [u] = o.sinir(x);
    o.sivriler = [{ x, ust: true, boy: 200, taban: 60 }];
    o.y = u + 120; o.vy = 0;
    o.adim(1 / 120);
    expect(o.durum).toBe("bitti");
    expect(o.carpmaNedeni).toBe("Sarkıta çarptın");
    // ucun altından geçen yarasa çarpmaz
    const o2 = new Oyun(2);
    o2.dokun(); o2.birak();
    const [u2] = o2.sinir(o2.yarasaX);
    o2.sivriler = [{ x: o2.yarasaX, ust: true, boy: 100, taban: 60 }];
    o2.y = u2 + 140; o2.vy = 0;
    o2.adim(1 / 120);
    expect(o2.durum).toBe("oyun");
  });

  it("duraklat: zaman durur, dokunuş devam ettirir (kanat çırpmadan); yeniden başla yeni mağara açar", () => {
    const o = new Oyun(6);
    o.dokun(); o.birak();
    o.adim(0.1);
    o.duraklat();
    const [kam, y] = [o.kam, o.y];
    for (let i = 0; i < 60; i++) o.adim(1 / 60);
    expect([o.kam, o.y]).toEqual([kam, y]);
    o.olaylariAl();
    o.dokun(); o.birak();
    expect(o.duraklatildi).toBe(false);
    expect(o.olaylariAl()).toEqual([]);   // devam ederken kanat çırpmadı
    o.adim(0.1);
    expect(o.kam).toBeGreaterThan(kam);
    const eski = o.tohum;
    o.duraklat(); o.yenidenBasla();
    expect(o.durum).toBe("oyun"); expect(o.kam).toBe(0); expect(o.tohum).not.toBe(eski); expect(o.duraklatildi).toBe(false);
    // menüde ya da bittiğinde duraklatılamaz
    const m = new Oyun(1); m.duraklat(); expect(m.duraklatildi).toBe(false);
  });

  it("örümcek ağı: takılınca kanat zayıflar ve biraz yavaşlar, yazı çıkar, süre bitince geçer", () => {
    const o = new Oyun(8);
    o.dokun(); o.birak();
    const hiz0 = o.hiz;
    o.tehlikeler = [{ tur: "ag", x: o.yarasaX + 5, y: o.y, vy: 0, dustu: false, alindi: false, isik: 0 }];
    o.adim(1 / 120);
    expect(o.olaylariAl()).toContain("ag");
    expect(o.etkiler.ag).toBeGreaterThan(2);
    expect(o.yazilar.map(y => y.metin)).toContain("Ağa takıldın!");
    expect(o.hiz).toBeLessThan(hiz0);
    o.dokun(); o.birak();
    expect(o.vy).toBeCloseTo(-AYAR.kanatGucu * AYAR.agKanatCarpani);
    for (let i = 0; i < 300; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }   // 2.5 sn
    expect(o.etkiler.ag).toBe(0);
    o.dokun(); o.birak();
    expect(o.vy).toBe(-AYAR.kanatGucu);
    expect(o.durum).toBe("oyun");   // öldürmez
  });

  it("su damlası: yarasa yaklaşınca kopup düşer; değerse ağırlaştırır (yerçekimi artar), öldürmez", () => {
    const o = new Oyun(8);
    o.dokun(); o.birak();
    const [u] = o.sinir(o.yarasaX + 600);
    o.tehlikeler = [{ tur: "damla", x: o.yarasaX + 600, y: u + 8, vy: 0, dustu: false, alindi: false, isik: 0 }];
    for (let i = 0; i < 30; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(o.tehlikeler[0].dustu).toBe(false);
    o.tehlikeler[0].x = o.yarasaX + 200;
    o.y = H / 2; o.vy = 0; o.adim(1 / 120);
    expect(o.tehlikeler[0].dustu).toBe(true);
    expect(o.tehlikeler[0].vy).toBeGreaterThan(0);
    // damla yarasaya değer
    o.tehlikeler = [{ tur: "damla", x: o.yarasaX, y: o.y, vy: 0, dustu: true, alindi: false, isik: 0 }];
    o.y = H / 2; o.vy = 0; o.adim(1 / 120);
    expect(o.olaylariAl()).toContain("damla");
    expect(o.etkiler.islak).toBeGreaterThan(3.5);
    const y0 = o.y; o.vy = 0; o.adim(0.1);
    const islakDusus = o.y - y0;
    o.etkiler.islak = 0; const y1 = o.y; o.vy = 0; o.adim(0.1);
    expect(islakDusus).toBeGreaterThan((o.y - y1) * 1.2);
    expect(o.durum).toBe("oyun");
  });

  it("tehlikeler tehlikeBaslangic'tan sonra üretilir, sivrilerin dibine konmaz, yankıyla görünür olur", () => {
    const o = new Oyun(12);
    o.kam = 20000; o.W = 8000;
    (o as any).sivrileriUret();
    (o as any).tehlikeleriGuncelle(0.01);
    expect(o.tehlikeler.length).toBeGreaterThan(2);
    expect(o.tehlikeler.some(t => t.tur === "ag") && o.tehlikeler.some(t => t.tur === "damla")).toBe(true);
    for (const t of o.tehlikeler) {
      expect(o.sivriler.some(sv => Math.abs(sv.x - t.x) < 120)).toBe(false);
      if (t.tur === "ag") { const [u, a] = o.serbestAralik(t.x); expect(t.y).toBeGreaterThan(u); expect(t.y).toBeLessThan(a); }
    }
    const o2 = new Oyun(12);
    expect(o2.tehlikeler.length).toBe(0);
    const t = { tur: "ag" as const, x: o2.yarasaX + 150, y: o2.y, vy: 0, dustu: false, alindi: false, isik: 0 };
    o2.tehlikeler = [t];
    o2.dokun(); o2.birak();
    for (let i = 0; i < 25; i++) { o2.y = H / 2; o2.vy = 0; o2.adim(1 / 120); }
    expect(t.isik).toBeGreaterThan(0.3);
  });

  it("önü kör: ateş böcekleri ve tehlikeler kendiliğinden görünmez, yalnız yankı değince görünür ve söner", () => {
    const o = new Oyun(13);
    o.dokun(); o.birak();
    for (let i = 0; i < 240; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }   // ilk yankı söndü
    o.dalgalar = [];
    const b = { x: o.yarasaX + 700, y0: o.y + 150, y: o.y + 150, faz: 0, alindi: false, isik: 0 };   // yarasanın yolunda değil
    o.bocekler.push(b);
    for (let i = 0; i < 60; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(b.isik).toBe(0);                    // yankı yoksa görünmez
    o.enerji = 1; o.sonar(true);
    for (let i = 0; i < 70; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(b.isik).toBeGreaterThan(0.3);       // yankı değdi
    const tepe = b.isik;
    for (let i = 0; i < 180; i++) { o.y = H / 2; o.vy = 0; o.dalgalar = []; o.adim(1 / 120); }
    expect(b.isik).toBeLessThan(tepe * 0.4);   // ve sönüyor
  });

  it("sonik dalga zamanla dolmaz; her ateş böceği 1/10 doldurur, 10. böcekte 'hazır' olur", () => {
    const o = new Oyun(2);
    o.dokun(); o.birak();
    expect(o.enerji).toBe(0);                    // oyun başında boş (Harun'un kararı 07.12)
    for (let i = 0; i < 600; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }   // 5 sn bekle
    expect(o.enerji).toBe(0);
    expect(sonikKalanBocek(o.enerji)).toBe(10);
    o.olaylariAl();
    for (let i = 1; i <= 10; i++) {
      o.bocekler.push({ x: o.yarasaX + 5, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 0 });
      o.y = H / 2; o.vy = 0; o.adim(1 / 120);
      const olaylar = o.olaylariAl();
      expect(o.enerji).toBeCloseTo(Math.min(1, i / 10), 6);
      expect(sonikKalanBocek(o.enerji)).toBe(10 - i);
      expect(olaylar.includes("sonik_hazir")).toBe(i === 10);
    }
    expect(o.yazilar.some(y => y.metin === "Sonik dalga hazır!")).toBe(true);
    // doluyken böcek almak yeniden "hazır" demez
    o.bocekler.push({ x: o.yarasaX + 5, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 0 });
    o.adim(1 / 120);
    expect(o.olaylariAl()).not.toContain("sonik_hazir");
  });

  it("zorluklar erken gelir: sarkıt/dikit, tehlike ve yosun ilk 2500 birim içinde başlar", () => {
    expect([AYAR.sivriBaslangic, AYAR.tehlikeBaslangic, AYAR.yosunBaslangic]).toEqual([1200, 1800, 2500]);
    const o = new Oyun(5);
    o.kam = 0; o.W = 3200;
    (o as any).sivrileriUret();
    (o as any).tehlikeleriGuncelle(0.01);
    expect(Math.min(...o.sivriler.map(s => s.x))).toBeGreaterThanOrEqual(1200);
    expect(Math.min(...o.sivriler.map(s => s.x))).toBeLessThan(2600);
    expect(o.tehlikeler.length).toBeGreaterThan(0);
    expect(Math.min(...o.tehlikeler.map(t => t.x))).toBeLessThan(3400);
  });

  it("yarasa sürüsü: yankıyla görünür, içine girince ölmezsin ama kanat zayıflar, gecikir ve yarasa itilir; çıkınca bir süre sürer", () => {
    const o = new Oyun(8);
    o.dokun(); o.birak();
    o.suruler = [];
    (o as any).sonrakiSuru = Infinity;
    const s = { x: o.yarasaX + 400, y: o.y, isik: 0, dagildi: false, dagilmaT: 0, carpti: false, duyuldu: false, tohum: 1 };
    o.suruler.push(s);
    o.olaylariAl();
    o.y = H / 2; o.vy = 0; o.adim(1 / 120);
    expect(s.isik).toBe(0);                                  // önü kör: yankı değmeden görünmez
    expect(o.olaylariAl()).toContain("suru_yakin");            // ama sesi duyulur
    o.sonar(false);
    for (let i = 0; i < 40; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(s.isik).toBeGreaterThan(0.5);                     // yankı değince görünür
    s.x = o.yarasaX; s.y = o.y;                               // yarasa sürünün içinde
    o.y = H / 2; s.y = o.y; o.adim(1 / 120);
    expect(o.durum).toBe("oyun");                            // ölümcül değil
    expect(o.etkiler.suru).toBeCloseTo(AYAR.suruSuresi, 1);
    expect(o.olaylariAl()).toContain("suru");
    // kanat çırpışı gecikir ve zayıflar
    o.vy = 0; o.cirp();
    expect(o.vy).toBe(0);
    expect(o.bekleyenCirp).toBeCloseTo(AYAR.suruGecikme, 5);
    let t = 0;
    while (o.bekleyenCirp > 0 && t < 1) { o.adim(1 / 120); t += 1 / 120; }
    expect(t).toBeGreaterThan(AYAR.suruGecikme - 0.02);
    expect(o.vy).toBeGreaterThan(-AYAR.kanatGucu * AYAR.suruKanatCarpani - 1);
    expect(o.vy).toBeLessThan(-AYAR.kanatGucu * AYAR.suruKanatCarpani * 0.8);
    // itme: aynı başlangıçtan sürüsüz bir yarasaya göre farklı düşer
    o.suruler = [];
    const etkili = new Oyun(8), etkisiz = new Oyun(8);
    for (const x of [etkili, etkisiz]) { x.dokun(); x.birak(); x.suruler = []; (x as any).sonrakiSuru = Infinity; x.y = H / 2; x.vy = 0; }
    etkili.etkiler.suru = 2;
    for (let i = 0; i < 30; i++) { etkili.adim(1 / 120); etkisiz.adim(1 / 120); }
    expect(Math.abs(etkili.y - etkisiz.y)).toBeGreaterThan(3);
    // etki zamanla biter
    for (let i = 0; i < 400; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(o.etkiler.suru).toBe(0);
  });

  it("sonik dalga yarasa sürüsünü dağıtır; dağılan sürü etkilemez; sonsuz mağarada sürüler suruBaslangic'tan sonra gelir", () => {
    const o = new Oyun(9);
    o.dokun(); o.birak();
    o.suruler = []; (o as any).sonrakiSuru = Infinity;
    const s = { x: o.yarasaX + 250, y: o.y, isik: 0, dagildi: false, dagilmaT: 0, carpti: false, duyuldu: true, tohum: 2 };
    o.suruler.push(s);
    o.enerji = 1; o.sonar(true);
    o.olaylariAl();
    for (let i = 0; i < 40; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(s.dagildi).toBe(true);
    expect(o.olaylariAl()).toContain("suru_dagildi");
    s.x = o.yarasaX; s.y = o.y; o.adim(1 / 120);
    expect(o.etkiler.suru).toBe(0);
    const u = new Oyun(10);
    u.kam = 0; u.W = 4000;
    (u as any).suruleriGuncelle(0);
    expect(u.suruler.length).toBeGreaterThan(0);
    expect(Math.min(...u.suruler.map(x => x.x))).toBeGreaterThanOrEqual(AYAR.suruBaslangic);
    for (const x of u.suruler) { const [a, b] = u.sinir(x.x); expect(x.y).toBeGreaterThan(a); expect(x.y).toBeLessThan(b); }
  });

  it("sonik dalga kullanılırken yarasa düşmez (süzülür), bıraktıktan kısa süre sonra normal düşer; dalga boşken basılı tutmak süzdürmez", () => {
    const o = new Oyun(3);
    o.dokun(); o.birak();
    o.suruler = []; (o as any).sonrakiSuru = Infinity;
    for (let i = 0; i < 60; i++) o.adim(1 / 120);
    o.enerji = 1; o.y = H / 2; o.vy = 0;
    o.dokun();                                               // çırpar ve basılı kalır
    for (let i = 0; i < 60; i++) o.adim(1 / 120);              // 0,5 sn: dalga çıkar
    expect(o.dalgalar.some(d => d.buyuk)).toBe(true);
    const y1 = o.y;
    for (let i = 0; i < 60; i++) o.adim(1 / 120);              // basılı tutmaya devam: süzülür
    expect(Math.abs(o.y - y1)).toBeLessThan(3);
    o.birak();
    for (let i = 0; i < Math.floor(AYAR.sonikSuzulme * 120) - 2; i++) o.adim(1 / 120);
    expect(Math.abs(o.y - y1)).toBeLessThan(4);               // bıraktıktan sonra da kısa süre
    for (let i = 0; i < 60; i++) o.adim(1 / 120);
    expect(o.y - y1).toBeGreaterThan(30);                    // sonra düşer
    // dalga boşken basılı tutmak süzdürmez
    const b = new Oyun(3); b.dokun(); b.suruler = []; (b as any).sonrakiSuru = Infinity;
    expect(b.enerji).toBe(0);
    const yb = b.y; for (let i = 0; i < 120; i++) b.adim(1 / 120);
    expect(b.y).toBeGreaterThan(yb + 50);
  });

  it("sonik dalga küçük yankıdan çok daha uzağı aydınlatır ve orası daha uzun parlak kalır", () => {
    const o = new Oyun(6);
    o.dokun(); o.birak(); o.suruler = []; (o as any).sonrakiSuru = Infinity;
    o.isik.clear(); o.dalgalar = []; o.enerji = 1; o.sonar(true);
    for (let i = 0; i < 240; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    const enUzak = Math.max(...[...o.isik.entries()].filter(([, v]) => v[2] > 0.3 || v[3] > 0.3).map(([i]) => i * AYAR.ornekAraligi));
    expect(enUzak - o.yarasaX).toBeGreaterThan(1200);         // dikey telefonda ~2,5 ekran ileri
    expect(AYAR.buyukSonar.menzil).toBeGreaterThan(AYAR.kucukSonar.menzil * 4);
  });

  it("engeller aralıklı: ağ, damla ve sürüler arasında en az engelAraligi; bir etki sürerken yenisi işlemez", () => {
    for (const tohum of [1, 2, 3]) {
      const o = new Oyun(tohum);
      o.kam = 0; o.W = 30000;
      (o as any).sivrileriUret(); (o as any).suruleriGuncelle(0); (o as any).tehlikeleriGuncelle(0);
      const xler = [...o.tehlikeler.map(t => t.x), ...o.suruler.map(s => s.x)].sort((a, b) => a - b);
      expect(xler.length).toBeGreaterThan(10);
      for (let i = 1; i < xler.length; i++) expect(xler[i] - xler[i - 1]).toBeGreaterThanOrEqual(AYAR.engelAraligi - 1e-6);
    }
    const o = new Oyun(4);
    o.dokun(); o.birak(); o.suruler = []; (o as any).sonrakiSuru = Infinity; o.tehlikeler = [];
    o.etkiler.ag = 2;
    o.tehlikeler.push({ tur: "damla", x: o.yarasaX, y: o.y, vy: 0, dustu: true, alindi: false, isik: 0 });
    o.suruler.push({ x: o.yarasaX, y: o.y, isik: 0, dagildi: false, dagilmaT: 0, carpti: false, duyuldu: true, tohum: 1 });
    o.adim(1 / 120);
    expect(o.etkiler.islak).toBe(0);
    expect(o.etkiler.suru).toBe(0);
    expect(o.etkiler.ag).toBeGreaterThan(1.9);
  });

  it("böceğe değince puan verir", () => {
    const o = new Oyun(2);
    o.dokun(); o.birak();
    o.bocekler.push({ x: o.yarasaX + 5, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 0 });
    o.adim(1 / 120);
    expect(o.bonus).toBe(AYAR.bocekPuani);
    expect(o.olaylariAl()).toContain("bocek");
  });

  it("yankı dalgası duvarları aydınlatır, ışık zamanla söner", () => {
    const o = new Oyun(9);
    o.dokun(); o.birak();
    ilerlet(o, 0.4);
    const parlak = [...o.isik.values()].filter(v => v[0] > 0.3 || v[1] > 0.3);
    expect(parlak.length).toBeGreaterThan(10);
    const enCok = () => Math.max(...[...o.isik.values()].flat());
    const once = enCok();
    // dalga bitince ışık söner (yarasayı havada tut)
    for (let i = 0; i < 300; i++) { o.y = H / 2; o.vy = 0; o.adim(1 / 120); }
    expect(enCok()).toBeLessThan(once * 0.3);
  });

  it("duvar akarak belirir: komşu dilimler arasında ani parlaklık sıçraması yok, ışık hemen değil yumuşakça yükselir", () => {
    const o = new Oyun(9);
    o.dokun(); o.birak();
    o.adim(1 / 120);
    let enBuyukSicrama = 0, enParlak = 0;
    for (let n = 0; n < 120; n++) {
      o.y = H / 2; o.vy = 0;   // yarasayı havada tut
      o.adim(1 / 120);
      const ilk = Math.floor(o.kam / AYAR.ornekAraligi), son = ilk + Math.ceil(o.W / AYAR.ornekAraligi);
      for (let i = ilk; i < son; i++) for (const k of [0, 1] as const) {
        const a = o.parlaklik(i, k), b = o.parlaklik(i + 1, k);
        enBuyukSicrama = Math.max(enBuyukSicrama, Math.abs(a - b));
        enParlak = Math.max(enParlak, a);
      }
    }
    expect(enParlak).toBeGreaterThan(0.4);           // duvar gerçekten görünüyor
    expect(enBuyukSicrama).toBeLessThan(0.12);       // ama yan yana dilimler arasında keskin sınır yok
    // yankı değdiği anda görünen parlaklık hedefin altında başlar (yumuşak belirme)
    const o2 = new Oyun(9);
    o2.dokun(); o2.birak();
    let ilkGorulen: number[] | null = null;
    for (let n = 0; n < 60 && !ilkGorulen; n++) {
      o2.y = H / 2; o2.vy = 0; o2.adim(1 / 120);
      for (const v of o2.isik.values()) if (v[2] > 0.3) { ilkGorulen = [...v]; break; }
    }
    expect(ilkGorulen).not.toBeNull();
    expect(ilkGorulen![0]).toBeLessThan(ilkGorulen![2]);
  });

  it("basılı tutunca büyük sonar çıkar, enerji harcar ve dolana kadar tekrar çıkmaz", () => {
    const o = new Oyun(4);
    o.dokun(); o.birak();
    expect(o.enerji).toBe(0);                    // sonik dalga boş başlar (Harun'un kararı 07.12)
    o.enerji = 1;
    o.olaylariAl();
    o.dokun();
    for (let i = 0; i < 50; i++) { o.y = H / 2; o.adim(1 / 120); }   // 0.42 sn basılı
    o.birak();
    expect(o.olaylariAl()).toContain("buyuk_sonar");
    expect(o.dalgalar.some(d => d.buyuk)).toBe(true);
    expect(o.enerji).toBeLessThan(0.2);
    o.dokun();
    for (let i = 0; i < 50; i++) { o.y = H / 2; o.adim(1 / 120); }
    o.birak();
    expect(o.olaylariAl()).not.toContain("buyuk_sonar");
    // kısa dokunuş büyük sonar çıkarmaz
    o.enerji = 1;
    o.dokun(); o.y = H / 2; o.adim(0.1); o.birak(); o.adim(0.3);
    expect(o.olaylariAl()).not.toContain("buyuk_sonar");
  });

  it("ekran oranına göre genişlik ayarlanır (sınırlı)", () => {
    const o = new Oyun(1);
    o.boyutla(390 / 844);
    expect(o.W).toBeCloseTo(462, 0);
    o.boyutla(0.2); expect(o.W).toBe(420);
    o.boyutla(1916 / 939); expect(o.W).toBeCloseTo(2040, 0);   // Harun'un geniş ekranı: artık tam dolar
    o.boyutla(5); expect(o.W).toBe(3200);
  });
});

describe("başlangıç geri sayımı (Harun'un isteği 12.12)", () => {
  it("dokununca 3 sn geri sayım: mağara durur, dokunuş sayılmaz, sonra uçuş başlar", () => {
    AYAR.geriSayim = 3;
    const o = new Oyun(7);
    o.dokun(); o.birak();
    expect(o.durum).toBe("oyun");
    expect(o.geriSayim).toBe(3);
    const ilk = o.olaylariAl();
    expect(ilk).toContain("geri_sayim");
    expect(ilk).not.toContain("basla");
    const kam0 = o.kam;
    let sayac = 0;
    for (let i = 0; i < 2.9 * 120; i++) {
      if (i % 30 === 0) { o.dokun(); o.birak(); }   // geri sayımda dokunmak bir şey değiştirmez
      o.adim(1 / 120);
      sayac += o.olaylariAl().filter(x => x === "sayac").length;
      expect(o.durum).toBe("oyun");
    }
    expect(o.kam).toBe(kam0);                  // mağara akmadı
    expect(Math.abs(o.y - H / 2)).toBeLessThan(20);   // yarasa yerinde süzülüyor, düşmedi
    expect(sayac).toBe(2);                     // 3 → 2 → 1 geçişlerinde bip
    for (let i = 0; i < 0.2 * 120; i++) o.adim(1 / 120);
    expect(o.geriSayim).toBe(0);
    expect(o.olaylariAl()).toContain("basla");
    for (let i = 0; i < 60; i++) o.adim(1 / 120);
    expect(o.kam).toBeGreaterThan(kam0);       // uçuş başladı
  });

  it("çarpıp yeniden başlarken de geri sayım olur; duraklatma geri sayımı da durdurur", () => {
    AYAR.geriSayim = 3;
    const o = new Oyun(7);
    o.dokun(); o.birak();
    for (let i = 0; i < 120; i++) o.adim(1 / 120);
    o.duraklat();
    const kalan = o.geriSayim;
    for (let i = 0; i < 240; i++) o.adim(1 / 120);
    expect(o.geriSayim).toBe(kalan);
    o.devam();
    for (let i = 0; i < 4 * 120; i++) o.adim(1 / 120);
    for (let i = 0; i < 30 * 120 && o.durum === "oyun"; i++) o.adim(1 / 120);   // dokunmayınca düşer
    expect(o.durum).toBe("bitti");
    for (let i = 0; i < 120; i++) o.adim(1 / 120);
    o.dokun(); o.birak();
    expect(o.durum).toBe("oyun");
    expect(o.geriSayim).toBe(3);
  });
});

describe("yarasa nişanı ve canlanma (Harun'un isteği 12.12)", () => {
  it("nişanlar ara ara çıkar, yalnız yankıyla görünür, toplanınca birikir; yeni oyunda sıfırlanır", () => {
    AYAR.suruBaslangic = Infinity; AYAR.portalBaslangic = Infinity;
    // yeterince ilerleyince ilk nişan nisanBaslangic'ta belirir
    const o2 = new Oyun(3);
    o2.dokun(); o2.birak();
    o2.kam = AYAR.nisanBaslangic;
    o2.adim(1 / 120);
    expect(o2.nisanlar.length).toBeGreaterThan(0);
    const n = o2.nisanlar[0];
    expect(n.x).toBeGreaterThanOrEqual(AYAR.nisanBaslangic);
    expect(n.isik).toBe(0);                          // yankı değmeden görünmez
    o2.y = n.y; o2.kam = n.x - (o2.yarasaX - o2.kam); // yarasayı nişanın üstüne getir
    o2.adim(1 / 120);
    expect(o2.nisan).toBe(1);
    expect(o2.olaylariAl()).toContain("nisan");
    o2.sonsuzBaslat();
    expect(o2.nisan).toBe(0);                        // her yeni oyunda sıfırlanır (Harun 12.12)
    AYAR.suruBaslangic = 2000; AYAR.portalBaslangic = 3500;
  });

  it("canlanma bedeli uçuş içinde 1-3-5-7 artar; yetmezse canlanılmaz; canlanınca kalınan yerden ve geri sayımla devam", () => {
    AYAR.geriSayim = 3;
    const o = new Oyun(5);
    o.nisan = 20;
    o.dokun(); o.birak();
    for (let i = 0; i < 400; i++) o.adim(1 / 120);   // geri sayım biter, uçuş başlar
    const bedeller: number[] = [];
    for (let tur = 0; tur < 5; tur++) {
      for (let i = 0; i < 20 * 120 && o.durum === "oyun"; i++) o.adim(1 / 120);   // dokunmayınca düşer
      expect(o.durum).toBe("bitti");
      for (let i = 0; i < 120; i++) o.adim(1 / 120);
      if (!o.canlanabilir) break;
      o.dokun(); o.birak();
      expect(o.durum).toBe("bitti");                  // canlanılabilirken ekrana dokunmak yeniden başlatmaz
      const kam = o.kam, skor = o.skor;
      bedeller.push(o.canlanmaBedeli);
      expect(o.canlan()).toBe(true);
      expect(o.durum).toBe("oyun");
      expect(o.geriSayim).toBe(3);
      expect(o.kam).toBe(kam);                        // kaldığı yerden
      expect(o.skor).toBe(skor);
      const [u, a] = o.serbestAralik(o.yarasaX);
      expect(o.y).toBeGreaterThan(u); expect(o.y).toBeLessThan(a);
      expect(o.kalkan).toBeGreaterThan(0);
      expect(o.sivriler.some(s => s.x > o.kam && s.x < o.yarasaX + AYAR.canlanmaTemizlik)).toBe(false);
      const ol = o.olaylariAl();
      expect(ol).toContain("canlan");
      for (let i = 0; i < 3.1 * 120; i++) o.adim(1 / 120);
      const ol2 = o.olaylariAl();
      expect(ol2).toContain("canlandi");
      expect(ol2).not.toContain("basla");             // uçuş sayaçları sıfırlanmasın
    }
    expect(bedeller).toEqual([1, 3, 5, 7]);           // 20 nişan: 1+3+5+7 = 16; beşinci (7) yetmez
    expect(o.nisan).toBe(4);
    expect(o.canlanabilir).toBe(false);
    expect(o.canlan()).toBe(false);
    o.dokun(); o.birak();                              // artık dokununca yeni uçuş
    expect(o.geriSayim).toBe(3);
    expect(o.canlanmaBedeli).toBe(1);                  // bedel yeni uçuşta baştan
    expect(o.nisan).toBe(0);                           // kalan nişanlar da sıfırlandı
  });
});
