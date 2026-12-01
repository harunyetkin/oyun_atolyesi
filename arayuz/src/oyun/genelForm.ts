// Genel form düzenleyicisinin hesapları (DOM'suz, birim testli): alan türü, alan adı, not alanları, arama.

export type GenelTur = "sayi" | "mantik" | "renk" | "yazi" | "aralik" | "sayiListesi" | "yaziListesi" | "tablo" | "nesne" | "nesneListesi" | "bos" | "karisik";

const RENK = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i;
const sayiMi = (v: unknown) => typeof v === "number" && Number.isFinite(v);

/** Bir değerin form türü. */
export function tur(v: unknown): GenelTur {
  if (v === null || v === undefined) return "bos";
  if (typeof v === "number") return "sayi";
  if (typeof v === "boolean") return "mantik";
  if (typeof v === "string") return RENK.test(v) ? "renk" : "yazi";
  if (Array.isArray(v)) {
    if (!v.length) return "yaziListesi";   // boş liste: en sık yazı listesi (ör. ad listesi)
    if (v.every(sayiMi)) return v.length === 2 ? "aralik" : "sayiListesi";
    if (v.every(x => typeof x === "string")) return "yaziListesi";
    if (v.every(x => Array.isArray(x) && x.every(sayiMi))) return "tablo";
    if (v.every(x => x && typeof x === "object" && !Array.isArray(x))) return "nesneListesi";
    return "karisik";
  }
  if (typeof v === "object") return "nesne";
  return "karisik";
}

/** Oyunun açıklama notu olan alanlar: düzenlenmez, soluk yazı olarak gösterilir. */
export const notMu = (k: string) => k === "not" || k.endsWith("_not") || k.startsWith("_");

/** Bazı sık alan adlarının Türkçe yazımı (dosyada ASCII). Bilinmeyenler: _ → boşluk, ilk harf büyük. */
const SOZLUK: Record<string, string> = {
  ad: "Ad", aciklama: "Açıklama", renk: "Renk", ulke: "Ülke", ulkeler: "Ülkeler", nufus: "Nüfus", gelisim: "Gelişim", yonetim: "Yönetim",
  inanc: "İnanç", kultur: "Kültür", kulturler: "Kültürler", yapilar: "Yapılar", yasalar: "Yasalar", sure: "Süre", olasilik: "Olasılık",
  oran: "Oran", gun: "Gün", yil: "Yıl", ay: "Ay", buyukluk: "Büyüklük", genislik: "Genişlik", yukseklik: "Yükseklik", ozellikler: "Özellikler",
  etkiler: "Etkiler", secenekler: "Seçenekler", sonuclar: "Sonuçlar", kosullar: "Koşullar", baslik: "Başlık", metin: "Metin", tur: "Tür",
  agaclar: "Ağaçlar", turler: "Türler", kisiler: "Kişiler", olaylar: "Olaylar", hedefler: "Hedefler", odul: "Ödül", deger: "Değer",
};
export function alanAdi(k: string): string {
  if (!k) return "";
  if (SOZLUK[k]) return SOZLUK[k];
  const s = k.replace(/_/g, " ");
  return s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
}

/** Liste öğesinin başlığı: ad, id ya da sıra numarası. */
export function ogeBasligi(o: Record<string, unknown>, i: number): string {
  const ad = typeof o.ad === "string" ? o.ad : typeof o.baslik === "string" ? o.baslik : "";
  const id = typeof o.id === "string" ? o.id : "";
  return ad && id && ad !== id ? `${ad} (${id})` : ad || id || `${i + 1}.`;
}

/** Aramada bu alan (ya da içindeki bir alan) görünmeli mi: yol ya da değer metni aranan sözcüğü içerir. */
export const ARAMA_ESIK = 400;
export function aramaUyar(arama: string, yol: (string | number)[], v: unknown, derinlik = 0): boolean {
  if (!arama) return true;
  const kucuk = (s: string) => s.toLocaleLowerCase("tr");
  if (yol.some(p => typeof p === "string" && kucuk(p).includes(arama))) return true;
  if (typeof v === "string") return kucuk(v).includes(arama);
  if (derinlik > 6 || v === null || typeof v !== "object") return false;
  return Object.entries(v as Record<string, unknown>).some(([k, x]) => aramaUyar(arama, [...yol, k], x, derinlik + 1));
}

/** Atölye'de açılmayan (üretilmiş, çok büyük) dosyalar: harita ızgaraları ve ölçülmüş ekipman/yüzey verisi. Elle düzenlenmez. */
export const URETILMIS_VERI = [/^strateji\/haritalar\/[^/]+\/harita\.json$/, /^ekipman\//, /^yuzey\//];
export const uretilmisMi = (yol: string) => URETILMIS_VERI.some(r => r.test(yol));
