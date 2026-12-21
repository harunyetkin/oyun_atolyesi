// 3B model önizleme yardımcıları: glTF'in dış dosyalarını (.bin, dokular) masaüstü kabuğundan okuyup tek parça hâline getirir.
// Atölye modelleri oyun klasörünün varliklar/ altından yalnız okur; hiçbir şey yazmaz. DOM'suz kısımlar birim testli.

/** Oyun içeriği ekranında 3B modeller sayfasının (sanal dosya) adı. */
export const MODELLER_SAYFASI = "#modeller";

/** Dosya uzantısına göre MIME türü (data: adresleri için). */
export function mimeTuru(yol: string): string {
  const u = yol.toLowerCase().split(".").pop();
  return u === "png" ? "image/png" : u === "jpg" || u === "jpeg" ? "image/jpeg" : u === "webp" ? "image/webp" : "application/octet-stream";
}

/** glTF'in bulunduğu klasöre göre göreli adresi çözer ("../doku/a.png" → "varliklar/modeller/doku/a.png"). URL kodlaması açılır. */
export function goreliCoz(gltfYolu: string, uri: string): string {
  const parca = gltfYolu.split("/").slice(0, -1);
  for (const p of decodeURIComponent(uri).split("/")) {
    if (p === "..") parca.pop();
    else if (p && p !== ".") parca.push(p);
  }
  return parca.join("/");
}

/** glTF'teki dış dosya adresleri (buffers[].uri, images[].uri; data: olanlar hariç). */
export function disAdresler(gltf: any): string[] {
  const l: string[] = [];
  for (const b of Array.isArray(gltf?.buffers) ? gltf.buffers : []) if (typeof b?.uri === "string" && !b.uri.startsWith("data:")) l.push(b.uri);
  for (const i of Array.isArray(gltf?.images) ? gltf.images : []) if (typeof i?.uri === "string" && !i.uri.startsWith("data:")) l.push(i.uri);
  return [...new Set(l)];
}

/** Dış adresleri, `oku` ile alınan base64 içeriklerle data: adresine çevirir (yerinde). Okunamayan dosyalar listede döner. */
export async function disDosyalariGom(gltf: any, gltfYolu: string, oku: (yol: string) => Promise<string>): Promise<string[]> {
  const eksik: string[] = [];
  const cevir = new Map<string, string>();
  for (const uri of disAdresler(gltf)) {
    const yol = goreliCoz(gltfYolu, uri);
    try { cevir.set(uri, `data:${mimeTuru(yol)};base64,${await oku(yol)}`); } catch { eksik.push(yol); }
  }
  for (const b of gltf.buffers || []) if (cevir.has(b.uri)) b.uri = cevir.get(b.uri);
  for (const i of gltf.images || []) if (cevir.has(i.uri)) i.uri = cevir.get(i.uri);
  return eksik;
}

/** base64 → ArrayBuffer. */
export function base64Coz(b64: string): ArrayBuffer {
  const s = atob(b64), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return u.buffer;
}

/** Bayt sayısını okunur yazar: 2,4 MB / 830 KB. */
export function boyutYaz(b: number): string {
  if (b >= 1024 * 1024) return (b / 1024 / 1024).toFixed(1).replace(".", ",") + " MB";
  return Math.max(1, Math.round(b / 1024)) + " KB";
}

/** Model listesini klasöre göre gruplar: "varliklar/modeller/sandik/sandik.gltf" → grup "modeller", ad "sandik". */
export function modelGruplari(l: { yol: string; boyut: number }[]): [string, { yol: string; boyut: number; ad: string }[]][] {
  const m = new Map<string, { yol: string; boyut: number; ad: string }[]>();
  for (const x of l) {
    const p = x.yol.split("/");
    const grup = p.slice(1, -2).join("/") || p[1] || "varliklar";
    const ad = p[p.length - 1].replace(/\.(glb|gltf)$/i, "");
    (m.get(grup) || m.set(grup, []).get(grup)!).push({ ...x, ad });
  }
  return [...m.entries()];
}
