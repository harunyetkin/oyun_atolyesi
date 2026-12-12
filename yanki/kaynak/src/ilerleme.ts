// Oyuncunun ilerleme kaydı: sonsuz mağara rekoru, bölümlerin en iyi süresi, bitirme/deneme sayısı ve toplam istatistikler.
// Tarayıcıda (uygulamada) tek anahtarda saklanır ("yanki.ilerleme"); uygulama silinmedikçe kalır.
// Eski ayrı anahtarlar ("yanki.rekor", "yanki.bolum.<kimlik>") ilk açılışta buraya taşınır.
// DOM'dan bağımsızdır; birim testleri doğrudan çalıştırır.

export interface BolumKaydi {
  /** En iyi süre (sn); 0 = henüz bitirilmedi. */
  enIyi: number;
  /** Kaç kez bitirildi. */
  bitirme: number;
  /** Kaç kez denendi (çarpma ya da bitirme ile sonlanan her uçuş). */
  deneme: number;
}

export interface Toplamlar {
  /** Biten uçuş sayısı (çarpma ya da bölüm sonu). */
  ucus: number;
  /** Uçulan toplam yol (dünya birimi). */
  mesafe: number;
  bocek: number;
  carpma: number;
  buyukYanki: number;
  /** Toplam uçuş süresi (sn). */
  sure: number;
}

export interface Ilerleme {
  surum: 1;
  /** Sonsuz mağaranın en yüksek puanı. */
  rekor: number;
  /** Biriken yarasa nişanı (canlanmak için harcanır; Harun'un isteği 12.12). Eski kayıtlarda yoksa 0. */
  nisan: number;
  bolumler: Record<string, BolumKaydi>;
  toplam: Toplamlar;
}

/** Bir uçuşun sonucu (main.ts olaylardan toplar). */
export interface UcusSonucu {
  /** null = sonsuz mağara. */
  bolumId: string | null;
  /** "tamam" = bölüm bitti, "carpma" = çarptı. */
  son: "tamam" | "carpma";
  mesafe: number;
  bocek: number;
  buyukYanki: number;
  sure: number;
  /** Sonsuz mağarada uçuşun puanı. */
  skor: number;
}

export const ANAHTAR = "yanki.ilerleme";

export function bosIlerleme(): Ilerleme {
  return { surum: 1, rekor: 0, nisan: 0, bolumler: {}, toplam: { ucus: 0, mesafe: 0, bocek: 0, carpma: 0, buyukYanki: 0, sure: 0 } };
}

const sayi = (v: unknown) => (typeof v === "number" && isFinite(v) && v >= 0 ? v : 0);

/** Saklanan metni okur; bozuk alanlar sıfıra döner. `eski` verilirse (yeni kayıt yokken) eski anahtarlardaki rekor ve süreler alınır. */
export function ilerlemeCoz(metin: string | null, eski?: { rekor?: string | null; bolumler?: Record<string, string | null> }): Ilerleme {
  const il = bosIlerleme();
  let h: any = null;
  try { h = metin ? JSON.parse(metin) : null; } catch { h = null; }
  if (h && typeof h === "object") {
    il.rekor = Math.floor(sayi(h.rekor));
    il.nisan = Math.floor(sayi(h.nisan));
    if (h.bolumler && typeof h.bolumler === "object")
      for (const [id, k] of Object.entries<any>(h.bolumler)) {
        if (!k || typeof k !== "object") continue;
        il.bolumler[id] = { enIyi: sayi(k.enIyi), bitirme: Math.floor(sayi(k.bitirme)), deneme: Math.floor(sayi(k.deneme)) };
      }
    if (h.toplam && typeof h.toplam === "object")
      for (const a of Object.keys(il.toplam) as (keyof Toplamlar)[]) il.toplam[a] = sayi(h.toplam[a]);
    return il;
  }
  // yeni kayıt yok: eski ayrı anahtarlardan taşı
  if (eski) {
    il.rekor = Math.floor(sayi(Number(eski.rekor)));
    for (const [id, v] of Object.entries(eski.bolumler || {})) {
      const s = sayi(Number(v));
      if (s > 0) il.bolumler[id] = { enIyi: s, bitirme: 1, deneme: 1 };
    }
  }
  return il;
}

/** Bir uçuşu kayda işler; yeni rekor / yeni en iyi süre olup olmadığını döner. */
export function ucusuIsle(il: Ilerleme, u: UcusSonucu): { yeniRekor: boolean; yeniEnIyi: boolean; enIyi: number } {
  const t = il.toplam;
  t.ucus++;
  t.mesafe += Math.max(0, Math.round(u.mesafe));
  t.bocek += u.bocek;
  t.buyukYanki += u.buyukYanki;
  t.sure += Math.max(0, u.sure);
  if (u.son === "carpma") t.carpma++;
  let yeniRekor = false, yeniEnIyi = false, enIyi = 0;
  if (u.bolumId) {
    const k = (il.bolumler[u.bolumId] ||= { enIyi: 0, bitirme: 0, deneme: 0 });
    k.deneme++;
    if (u.son === "tamam") {
      k.bitirme++;
      if (!k.enIyi || u.sure < k.enIyi) { k.enIyi = Math.round(u.sure * 100) / 100; yeniEnIyi = true; }
    }
    enIyi = k.enIyi;
  } else if (u.skor > il.rekor) { il.rekor = u.skor; yeniRekor = true; }
  return { yeniRekor, yeniEnIyi, enIyi };
}

/** Kaç bölüm en az bir kez bitirildi (yalnız şu an oyunda olan bölümler sayılır). */
export function bitirilenSayisi(il: Ilerleme, kimlikler: string[]): number {
  return kimlikler.filter(id => (il.bolumler[id]?.bitirme || 0) > 0).length;
}

/** Süreyi okunur yazar: 75 → "1 dk 15 sn", 3725 → "1 sa 2 dk". */
export function sureYaz(sn: number): string {
  const s = Math.round(sn);
  if (s < 60) return `${s} sn`;
  const dk = Math.floor(s / 60);
  if (dk < 60) return `${dk} dk ${s % 60} sn`;
  return `${Math.floor(dk / 60)} sa ${dk % 60} dk`;
}

/** Yolu okunur yazar (oyunda 100 birim = 1 puan = yaklaşık 1 metre sayılır). */
export function mesafeYaz(birim: number): string {
  const m = Math.round(birim / 100);
  return m >= 1000 ? `${(m / 1000).toFixed(1).replace(".", ",")} km` : `${m} m`;
}

// ---------------------------------------------------------------- tarayıcı (localStorage her zaman try/catch içinde)
export function ilerlemeOku(): Ilerleme {
  try {
    const metin = localStorage.getItem(ANAHTAR);
    if (metin) return ilerlemeCoz(metin);
    const bolumler: Record<string, string | null> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const a = localStorage.key(i);
      if (a && a.startsWith("yanki.bolum.")) bolumler[a.slice(12)] = localStorage.getItem(a);
    }
    return ilerlemeCoz(null, { rekor: localStorage.getItem("yanki.rekor"), bolumler });
  } catch { return bosIlerleme(); }
}

export function ilerlemeYaz(il: Ilerleme): void {
  try { localStorage.setItem(ANAHTAR, JSON.stringify(il)); } catch { /* gizli sekme: bu oturumda geçerli kalır */ }
}
