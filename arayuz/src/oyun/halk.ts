// Yerleşim → Halk dosyası (yerlesim/halk.json): halkın günlük programları için yardımcılar (DOM'suz, birim testli).
// Bir program, saate göre sıralı adımlardır: { saat (0–24), is, yer, yaricap?, calisma? }. Bir adım, bir sonraki adımın saatine kadar sürer;
// son adım gece yarısına kadar (ertesi gün ilk adım 0'da başlar). Biçim: hikaye_oyun/icerik/BICIM.md "yerlesim/halk.json".

export const HALK_DOSYASI = "yerlesim/halk.json";

export interface Adim { saat: number; is: string; yer: string; yaricap?: number; calisma?: unknown; [diger: string]: unknown }
export interface Dilim { i: number; bas: number; son: number; adim: Adim }

/** Bilinen işler ve yerler (BICIM.md'den); dosyada başka bir değer varsa o da seçeneklere eklenir. */
export const ISLER: [string, string][] = [["ev", "Evde"], ["calis", "Çalışır"], ["dolas", "Dolaşır"], ["bekle", "Bekler"], ["devriye", "Devriye"]];
export const YERLER: [string, string][] = [["ev", "Ev (içeri girer)"], ["ev_onu", "Evin önü"], ["is", "İş yeri"], ["meydan", "Meydan"], ["kuyu", "Kuyu"], ["tarla", "Tarla"]];
/** Şeritte yerin rengi. */
export const YER_RENGI: Record<string, string> = { ev: "#4a4f7a", ev_onu: "#6a7bb0", is: "#c08a3e", meydan: "#5aa36a", kuyu: "#3f9fb5", tarla: "#a8a04a" };

export const programlariAl = (halk: any): Record<string, Adim[]> =>
  halk && typeof halk.programlar === "object" && halk.programlar && !Array.isArray(halk.programlar) ? halk.programlar : {};

/** Adımların günü kapladığı dilimler (saate göre sıralı). */
export function dilimler(adimlar: Adim[]): Dilim[] {
  const s = adimlar.map((adim, i) => ({ i, adim })).sort((a, b) => a.adim.saat - b.adim.saat);
  return s.map((x, k) => ({ i: x.i, adim: x.adim, bas: x.adim.saat, son: k + 1 < s.length ? s[k + 1].adim.saat : 24 }));
}

/** Saati "07:30" biçiminde yazar. */
export function saatYaz(saat: number): string {
  const dk = Math.round(saat * 60);
  return `${String(Math.floor(dk / 60)).padStart(2, "0")}:${String(dk % 60).padStart(2, "0")}`;
}

/** Adımları saate göre sıralar (yerinde). */
export const sirala = (adimlar: Adim[]) => adimlar.sort((a, b) => a.saat - b.saat);

/** i. adımın diliminin ortasından yeni bir adım açar (aynı iş ve yer); yeni adımın sıralı listedeki yerini döner. */
export function adimBol(adimlar: Adim[], i: number): number {
  const d = dilimler(adimlar).find(x => x.i === i);
  if (!d) return -1;
  const saat = Math.round(((d.bas + d.son) / 2) * 4) / 4;   // çeyrek saate yuvarlanır
  if (saat <= d.bas || saat >= d.son) return -1;           // dilim çok kısa
  const yeni: Adim = { saat, is: d.adim.is, yer: d.adim.yer };
  adimlar.push(yeni);
  sirala(adimlar);
  return adimlar.indexOf(yeni);
}

/** Programı kullanan roller (silme/yeniden adlandırma uyarısı için). Yerleşim türlerinin genel halkı da `genel_rol` → bir rol üzerinden program alır. */
export function programKullananlar(halk: any, ad: string): string[] {
  const l: string[] = [];
  for (const r of Array.isArray(halk?.roller) ? halk.roller : []) if (r?.program === ad) l.push(r.ad || r.id);
  return l;
}

/** Programın adını değiştirir; onu kullanan roller de yeni adı alır. Sıra korunur. */
export function programAdiDegistir(halk: any, eski: string, yeni: string): void {
  const p = programlariAl(halk);
  if (!(eski in p) || yeni in p) return;
  halk.programlar = Object.fromEntries(Object.entries(p).map(([k, v]) => [k === eski ? yeni : k, v]));
  for (const r of Array.isArray(halk.roller) ? halk.roller : []) if (r?.program === eski) r.program = yeni;
}

export function yeniProgramAdi(p: Record<string, unknown>): string {
  let n = 1;
  while (`program_${n}` in p) n++;
  return `program_${n}`;
}

export interface ProgramUyarisi { program?: string; metin: string }
/** Programlardaki olası hatalar: boş program, gece yarısında başlamayan gün, aynı saatte iki adım, 0–24 dışı saat; rollerin bilinmeyen programları. */
export function programUyarilari(halk: any): ProgramUyarisi[] {
  const u: ProgramUyarisi[] = [];
  const p = programlariAl(halk);
  for (const [ad, adimlar] of Object.entries(p)) {
    if (!Array.isArray(adimlar) || adimlar.length === 0) { u.push({ program: ad, metin: `"${ad}" programında hiç adım yok.` }); continue; }
    const saatler = adimlar.map(a => a.saat);
    if (saatler.some(s => typeof s !== "number" || s < 0 || s >= 24)) u.push({ program: ad, metin: `"${ad}": saatler 0 ile 24 arasında olmalı.` });
    if (Math.min(...saatler) > 0) u.push({ program: ad, metin: `"${ad}" gece yarısında (00:00) başlamıyor: günün başı son adımla devam eder.` });
    if (new Set(saatler).size !== saatler.length) u.push({ program: ad, metin: `"${ad}" programında aynı saatte iki adım var.` });
  }
  for (const r of Array.isArray(halk?.roller) ? halk.roller : [])
    if (r?.program && !(r.program in p)) u.push({ metin: `"${r.ad || r.id}" rolünün programı "${r.program}" tanımlı değil.` });
  return u;
}
