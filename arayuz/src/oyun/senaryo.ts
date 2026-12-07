// Hazır strateji haritalarının senaryosu (strateji/haritalar/<kimlik>/senaryo.json) için DOM'suz yardımcılar:
// il ızgarasından boyama, il merkezleri, kataloglar (ülke, kültür, din, kaynak) ve uyarılar.
// Biçim: hikaye_oyun/icerik/BICIM.md "strateji/haritalar/<kimlik>/senaryo.json" ve "harita.json".
// harita.json üreticinin yazdığı büyük ızgara dosyasıdır: Atölye onu yalnız OKUR (çizim için); düzenlenen senaryo.json'dur.

export interface Bolge { ad: string; enlem?: number; boylam?: number; ulke?: string; kultur?: string; din?: string; kaynaklar?: string[];
  ana_urun?: string; baskent?: boolean; nufus_carpani?: number; [diger: string]: unknown }
export interface Ulke { id: string; ad: string; renk?: string; din?: string; kultur?: string; [diger: string]: unknown }
export interface Senaryo { ad?: string; harita?: string; ulkeler?: Ulke[]; bolgeler?: Bolge[]; [diger: string]: unknown }
/** harita.json'un çizim için gereken kısmı. `iller`: her hücrenin il sırası (senaryodaki `bolgeler` sırası), -1 su. */
export interface IlIzgarasi { genislik: number; yukseklik: number; iller: number[] }

export type BoyamaKipi = "ulke" | "kultur" | "din";

export const senaryoMu = (yol: string) => /^strateji\/haritalar\/[^/]+\/senaryo\.json$/.test(yol);

const adli = (l: unknown): [string, string, string][] =>
  (Array.isArray(l) ? l : []).filter((x: any) => x && typeof x.id === "string").map((x: any) => [x.id, x.ad || x.id, x.renk || ""]);
/** [kimlik, ad, renk] listeleri. */
export const kulturKatalogu = (tum?: Record<string, any>) => adli(tum?.["strateji/kulturler.json"]?.kulturler);
export const dinKatalogu = (tum?: Record<string, any>) => adli(tum?.["strateji/kulturler.json"]?.dinler);
export const kaynakKatalogu = (tum?: Record<string, any>) => adli(tum?.["strateji/kurallar.json"]?.kaynaklar);
export const ulkeKatalogu = (s: Senaryo): [string, string, string][] => (s.ulkeler || []).map(u => [u.id, u.ad || u.id, u.renk || ""]);

/** Kipe göre katalog (açılır listeler ve renkler için). */
export function kipKatalogu(kip: BoyamaKipi, s: Senaryo, tum?: Record<string, any>): [string, string, string][] {
  return kip === "ulke" ? ulkeKatalogu(s) : kip === "kultur" ? kulturKatalogu(tum) : dinKatalogu(tum);
}

/** "#rrggbb" → [r, g, b]; geçersizse null. */
export function renkCoz(r: string | undefined): [number, number, number] | null {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(r || "");
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

/** Kimliği bilinmeyen ya da renksiz değer için sabit bir renk (aynı kimlik hep aynı renk). */
export function yedekRenk(id: string): [number, number, number] {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const t = (h % 360) / 360, s = 0.35, l = 0.5;
  const f = (n: number) => { const k = (n + t * 12) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

const SU: [number, number, number] = [22, 36, 52];
const BOS: [number, number, number] = [70, 72, 78];

/** Her ilin bu kipteki rengi (sıra = bolgeler sırası). */
export function ilRenkleri(s: Senaryo, kip: BoyamaKipi, tum?: Record<string, any>): [number, number, number][] {
  const renk = new Map(kipKatalogu(kip, s, tum).map(([id, , r]) => [id, renkCoz(r) || yedekRenk(id)]));
  return (s.bolgeler || []).map(b => {
    const v = b[kip] as string | undefined;
    return v ? renk.get(v) || yedekRenk(v) : BOS;
  });
}

/** Izgarayı RGBA piksellere çevirir (bir hücre = bir piksel). İl sınırları koyulaşır, seçili il açılır. */
export function haritaPikselleri(iz: IlIzgarasi, renkler: [number, number, number][], secili = -1): Uint8ClampedArray {
  const { genislik: W, yukseklik: H, iller } = iz;
  const p = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, il = iller[i];
    let r: number, g: number, b: number;
    if (il < 0 || il === undefined) [r, g, b] = SU;
    else {
      [r, g, b] = renkler[il] || BOS;
      const sinir = (x > 0 && iller[i - 1] !== il) || (x < W - 1 && iller[i + 1] !== il) || (y > 0 && iller[i - W] !== il) || (y < H - 1 && iller[i + W] !== il);
      if (il === secili) { r = r + (255 - r) * 0.45; g = g + (255 - g) * 0.45; b = b + (255 - b) * 0.45; }
      if (sinir) { const k = il === secili ? 1.6 : 0.62; r = Math.min(255, r * k); g = Math.min(255, g * k); b = Math.min(255, b * k); }
    }
    p.set([r, g, b, 255], i * 4);
  }
  return p;
}

/** Her ilin ızgaradaki ağırlık merkezi [x, y] (hücre biriminde); hiç hücresi olmayan il null. */
export function ilMerkezleri(iz: IlIzgarasi, ilSayisi: number): ([number, number] | null)[] {
  const sx = new Float64Array(ilSayisi), sy = new Float64Array(ilSayisi), n = new Uint32Array(ilSayisi);
  iz.iller.forEach((il, i) => { if (il >= 0 && il < ilSayisi) { sx[il] += i % iz.genislik; sy[il] += Math.floor(i / iz.genislik); n[il]++; } });
  return Array.from({ length: ilSayisi }, (_, k) => (n[k] ? [sx[k] / n[k] + 0.5, sy[k] / n[k] + 0.5] as [number, number] : null));
}

/** Izgara geçerli mi (boyutlar tutuyor mu). */
export function izgaraGecerli(h: any): h is IlIzgarasi {
  return !!h && Number.isInteger(h.genislik) && Number.isInteger(h.yukseklik) && Array.isArray(h.iller) && h.iller.length === h.genislik * h.yukseklik;
}

/** Ülkelerin il sayısı. */
export function ulkeIlSayilari(s: Senaryo): Map<string, number> {
  const m = new Map<string, number>();
  for (const b of s.bolgeler || []) if (b.ulke) m.set(b.ulke, (m.get(b.ulke) || 0) + 1);
  return m;
}

/** Bir ülkenin kimliğini değiştirir; bölgelerdeki ve tarihî olaylardaki başvuruları da günceller. */
export function ulkeKimligiDegistir(s: any, eski: string, yeni: string): void {
  for (const u of s.ulkeler || []) if (u.id === eski) u.id = yeni;
  for (const b of s.bolgeler || []) if (b.ulke === eski) b.ulke = yeni;
  for (const o of s.tarihi_olaylar || []) for (const k of ["saldiran", "savunan", "ulke"]) if (o[k] === eski) o[k] = yeni;
}

export interface SenaryoUyarisi { il?: number; metin: string }

/** Senaryodaki sorunlar. Katalog dosyası yoksa o katalog denetlenmez. */
export function senaryoUyarilari(s: Senaryo, tum?: Record<string, any>, iz?: IlIzgarasi | null): SenaryoUyarisi[] {
  const u: SenaryoUyarisi[] = [];
  const ulkeler = new Set((s.ulkeler || []).map(x => x.id));
  const kumeler = { kultur: new Set(kulturKatalogu(tum).map(x => x[0])), din: new Set(dinKatalogu(tum).map(x => x[0])), kaynak: new Set(kaynakKatalogu(tum).map(x => x[0])) };
  const yok = (k: Set<string>, v: string) => k.size > 0 && !k.has(v);
  const sayac = new Map<string, number>();
  for (const x of s.ulkeler || []) sayac.set(x.id, (sayac.get(x.id) || 0) + 1);
  for (const [id, n] of sayac) if (n > 1) u.push({ metin: `"${id}" ülke kimliği ${n} kez var.` });
  const baskentler = new Map<string, number>();
  (s.bolgeler || []).forEach((b, i) => {
    const ad = b.ad || `${i + 1}. il`;
    if (b.ulke && !ulkeler.has(b.ulke)) u.push({ il: i, metin: `${ad}: "${b.ulke}" ülkesi listede yok.` });
    if (b.kultur && yok(kumeler.kultur, b.kultur)) u.push({ il: i, metin: `${ad}: "${b.kultur}" kültürü kulturler.json'da yok.` });
    if (b.din && yok(kumeler.din, b.din)) u.push({ il: i, metin: `${ad}: "${b.din}" dini kulturler.json'da yok.` });
    for (const k of b.kaynaklar || []) if (yok(kumeler.kaynak, k)) u.push({ il: i, metin: `${ad}: "${k}" kaynağı kurallar.json'da yok.` });
    if (b.baskent && b.ulke) baskentler.set(b.ulke, (baskentler.get(b.ulke) || 0) + 1);
    if (b.baskent && !b.ulke) u.push({ il: i, metin: `${ad}: başkent ama hiçbir ülkenin değil.` });
  });
  const ilSayisi = ulkeIlSayilari(s);
  for (const x of s.ulkeler || []) {
    const n = baskentler.get(x.id) || 0;
    if (!ilSayisi.get(x.id)) u.push({ metin: `${x.ad || x.id}: hiç ili yok (oyunda görünmez).` });
    else if (n === 0) u.push({ metin: `${x.ad || x.id}: başkenti yok (oyun en büyük ili seçer).` });
    else if (n > 1) u.push({ metin: `${x.ad || x.id}: ${n} başkent var; yalnız biri olmalı.` });
    if (x.kultur && yok(kumeler.kultur, x.kultur)) u.push({ metin: `${x.ad || x.id}: "${x.kultur}" kültürü kulturler.json'da yok.` });
    if (x.din && yok(kumeler.din, x.din)) u.push({ metin: `${x.ad || x.id}: "${x.din}" dini kulturler.json'da yok.` });
  }
  if (iz) {
    const enBuyuk = iz.iller.reduce((a, v) => Math.max(a, v), -1);
    if (enBuyuk >= (s.bolgeler || []).length) u.push({ metin: `Harita ${enBuyuk + 1} il bekliyor, senaryoda ${(s.bolgeler || []).length} il var: il silinmiş ya da eklenmiş olabilir.` });
  }
  return u;
}
