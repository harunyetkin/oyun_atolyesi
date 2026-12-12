// Giriş tanıtımı (Harun'un isteği 09.12): oyundaki mekanikleri ve nesneleri etkileriyle birlikte kısaca tanıtan sayfalar.
// İleri / Geri / Atla düğmeleri; her sayfada nesnenin oyundaki görünüşüne benzeyen canlı küçük çizim (ciz.ts → tanitimCizimi).
// İlk açılışta kendiliğinden açılır; Ayarlar'da "Tanıtımı yeniden göster". Yeni nesne eklenince buraya sayfa ekle.
// Sayfa metinleri ayarlardan (AYAR) sayı alır: ayar değişince tanıtım da doğru kalır. DOM'suz (birim testli).
import { AYAR } from "./oyun/dunya";

export type TanitimCizimi = "yanki" | "sonik" | "bocek" | "nisan" | "sivri" | "ag" | "damla" | "yosun" | "suru" | "portal" | "buz" | "ates" | "ruzgar" | "simsek" | "toprak" | "tek_etki";
export interface TanitimSayfasi { cizim: TanitimCizimi; baslik: string; metin: string }

const sn = (v: number) => (Math.round(v * 10) / 10).toString().replace(".", ",");

/** Tanıtım sayfaları (sıra = gösterim sırası). */
export function tanitimSayfalari(): TanitimSayfasi[] {
  const bocekSayisi = AYAR.bocekBasinaEnerji > 0 ? Math.round(1 / AYAR.bocekBasinaEnerji) : 0;
  return [
    { cizim: "yanki", baslik: "Dokun: kanat çırp, yankı gönder",
      metin: "Mağara zifiri karanlık. Yankının değdiği duvarlar bir süre görünür, sonra söner. Önündekini görmek için sık sık yankı gönder." },
    { cizim: "sonik", baslik: "Basılı tut: sonik dalga",
      metin: `Çok uzağı aydınlatır ve yarasa sürülerini dağıtır. Kullanırken yarasa havada durur. Boş başlar; ${bocekSayisi} ateş böceği bir dalgayı doldurur.` },
    { cizim: "bocek", baslik: "Ateş böceği",
      metin: `Topla: +${AYAR.bocekPuani} puan ve sonik dalgaya enerji. Onları da yalnız yankı gösterir.` },
    { cizim: "nisan", baslik: "Yarasa nişanı",
      metin: `Ara ara çıkan altın yarasa. Topladıkların o oyun boyunca birikir (sayısı ekranın üstünde yazar), yeni oyunda sıfırlanır. Çarpınca nişan harcayıp kaldığın yerden devam edebilirsin: aynı uçuşta 1. canlanma ${AYAR.canlanmaBedeli.ilk}, 2. ${AYAR.canlanmaBedeli.ikinci}, 3. ${AYAR.canlanmaBedeli.ucuncu}, sonrakiler ${AYAR.canlanmaBedeli.sonraki} nişan.` },
    { cizim: "sivri", baslik: "Sarkıt ve dikit",
      metin: "Tavandan ve tabandan uzanan sivri kayalar. Duvarlar gibi bunlara da çarparsan oyun biter." },
    { cizim: "ag", baslik: "Örümcek ağı",
      metin: `Takılırsan ${sn(AYAR.agSuresi)} saniye kanadın zayıflar ve biraz yavaşlarsın. Ölmezsin.` },
    { cizim: "damla", baslik: "Su damlası",
      metin: `Yaklaşınca tavandan kopar. Islanırsan ${sn(AYAR.damlaSuresi)} saniye ağırlaşır, daha hızlı düşersin.` },
    { cizim: "yosun", baslik: "Yosun",
      metin: "Yankıyı yutar: yosunlu duvar çok soluk görünür. Kenarındaki yeşil tüylerden tanırsın." },
    { cizim: "suru", baslik: "Yarasa sürüsü",
      metin: `Yaklaşınca kanat seslerini duyarsın. İçine girersen ölmezsin ama ${sn(AYAR.suruSuresi)} saniye kontrol zorlaşır: savrulursun, kanadın geç ve zayıf çırpar. Sonik dalga sürüyü dağıtır.` },
    { cizim: "portal", baslik: "Portallar",
      metin: "Yolda ara ara bir element portalı çıkar: içinden geçersen başka bir mağaraya geçersin, istemezsen yanından geç. Orada ateş böceği yoktur; sonik dalga kendiliğinden dolar ve seni koruyan bir ışık kalkanı da açar. Çıkış portalı seni geri getirir." },
    { cizim: "buz", baslik: "Buz mağarası",
      metin: `Her şey yavaşlar: mağara, düşüşün, yankın. Uçmak kolaylaşır ama puan da yavaş gelir (×${String(AYAR.buzPuanCarpani).replace(".", ",")}).` },
    { cizim: "ates", baslik: "Ateş mağarası",
      metin: `Tabandan ve tavandan alev püskürür: önce kor gibi titreyen bir ışık uyarır, sonra alev çıkar. Aleve girersen oyun biter. Alevli yaratık sürüleri daha büyüktür. Puan ×${String(AYAR.atesPuanCarpani).replace(".", ",")}.` },
    { cizim: "ruzgar", baslik: "Rüzgâr mağarası",
      metin: `Önden ya da arkadan rüzgâr eser; gelmeden önce çizgileri görünür. Arkadan rüzgâr hızlandırır, önden rüzgâr yavaşlatır ve geri savurabilir: geri gidersen puan kaybedersin. Puan ×${String(AYAR.ruzgarPuanCarpani).replace(".", ",")}.` },
    { cizim: "simsek", baslik: "Şimşek mağarası",
      metin: `Tavanda ve tabanda ışıltı görünce oraya şimşek çakar ve bir an her yer aydınlanır. Denk gelirsen ${sn(AYAR.simsekSuresi)} saniye kontrol zorlaşır. Puan ×${String(AYAR.simsekPuanCarpani).replace(".", ",")}.` },
    { cizim: "toprak", baslik: "Toprak mağarası",
      metin: `Dönen kum hortumları gelir (uğultusunu duyarsın, yankı gösterir). Yakalanırsan savrulur, geri gidersin ve puanın düşer. Puan ×${String(AYAR.toprakPuanCarpani).replace(".", ",")}.` },
    { cizim: "tek_etki", baslik: "Aynı anda tek etki",
      metin: "Bir etki sürerken başka bir engel sana bir şey yapmaz. Engeller arasında hep biraz yol vardır. Hazırsan başlayalım!" },
  ];
}

/** Tanıtımın gezinme durumu: sayfa ileri/geri, son sayfada İleri = bitir. */
export interface Tanitim { sayfa: number; bitti: boolean }
export const tanitimBaslat = (): Tanitim => ({ sayfa: 0, bitti: false });
export function tanitimIleri(t: Tanitim, toplam = tanitimSayfalari().length): void {
  if (t.sayfa >= toplam - 1) t.bitti = true; else t.sayfa++;
}
export function tanitimGeri(t: Tanitim): void { t.sayfa = Math.max(0, t.sayfa - 1); }
export function tanitimAtla(t: Tanitim): void { t.bitti = true; }
