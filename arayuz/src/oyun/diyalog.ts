// Diyaloglar (diyaloglar/*.json): konuşma ağacı yardımcıları (DOM'suz, birim testli).
// Dosya: { surum, id, baslangic, baslangiclar?: [{ kosul, dugum }], dugumler: { <ad>: { metin, metinler?, secenekler: [...] } } }.
// Seçenek: { metin, puanlar, sonraki ("" = konuşma biter), kosul?, gorev_baslat?, esya_ver?, esya_al?, adet?, odul?, odul_altin?, olay?,
// ticaret?, degisken_var? }. Biçim: hikaye_oyun/icerik/BICIM.md "diyaloglar".
import { anahtarDegistir, benzersizKimlik } from "./icerik";

export interface Secenek { metin: string; puanlar?: Record<string, number>; sonraki?: string; kosul?: Record<string, unknown>; [diger: string]: unknown }
export interface Dugum { metin: string; metinler?: string[]; secenekler?: Secenek[]; [diger: string]: unknown }
export interface Baslangic { kosul?: Record<string, unknown>; dugum: string }

export const dugumleriAl = (d: any): Record<string, Dugum> =>
  d?.dugumler && typeof d.dugumler === "object" && !Array.isArray(d.dugumler) ? d.dugumler : {};
export const baslangiclariAl = (d: any): Baslangic[] => (Array.isArray(d?.baslangiclar) ? d.baslangiclar : []);

/** Koşul türleri (seçenekte ve koşullu başlangıçta). `esya` yanında `adet` de yazılır. */
export const KOSUL_TURLERI: [string, string][] = [
  ["gorev_baslamadi", "Görev başlamadıysa"], ["gorev_aktif", "Görev sürüyorsa"], ["gorev_bitti", "Görev bittiyse"], ["esya", "Çantada eşya varsa"],
];
/** Seçeneğe eklenebilen ek alanlar: [anahtar, ad, tür, açıklama]. */
export const SECENEK_EKLERI: [string, string, "yazi" | "sayi" | "mantik", string][] = [
  ["gorev_baslat", "Görev başlat", "yazi", "Bu seçenekle kişi görevi verir (görev kimliği)."],
  ["esya_ver", "Eşya ver", "yazi", "Oyuncu çantasından bu eşyayı kişiye verir (yoksa seçenek görünmez)."],
  ["esya_al", "Eşya al", "yazi", "Kişi oyuncuya bu eşyadan verir."],
  ["adet", "Adet", "sayi", "Verilen ya da alınan eşyanın adedi (varsayılan 1)."],
  ["odul_altin", "Altın", "sayi", "Oyuncuya altın verir (eksi: alır)."],
  ["odul", "Ödül (eski)", "yazi", "Eski biçim ödül adı (ör. Fener)."],
  ["olay", "Görev olayı", "yazi", "Serbest görev olayı, \"tur:hedef\" (ör. haber:firinin_odunu)."],
  ["degisken_var", "Değişken varsa", "yazi", "Bu değişken yoksa seçenek görünmez (ör. yer_han: hanı olmayan köyde sorulmaz)."],
  ["ticaret", "Alım-satım açar", "mantik", "Konuşma biter, alım-satım ekranı açılır."],
];

/** Koşulun türü ve değeri: { gorev_aktif: "x" } → ["gorev_aktif", "x"]. */
export function kosulCoz(k: Record<string, unknown> | undefined): { tur: string; deger: string; adet?: number } | null {
  if (!k || typeof k !== "object") return null;
  const tur = KOSUL_TURLERI.map(t => t[0]).find(t => t in k) || Object.keys(k)[0];
  if (!tur) return null;
  return { tur, deger: String(k[tur] ?? ""), adet: typeof k.adet === "number" ? k.adet : undefined };
}
export function kosulYap(tur: string, deger: string, adet?: number): Record<string, unknown> {
  return tur === "esya" ? { esya: deger, adet: adet ?? 1 } : { [tur]: deger };
}

/** Düğüme giden seçenekler: [kaynak düğüm, seçenek sırası]. */
export function gelenler(d: any, ad: string): [string, number][] {
  const l: [string, number][] = [];
  for (const [k, n] of Object.entries(dugumleriAl(d))) (n.secenekler || []).forEach((s, i) => { if (s.sonraki === ad) l.push([k, i]); });
  return l;
}

/** Başlangıçtan (ve koşullu başlangıçlardan) ulaşılan düğümler. */
export function ulasilanlar(d: any): Set<string> {
  const dg = dugumleriAl(d), gor = new Set<string>();
  const kuyruk = [d?.baslangic, ...baslangiclariAl(d).map(b => b.dugum)].filter((x): x is string => typeof x === "string" && x in dg);
  while (kuyruk.length) {
    const k = kuyruk.pop()!;
    if (gor.has(k)) continue;
    gor.add(k);
    for (const s of dg[k]?.secenekler || []) if (s.sonraki && s.sonraki in dg) kuyruk.push(s.sonraki);
  }
  return gor;
}

/** Düğümün adını değiştirir; ona giden seçenekler, başlangıç ve koşullu başlangıçlar da güncellenir (sıra korunur). */
export function dugumAdiDegistir(d: any, eski: string, yeni: string): void {
  const dg = dugumleriAl(d);
  if (!(eski in dg) || yeni in dg) return;
  d.dugumler = anahtarDegistir(dg, eski, yeni);
  for (const n of Object.values<Dugum>(d.dugumler)) for (const s of n.secenekler || []) if (s.sonraki === eski) s.sonraki = yeni;
  if (d.baslangic === eski) d.baslangic = yeni;
  for (const b of baslangiclariAl(d)) if (b.dugum === eski) b.dugum = yeni;
}

/** Düğümü siler; ona giden seçenekler konuşmayı bitirir (sonraki ""), koşullu başlangıçlardan çıkar. Başlangıçsa başlangıç boşalır. */
export function dugumSil(d: any, ad: string): void {
  const dg = dugumleriAl(d);
  if (!(ad in dg)) return;
  delete dg[ad];
  for (const n of Object.values(dg)) for (const s of n.secenekler || []) if (s.sonraki === ad) s.sonraki = "";
  if (d.baslangic === ad) d.baslangic = Object.keys(dg)[0] || "";
  if (Array.isArray(d.baslangiclar)) d.baslangiclar = d.baslangiclar.filter((b: Baslangic) => b.dugum !== ad);
}

/** Yeni düğüm (benzersiz adla); `kaynak` verilirse o düğümün seçeneği (`secenek` sırası) yeni düğüme bağlanır. Yeni düğümün adı döner. */
export function dugumEkle(d: any, kaynak?: string, secenek?: number): string {
  d.dugumler ||= {};
  const ad = benzersizKimlik("yeni_dugum", Object.keys(d.dugumler));
  d.dugumler[ad] = { metin: "", secenekler: [{ metin: "(Konuşmayı bitir)", puanlar: {}, sonraki: "" }] };
  if (kaynak && secenek !== undefined) { const s = d.dugumler[kaynak]?.secenekler?.[secenek]; if (s) s.sonraki = ad; }
  if (!d.baslangic) d.baslangic = ad;
  return ad;
}

/** Bu dosyaya oyunda eklenen ortak düğümler: yerleşim rollerinin konuşmaları (diyaloglar/yerlesim/*.json) halk.json `diyalog_ortak`
 *  dosyasının düğümlerini de kullanır. [ortak dosyanın yolu, düğüm adları]; ortak yoksa ya da dosyanın kendisiyse boş. */
export function ortakDugumler(tum: Record<string, any>, dosya: string): { yol: string; adlar: string[] } {
  const yol = typeof tum["yerlesim/halk.json"]?.diyalog_ortak === "string" ? tum["yerlesim/halk.json"].diyalog_ortak : "diyaloglar/yerlesim/ortak.json";
  if (!dosya.startsWith("diyaloglar/yerlesim/") || dosya === yol || !tum[yol]) return { yol, adlar: [] };
  return { yol, adlar: Object.keys(dugumleriAl(tum[yol])) };
}

export interface DiyalogUyarisi { dugum?: string; secenek?: number; metin: string }
/** Konuşmadaki sorunlar: başlangıç yok ya da tanımsız, tanımsız düğüme giden seçenek, koşullu başlangıcın tanımsız düğümü, ulaşılamayan düğüm,
 *  sözü boş düğüm, seçeneği olmayan düğüm (konuşma orada takılır), metni boş seçenek. */
export function diyalogUyarilari(d: any, ortak: string[] = []): DiyalogUyarisi[] {
  const u: DiyalogUyarisi[] = [];
  const dg = dugumleriAl(d), adlar = Object.keys(dg);
  if (!adlar.length) return [{ metin: "Konuşmada hiç düğüm yok." }];
  if (!d?.baslangic) u.push({ metin: "Başlangıç düğümü seçilmemiş." });
  else if (!(d.baslangic in dg)) u.push({ metin: `Başlangıç düğümü "${d.baslangic}" yok.` });
  baslangiclariAl(d).forEach((b, i) => { if (!(b.dugum in dg)) u.push({ metin: `${i + 1}. koşullu başlangıcın düğümü "${b.dugum}" yok.` }); });
  const ulasilan = ulasilanlar(d);
  for (const [k, n] of Object.entries(dg)) {
    if (!ulasilan.has(k)) u.push({ dugum: k, metin: `"${k}" düğümüne hiçbir yerden gelinmiyor.` });
    if (!String(n.metin ?? "").trim()) u.push({ dugum: k, metin: `"${k}": kişinin sözü boş.` });
    const ss = Array.isArray(n.secenekler) ? n.secenekler : [];
    if (!ss.length) u.push({ dugum: k, metin: `"${k}": hiç cevap seçeneği yok (konuşma burada takılır).` });
    ss.forEach((s, i) => {
      if (s.sonraki && !(s.sonraki in dg) && !ortak.includes(s.sonraki)) u.push({ dugum: k, secenek: i, metin: `"${k}", ${i + 1}. cevap: gideceği düğüm "${s.sonraki}" yok.` });
      if (!String(s.metin ?? "").trim()) u.push({ dugum: k, secenek: i, metin: `"${k}", ${i + 1}. cevabın yazısı boş.` });
    });
  }
  return u;
}

/** Bütün içerikteki görev kimlikleri (harita dosyalarının `gorevler` listelerinden; koşul ve "görev başlat" önerileri için). */
export function gorevKimlikleri(tum: Record<string, any>): string[] {
  const l = new Set<string>();
  for (const [y, v] of Object.entries(tum)) if (y.startsWith("haritalar/") && Array.isArray(v?.gorevler)) for (const g of v.gorevler) if (typeof g?.id === "string") l.add(g.id);
  return [...l];
}

// ------------------------------------------------------------------ ağaç (kutu-ok) görünümü yerleşimi
/** Düğümlerin ağaçtaki yeri: sütun = başlangıçtan en kısa uzaklık (koşullu başlangıçlar da 0. sütun), satır = o sütundaki sırası.
 *  Hiçbir yerden gelinmeyen düğümler en sağdaki ayrı sütunda. Sütun içindeki sıra, düğümlere gelen ilk bağlantının sırasını izler (oklar az kesişsin). */
export function agacYerlesimi(d: any): { yer: Record<string, { sutun: number; satir: number }>; sutunSayisi: number; enCokSatir: number } {
  const dg = dugumleriAl(d), adlar = Object.keys(dg);
  const derinlik: Record<string, number> = {};
  const kuyruk: string[] = [];
  for (const b of [d?.baslangic, ...baslangiclariAl(d).map(x => x.dugum)])
    if (typeof b === "string" && b in dg && !(b in derinlik)) { derinlik[b] = 0; kuyruk.push(b); }
  for (let i = 0; i < kuyruk.length; i++) {
    const k = kuyruk[i];
    for (const s of dg[k].secenekler || [])
      if (s.sonraki && s.sonraki in dg && !(s.sonraki in derinlik)) { derinlik[s.sonraki] = derinlik[k] + 1; kuyruk.push(s.sonraki); }
  }
  const enDerin = Math.max(-1, ...Object.values(derinlik));
  const yetim = adlar.filter(a => !(a in derinlik));
  const sutunlar: string[][] = [];
  for (const a of kuyruk) (sutunlar[derinlik[a]] ||= []).push(a);   // keşif sırası = gelen ilk bağlantının sırası
  if (yetim.length) sutunlar[enDerin + 1] = yetim;
  const yer: Record<string, { sutun: number; satir: number }> = {};
  sutunlar.forEach((l, s) => (l || []).forEach((a, r) => { yer[a] = { sutun: s, satir: r }; }));
  return { yer, sutunSayisi: sutunlar.length, enCokSatir: Math.max(0, ...sutunlar.map(l => (l || []).length)) };
}
