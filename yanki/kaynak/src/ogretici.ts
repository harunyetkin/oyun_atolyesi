// İlk açılış öğreticisi: ilk oyunda üç kısa ipucu, oyuncu her birini yapınca sıradakine geçer.
//   1) Dokun: kanat çırp ve yankı gönder (3 kez çırpınca)
//   2) Ateş böceklerini topla (bir böcek toplayınca ya da 12 saniye sonra)
//   3) Basılı tut: sonik dalga — sonik dalga boş başladığı için (Harun'un kararı 07.12) bu ipucu dalga dolunca görünür;
//      sonik dalga çıkınca ya da göründükten 20 saniye sonra biter.
// Mantık burada (DOM'suz, birim testli); çizimi ciz.ts yapar, saklamayı main.ts.
import type { Olay } from "./oyun/dunya";

export interface Ogretici { adim: 0 | 1 | 2 | 3; sayac: number; sure: number; /** Ekranda gösterilmiyor (3. adımda dalga dolmayı bekler). */ gizli: boolean }
export const OGRETICI_METNI = ["Dokun: kanat çırp ve yankı gönder", "Ateş böceklerini topla (+5)", "Sonik dalga hazır: basılı tut"];
export const OGRETICI_ALT = ["Duvarları yalnız yankı gösterir", "10 ateş böceği bir sonik dalgayı doldurur", "Çok uzağı gösterir, yarasa sürülerini dağıtır"];

export const ogreticiBaslat = (): Ogretici => ({ adim: 0, sayac: 0, sure: 0, gizli: false });

/** Öğreticinin bittiği adım. */
export const OGRETICI_BITTI = 3;

/** Oyundan gelen olaylarla ve geçen süreyle öğreticiyi ilerletir. `sonikHazir`: sonik dalga şu an dolu mu.
 *  Dönüş: bu çağrıda öğretici bittiyse true. */
export function ogreticiIlerle(o: Ogretici, olaylar: Olay[], dt: number, sonikHazir = false): boolean {
  if (o.adim >= OGRETICI_BITTI) return false;
  o.sure += dt;
  for (const olay of olaylar) {
    if (o.adim === 0 && olay === "cirp" && ++o.sayac >= 3) { o.adim = 1; o.sure = 0; o.sayac = 0; }
    else if (o.adim === 1 && olay === "bocek") { o.adim = 2; o.sure = 0; }
    else if (o.adim === 2 && olay === "buyuk_sonar") { o.adim = 3; o.gizli = false; return true; }
  }
  if (o.adim === 1 && o.sure > 12) { o.adim = 2; o.sure = 0; }   // böcek kaçırsa da takılıp kalmasın
  if (o.adim === 2) {
    o.gizli = !sonikHazir;
    if (o.gizli) o.sure = 0;                                       // dalga dolana kadar bekler (süre saymaz)
    else if (o.sure > 20) { o.adim = 3; o.gizli = false; return true; }
  }
  return false;
}
