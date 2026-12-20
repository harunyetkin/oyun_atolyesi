// Puan önizleme: oyundaki bütün seçimlerin (konuşma cevapları, karakter oluşturma soruları ve görünüm seçenekleri, haritadaki eşyalar,
// sandıklar, seçilebilir bedenler…) hangi ölçeğe ne kadar puan verdiğini toplar (DOM'suz, birim testli).
// Kaynak: her içerik dosyasındaki `puanlar: { olcek_id: sayı }` nesneleri (strateji dosyaları hariç). Ölçekler oyun.json `olcekler`.
// Puanlar ve ölçekler Harun'undur (psikolojiye dayalı); burada yalnız gösterilir.

export interface PuanKaynagi { dosya: string; yol: string; baslik: string; puanlar: Record<string, number> }
export interface Olcek { id: string; ad: string; aciklama?: string }

/** Dosyanın türü (süzgeç için). */
export function kaynakTuru(dosya: string): "konusma" | "karakter" | "harita" | "diger" {
  if (dosya.startsWith("diyaloglar/")) return "konusma";
  if (dosya === "karakter_olusturma.json" || dosya === "karakterler.json") return "karakter";
  if (dosya.startsWith("haritalar/")) return "harita";
  return "diger";
}

const etiket = (o: any): string | undefined => {
  for (const k of ["soru", "ad", "metin", "id", "deger"]) if (typeof o?.[k] === "string" && o[k].trim()) return o[k].trim();
  return undefined;
};
const kisa = (s: string, n = 60) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

/** Bütün içerikteki puan kaynakları. Başlık, yol boyunca geçilen nesnelerin adlarından kurulur: konuşmada "düğüm › cevap",
 *  karakter oluşturmada "soru › cevap" ya da "ayar › seçenek", haritada "kapı sorusu › kapı". Sıfır puanlar atlanır; puanı hiç olmayan
 *  seçimler de listede (boş `puanlar`) kalır — önizleme onları ayrıca sayar. */
export function puanKaynaklari(tum: Record<string, any>): PuanKaynagi[] {
  const l: PuanKaynagi[] = [];
  const gez = (o: any, yol: (string | number)[], adlar: string[], dosya: string) => {
    if (Array.isArray(o)) { o.forEach((x, i) => gez(x, [...yol, i], adlar, dosya)); return; }
    if (!o || typeof o !== "object") return;
    if (o.puanlar && typeof o.puanlar === "object" && !Array.isArray(o.puanlar)) {
      const p: Record<string, number> = {};
      for (const [k, x] of Object.entries(o.puanlar)) if (typeof x === "number" && x !== 0) p[k] = x;
      const e = etiket(o);
      l.push({ dosya, yol: yol.join("."), baslik: [...adlar, e ? kisa(e) : `#${yol[yol.length - 1]}`].join(" › "), puanlar: p });
    }
    const ben = etiket(o);
    for (const [k, x] of Object.entries(o)) {
      if (k === "puanlar" || !x || typeof x !== "object") continue;
      // konuşmada düğüm adı (dugumler.<ad>), bir öğenin kendi listesinde (soru → secenekler) o öğenin adı başlığa girer
      const alt = yol[yol.length - 1] === "dugumler" ? [...adlar, k]
        : Array.isArray(x) && ben && yol.length > 0 && yol[yol.length - 2] !== "dugumler" ? [...adlar, kisa(ben, 40)] : adlar;
      gez(x, [...yol, k], alt, dosya);
    }
  };
  for (const [dosya, v] of Object.entries(tum)) {
    if (dosya.startsWith("strateji/") || dosya.startsWith("yerlesim/")) continue;   // stratejide "puan" başka anlamda
    gez(v, [], [], dosya);
  }
  return l;
}

export interface OlcekOzeti { id: string; ad: string; kaynak: number; arti: number; eksi: number; tanimli: boolean }
/** Ölçek başına özet: kaç seçim puan veriyor, toplam artı ve eksi. Tanımsız (oyun.json'da olmayan) ölçekler de listelenir. */
export function olcekOzetleri(kaynaklar: PuanKaynagi[], olcekler: Olcek[]): OlcekOzeti[] {
  const m = new Map<string, OlcekOzeti>();
  for (const o of olcekler) m.set(o.id, { id: o.id, ad: o.ad || o.id, kaynak: 0, arti: 0, eksi: 0, tanimli: true });
  for (const k of kaynaklar) for (const [id, v] of Object.entries(k.puanlar)) {
    if (!m.has(id)) m.set(id, { id, ad: id, kaynak: 0, arti: 0, eksi: 0, tanimli: false });
    const z = m.get(id)!;
    z.kaynak++;
    if (v > 0) z.arti += v; else z.eksi += v;
  }
  return [...m.values()];
}

/** Uyarılar: hiçbir seçimin puan vermediği ölçek, oyun.json'da tanımsız ölçek kimliği. */
export function puanUyarilari(ozet: OlcekOzeti[]): string[] {
  const u: string[] = [];
  for (const z of ozet) {
    if (!z.tanimli) u.push(`"${z.id}" ölçeği oyun.json'da tanımlı değil ama ${z.kaynak} seçim ona puan veriyor.`);
    else if (!z.kaynak) u.push(`"${z.ad}" ölçeğine hiçbir seçim puan vermiyor.`);
  }
  return u;
}
