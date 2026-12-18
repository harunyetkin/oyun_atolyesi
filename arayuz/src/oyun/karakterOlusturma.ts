// Karakter oluşturma (karakter_olusturma.json): sorular (adimlar) ve görünüm seçenekleri (kategoriler) yardımcıları (DOM'suz, birim testli).
// Biçim: hikaye_oyun/icerik/BICIM.md "karakter_olusturma.json" (sürüm 3). Soruların içeriği ve puanlar Harun'undur (psikolojiye dayalı).

export const KARAKTER_OLUSTURMA_DOSYASI = "karakter_olusturma.json";

export interface SoruSecenegi { id: string; ad: string; puanlar?: Record<string, number>; [diger: string]: unknown }
export interface Soru { id: string; soru: string; secenekler?: SoruSecenegi[]; [diger: string]: unknown }
export interface GorunumSecenegi { deger: string; ad?: string; cinsiyet?: string; puanlar?: Record<string, number>; [diger: string]: unknown }
export interface Ayar {
  id: string; ad: string; tur: "kaydirici" | "secim" | "renk" | string; hedef: string; cinsiyet?: string;
  gosterim?: string; min?: number; max?: number; adim?: number; varsayilan?: number; sol?: string; sag?: string;
  bos_olabilir?: boolean; secenekler?: (GorunumSecenegi | string)[]; [diger: string]: unknown;
}
export interface Kategori { id: string; ad: string; kamera?: string; ayarlar?: Ayar[]; [diger: string]: unknown }

export const sorulariAl = (d: any): Soru[] => (Array.isArray(d?.adimlar) ? d.adimlar : []);
export const kategorileriAl = (d: any): Kategori[] => (Array.isArray(d?.kategoriler) ? d.kategoriler : []);

export const AYAR_TURLERI: [string, string][] = [["kaydirici", "Kaydırıcı"], ["secim", "Seçim"], ["renk", "Renk"]];
export const GOSTERIMLER: [string, string][] = [["yuzde", "Yüzde (0–100; dosyada −1…1)"], ["yil", "Yıl"], ["cm", "cm"], ["kg", "kg"]];
export const CINSIYETLER: [string, string][] = [["erkek", "Yalnız erkek"], ["kadin", "Yalnız kadın"]];
export const KAMERALAR: [string, string][] = [["beden", "Beden (bütün boy)"], ["yuz", "Yüz (yakın)"]];

/** Kaydırıcının sınırları: yüzde gösterimli −1…1, diğerleri min/max. */
export function kaydiriciSiniri(a: Ayar): [number, number] {
  if (!a.gosterim || a.gosterim === "yuzde") return [-1, 1];
  return [typeof a.min === "number" ? a.min : 0, typeof a.max === "number" ? a.max : 100];
}

/** Yeni ayar: türüne göre makul başlangıç. `kimlikler`: kategorideki ayar kimlikleri (çakışmasın). */
export function yeniAyar(tur: string, kimlikler: string[]): Ayar {
  let n = 1;
  while (kimlikler.includes(`yeni_ayar_${n}`)) n++;
  const id = `yeni_ayar_${n}`;
  if (tur === "secim") return { id, ad: "Yeni seçim", tur, hedef: "", secenekler: [{ deger: "", ad: "Yok" }] };
  if (tur === "renk") return { id, ad: "Yeni renk", tur, hedef: "", secenekler: ["#3a2a1e"] };
  return { id, ad: "Yeni kaydırıcı", tur: "kaydirici", hedef: `ayarlar.${id}`, gosterim: "yuzde", varsayilan: 0 };
}

/** Benzersiz kimlik: taban, taban_2, taban_3… */
export function yeniKimlik(taban: string, varOlan: string[]): string {
  if (!varOlan.includes(taban)) return taban;
  let n = 2;
  while (varOlan.includes(`${taban}_${n}`)) n++;
  return `${taban}_${n}`;
}

/** Bir seçim ayarı için parça önerileri: parça adları "<grup>_<ad>" biçimindedir (sac_short02); grup ayarın hedefidir (sac, ust, alt…).
 *  `cinsiyet` verilirse yalnız o bedenin parçaları. Grubun hiç parçası yoksa (ten, göz rengi gibi) undefined: o ayar parçadan seçilmez. */
export function parcaOnerileri(parcalar: Record<string, string[]> | null | undefined, hedef: string, cinsiyet?: string): string[] | undefined {
  if (!parcalar || !hedef) return undefined;
  const on = hedef + "_";
  const kume = new Set<string>();
  let grupVar = false;
  for (const [c, l] of Object.entries(parcalar)) for (const p of l) {
    if (!p.startsWith(on)) continue;
    grupVar = true;
    if (!cinsiyet || c === cinsiyet) kume.add(p.slice(on.length));
  }
  return grupVar ? [...kume].sort() : undefined;
}

export interface KoUyarisi { yer: "soru" | "gorunum"; kategori?: string; ayar?: string; soru?: string; metin: string }
/** Olası sorunlar: sorusu boş ya da seçeneksiz soru, aynı kimlikli seçenekler, puansız soru seçeneği; görünümde aynı kimlikli iki ayar
 *  (kategori içinde), aynı alanı değiştiren iki ayar, hedefsiz ayar, seçeneksiz seçim/renk, aynı değerli iki seçenek (aynı cinsiyet),
 *  ters sınırlı ya da varsayılanı sınır dışı kaydırıcı, geçersiz renk. */
export function koUyarilari(d: any, parcalar?: Record<string, string[]> | null): KoUyarisi[] {
  const u: KoUyarisi[] = [];
  const sorular = sorulariAl(d);
  const soruIdleri = new Set<string>();
  sorular.forEach((s, i) => {
    const ad = `${i + 1}. soru`;
    if (soruIdleri.has(s.id)) u.push({ yer: "soru", soru: s.id, metin: `${ad}: "${s.id}" kimliği iki kez kullanılmış.` });
    soruIdleri.add(s.id);
    if (!String(s.soru ?? "").trim()) u.push({ yer: "soru", soru: s.id, metin: `${ad}: soru yazısı boş.` });
    const ss = Array.isArray(s.secenekler) ? s.secenekler : [];
    if (ss.length < 2) u.push({ yer: "soru", soru: s.id, metin: `${ad}: en az iki cevap olmalı.` });
    const gor = new Set<string>();
    ss.forEach((c, j) => {
      if (gor.has(c.id)) u.push({ yer: "soru", soru: s.id, metin: `${ad}, ${j + 1}. cevap: "${c.id}" kimliği bu soruda iki kez var.` });
      gor.add(c.id);
      if (!String(c.ad ?? "").trim()) u.push({ yer: "soru", soru: s.id, metin: `${ad}, ${j + 1}. cevabın yazısı boş.` });
      if (!c.puanlar || !Object.keys(c.puanlar).length) u.push({ yer: "soru", soru: s.id, metin: `${ad}, ${j + 1}. cevabın hiç puanı yok.` });
    });
  });
  const hedefler = new Map<string, string>();
  for (const k of kategorileriAl(d)) {
    const idler = new Set<string>();
    for (const a of Array.isArray(k.ayarlar) ? k.ayarlar : []) {
      const ad = `${k.ad || k.id} → ${a.ad || a.id}`;
      const yaz = (metin: string) => u.push({ yer: "gorunum", kategori: k.id, ayar: a.id, metin: `${ad}: ${metin}` });
      if (idler.has(a.id)) yaz(`"${a.id}" kimliği bu sekmede iki kez var.`);
      idler.add(a.id);
      if (!a.hedef) yaz("hangi alanı değiştireceği (hedef) boş.");
      else {
        const anahtar = a.hedef + "|" + (a.cinsiyet || "");
        if (hedefler.has(anahtar)) yaz(`"${a.hedef}" alanını ${hedefler.get(anahtar)} de değiştiriyor.`);
        else hedefler.set(anahtar, ad);
      }
      if (a.tur === "kaydirici") {
        const [lo, hi] = kaydiriciSiniri(a);
        if (lo >= hi) yaz("en az, en çoktan küçük olmalı.");
        if (typeof a.varsayilan === "number" && (a.varsayilan < lo || a.varsayilan > hi)) yaz("varsayılan değer sınırların dışında.");
      } else if (a.tur === "secim" || a.tur === "renk") {
        const ss = Array.isArray(a.secenekler) ? a.secenekler : [];
        if (!ss.length) yaz("hiç seçeneği yok.");
        if (a.tur === "renk") ss.forEach((r, i) => { if (typeof r !== "string" || !/^#[0-9a-fA-F]{6}$/.test(r)) yaz(`${i + 1}. renk geçersiz.`); });
        else {
          const gor = new Set<string>();
          ss.forEach(s => {
            if (typeof s !== "object") return;
            const k2 = s.deger + "|" + (s.cinsiyet || "");
            if (gor.has(k2)) yaz(`"${s.deger || "(boş)"}" seçeneği iki kez var.`);
            gor.add(k2);
            // parça listesi yüklüyse: seçenek, görüneceği her bedende bulunmalı
            if (parcalar && s.deger && parcaOnerileri(parcalar, a.hedef)) {
              const bedenler = s.cinsiyet ? [s.cinsiyet] : a.cinsiyet ? [a.cinsiyet] : Object.keys(parcalar);
              for (const c of bedenler) if (!(parcaOnerileri(parcalar, a.hedef, c) || []).includes(s.deger))
                yaz(`"${s.deger}" parçası ${c === "kadin" ? "kadın" : c === "erkek" ? "erkek" : c} bedeninde yok.`);
            }
          });
        }
      }
    }
  }
  return u;
}
