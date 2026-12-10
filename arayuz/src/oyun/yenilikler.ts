// Strateji → yenilik ağacı (strateji/kurallar.json → devlet.yenilikler): çağlara göre sütunlar, gereklilikler, etkiler.
// Biçim: hikaye_oyun/icerik/BICIM.md "devlet". DOM'suz yardımcılar (birim testli); ekran Yenilikler.tsx.

export interface Yenilik { id: string; ad: string; aciklama?: string; cag: number; maliyet?: number; gerekli?: string[]; etkiler?: Record<string, number>; [diger: string]: unknown }

export const KURALLAR_DOSYASI = "strateji/kurallar.json";

/** Oyunun tanıdığı etki anahtarları: [anahtar, görünen ad, açıklama]. */
export const YENILIK_ETKILERI: [string, string, string][] = [
  ["vergi", "Vergi", "oran (0,05 = %5 fazla)"],
  ["asker_gucu", "Asker gücü", "oran"],
  ["nufus_artisi", "Nüfus artışı", "oran (aylık)"],
  ["kusatma", "Kuşatma", "oran"],
  ["ikmal", "İkmal", "oran"],
  ["ticaret", "Ticaret", "oran"],
  ["arastirma", "Araştırma", "oran"],
  ["faiz", "Borç faizi", "oran (eksi = ucuzlar)"],
  ["memnuniyet", "Memnuniyet", "puan"],
  ["insa_maliyeti", "İnşa maliyeti indirimi", "oran (en çok 0,5)"],
  ["dogrudan_sinir", "Doğrudan yönetilen il", "il sayısı"],
  ["erzak", "Kale erzakı", "ay"],
];

export const yenilikleriAl = (kurallar: any): Yenilik[] => (Array.isArray(kurallar?.devlet?.yenilikler) ? kurallar.devlet.yenilikler : []);
export const cagAdlari = (kurallar: any): string[] => (Array.isArray(kurallar?.devlet?.cag_adlari) ? kurallar.devlet.cag_adlari : []);

/** Gösterilecek çağ sayısı: adı olan çağlar ve yeniliklerin kullandığı en büyük çağ. */
export function cagSayisi(kurallar: any): number {
  return Math.max(1, cagAdlari(kurallar).length, ...yenilikleriAl(kurallar).map(y => (Number.isInteger(y.cag) ? y.cag : 1)));
}

/** Bir yeniliğin bütün öncülleri (dolaylı olanlar da). */
export function oncullar(liste: Yenilik[], id: string): Set<string> {
  const harita = new Map(liste.map(y => [y.id, y]));
  const sonuc = new Set<string>(), yigin = [...(harita.get(id)?.gerekli || [])];
  while (yigin.length) {
    const g = yigin.pop()!;
    if (sonuc.has(g)) continue;
    sonuc.add(g);
    yigin.push(...(harita.get(g)?.gerekli || []));
  }
  return sonuc;
}

/** Bu yeniliği gerektiren (doğrudan ya da dolaylı) yenilikler. */
export function ardillar(liste: Yenilik[], id: string): Set<string> {
  return new Set(liste.filter(y => y.id !== id && oncullar(liste, y.id).has(id)).map(y => y.id));
}

/** Kimlik değişince gereklilik başvurularını da günceller (kurallar.json nesnesinde). */
export function yenilikKimligiDegistir(kurallar: any, eski: string, yeni: string): void {
  for (const y of yenilikleriAl(kurallar)) {
    if (y.id === eski) y.id = yeni;
    if (Array.isArray(y.gerekli)) y.gerekli = y.gerekli.map(g => (g === eski ? yeni : g));
  }
  // görev hedeflerinde yenilik kimliği geçebilir (tur: "yenilik" sayı tutar, kimlik değil) — dokunulmaz
}

/** Yeniliği siler; başkalarının gereklilik listesinden de çıkarır. */
export function yenilikSil(kurallar: any, id: string): void {
  const d = kurallar.devlet;
  d.yenilikler = yenilikleriAl(kurallar).filter(y => y.id !== id);
  for (const y of d.yenilikler) if (Array.isArray(y.gerekli)) { y.gerekli = y.gerekli.filter((g: string) => g !== id); if (!y.gerekli.length) delete y.gerekli; }
}

export interface YenilikUyarisi { id?: string; metin: string }

/** Ağaçtaki sorunlar: aynı kimlik, bilinmeyen/döngülü/aynı ya da sonraki çağdan gereklilik, bilinmeyen etki, çağsız yenilik. */
export function yenilikUyarilari(kurallar: any): YenilikUyarisi[] {
  const u: YenilikUyarisi[] = [];
  const liste = yenilikleriAl(kurallar);
  const harita = new Map<string, Yenilik>();
  const sayac = new Map<string, number>();
  for (const y of liste) { sayac.set(y.id, (sayac.get(y.id) || 0) + 1); harita.set(y.id, y); }
  const etkiler = new Set(YENILIK_ETKILERI.map(e => e[0]));
  for (const y of liste) {
    const ad = y.ad || y.id;
    if (!y.id || !/^[a-z0-9_]+$/.test(y.id)) u.push({ id: y.id, metin: `"${ad}": kimlik küçük harf, rakam ve _ olmalı.` });
    if ((sayac.get(y.id) || 0) > 1) u.push({ id: y.id, metin: `"${y.id}" kimliği birden çok yenilikte var.` });
    if (!Number.isInteger(y.cag) || y.cag < 1) u.push({ id: y.id, metin: `${ad}: çağı yok (1, 2, 3…).` });
    else if (y.cag > cagAdlari(kurallar).length && cagAdlari(kurallar).length) u.push({ id: y.id, metin: `${ad}: ${y.cag}. çağın adı yok (çağ adları listesine ekle).` });
    for (const g of y.gerekli || []) {
      const o = harita.get(g);
      if (!o) u.push({ id: y.id, metin: `${ad}: gerekli "${g}" yeniliği yok.` });
      else if (o.cag > y.cag) u.push({ id: y.id, metin: `${ad}: gerekli "${o.ad || g}" daha sonraki bir çağda (${o.cag}).` });
    }
    if (oncullar(liste, y.id).has(y.id)) u.push({ id: y.id, metin: `${ad}: gereklilikler kendine dönüyor (döngü); hiç araştırılamaz.` });
    for (const [k, v] of Object.entries(y.etkiler || {})) {
      if (!etkiler.has(k)) u.push({ id: y.id, metin: `${ad}: "${k}" etkisini oyun tanımıyor.` });
      if (typeof v !== "number") u.push({ id: y.id, metin: `${ad}: "${k}" etkisinin değeri sayı değil.` });
    }
  }
  return u;
}

/** Etkilerin kısa yazısı (kartta): "Vergi +5%, Erzak +2 ay". */
export function etkiOzeti(e: Record<string, number> | undefined): string {
  return Object.entries(e || {}).map(([k, v]) => {
    const t = YENILIK_ETKILERI.find(x => x[0] === k);
    const ad = t?.[1] || k, oran = t && t[2].startsWith("oran");
    const isaret = v > 0 ? "+" : "";
    return oran ? `${ad} ${isaret}${Math.round(v * 1000) / 10}%` : `${ad} ${isaret}${v}${t?.[2] === "ay" ? " ay" : ""}`;
  }).join(", ");
}

/** Yeni yenilik için listede olmayan kimlik. */
export function yeniYenilikKimligi(liste: Yenilik[], on = "yeni_yenilik"): string {
  const var_ = new Set(liste.map(y => y.id));
  let id = on, i = 1;
  while (var_.has(id)) id = `${on}_${++i}`;
  return id;
}
