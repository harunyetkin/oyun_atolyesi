// Strateji olayları (hikaye_oyun/icerik/strateji/olaylar.json) için DOM'suz yardımcılar: kataloglar, sonuç türleri, uyarılar.
// Biçim: hikaye_oyun/icerik/BICIM.md "strateji/olaylar.json" (sürüm 3: koşul `meslek`, `yolda`, `afet`; sonuç `sahne` vb.).
// Olayların içeriği (hangi olay, ne anlatır, hangi sonuç) Harun'undur; burası yalnızca düzenleme aracıdır.

export interface OlaySonucu { tur: string; hedef?: string; deger?: number; olasilik?: number; [diger: string]: unknown }
export interface OlaySecenegi { metin: string; sonuclar: OlaySonucu[]; [diger: string]: unknown }
export interface Olay {
  id: string; baslik: string; metin: string;
  kosullar?: Record<string, unknown>;
  aylik_olasilik?: number; bekleme_yil?: number; tek_sefer?: boolean;
  secenekler: OlaySecenegi[];
  [diger: string]: unknown;
}

export const OLAY_DOSYASI = "strateji/olaylar.json";

/** Koşuldaki roller ([değer, görünen ad]). */
export const ROLLER: [string, string][] = [["hukumdar", "Hükümdar"], ["bey", "Vasal bey"], ["konsey", "Konsey üyesi"], ["soylu", "Unvansız soylu"], ["halk", "Halktan"]];
export const NITELIKLER: [string, string][] = [["yonetim", "Yönetim"], ["diplomasi", "Diplomasi"], ["askerlik", "Askerlik"], ["entrika", "Entrika"]];
/** Metindeki yer tutucular: oyun bunları oyuncunun durumuna göre doldurur. */
export const YER_TUTUCULAR: [string, string][] = [["{ad}", "oyuncunun adı"], ["{hukumdar}", "efendisi / hükümdarı"], ["{ulke}", "ülkesi"], ["{bolge}", "bölgesi"], ["{es}", "eşi"]];

/** Sonuç türleri: görünen ad, hedefin kaynağı (yoksa hedef yok) ve değer olup olmadığı. */
export type HedefKaynagi = "nitelik" | "ozellik" | "afet" | "karsilasma";
export const SONUC_TURLERI: Record<string, { ad: string; hedef?: HedefKaynagi; deger: boolean; aciklama: string }> = {
  altin: { ad: "Altın", deger: true, aciklama: "Hazineye eklenir (eksi = harcanır)." },
  nitelik: { ad: "Nitelik", hedef: "nitelik", deger: true, aciklama: "Oyuncunun niteliği artar/azalır." },
  ozellik_ekle: { ad: "Özellik ekle", hedef: "ozellik", deger: false, aciklama: "Oyuncu bu özelliği kazanır (zıttı kalkar)." },
  ozellik_sil: { ad: "Özellik sil", hedef: "ozellik", deger: false, aciklama: "Oyuncu bu özelliği kaybeder." },
  sadakat: { ad: "Efendiye sadakat", deger: true, aciklama: "Vasalken efendisine sadakati." },
  vasal_sadakat: { ad: "Vasalların sadakati", deger: true, aciklama: "Hükümdarken bütün vasalların sadakati." },
  memnuniyet: { ad: "Halkın memnuniyeti", deger: true, aciklama: "Oyuncunun bölgelerindeki halk." },
  iliski: { ad: "Ülkelerle ilişki", deger: true, aciklama: "Bütün ülkelerin oyuncuya bakışı." },
  bagimsizlik: { ad: "Bağımsızlık", deger: false, aciklama: "Vasalken efendisinden ayrılır." },
  konsey_istifa: { ad: "Konseyden istifa", deger: false, aciklama: "Oyuncu konsey koltuğunu bırakır." },
  afet_kisalt: { ad: "Afeti kısalt", hedef: "afet", deger: true, aciklama: "Bölgedeki afetin süresi bu kadar ay kısalır." },
  meslek_deneyim: { ad: "Meslek deneyimi", deger: true, aciklama: "Oyuncunun mesleğindeki deneyimi." },
  meslek_birak: { ad: "Mesleği bırak", deger: false, aciklama: "Oyuncu mesleğini bırakır." },
  san: { ad: "Şan", deger: true, aciklama: "Oyuncunun şanı (ünü)." },
  yara: { ad: "Yara", deger: true, aciklama: "1 = yaralanır, 2 = ağır yaralanır." },
  sahne: { ad: "3D sahneye in (karşılaşma)", hedef: "karsilasma", deger: false, aciklama: "Oyuncu açık araziye iner; karşılaşma kurallar.json'da." },
};

/** Koşul alanlarından bu düzenleyicinin tanıdıkları (gerisi "diğer koşullar" olarak ham gösterilir). */
export const BILINEN_KOSULLAR = ["roller", "yas_en_az", "yas_en_cok", "ozellik", "ozellik_yok", "nitelik_en_az", "altin_en_az", "savasta", "evli",
  "yolda", "sadakat_en_cok", "meslek", "afet"];

const adli = (l: unknown, alan = "ad"): [string, string][] =>
  (Array.isArray(l) ? l : []).filter((x: any) => x && typeof x.id === "string")
    .map((x: any) => [x.id, x[alan] && x[alan] !== x.id ? `${x[alan]} (${x.id})` : x.id]);

/** Kişi özellikleri (kurallar.json kisiler.ozellikler). */
export const ozellikKatalogu = (tum?: Record<string, any>) => adli(tum?.["strateji/kurallar.json"]?.kisiler?.ozellikler);
/** Afetler (kurallar.json afetler). */
export const afetKatalogu = (tum?: Record<string, any>) => adli(tum?.["strateji/kurallar.json"]?.afetler);
/** Meslekler (meslekler.json); başına "herhangi bir meslek" ve "mesleksiz". */
export const meslekKatalogu = (tum?: Record<string, any>): [string, string][] =>
  [["*", "Herhangi bir meslek (*)"], ["yok", "Mesleksiz (yok)"], ...adli(tum?.["strateji/meslekler.json"]?.meslekler)];
/** 3D karşılaşmalar (kurallar.json karsilasmalar: kimlik → { ad, … }). */
export const karsilasmaKatalogu = (tum?: Record<string, any>): [string, string][] =>
  Object.entries(tum?.["strateji/kurallar.json"]?.karsilasmalar || {}).filter(([k, v]) => k !== "not" && !k.startsWith("_") && v && typeof v === "object")
    .map(([k, v]: [string, any]) => [k, v.ad ? `${v.ad} (${k})` : k]);

export function hedefKatalogu(kaynak: HedefKaynagi | undefined, tum?: Record<string, any>): [string, string][] {
  switch (kaynak) {
    case "nitelik": return NITELIKLER;
    case "ozellik": return ozellikKatalogu(tum);
    case "afet": return afetKatalogu(tum);
    case "karsilasma": return karsilasmaKatalogu(tum);
    default: return [];
  }
}

/** Metinde geçen ama oyunun tanımadığı yer tutucular. */
export function bilinmeyenYerTutucular(metin: string): string[] {
  const bilinen = new Set(YER_TUTUCULAR.map(y => y[0]));
  return [...new Set((metin || "").match(/\{[^{}]*\}/g) || [])].filter(y => !bilinen.has(y));
}

/** Yeni boş olay (güvenli tek seçenekli). */
export function yeniOlay(id: string): Olay {
  return { id, baslik: "Yeni olay", metin: "", kosullar: {}, aylik_olasilik: 0.02, bekleme_yil: 5,
    secenekler: [{ metin: "Bir şey yapma", sonuclar: [] }] };
}

export interface OlayUyarisi { olay?: string; metin: string }

/** Dosyadaki sorunlar (oyunun yanlış anlayacağı ya da hiç göstermeyeceği durumlar). */
export function olayUyarilari(veri: any, tum?: Record<string, any>): OlayUyarisi[] {
  const u: OlayUyarisi[] = [];
  const olaylar: Olay[] = Array.isArray(veri?.olaylar) ? veri.olaylar : [];
  const sayac = new Map<string, number>();
  for (const o of olaylar) sayac.set(o.id, (sayac.get(o.id) || 0) + 1);
  const katalog = (k: HedefKaynagi) => new Set(hedefKatalogu(k, tum).map(x => x[0]));
  const ozellikler = katalog("ozellik"), afetler = katalog("afet"), karsilasmalar = katalog("karsilasma");
  const meslekler = new Set(meslekKatalogu(tum).map(x => x[0]));
  const varMi = (k: Set<string>, id: string) => k.size === 0 || k.has(id);   // katalog yoksa denetleme
  for (const o of olaylar) {
    const ad = o.id || "(kimliksiz)";
    if (!o.id || !/^[a-z0-9_]+$/.test(o.id)) u.push({ olay: o.id, metin: `"${ad}": kimlik küçük harf, rakam ve _ olmalı.` });
    if ((sayac.get(o.id) || 0) > 1) u.push({ olay: o.id, metin: `"${ad}" kimliği birden çok olayda var; oyun yalnız birini kullanır.` });
    if (!o.secenekler?.length) u.push({ olay: o.id, metin: `"${ad}": hiç seçenek yok; oyuncu karar veremez.` });
    const p = o.aylik_olasilik;
    if (typeof p === "number" && (p < 0 || p > 1)) u.push({ olay: o.id, metin: `"${ad}": aylık olasılık 0 ile 1 arasında olmalı.` });
    const k = o.kosullar || {};
    if (k.yolda === true && (p || 0) > 0) u.push({ olay: o.id, metin: `"${ad}": yol olayının aylık olasılığı 0 olmalı (yolculukta ayrıca seçilir).` });
    if (!k.yolda && !p) u.push({ olay: o.id, metin: `"${ad}": aylık olasılık 0; bu olay hiç gelmez.` });
    for (const y of bilinmeyenYerTutucular(o.metin)) u.push({ olay: o.id, metin: `"${ad}": metindeki ${y} oyunda tanımlı değil (olduğu gibi görünür).` });
    for (const alan of ["ozellik", "ozellik_yok"]) for (const id of (k[alan] as string[]) || [])
      if (!varMi(ozellikler, id)) u.push({ olay: o.id, metin: `"${ad}": koşuldaki "${id}" özelliği kurallar.json'da yok.` });
    for (const id of (k.afet as string[]) || []) if (!varMi(afetler, id)) u.push({ olay: o.id, metin: `"${ad}": koşuldaki "${id}" afeti kurallar.json'da yok.` });
    for (const id of (k.meslek as string[]) || []) if (meslekler.size > 2 && !meslekler.has(id)) u.push({ olay: o.id, metin: `"${ad}": koşuldaki "${id}" mesleği meslekler.json'da yok.` });
    (o.secenekler || []).forEach((s, i) => {
      const sa = `"${ad}" ${i + 1}. seçenek`;
      if (!s.metin?.trim()) u.push({ olay: o.id, metin: `${sa}: yazısı boş.` });
      for (const r of s.sonuclar || []) {
        const t = SONUC_TURLERI[r.tur];
        if (!t) { u.push({ olay: o.id, metin: `${sa}: "${r.tur}" sonuç türü bilinmiyor (oyun yok sayabilir).` }); continue; }
        if (t.hedef && !r.hedef) u.push({ olay: o.id, metin: `${sa}: "${t.ad}" sonucunun hedefi seçilmemiş.` });
        else if (t.hedef && r.hedef && !varMi(katalog(t.hedef), r.hedef)) u.push({ olay: o.id, metin: `${sa}: "${r.hedef}" hedefi bulunamadı.` });
        if (t.deger && typeof r.deger !== "number") u.push({ olay: o.id, metin: `${sa}: "${t.ad}" sonucunun değeri yok.` });
        if (typeof r.olasilik === "number" && (r.olasilik < 0 || r.olasilik > 1)) u.push({ olay: o.id, metin: `${sa}: olasılık 0 ile 1 arasında olmalı.` });
      }
    });
  }
  return u;
}

/** Bir olayın kısa özeti (listede): koşul rolleri ve seçenek sayısı. */
export function olayOzeti(o: Olay): string {
  const k = o.kosullar || {};
  const parca: string[] = [];
  if (k.yolda) parca.push("yolda");
  else if (typeof o.aylik_olasilik === "number") parca.push(`ayda %${Math.round(o.aylik_olasilik * 1000) / 10}`);
  if (Array.isArray(k.roller) && k.roller.length) parca.push((k.roller as string[]).map(r => ROLLER.find(x => x[0] === r)?.[1] || r).join("/"));
  if (Array.isArray(k.meslek) && k.meslek.length) parca.push(`${k.meslek.length} meslek`);
  parca.push(`${o.secenekler?.length || 0} seçenek`);
  return parca.join(" · ");
}
