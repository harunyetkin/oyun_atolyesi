// İlk açılış öğreticisi: ilk oyunda üç kısa ipucu, oyuncu her birini yapınca sıradakine geçer.
//   1) Dokun: kanat çırp ve yankı gönder (3 kez çırpınca)
//   2) Basılı tut: sonik dalga (sonik dalga çıkınca)
//   3) Ateş böceklerini topla (bir böcek toplayınca ya da 12 saniye sonra)
// Mantık burada (DOM'suz, birim testli); çizimi ciz.ts yapar, saklamayı main.ts.
import type { Olay } from "./oyun/dunya";

export interface Ogretici { adim: 0 | 1 | 2 | 3; sayac: number; sure: number }
export const OGRETICI_METNI = ["Dokun: kanat çırp ve yankı gönder", "Basılı tut: sonik dalga", "Ateş böceklerini topla (+5)"];
export const OGRETICI_ALT = ["Duvarları yalnız yankı gösterir", "Çok uzağı gösterir; 10 ateş böceğiyle dolar", "Onları da yalnız yankı gösterir"];

export const ogreticiBaslat = (): Ogretici => ({ adim: 0, sayac: 0, sure: 0 });

/** Öğreticinin bittiği adım. */
export const OGRETICI_BITTI = 3;

/** Oyundan gelen olaylarla ve geçen süreyle öğreticiyi ilerletir. Dönüş: bu çağrıda öğretici bittiyse true. */
export function ogreticiIlerle(o: Ogretici, olaylar: Olay[], dt: number): boolean {
  if (o.adim >= OGRETICI_BITTI) return false;
  o.sure += dt;
  for (const olay of olaylar) {
    if (o.adim === 0 && olay === "cirp" && ++o.sayac >= 3) { o.adim = 1; o.sure = 0; o.sayac = 0; }
    else if (o.adim === 1 && olay === "buyuk_sonar") { o.adim = 2; o.sure = 0; }
    else if (o.adim === 2 && olay === "bocek") { o.adim = 3; return true; }
  }
  if (o.adim === 1 && o.sure > 20) { o.adim = 2; o.sure = 0; }   // basılı tutmayı denemese de takılıp kalmasın
  if (o.adim === 2 && o.sure > 12) { o.adim = 3; return true; }
  return false;
}
