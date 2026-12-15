// Strateji → 3B harita (strateji/harita3d.json): başkent kalelerinin parçaları için yardımcılar (DOM'suz, birim testli).
// Kale: { yaw, yaricap_cm, bayrak_yukseklik_cm, parcalar: [{ model, olcu: "taban" | "yukseklik", boy_cm, konum: [x, y], yaw? }] } ya da tek `model`.
// konum hücre biriminde (bir hücre 200 cm; +x doğu, +y güney); yaw 0 = kapı güneyde (kameraya dönük). Biçim: hikaye_oyun/icerik/BICIM.md "harita3d".

export const HARITA3D_DOSYASI = "strateji/harita3d.json";
/** Bir hücre kaç santim. */
export const HUCRE_CM = 200;

export interface KaleParcasi { model: string; olcu?: "taban" | "yukseklik" | string; boy_cm: number; konum: [number, number]; yaw?: number; [diger: string]: unknown }
export interface Kale { yaw?: number; yaricap_cm?: number; bayrak_yukseklik_cm?: number; parcalar?: KaleParcasi[]; model?: string; [diger: string]: unknown }
/** Düzenlenebilir bir kale: varsayılan (yerlesim.kale) ya da bir kültür temasının kalesi (temalar.<tema>.kale). */
export interface KaleYeri { anahtar: string; ad: string; yol: string[] }

const TEMA_ADLARI: Record<string, string> = { kiyi: "Kıyı", orman: "Orman", dag: "Dağ", bozkir: "Bozkır", col: "Çöl", yayla: "Yayla" };

/** Dosyadaki kaleler: önce varsayılan, sonra kalesi olan temalar. */
export function kaleYerleri(h3: any): KaleYeri[] {
  const l: KaleYeri[] = [];
  if (h3?.yerlesim?.kale && typeof h3.yerlesim.kale === "object") l.push({ anahtar: "varsayilan", ad: "Varsayılan (temasız)", yol: ["yerlesim", "kale"] });
  for (const [t, v] of Object.entries<any>(h3?.temalar && typeof h3.temalar === "object" ? h3.temalar : {}))
    if (v && typeof v === "object" && v.kale && typeof v.kale === "object") l.push({ anahtar: t, ad: TEMA_ADLARI[t] || t, yol: ["temalar", t, "kale"] });
  return l;
}
/** Kalesi olmayan temalar (yeni kale eklenebilir; o temada varsayılan kale kullanılır). */
export const kalesizTemalar = (h3: any): string[] =>
  Object.entries<any>(h3?.temalar && typeof h3.temalar === "object" ? h3.temalar : {}).filter(([k, v]) => k !== "not" && !k.startsWith("_") && v && typeof v === "object" && !v.kale).map(([k]) => k);
export const temaAdi = (t: string) => TEMA_ADLARI[t] || t;

export function kaleAl(h3: any, yol: string[]): Kale | undefined {
  let o = h3;
  for (const p of yol) o = o?.[p];
  return o && typeof o === "object" ? o : undefined;
}

/** Konumu 0,05 hücreye yuvarlar (sürüklerken). */
export const yuvarla = (v: number) => Math.round(v * 20) / 20;

/** Parçanın kuşbakışı izi (hücre): "taban" ölçülü parçada boy tabanın büyüklüğüdür; "yukseklik"te tabanı yüksekliğin yarısı sayılır (yaklaşık). */
export function parcaIzi(p: KaleParcasi): number {
  const boy = typeof p.boy_cm === "number" && p.boy_cm > 0 ? p.boy_cm : 100;
  return (p.olcu === "taban" ? boy : boy * 0.5) / HUCRE_CM;
}

/** Tek `model`li eski biçimi parçalara çevirir (krokide düzenlenebilsin). */
export function parcalaraCevir(k: Kale): void {
  if (Array.isArray(k.parcalar) || !k.model) return;
  k.parcalar = [{ model: k.model, olcu: "taban", boy_cm: typeof k.boy_cm === "number" ? (k.boy_cm as number) : 320, konum: [0, 0] }];
  delete k.model; delete k.boy_cm;
}

/** Yeni parça: seçili parçanın (yoksa sonuncunun) kopyası, biraz kaydırılmış; yeni parçanın sırası döner. */
export function parcaEkle(k: Kale, kaynak?: number): number {
  k.parcalar ||= [];
  const l = k.parcalar;
  const ornek = l[kaynak ?? l.length - 1];
  const yeni: KaleParcasi = ornek ? { ...structuredClone(ornek), konum: [yuvarla(ornek.konum[0] + 0.3), yuvarla(ornek.konum[1])] }
    : { model: "", olcu: "yukseklik", boy_cm: 150, konum: [0, 0] };
  l.push(yeni);
  return l.length - 1;
}

export interface KaleUyarisi { kale: string; parca?: number; metin: string }
/** Kalelerdeki olası sorunlar: parçası da modeli de olmayan kale, modeli boş parça, Unreal yolu olmayan model, boyu olmayan parça,
 *  evlerin başladığı yarıçapın dışına taşan parça. */
export function kaleUyarilari(h3: any): KaleUyarisi[] {
  const u: KaleUyarisi[] = [];
  for (const y of kaleYerleri(h3)) {
    const k = kaleAl(h3, y.yol)!;
    const l = Array.isArray(k.parcalar) ? k.parcalar : [];
    if (!l.length && !k.model) u.push({ kale: y.anahtar, metin: `${y.ad}: kalenin hiç parçası yok.` });
    const r = typeof k.yaricap_cm === "number" ? k.yaricap_cm / HUCRE_CM : undefined;
    l.forEach((p, i) => {
      const ad = `${y.ad}, ${i + 1}. parça`;
      if (!p.model) u.push({ kale: y.anahtar, parca: i, metin: `${ad}: model yok (oyunda görünmez).` });
      else if (!p.model.startsWith("/Game/")) u.push({ kale: y.anahtar, parca: i, metin: `${ad}: model bir Unreal yolu değil ("/Game/..." ile başlamalı).` });
      if (!(typeof p.boy_cm === "number" && p.boy_cm > 0)) u.push({ kale: y.anahtar, parca: i, metin: `${ad}: boyu yok.` });
      if (!Array.isArray(p.konum) || p.konum.length !== 2) u.push({ kale: y.anahtar, parca: i, metin: `${ad}: konumu yok.` });
      else if (r !== undefined && Math.hypot(p.konum[0], p.konum[1]) + parcaIzi(p) / 2 > r + 1e-9)
        u.push({ kale: y.anahtar, parca: i, metin: `${ad}: kale yarıçapının dışına taşıyor (evler üstüne gelebilir).` });
    });
  }
  return u;
}
