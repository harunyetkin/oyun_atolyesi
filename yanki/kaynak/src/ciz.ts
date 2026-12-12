// Yankı'nın çizimi (canvas 2D). Oyun mantığını yalnızca okur, değiştirmez.
import { OGRETICI_ALT, OGRETICI_METNI, type Ogretici } from "./ogretici";
import { AYAR, H, HARITA_ADLARI, HARITA_RENGI, puanCarpani, puskurmeEvresi, sonikKalanBocek, type Oyun } from "./oyun/dunya";

const RENK = {
  arka1: "#07060c", arka2: "#120d1d",
  kaya: [122, 98, 150] as const,        // aydınlanan kayanın rengi (mor-gri)
  kenar: [214, 196, 255] as const,      // yankı değen kenar çizgisi
  dalga: "200,185,255",
  buyukDalga: "150,220,255",
  bocek: "#d8ff7a",
  yazi: "#ece8f7", soluk: "#9a92b4",
};

/** Haritaya göre renkler: standart mor mağara; Buz soğuk mavi. (Diğer element haritaları geldikçe eklenir.) */
const PALETLER: Record<string, { kaya: readonly number[]; kenar: readonly number[]; arka1: string; arka2: string }> = {
  standart: { kaya: RENK.kaya, kenar: RENK.kenar, arka1: RENK.arka1, arka2: RENK.arka2 },
  buz: { kaya: [110, 150, 185], kenar: [190, 235, 255], arka1: "#050a10", arka2: "#0b1824" },
  ates: { kaya: [170, 70, 40], kenar: [255, 170, 90], arka1: "#0c0503", arka2: "#1d0a05" },
  ruzgar: { kaya: [100, 150, 140], kenar: [200, 245, 230], arka1: "#050a09", arka2: "#0d1a17" },
  simsek: { kaya: [110, 90, 170], kenar: [235, 225, 255], arka1: "#06040e", arka2: "#120c24" },
  toprak: { kaya: [160, 120, 70], kenar: [240, 205, 150], arka1: "#0b0804", arka2: "#1c140a" },
};
const palet = (h: string) => PALETLER[h] || PALETLER.standart;

/** Portalın rengi (gideceği haritaya göre). */
const PORTAL_RENGI: Record<string, string> = { standart: "201,184,255", buz: "150,220,255", ates: "255,140,70", ruzgar: "170,240,215", simsek: "255,240,140", toprak: "230,190,120" };

/** "r,g,b" rengini beyaza doğru açar (k: 0–1). */
const acikRenk = (r: string, k: number) => r.split(",").map(v => Math.round(+v + (255 - +v) * k)).join(",");
/** Portal: "Girdap" (Harun'un seçimi 12.12). İçe dönen beş spiral kol, karanlık merkez, parlak kenar ve dış hale.
 *  (x, y) merkez, R dikey yarıçap, renk gidilecek haritanın, t zaman, p görünürlük (0–1; yankıyla). */
function portalGirdap(c: CanvasRenderingContext2D, x: number, y: number, R: number, renk: string, t: number, p: number) {
  const a = (r: string, v: number) => `rgba(${r},${Math.max(0, Math.min(1, v))})`;
  c.save();
  c.translate(x, y); c.scale(0.78, 1);   // biraz dik oval
  const hale = c.createRadialGradient(0, 0, 0, 0, 0, R * 1.35);
  hale.addColorStop(0, a(renk, 0)); hale.addColorStop(0.7, a(renk, 0.25 * p)); hale.addColorStop(1, a(renk, 0));
  c.fillStyle = hale; c.beginPath(); c.arc(0, 0, R * 1.35, 0, Math.PI * 2); c.fill();
  const ic = c.createRadialGradient(0, 0, 0, 0, 0, R);
  ic.addColorStop(0, `rgba(4,3,10,${0.95 * p})`); ic.addColorStop(0.6, a(renk, 0.25 * p)); ic.addColorStop(1, a(acikRenk(renk, 0.3), 0.6 * p));
  c.fillStyle = ic; c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.fill();
  c.lineCap = "round"; c.lineWidth = 3.5; c.strokeStyle = a(acikRenk(renk, 0.5), 0.75 * p);
  for (let k = 0; k < 5; k++) {
    const a0 = -t * 3 + k * (Math.PI * 2 / 5);
    c.beginPath();
    for (let s = 0; s <= 1.0001; s += 0.05) {
      const r = R * (0.12 + 0.88 * s), aci = a0 + (1 - s) * 3.2;
      if (s === 0) c.moveTo(Math.cos(aci) * r, Math.sin(aci) * r); else c.lineTo(Math.cos(aci) * r, Math.sin(aci) * r);
    }
    c.stroke();
  }
  c.strokeStyle = a(acikRenk(renk, 0.6), 0.95 * p); c.lineWidth = 4;
  c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.stroke();
  c.restore();
}

/** Yarasa nişanı: kendi tasarımımız altın renkli yarasa silüeti (sivri kulaklar, üç oyuklu kanat) ve amber parıltı.
 *  Bir kez 120×80'lik küçük resme çizilir (pil dostu). */
let nisanResmi: HTMLCanvasElement | null = null;
export function nisanYolu(g: CanvasRenderingContext2D, ox: number, oy: number, k: number) {
  // 100×60'lık kutuda, (50,30) ortada; sağ yarı çizilir, sol yarı aynası
  const P = (x: number, y: number): [number, number] => [ox + (x - 50) * k, oy + (y - 30) * k];
  const yari = (s: 1 | -1) => {
    const X = (x: number) => 50 + (x - 50) * s;
    const q = (cx: number, cy: number, x: number, y: number) => { const [a, b] = P(X(cx), cy), [d, e] = P(X(x), y); g.quadraticCurveTo(a, b, d, e); };
    const l = (x: number, y: number) => { const [a, b] = P(X(x), y); g.lineTo(a, b); };
    l(53, 7); l(55.5, 17); l(59, 20);       // kulak ve omuz
    q(76, 6, 97, 13);                       // kanadın üst kenarı, uca kadar
    q(87, 21, 85, 35);                      // kanat altında üç oyuk
    q(77, 27, 70, 37);
    q(63, 31, 58, 43);
    q(55, 48, 50, 52);                      // gövdenin altı
  };
  g.beginPath();
  const [sx, sy] = P(50, 15); g.moveTo(sx, sy);
  yari(1);
  // sol yarı: alttan yukarı geri (aynı noktaları ters sırada)
  const S = (x: number, y: number): [number, number] => P(100 - x, y);
  const q2 = (cx: number, cy: number, x: number, y: number) => { const [a, b] = S(cx, cy), [d, e] = S(x, y); g.quadraticCurveTo(a, b, d, e); };
  q2(55, 48, 58, 43); q2(63, 31, 70, 37); q2(77, 27, 85, 35); q2(87, 21, 97, 13); q2(76, 6, 59, 20);
  for (const [x, y] of [[55.5, 17], [53, 7], [50, 15]] as const) { const [a, b] = S(x, y); g.lineTo(a, b); }
  g.closePath();
}
/** Mağaradaki nişanın boyu (simge resminin bu oranı): ateş böceğinden biraz büyük (Harun 12.12). */
const NISAN_OLCEK = 0.6;
function nisanSimgesi(): HTMLCanvasElement {
  if (nisanResmi) return nisanResmi;
  const c = document.createElement("canvas");
  c.width = 120; c.height = 80;
  const g = c.getContext("2d")!;
  const isik = g.createRadialGradient(60, 40, 0, 60, 40, 58);
  isik.addColorStop(0, "rgba(255,200,90,0.45)");
  isik.addColorStop(1, "rgba(255,170,50,0)");
  g.fillStyle = isik;
  g.fillRect(0, 0, 120, 80);
  nisanYolu(g, 60, 40, 1);
  const alti = g.createLinearGradient(0, 14, 0, 70);
  alti.addColorStop(0, "#ffe7a3");
  alti.addColorStop(0.5, "#ffc24a");
  alti.addColorStop(1, "#c98a1c");
  g.fillStyle = alti;
  g.fill();
  g.strokeStyle = "rgba(255,240,200,0.9)";
  g.lineWidth = 1.5;
  g.stroke();
  nisanResmi = c;
  return c;
}

/** Ateş böceği ışığı: bir kez çizilip tekrar kullanılan küçük resim (pil dostu). */
let bocekResmi: HTMLCanvasElement | null = null;
function bocekIsigi(): HTMLCanvasElement {
  if (bocekResmi) return bocekResmi;
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(48, 48, 0, 48, 48, 48);
  gr.addColorStop(0, "rgba(235,255,170,1)");
  gr.addColorStop(0.12, "rgba(216,255,122,0.9)");
  gr.addColorStop(0.35, "rgba(190,255,90,0.25)");
  gr.addColorStop(1, "rgba(190,255,90,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 96, 96);
  bocekResmi = c;
  return c;
}

/** Yarasa silüeti: kanatlar `kanat` (-1..1) ile açılıp kapanır. */
function yarasaCiz(c: CanvasRenderingContext2D, x: number, y: number, r: number, kanat: number, egim: number) {
  c.save();
  c.translate(x, y);
  c.rotate(egim);
  c.fillStyle = "#1a1426";
  c.strokeStyle = "rgba(200,185,255,0.55)";
  c.lineWidth = 1.6;
  for (const yan of [-1, 1]) {
    c.beginPath();
    c.moveTo(yan * r * 0.35, -r * 0.2);
    c.lineTo(yan * r * 1.5, -r * 1.25 * kanat - r * 0.35);
    c.lineTo(yan * r * 2.5, -r * 1.05 * kanat - r * 0.1);
    c.quadraticCurveTo(yan * r * 2.0, -r * 0.35 * kanat + r * 0.25, yan * r * 1.7, -r * 0.2 * kanat + r * 0.5);
    c.quadraticCurveTo(yan * r * 1.25, r * 0.15, yan * r * 1.0, r * 0.55);
    c.quadraticCurveTo(yan * r * 0.7, r * 0.2, yan * r * 0.3, r * 0.45);
    c.closePath();
    c.fill(); c.stroke();
  }
  // gövde ve kulaklar
  c.beginPath();
  c.ellipse(0, 0, r * 0.55, r * 0.75, 0, 0, Math.PI * 2);
  c.fill(); c.stroke();
  c.beginPath();
  c.moveTo(-r * 0.4, -r * 0.5); c.lineTo(-r * 0.3, -r * 1.05); c.lineTo(-r * 0.08, -r * 0.62);
  c.moveTo(r * 0.4, -r * 0.5); c.lineTo(r * 0.3, -r * 1.05); c.lineTo(r * 0.08, -r * 0.62);
  c.fill(); c.stroke();
  // gözler
  c.fillStyle = "#ffe9a8";
  c.beginPath(); c.arc(-r * 0.2, -r * 0.25, r * 0.1, 0, Math.PI * 2); c.arc(r * 0.2, -r * 0.25, r * 0.1, 0, Math.PI * 2); c.fill();
  c.restore();
}

/** Yazıyı ekrana sığacak kadar küçülterek ortalar. */
function sigdir(c: CanvasRenderingContext2D, metin: string, x: number, y: number, boy: number, kalinlik: number, enGenis: number) {
  c.font = `${kalinlik} ${boy}px system-ui, sans-serif`;
  const w = c.measureText(metin).width;
  if (w > enGenis) c.font = `${kalinlik} ${Math.floor(boy * enGenis / w)}px system-ui, sans-serif`;
  c.fillText(metin, x, y);
}

/** Bir kare çizer. Önce bütün tuval temizlenir (eski karelerden iz kalmasın); oyun alanı `olcek` ile
 *  büyütülüp (ox, oy) kadar kaydırılarak ortalanır. Ekran oranı oyun alanından farklıysa kenarlar koyu kalır. */
export function ciz(c: CanvasRenderingContext2D, o: Oyun, olcek: number, ox: number, oy: number,
  enIyi: { yeniRekor: boolean; bolumEnIyi: number; bolumYeniEnIyi: boolean; ogretici?: Ogretici | null }) {
  const W = o.W;
  const pal = palet(o.harita);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = pal.arka1;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  c.setTransform(olcek, 0, 0, olcek, ox, oy);
  c.save();
  c.beginPath(); c.rect(0, 0, W, H); c.clip();   // oyun alanının dışına taşan çizim olmasın
  const arka = c.createLinearGradient(0, 0, 0, H);
  arka.addColorStop(0, pal.arka1); arka.addColorStop(0.5, pal.arka2); arka.addColorStop(1, pal.arka1);
  c.fillStyle = arka;
  c.fillRect(0, 0, W, H);

  const kx = o.kam;
  const yx = o.yarasaX - kx;
  // yarasanın kendi soluk ışığı (yakındaki duvarlar hafifçe görünür)
  const ara = AYAR.ornekAraligi;
  const ilk = Math.floor(kx / ara) - 1, son = Math.ceil((kx + W) / ara) + 1;

  // Duvarlar: her örnek aralığı bir dilim (kenarı izleyen yamuk). Parlaklık komşularla yumuşatılmış gelir
  // (Oyun.parlaklik), 40 basamağa yuvarlanır (göze sürekli görünür) ve aynı basamaktaki dilimler tek seferde
  // çizilir (telefonda az çizim çağrısı). Altı ince kat üst üste biner: kenarda parlak, içeride yumuşakça kararır.
  const BASAMAK = 40;
  const KATLAR: [number, number][] = [[7, 0.42], [15, 0.28], [26, 0.2], [40, 0.14], [57, 0.1], [78, 0.07]];   // [derinlik, saydamlık]
  const yollar: Path2D[][] = KATLAR.map(() => Array.from({ length: BASAMAK + 1 }, () => new Path2D()));
  const kenarlar: Path2D[] = Array.from({ length: BASAMAK + 1 }, () => new Path2D());
  const yosunKenar: Path2D[] = Array.from({ length: BASAMAK + 1 }, () => new Path2D());   // yosunlu duvar: yeşil, kalın, tüylü
  const dolu = new Set<number>();
  let onceki = o.sinir(ilk * ara);
  for (let i = ilk; i < son; i++) {
    const sonraki = o.sinir((i + 1) * ara);
    const x0 = i * ara - kx, x1 = x0 + ara;
    for (const k of [0, 1] as const) {
      const y0 = onceki[k], y1 = sonraki[k];
      // önü tamamen karanlık: duvarı yalnız yankı gösterir (yarasanın kendi ışığı yok)
      const p = Math.min(1, (o.parlaklik(i, k) + o.parlaklik(i + 1, k)) / 2);
      const b = Math.round(p * BASAMAK);
      if (b === 0) continue;
      dolu.add(b);
      const yon = k === 0 ? -1 : 1;
      KATLAR.forEach(([d], j) => {
        const yol = yollar[j][b];
        yol.moveTo(x0, y0); yol.lineTo(x1, y1); yol.lineTo(x1, y1 + yon * d); yol.lineTo(x0, y0 + yon * d); yol.closePath();
      });
      if (o.yosundaMi(i * ara, k)) {
        // yosun yankıyı yutar: duvar çok soluk; kenarı yeşil ve tüylü (yosun olduğunu yine de seçebilesin diye)
        const yk = yosunKenar[b], orta = (y0 + y1) / 2 - yon * 5 * (1 + Math.sin(i * 1.7));
        yk.moveTo(x0, y0); yk.quadraticCurveTo((x0 + x1) / 2, orta, x1, y1);
      } else {
        kenarlar[b].moveTo(x0, y0); kenarlar[b].lineTo(x1, y1);
      }
    }
    onceki = sonraki;
  }
  c.lineWidth = 2.5;
  c.lineCap = "butt";
  for (const b of dolu) {
    const p = b / BASAMAK;
    KATLAR.forEach(([, a], j) => { c.fillStyle = `rgba(${pal.kaya.join(",")},${a * p})`; c.fill(yollar[j][b]); });
    c.strokeStyle = `rgba(${pal.kenar.join(",")},${p})`;
    c.stroke(kenarlar[b]);
    c.strokeStyle = `rgba(120,190,110,${Math.min(1, p * 2.2)})`;   // yutulan ışık yüzünden soluk: yeşil biraz güçlendirilir
    c.lineWidth = 4;
    c.stroke(yosunKenar[b]);
    c.lineWidth = 2.5;
  }

  // Sarkıt ve dikitler: duvardan uzayan kaya. Kökü duvarın içine gömülür ve genişler, kenarları hafif pürüzlü ve eğridir;
  // duvarın kenar çizgisi sivrinin altında kalır, sivrinin kenar çizgisi duvarınkine bağlanır (ayrı bir üçgen gibi durmaz).
  // Görünürlük duvarın o noktadaki yankı ışığıyla aynıdır.
  for (const sv of o.sivriler) {
    const sx = sv.x - kx;
    if (sx < -sv.taban || sx > W + sv.taban) continue;
    const i = Math.round(sv.x / ara);
    const p = Math.min(1, o.parlaklik(i, sv.ust ? 0 : 1) * 1.1);
    if (p < 0.02) continue;
    const yon = sv.ust ? 1 : -1;                       // kökten uca doğru (tavanda aşağı, tabanda yukarı)
    const kenarY = (x: number) => o.sinir(sv.x + x)[sv.ust ? 0 : 1];
    const tohum = sv.x * 0.0137;
    const ADIM = 10;
    const sol: [number, number][] = [], sag: [number, number][] = [];
    for (let k = 0; k <= ADIM; k++) {
      const t = k / ADIM;                              // 0 kök, 1 uç
      // genişlik: kökte duvara yayılır (x1.5), ortada içe kavisli, uçta sivri
      const gen = (sv.taban / 2) * (Math.pow(1 - t, 0.85) + 0.5 * Math.pow(1 - t, 6));
      const purus = k > 0 && k < ADIM ? Math.sin(tohum * 7 + k * 2.3) * 2.2 + Math.sin(tohum * 3 + k * 5.1) * 1.4 : 0;
      const egri = Math.sin(t * Math.PI) * sv.taban * 0.06 * Math.sin(tohum * 11);   // hafif yana eğilme
      const yL = kenarY(-gen) + yon * (t * sv.boy - (k === 0 ? 8 : 0));
      const yR = kenarY(gen) + yon * (t * sv.boy - (k === 0 ? 8 : 0));
      sol.push([sx - gen + purus + egri, k === ADIM ? kenarY(0) + yon * sv.boy : yL]);
      sag.push([sx + gen - purus * 0.7 + egri, k === ADIM ? kenarY(0) + yon * sv.boy : yR]);
    }
    const yol = new Path2D();
    yol.moveTo(sol[0][0], sol[0][1]);
    for (const [x, y] of sol) yol.lineTo(x, y);
    for (let k = sag.length - 1; k >= 0; k--) yol.lineTo(sag[k][0], sag[k][1]);
    yol.closePath();
    c.fillStyle = pal.arka2;                          // altındaki duvar kenar çizgisini örter
    c.fill(yol);
    const kokY = kenarY(0), ucY = kokY + yon * sv.boy;
    const gr = c.createLinearGradient(sx, kokY, sx, ucY);
    gr.addColorStop(0, `rgba(${pal.kaya.join(",")},${0.62 * p})`);
    gr.addColorStop(1, `rgba(${pal.kaya.join(",")},${0.28 * p})`);
    c.fillStyle = gr;
    c.fill(yol);
    // yalnız yanlar çizilir (kökte duvarın kenar çizgisine bağlanır)
    c.strokeStyle = `rgba(${pal.kenar.join(",")},${p})`;
    c.lineWidth = 2.5;
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(sol[0][0], kenarY(sol[0][0] - sx));            // duvarın kenarından başla
    for (let k = 1; k < sol.length; k++) c.lineTo(sol[k][0], sol[k][1]);
    for (let k = sag.length - 2; k >= 1; k--) c.lineTo(sag[k][0], sag[k][1]);
    c.lineTo(sag[0][0], kenarY(sag[0][0] - sx));
    c.stroke();
  }

  // bölümün çıkışı: duvarlar arasında dikey bir ışık perdesi; o da yalnız yankı değince görünür (önü kör kuralı)
  if (o.bolum && o.cikisIsik > 0.02) {
    const cx = o.bolum.uzunluk - kx;
    if (cx > -40 && cx < W + 40) {
      const [u, a] = o.sinir(o.bolum.uzunluk);
      const p = Math.min(1, o.cikisIsik);
      const g = c.createLinearGradient(cx - 30, 0, cx + 30, 0);
      g.addColorStop(0, "rgba(140,230,190,0)"); g.addColorStop(0.5, `rgba(140,230,190,${0.45 * p})`); g.addColorStop(1, "rgba(140,230,190,0)");
      c.fillStyle = g;
      c.fillRect(cx - 30, u, 60, a - u);
      c.strokeStyle = `rgba(190,255,220,${0.8 * p})`;
      c.lineWidth = 2;
      c.setLineDash([10, 12]);
      c.beginPath(); c.moveTo(cx, u); c.lineTo(cx, a); c.stroke();
      c.setLineDash([]);
    }
  }

  // ölümcül olmayan tehlikeler: yankı değince ve yarasanın ışığına girince görünür
  for (const t of o.tehlikeler) {
    const tx = t.x - kx;
    if (tx < -60 || tx > W + 60) continue;
    const p = Math.min(1, t.isik);
    if (p < 0.03) continue;
    if (t.tur === "ag") {
      // örümcek ağı: 8 kol ve 3 halka, tavana tutunan ince bir iple
      const R = AYAR.agYaricap;
      c.strokeStyle = `rgba(232,228,242,${0.75 * p})`;
      c.lineWidth = 1.4;
      c.beginPath();
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; c.moveTo(tx, t.y); c.lineTo(tx + Math.cos(a) * R, t.y + Math.sin(a) * R); }
      for (const h of [0.35, 0.65, 0.95]) {
        for (let k = 0; k <= 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; const px = tx + Math.cos(a) * R * h, py = t.y + Math.sin(a) * R * h; if (k === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      }
      const [u] = o.sinir(t.x);
      c.moveTo(tx, t.y - R); c.lineTo(tx, u);
      c.stroke();
    } else {
      // su damlası: ucu yukarı bakan damla, üstünde parıltı
      const r = AYAR.damlaYaricap;
      c.fillStyle = `rgba(140,200,255,${0.85 * p})`;
      c.beginPath();
      c.moveTo(tx, t.y - r * 2.2);
      c.quadraticCurveTo(tx + r * 1.1, t.y - r * 0.2, tx, t.y + r);
      c.quadraticCurveTo(tx - r * 1.1, t.y - r * 0.2, tx, t.y - r * 2.2);
      c.fill();
      c.fillStyle = `rgba(255,255,255,${0.8 * p})`;
      c.beginPath(); c.arc(tx - r * 0.3, t.y - r * 0.2, r * 0.25, 0, Math.PI * 2); c.fill();
    }
  }

  // yarasa sürüleri: küçük yarasalardan bir bulut; yalnız yankı değince görünür, sonik dalgayla dağılınca dört yana uçar
  for (const s of o.suruler) {
    const sx = s.x - kx;
    if (sx < -200 || sx > W + 200) continue;
    const p = Math.min(1, s.isik) * (s.dagildi ? Math.max(0, 1 - s.dagilmaT / 1.6) : 1);
    if (p < 0.03) continue;
    const alevli = o.harita === "ates";
    c.fillStyle = alevli ? `rgba(60,18,6,${0.9 * p})` : `rgba(26,20,38,${0.9 * p})`;
    c.strokeStyle = alevli ? `rgba(255,150,60,${0.85 * p})` : `rgba(201,184,255,${0.75 * p})`;
    c.lineWidth = 1.3;
    for (let k = 0; k < (alevli ? 22 : 16); k++) {
      // her küçük yarasanın sabit bir yeri ve kanat ritmi (sürünün tohumundan)
      const a = ((s.tohum * 0.37 + k * 2.399) % (Math.PI * 2)), d = o.suruYaricapi * (0.25 + 0.75 * (((s.tohum >> (k % 12)) & 7) / 7));
      const sal = Math.sin(o.t * 3 + k) * 8;
      const dag = s.dagildi ? s.dagilmaT * 320 : 0;
      const bx = sx + Math.cos(a) * (d + dag) + sal, by = s.y + Math.sin(a) * (d + dag) * 0.8 + Math.cos(o.t * 2.5 + k) * 6;
      const kn = Math.sin(o.t * 22 + k * 1.7), r = 6.5;
      c.beginPath();
      c.moveTo(bx - r * 1.6, by - r * 0.9 * kn); c.lineTo(bx - r * 0.4, by); c.lineTo(bx, by - r * 0.35);
      c.lineTo(bx + r * 0.4, by); c.lineTo(bx + r * 1.6, by - r * 0.9 * kn); c.lineTo(bx + r * 0.5, by + r * 0.4); c.lineTo(bx - r * 0.5, by + r * 0.4);
      c.closePath(); c.fill(); c.stroke();
    }
  }

  // portallar: yankı değince görünen girdap; rengi gideceği haritanın (buz mavi, çıkış mor)
  for (const pt of o.portallar) {
    const px = pt.x - kx;
    if (px < -100 || px > W + 100) continue;
    const p = Math.min(1, pt.isik);
    if (p < 0.03) continue;
    const renk = PORTAL_RENGI[pt.hedef] || "201,184,255";
    const R = AYAR.portalYaricap;
    portalGirdap(c, px, pt.y, R, renk, o.t, p);
    c.fillStyle = `rgba(${renk},${0.9 * p})`;
    c.textAlign = "center";
    sigdir(c, pt.hedef === "standart" ? "Çıkış" : HARITA_ADLARI[pt.hedef].split(" ")[0], px, pt.y - R - 12, 20, 600, 160);
  }

  // ateş püskürmeleri: uyarıda duvarda titreşen kor, alevde duvardan uzanan alev sütunu (alev kendi ışığını verir)
  for (const pu of o.puskurmeler) {
    const fx = pu.x - kx;
    if (fx < -60 || fx > W + 60) continue;
    const ev = puskurmeEvresi(pu), [u, a] = o.sinir(pu.x), duvarY = pu.ust ? u : a, yon = pu.ust ? 1 : -1;
    if (ev.evre === "uyari") {
      const tit = 0.35 + 0.65 * Math.abs(Math.sin(o.t * 22)) * ev.oran;
      const gr = c.createRadialGradient(fx, duvarY, 2, fx, duvarY, 46);
      gr.addColorStop(0, `rgba(255,190,90,${0.9 * tit})`); gr.addColorStop(1, "rgba(255,90,30,0)");
      c.fillStyle = gr; c.beginPath(); c.arc(fx, duvarY, 46, 0, Math.PI * 2); c.fill();
    } else if (ev.evre === "alev") {
      const boy = (a - u) * AYAR.atesBoy * Math.min(1, ev.oran * 4), gen = AYAR.atesGenislik;
      const gr = c.createLinearGradient(fx, duvarY, fx, duvarY + yon * boy);
      gr.addColorStop(0, "rgba(255,240,180,0.95)"); gr.addColorStop(0.5, "rgba(255,140,40,0.85)"); gr.addColorStop(1, "rgba(200,40,10,0)");
      c.fillStyle = gr;
      c.beginPath(); c.moveTo(fx - gen / 2, duvarY);
      for (let k = 0; k <= 6; k++) { const yy = duvarY + yon * boy * (k / 6); c.lineTo(fx - gen / 2 * (1 - k / 7) + Math.sin(o.t * 30 + k) * 5, yy); }
      for (let k = 6; k >= 0; k--) { const yy = duvarY + yon * boy * (k / 6); c.lineTo(fx + gen / 2 * (1 - k / 7) + Math.sin(o.t * 27 + k * 2) * 5, yy); }
      c.closePath(); c.fill();
    }
  }
  // kum hortumları: dönen toz halkaları (yalnız yankıyla görünür)
  for (const ho of o.hortumlar) {
    const hx = ho.x - kx, p = Math.min(1, ho.isik);
    if (hx < -100 || hx > W + 100 || p < 0.03) continue;
    const R = AYAR.hortumYaricap;
    c.lineWidth = 2.2;
    for (let k = 0; k < 6; k++) {
      const yy = ho.y - R + (k / 5) * R * 2, gen = R * (0.35 + 0.65 * (k / 5));
      c.strokeStyle = `rgba(230,190,120,${(0.35 + 0.1 * k) * p})`;
      c.beginPath(); c.ellipse(hx + Math.sin(ho.faz * 3 + k) * 8, yy, gen, gen * 0.22, 0, ho.faz * 6 + k, ho.faz * 6 + k + Math.PI * 1.5); c.stroke();
    }
  }
  // şimşek: uyarıda tavan ve tabanda ışıltı, çakmada zikzak ışık
  for (const sm of o.simsekler) {
    const sx = sm.x - kx, [u, a] = o.sinir(sm.x);
    if (sm.uyari > 0) {
      const tit = 0.4 + 0.6 * Math.abs(Math.sin(o.t * 40));
      for (const yy of [u, a]) {
        const gr = c.createRadialGradient(sx, yy, 1, sx, yy, 30);
        gr.addColorStop(0, `rgba(255,250,200,${tit})`); gr.addColorStop(1, "rgba(255,240,140,0)");
        c.fillStyle = gr; c.beginPath(); c.arc(sx, yy, 30, 0, Math.PI * 2); c.fill();
      }
    } else {
      c.strokeStyle = `rgba(255,252,220,${Math.min(1, sm.cakma * 6)})`; c.lineWidth = 4;
      c.beginPath(); c.moveTo(sx, u);
      for (let k = 1; k <= 8; k++) c.lineTo(sx + ((k * 37) % 7 - 3) * 6, u + (a - u) * (k / 8));
      c.stroke();
    }
  }

  // yankı dalgaları: ince halkalar
  for (const d of o.dalgalar) {
    const a = (1 - d.r / d.menzil) * (d.buyuk ? 0.55 : 0.35);
    c.strokeStyle = `rgba(${d.buyuk ? RENK.buyukDalga : RENK.dalga},${a})`;
    c.lineWidth = d.buyuk ? 4 : 2.5;
    c.beginPath();
    c.arc(d.x - kx, d.y, d.r, 0, Math.PI * 2);
    c.stroke();
  }

  // yarasa nişanları (yalnız yankı değince görünür; hafifçe parıldar)
  const nr = nisanSimgesi();
  for (const n of o.nisanlar) {
    const nx = n.x - kx;
    if (nx < -80 || nx > W + 80 || n.isik < 0.03) continue;
    const boy = NISAN_OLCEK * (1 + 0.06 * Math.sin(n.faz * 5));
    c.globalAlpha = Math.min(1, n.isik * 1.2);
    c.drawImage(nr, nx - 60 * boy, n.y - 40 * boy, 120 * boy, 80 * boy);
  }
  c.globalAlpha = 1;

  // ateş böcekleri
  const resim = bocekIsigi();
  for (const b of o.bocekler) {
    const bx = b.x - kx;
    if (bx < -60 || bx > W + 60) continue;
    if (b.isik < 0.03) continue;   // ateş böceği de yalnız yankı değince görünür
    const titreme = 0.75 + 0.25 * Math.sin(b.faz * 9);
    const boy = 62 * titreme;
    c.globalAlpha = titreme * Math.min(1, b.isik);
    c.drawImage(resim, bx - boy / 2, b.y - boy / 2, boy, boy);
  }
  c.globalAlpha = 1;

  // rüzgâr: ekranı geçen çizgiler (uyarıda soluk, eserken belirgin); yönü akışla belli
  if (o.ruzgar) {
    const r = o.ruzgar, guc = r.uyari > 0 ? 0.25 : 0.4 + 0.5 * r.guc;
    c.strokeStyle = `rgba(200,245,230,${guc * 0.6})`; c.lineWidth = 1.6;
    for (let k = 0; k < 14; k++) {
      const yy = (k * 137) % H, hizP = 900 * (r.yon > 0 ? 1 : -1);
      const xx = ((((k * 251 + o.t * hizP) % (W + 200)) + W + 200) % (W + 200)) - 100;
      c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx - 60 * r.yon, yy + Math.sin(o.t * 3 + k) * 4); c.stroke();
    }
  }
  if (o.flas > 0) { c.fillStyle = `rgba(255,252,230,${o.flas * 0.35})`; c.fillRect(0, 0, W, H); }

  // yarasanın çevresinde yalnız çok küçük, soluk bir hale (yarasayı seçebilmek için; hiçbir şeyi aydınlatmaz)
  const haleR = 46;
  const hale = c.createRadialGradient(yx, o.y, 0, yx, o.y, haleR);
  hale.addColorStop(0, "rgba(160,140,220,0.12)");
  hale.addColorStop(1, "rgba(160,140,220,0)");
  c.fillStyle = hale;
  c.fillRect(yx - haleR, o.y - haleR, haleR * 2, haleR * 2);
  const kanat = o.kanatT < 0.22 ? Math.cos((o.kanatT / 0.22) * Math.PI) : 0.25 * Math.sin(o.t * 7) - 0.2;
  // sürüdeyken yarasa sallanır
  const zorEtki = Math.max(o.etkiler.suru, o.etkiler.simsek, o.etkiler.kum);
  const sallanma = zorEtki > 0 ? Math.sin(o.t * 18) * 0.35 * Math.min(1, zorEtki) : 0;
  const egim = Math.max(-0.5, Math.min(0.6, o.vy / 1600)) + sallanma;
  yarasaCiz(c, yx, o.y, AYAR.yarasaYaricap * 1.25, kanat, egim);
  if (o.kalkan > 0) {   // element haritalarında sonik dalganın açtığı ışık kalkanı (bitmeye yakın yanıp söner)
    const sonu = o.kalkan < 0.8 ? 0.5 + 0.5 * Math.sin(o.t * 30) : 1;
    c.strokeStyle = `rgba(190,235,255,${0.75 * sonu})`; c.lineWidth = 3;
    c.beginPath(); c.arc(yx, o.y, 40 + Math.sin(o.t * 6) * 2, 0, Math.PI * 2); c.stroke();
    c.fillStyle = `rgba(150,220,255,${0.1 * sonu})`; c.fill();
  }
  if (o.etkiler.ag > 0) {   // kanatlara yapışmış ağ telleri
    c.strokeStyle = `rgba(232,228,242,${Math.min(1, o.etkiler.ag) * 0.8})`;
    c.lineWidth = 1.2;
    c.beginPath();
    for (const [a, b] of [[-28, -6], [-10, 8], [6, -10], [22, 6], [-20, 10]]) { c.moveTo(yx + a, o.y - 12); c.lineTo(yx + b, o.y + 10); }
    c.stroke();
  }
  if (o.etkiler.islak > 0) {   // kanatlardan süzülen damlacıklar
    c.fillStyle = `rgba(140,200,255,${Math.min(1, o.etkiler.islak) * 0.8})`;
    for (let k = 0; k < 3; k++) {
      const dy = ((o.t * 90 + k * 13) % 30);
      c.beginPath(); c.arc(yx - 18 + k * 18, o.y + 14 + dy, 2.2, 0, Math.PI * 2); c.fill();
    }
  }
  for (const yz of o.yazilar) {
    c.globalAlpha = Math.min(1, yz.omur * 2);
    c.fillStyle = yz.renk;
    c.font = "600 30px system-ui, sans-serif";
    c.textAlign = "left";
    // yazı yarasanın yanında başlar, ekranın içinde kalır (dar telefonda sola taşmasın)
    c.fillText(yz.metin, Math.max(12, Math.min(yz.x - kx, W - c.measureText(yz.metin).width - 12)), yz.y);
  }
  c.globalAlpha = 1;
  c.textAlign = "center";

  // ---------------------------------------------------------------- arayüz
  c.textAlign = "center";
  c.textBaseline = "middle";
  if (o.durum === "oyun" && o.duraklatildi) {
    c.fillStyle = "rgba(7,6,12,0.6)";
    c.fillRect(0, 0, W, H);
    c.fillStyle = RENK.yazi;
    sigdir(c, "Duraklatıldı", W / 2, H * 0.3, 64, 700, W - 40);
    c.fillStyle = RENK.soluk;
    sigdir(c, `Skor: ${o.skor}`, W / 2, H * 0.38, 32, 500, W - 40);
    c.fillStyle = `rgba(236,232,247,${0.55 + 0.45 * Math.sin(performance.now() / 333)})`;
    sigdir(c, "Devam etmek için dokun", W / 2, H * 0.48, 36, 600, W - 40);
  } else if (o.durum === "oyun" && o.geriSayim > 0) {
    // başlangıç geri sayımı: 3-2-1, her sayı büyükten küçülerek belirir
    const sayi = Math.ceil(o.geriSayim), kesir = o.geriSayim - Math.floor(o.geriSayim) || 1;
    c.fillStyle = "rgba(7,6,12,0.35)";
    c.fillRect(0, 0, W, H);
    c.globalAlpha = Math.min(1, kesir * 1.6);
    c.fillStyle = RENK.yazi;
    sigdir(c, String(sayi), W / 2, H * 0.36, 150 + 70 * kesir, 800, W - 40);
    c.globalAlpha = 1;
    c.fillStyle = RENK.soluk;
    sigdir(c, "Hazır ol…", W / 2, H * 0.64, 34, 600, W - 40);
  } else if (o.durum === "oyun") {
    c.fillStyle = RENK.yazi;
    sigdir(c, String(o.skor), W / 2, 90, 64, 600, W - 40);
    if (o.harita !== "standart") {   // element haritası: adı ve puan çarpanı
      c.fillStyle = HARITA_RENGI[o.harita];
      sigdir(c, `${HARITA_ADLARI[o.harita]} · puan ×${String(puanCarpani(o.harita)).replace(".", ",")}`, W / 2, 128, 24, 600, W - 40);
    }
    if (o.bolum) {
      // bölümde: adı ve ne kadar yol kaldığı (üstte ince çubuk)
      const pw = Math.min(300, W * 0.6), px = (W - pw) / 2;
      c.fillStyle = "rgba(255,255,255,0.12)";
      c.fillRect(px, 140, pw, 6);
      c.fillStyle = "rgba(140,230,190,0.8)";
      c.fillRect(px, 140, pw * o.bolumIlerleme, 6);
      c.fillStyle = RENK.soluk;
      sigdir(c, o.bolum.ad, W / 2, 168, 22, 500, W - 40);
    }
    // sonik dalga (büyük yankı) enerjisi: altta ince çubuk; ateş böcekleriyle dolar
    const bw = Math.min(260, W * 0.5), bx = (W - bw) / 2, by = H - 60;
    c.fillStyle = "rgba(255,255,255,0.12)";
    c.fillRect(bx, by, bw, 10);
    c.fillStyle = o.enerji >= 1 ? "rgba(150,220,255,0.95)" : "rgba(150,220,255,0.45)";
    c.fillRect(bx, by, bw * o.enerji, 10);
    c.fillStyle = RENK.soluk;
    sigdir(c, o.enerji >= 1 ? (o.harita === "standart" ? "Sonik dalga hazır: basılı tut" : "Sonik dalga + kalkan hazır: basılı tut")
      : o.harita === "standart" ? `Sonik dalga: ${sonikKalanBocek(o.enerji)} ateş böceği daha` : "Sonik dalga kendiliğinden doluyor", W / 2, by + 34, 22, 500, W - 40);
    const etki = [o.etkiler.ag > 0 ? `Ağ: kanat zayıf ${o.etkiler.ag.toFixed(1)} sn` : "", o.etkiler.islak > 0 ? `Islak: ağır ${o.etkiler.islak.toFixed(1)} sn` : "", o.etkiler.suru > 0 ? `Sürü: kontrol zor ${o.etkiler.suru.toFixed(1)} sn` : "",
      o.etkiler.simsek > 0 ? `Şimşek: kontrol zor ${o.etkiler.simsek.toFixed(1)} sn` : "", o.etkiler.kum > 0 ? "Kum hortumu: geri savruluyorsun" : "",
      o.ruzgar ? (o.ruzgar.uyari > 0 ? (o.ruzgar.yon > 0 ? "Arkadan rüzgâr geliyor" : "Önden rüzgâr geliyor") : (o.ruzgar.yon > 0 ? "Arkadan rüzgâr: hızlanıyorsun" : "Önden rüzgâr: geri itiliyorsun")) : ""].filter(Boolean).join("  ·  ");
    if (etki) { c.fillStyle = "#c9e4ff"; sigdir(c, etki, W / 2, by - 26, 22, 600, W - 40); }
    // ilk oyunda öğretici ipucu (yarı saydam kutu; oyunu kapatmaz)
    const og = enIyi.ogretici;
    if (og && og.adim < OGRETICI_METNI.length && !og.gizli) {
      const kw = Math.min(W - 40, 560), kx = (W - kw) / 2, ky = H * 0.66;
      c.fillStyle = "rgba(20,16,32,0.78)";
      c.strokeStyle = "rgba(200,185,255,0.45)";
      c.lineWidth = 2;
      c.beginPath(); c.roundRect(kx, ky, kw, 104, 18); c.fill(); c.stroke();
      c.fillStyle = "#b7aed0";
      sigdir(c, `${og.adim + 1} / 3`, W / 2, ky + 22, 18, 600, kw - 20);
      c.fillStyle = `rgba(236,232,247,${0.75 + 0.25 * Math.sin(o.t * 4)})`;
      sigdir(c, OGRETICI_METNI[og.adim] + (og.adim === 0 ? ` (${og.sayac}/3)` : ""), W / 2, ky + 54, 30, 700, kw - 24);
      c.fillStyle = "#b7aed0";
      sigdir(c, OGRETICI_ALT[og.adim], W / 2, ky + 86, 20, 500, kw - 24);
    }
  } else if (o.durum === "menu") {
    c.fillStyle = "rgba(7,6,12,0.45)";   // yazılar duvarların önünde okunsun
    c.fillRect(0, 0, W, H);
    c.fillStyle = RENK.yazi;
    sigdir(c, "Yankı", W / 2, H * 0.24, 120, 700, W - 40);
    c.fillStyle = RENK.soluk;
    const satirlar = ["Dokun: kanat çırp, yankı gönder", "Basılı tut: sonik dalga", "Ateş böcekleri sonik dalgayı doldurur"];
    satirlar.forEach((s, i) => sigdir(c, s, W / 2, H * 0.73 + i * 40, 28, 500, W - 40));
    c.fillStyle = `rgba(236,232,247,${0.55 + 0.45 * Math.sin(o.t * 3)})`;
    sigdir(c, "Ya da ekrana dokun: sonsuz mağara", W / 2, H * 0.9, 30, 600, W - 40);
    if (o.rekor > 0) { c.fillStyle = RENK.soluk; sigdir(c, `En iyi: ${o.rekor}`, W / 2, H * 0.33, 26, 500, W - 40); }
  } else if (o.durum === "tamam" && o.bolum) {
    c.fillStyle = "rgba(7,6,12,0.55)";
    c.fillRect(0, 0, W, H);
    c.fillStyle = "#a6f0cf";
    sigdir(c, "Bölüm bitti!", W / 2, H * 0.24, 64, 700, W - 40);
    c.fillStyle = RENK.yazi;
    sigdir(c, o.bolum.ad, W / 2, H * 0.32, 34, 600, W - 40);
    sigdir(c, `${o.sure.toFixed(1)} sn`, W / 2, H * 0.44, 110, 700, W - 40);
    c.fillStyle = RENK.soluk;
    sigdir(c, `Ateş böceği: ${Math.round(o.bonus / AYAR.bocekPuani)} / ${o.bolum.bocekler.length}   ·   Puan: ${o.skor}`, W / 2, H * 0.53, 28, 500, W - 40);
    c.fillStyle = enIyi.bolumYeniEnIyi ? "#ffd86b" : RENK.soluk;
    sigdir(c, enIyi.bolumYeniEnIyi ? "En iyi süre!" : `En iyi: ${enIyi.bolumEnIyi.toFixed(1)} sn`, W / 2, H * 0.6, 30, 600, W - 40);
  } else {
    c.fillStyle = "rgba(7,6,12,0.55)";
    c.fillRect(0, 0, W, H);
    c.fillStyle = RENK.yazi;
    sigdir(c, o.carpmaNedeni, W / 2, H * 0.3, 44, 600, W - 40);
    sigdir(c, String(o.skor), W / 2, H * 0.43, 130, 700, W - 40);
    c.font = "500 30px system-ui, sans-serif";
    c.fillStyle = enIyi.yeniRekor ? "#ffd86b" : RENK.soluk;
    if (o.bolum) c.fillText(`${o.bolum.ad}: yolun %${Math.round(o.bolumIlerleme * 100)}'i`, W / 2, H * 0.52);
    else c.fillText(enIyi.yeniRekor ? "Yeni rekor!" : `En iyi: ${o.rekor}`, W / 2, H * 0.52);
    if (!o.bolum && o.nisan > 0 && !o.canlanabilir) {   // nişan var ama yetmiyor
      c.fillStyle = "#d9b56a";
      sigdir(c, `Canlanmak için ${o.canlanmaBedeli} yarasa nişanı gerekli (sende ${o.nisan})`, W / 2, H * 0.58, 24, 500, W - 40);
    }
    if (o.bitisT >= AYAR.yenidenBaslamaBeklemesi) {
      c.fillStyle = `rgba(236,232,247,${0.55 + 0.45 * Math.sin(o.t * 3)})`;
      sigdir(c, o.canlanabilir ? "Canlan ya da yeniden başla" : "Yeniden başlamak için dokun", W / 2, H * 0.66, 34, 600, W - 40);
    }
  }
  // biriken yarasa nişanı: üstte ortada simge ve sayı (her ekranda)
  if (!(o.durum === "oyun" && o.duraklatildi)) {
    const ny = 34;
    const yazi = String(o.nisan);
    c.font = "700 30px system-ui, sans-serif";
    const gw = 54 + 8 + c.measureText(yazi).width;
    const sx = W / 2 - gw / 2;
    c.drawImage(nisanSimgesi(), sx - 3, ny - 24, 60, 40);
    c.fillStyle = "#ffd98a";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText(yazi, sx + 62, ny + 1);
    c.textAlign = "center";
  }
  c.restore();
}

// ---------------------------------------------------------------- giriş tanıtımı: her sayfanın küçük canlı çizimi
/** Tanıtım sayfasının çizimi (w×h tuval, t saniye). Nesneler oyundakine benzer biçim ve renklerde; sahne sade tutulur. */
export function tanitimCizimi(c: CanvasRenderingContext2D, w: number, h: number, tur: string, t: number) {
  c.save();
  c.fillStyle = RENK.arka2;
  c.fillRect(0, 0, w, h);
  c.textAlign = "center";
  const ust = (x: number) => h * 0.16 + Math.sin(x * 0.035 + 1) * 7, alt = (x: number) => h * 0.84 + Math.sin(x * 0.03) * 7;
  /** Duvar çizgisi: `isik(x)` 0–1 parlaklık; yosunlu kısım yeşil. */
  const duvar = (isik: (x: number) => number, yosun?: (x: number) => boolean) => {
    for (let x = 0; x < w; x += 6) {
      for (const [f, yon] of [[ust, -1], [alt, 1]] as const) {
        const ys = yosun?.(x) && yon < 0;
        const p = Math.min(1, isik(x)) * (ys ? 0.25 : 1);
        if (p < 0.03) continue;
        c.strokeStyle = ys ? `rgba(120,200,110,${0.55 + 0.3 * Math.sin(x)})` : `rgba(${RENK.kenar.join(",")},${p})`;
        c.lineWidth = ys ? 3 : 2;
        c.beginPath(); c.moveTo(x, f(x)); c.lineTo(x + 6, f(x + 6)); c.stroke();
        c.fillStyle = `rgba(${RENK.kaya.join(",")},${p * 0.35})`;
        c.beginPath(); c.moveTo(x, f(x)); c.lineTo(x + 6, f(x + 6)); c.lineTo(x + 6, yon < 0 ? 0 : h); c.lineTo(x, yon < 0 ? 0 : h); c.fill();
      }
    }
  };
  const yx = w * 0.24, yy = h / 2 + Math.sin(t * 2.4) * 6;
  const kanat = Math.cos(t * 7);
  const halka = (r: number, renk: string, a: number, kal: number) => {
    c.strokeStyle = `rgba(${renk},${a})`; c.lineWidth = kal;
    c.beginPath(); c.arc(yx, yy, r, 0, Math.PI * 2); c.stroke();
  };
  const sabitIsik = (x: number) => 0.55 + 0.25 * Math.sin(x * 0.02 + t);
  switch (tur) {
    case "yanki": {
      const r = ((t % 1.6) / 1.6) * w * 0.7;
      duvar(x => Math.max(0, 1 - Math.abs(Math.hypot(x - yx, h * 0.34) - r) / 60) + Math.max(0, 0.6 - Math.max(0, r - Math.hypot(x - yx, h * 0.34)) / 220));
      halka(r, RENK.dalga, 0.5 * (1 - r / (w * 0.7)), 2.5);
      break;
    }
    case "sonik": {
      const r = ((t % 2.2) / 2.2) * w * 1.4;
      duvar(x => (Math.hypot(x - yx, h * 0.34) < r ? 1 : 0));
      halka(r, RENK.buyukDalga, 0.6 * (1 - r / (w * 1.4)), 4);
      break;
    }
    case "nisan": {
      duvar(() => 0.35);
      const nx = w * 0.6, ny = h / 2 + Math.sin(t * 1.6) * 10, k = NISAN_OLCEK * (1 + 0.06 * Math.sin(t * 5));
      c.drawImage(nisanSimgesi(), nx - 60 * k, ny - 40 * k, 120 * k, 80 * k);
      c.fillStyle = `rgba(255,217,138,${0.6 + 0.4 * Math.sin(t * 3)})`;
      sigdir(c, "+1", nx + 44, ny - 22, 22, 700, 80);
      break;
    }
    case "bocek": {
      duvar(() => 0.35);
      const bx = w * 0.62, by = h / 2 + Math.sin(t * 2.2) * 12, boy = 70 * (0.8 + 0.2 * Math.sin(t * 9));
      c.globalAlpha = 0.9; c.drawImage(bocekIsigi(), bx - boy / 2, by - boy / 2, boy, boy); c.globalAlpha = 1;
      c.fillStyle = `rgba(216,255,122,${0.5 + 0.5 * Math.sin(t * 3)})`;
      sigdir(c, `+${AYAR.bocekPuani}`, bx + 34, by - 26, 22, 700, 80);
      break;
    }
    case "sivri": {
      duvar(sabitIsik);
      c.fillStyle = `rgba(${RENK.kaya.join(",")},0.8)`; c.strokeStyle = `rgba(${RENK.kenar.join(",")},0.9)`; c.lineWidth = 1.6;
      for (const [x, yukari, boy] of [[w * 0.55, true, h * 0.3], [w * 0.78, false, h * 0.28]] as const) {
        const y0 = yukari ? ust(x) - 2 : alt(x) + 2, uc = yukari ? y0 + boy : y0 - boy;
        c.beginPath(); c.moveTo(x - 18, y0); c.lineTo(x + 18, y0); c.lineTo(x + 3, (y0 + uc) / 2); c.lineTo(x, uc); c.lineTo(x - 4, (y0 + uc) / 2); c.closePath(); c.fill(); c.stroke();
      }
      break;
    }
    case "ag": {
      duvar(() => 0.3);
      const ax = w * 0.62, ay = h / 2, R = 34;
      c.strokeStyle = "rgba(232,228,242,0.8)"; c.lineWidth = 1.3; c.beginPath();
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; c.moveTo(ax, ay); c.lineTo(ax + Math.cos(a) * R, ay + Math.sin(a) * R); }
      for (const hh of [0.35, 0.65, 0.95]) for (let k = 0; k <= 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; const px = ax + Math.cos(a) * R * hh, py = ay + Math.sin(a) * R * hh; if (k === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.moveTo(ax, ay - R); c.lineTo(ax, ust(ax)); c.stroke();
      break;
    }
    case "damla": {
      duvar(() => 0.3);
      const dx = w * 0.6, faz = t % 1.8, dy = ust(dx) + 12 + (faz > 0.6 ? (faz - 0.6) ** 2 * 260 : 0), r = 8;
      c.fillStyle = "rgba(140,200,255,0.9)";
      c.beginPath(); c.moveTo(dx, dy - r * 2.2); c.quadraticCurveTo(dx + r * 1.1, dy - r * 0.2, dx, dy + r); c.quadraticCurveTo(dx - r * 1.1, dy - r * 0.2, dx, dy - r * 2.2); c.fill();
      break;
    }
    case "yosun": duvar(() => 0.85, x => x > w * 0.38 && x < w * 0.85); break;
    case "suru": {
      duvar(() => 0.3);
      const sx = w * 0.95 - ((t * 60) % (w * 0.7)), sy = h / 2;
      c.fillStyle = "rgba(26,20,38,0.9)"; c.strokeStyle = "rgba(201,184,255,0.8)"; c.lineWidth = 1.1;
      for (let k = 0; k < 12; k++) {
        const a = k * 2.399, d = 10 + (k * 7) % 30, bx = sx + Math.cos(a) * d, by = sy + Math.sin(a) * d * 0.8 + Math.sin(t * 3 + k) * 4;
        const kn = Math.sin(t * 22 + k * 1.7), r = 5;
        c.beginPath(); c.moveTo(bx - r * 1.6, by - r * 0.9 * kn); c.lineTo(bx - r * 0.4, by); c.lineTo(bx, by - r * 0.35);
        c.lineTo(bx + r * 0.4, by); c.lineTo(bx + r * 1.6, by - r * 0.9 * kn); c.lineTo(bx + r * 0.5, by + r * 0.4); c.lineTo(bx - r * 0.5, by + r * 0.4); c.closePath(); c.fill(); c.stroke();
      }
      break;
    }
    case "portal": {
      duvar(() => 0.35);
      const px = w * 0.68, py = h / 2, R = 34;
      portalGirdap(c, px, py, R, PORTAL_RENGI.buz, t, 1);
      c.fillStyle = "rgba(150,220,255,0.9)"; sigdir(c, "Buz", px, py - R - 8, 15, 600, 80);
      break;
    }
    case "buz": {
      c.fillStyle = "#0b1824"; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 6) for (const [f, yon] of [[ust, -1], [alt, 1]] as const) {
        c.strokeStyle = "rgba(190,235,255,0.75)"; c.lineWidth = 2;
        c.beginPath(); c.moveTo(x, f(x)); c.lineTo(x + 6, f(x + 6)); c.stroke();
        c.fillStyle = "rgba(110,150,185,0.3)"; c.beginPath(); c.moveTo(x, f(x)); c.lineTo(x + 6, f(x + 6)); c.lineTo(x + 6, yon < 0 ? 0 : h); c.lineTo(x, yon < 0 ? 0 : h); c.fill();
      }
      c.fillStyle = "rgba(220,245,255,0.8)";   // yavaş düşen kar taneleri
      for (let k = 0; k < 14; k++) { const x = (k * 53 + t * 8) % w, y = (k * 29 + t * 14) % h; c.beginPath(); c.arc(x, y, 1.5, 0, Math.PI * 2); c.fill(); }
      break;
    }
    case "ates": {
      c.fillStyle = "#1d0a05"; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 6) for (const f of [ust, alt]) { c.strokeStyle = "rgba(255,170,90,0.7)"; c.lineWidth = 2; c.beginPath(); c.moveTo(x, f(x)); c.lineTo(x + 6, f(x + 6)); c.stroke(); }
      const faz = t % 2.4, fx = w * 0.62, ay = alt(fx);
      if (faz < 1) { const tit = 0.4 + 0.6 * Math.abs(Math.sin(t * 22)); const gr = c.createRadialGradient(fx, ay, 2, fx, ay, 30); gr.addColorStop(0, `rgba(255,190,90,${tit})`); gr.addColorStop(1, "rgba(255,90,30,0)"); c.fillStyle = gr; c.beginPath(); c.arc(fx, ay, 30, 0, Math.PI * 2); c.fill(); }
      else if (faz < 1.8) { const boy = h * 0.4 * Math.min(1, (faz - 1) * 5); const gr = c.createLinearGradient(fx, ay, fx, ay - boy); gr.addColorStop(0, "rgba(255,240,180,0.95)"); gr.addColorStop(1, "rgba(200,40,10,0)"); c.fillStyle = gr; c.beginPath(); c.moveTo(fx - 14, ay); c.quadraticCurveTo(fx + Math.sin(t * 30) * 6, ay - boy * 1.2, fx + 14, ay); c.fill(); }
      break;
    }
    case "ruzgar": {
      duvar(() => 0.4);
      c.strokeStyle = "rgba(200,245,230,0.6)"; c.lineWidth = 1.5;
      for (let k = 0; k < 9; k++) { const yy = 30 + (k * 23) % (h - 60), xx = w - ((k * 61 + t * 260) % (w + 80)); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 40, yy); c.stroke(); }
      break;
    }
    case "simsek": {
      c.fillStyle = "#120c24"; c.fillRect(0, 0, w, h);
      const faz = t % 2, sx = w * 0.62;
      if (faz > 1.2 && faz < 1.4) { c.fillStyle = "rgba(255,252,230,0.25)"; c.fillRect(0, 0, w, h); }
      duvar(() => (faz > 1.2 && faz < 1.6 ? 0.9 : 0.25));
      if (faz < 1.2) for (const yy of [ust(sx), alt(sx)]) { const tit = 0.4 + 0.6 * Math.abs(Math.sin(t * 40)); const gr = c.createRadialGradient(sx, yy, 1, sx, yy, 20); gr.addColorStop(0, `rgba(255,250,200,${tit})`); gr.addColorStop(1, "rgba(255,240,140,0)"); c.fillStyle = gr; c.beginPath(); c.arc(sx, yy, 20, 0, Math.PI * 2); c.fill(); }
      else if (faz < 1.4) { c.strokeStyle = "rgba(255,252,220,0.95)"; c.lineWidth = 3; c.beginPath(); c.moveTo(sx, ust(sx)); for (let k = 1; k <= 6; k++) c.lineTo(sx + ((k * 37) % 7 - 3) * 5, ust(sx) + (alt(sx) - ust(sx)) * k / 6); c.stroke(); }
      break;
    }
    case "toprak": {
      c.fillStyle = "#1c140a"; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 6) for (const f of [ust, alt]) { c.strokeStyle = "rgba(240,205,150,0.6)"; c.lineWidth = 2; c.beginPath(); c.moveTo(x, f(x)); c.lineTo(x + 6, f(x + 6)); c.stroke(); }
      const hx = w * 0.95 - ((t * 50) % (w * 0.6)), hy = h / 2 + Math.sin(t) * 12, R = 30;
      for (let k = 0; k < 6; k++) { const yy = hy - R + (k / 5) * R * 2, gen = R * (0.35 + 0.65 * k / 5); c.strokeStyle = `rgba(230,190,120,${0.4 + 0.1 * k})`; c.lineWidth = 2; c.beginPath(); c.ellipse(hx + Math.sin(t * 3 + k) * 4, yy, gen, gen * 0.22, 0, t * 6 + k, t * 6 + k + Math.PI * 1.5); c.stroke(); }
      break;
    }
    case "tek_etki": {
      duvar(() => 0.3);
      c.fillStyle = RENK.soluk; c.strokeStyle = RENK.soluk; c.lineWidth = 1.5;
      c.setLineDash([5, 6]); c.beginPath(); c.moveTo(w * 0.45, h * 0.66); c.lineTo(w * 0.85, h * 0.66); c.stroke(); c.setLineDash([]);
      sigdir(c, "~3 sn yol", w * 0.65, h * 0.78, 15, 500, w * 0.4);
      c.strokeStyle = "rgba(232,228,242,0.8)"; c.beginPath(); c.arc(w * 0.45, h * 0.45, 16, 0, Math.PI * 2); c.stroke();
      c.fillStyle = "rgba(140,200,255,0.9)"; c.beginPath(); c.arc(w * 0.85, h * 0.45, 7, 0, Math.PI * 2); c.fill();
      break;
    }
  }
  const sallan = tur === "suru" ? Math.sin(t * 18) * 0.25 : 0;
  yarasaCiz(c, yx, yy, 13, kanat, sallan);
  c.restore();
}
