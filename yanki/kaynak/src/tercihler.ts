// Oyuncunun tercihleri (ayarlar ekranı): ses düzeyi, titreşim, basılı tutma hassasiyeti, el yerleşimi, öğretici.
// Tarayıcıda saklanır ("yanki.tercihler"). Oyunun his ayarlarından (icerik/yanki.json) ayrıdır: bunlar oyuncuya göre değişir.

export type Hassasiyet = "kisa" | "normal" | "uzun";
export interface Tercihler {
  /** Ses efektlerinin düzeyi (0–1). */
  ses: number;
  /** Mağara müziğinin düzeyi (0–1). */
  muzik: number;
  /** Sesi tamamamen kapat (sağ üstteki düğme). */
  sessiz: boolean;
  titresim: boolean;
  /** Sonik dalga için basılı tutma süresi: kısa / normal / uzun. */
  hassasiyet: Hassasiyet;
  /** Düğmelerin yeri: "sag" = duraklat solda, ses sağda (varsayılan); "sol" = tersi (solak oyuncu için). */
  el: "sag" | "sol";
  ogreticiGoruldu: boolean;
  /** Giriş tanıtımı (İleri/Atla sayfaları) görüldü mü. */
  tanitimGoruldu: boolean;
}

export const VARSAYILAN_TERCIH: Tercihler = { ses: 0.8, muzik: 0.5, sessiz: false, titresim: true, hassasiyet: "normal", el: "sag", ogreticiGoruldu: false, tanitimGoruldu: false };

/** Basılı tutma süresinin çarpanı (oyunun büyük yankı eşiğiyle çarpılır). */
export const HASSASIYET_CARPANI: Record<Hassasiyet, number> = { kisa: 0.65, normal: 1, uzun: 1.6 };

const ANAHTAR = "yanki.tercihler";

/** Saklanan metni okur; bozuk ya da eksik alanlar varsayılana döner. Eski "yanki.sessiz" ayarı da alınır. */
export function tercihleriCoz(metin: string | null, eskiSessiz: string | null = null): Tercihler {
  const t: Tercihler = { ...VARSAYILAN_TERCIH, sessiz: eskiSessiz === "1" };
  let h: any = null;
  try { h = metin ? JSON.parse(metin) : null; } catch { h = null; }
  if (!h || typeof h !== "object") return t;
  if (typeof h.ses === "number" && h.ses >= 0 && h.ses <= 1) t.ses = h.ses;
  if (typeof h.muzik === "number" && h.muzik >= 0 && h.muzik <= 1) t.muzik = h.muzik;
  if (typeof h.sessiz === "boolean") t.sessiz = h.sessiz;
  if (typeof h.titresim === "boolean") t.titresim = h.titresim;
  if (h.hassasiyet in HASSASIYET_CARPANI) t.hassasiyet = h.hassasiyet;
  if (h.el === "sag" || h.el === "sol") t.el = h.el;
  if (typeof h.ogreticiGoruldu === "boolean") t.ogreticiGoruldu = h.ogreticiGoruldu;
  if (typeof h.tanitimGoruldu === "boolean") t.tanitimGoruldu = h.tanitimGoruldu;
  return t;
}

export function tercihleriOku(): Tercihler {
  try { return tercihleriCoz(localStorage.getItem(ANAHTAR), localStorage.getItem("yanki.sessiz")); }
  catch { return { ...VARSAYILAN_TERCIH }; }
}

export function tercihleriYaz(t: Tercihler): void {
  try { localStorage.setItem(ANAHTAR, JSON.stringify(t)); } catch { /* gizli sekme: bu oturumda geçerli kalır */ }
}
