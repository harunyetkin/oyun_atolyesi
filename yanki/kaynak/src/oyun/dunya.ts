// Yankı oyununun mantığı. Ekrandan (DOM, canvas) tamamen bağımsızdır: birim testleri bunu doğrudan çalıştırır.
//
// Dünya birimi: ekran yüksekliği her zaman H = 1000 birimdir; genişlik ekranın oranına göre değişir
// (dikey telefonda ~460, yatay bilgisayarda ~1800). Yarasa soldan sağa uçar, kamera onu izler.
// Mağara karanlıktır: duvarlar ancak yankı (sonar) dalgası değince bir süre görünür.

export const H = 1000;

/** Oyunun ayarları. Hepsi tek yerde; ileride Oyun Atölyesi'nden de düzenlenebilsin diye düz bir nesne. */
export const AYAR = {
  yercekimi: 2400,          // birim/sn²
  kanatGucu: 720,           // çırpınca yukarı hız
  enFazlaDusus: 1100,
  yarasaYaricap: 16,
  yarasaKonumu: 0.3,        // ekran genişliğinin oranı (yarasanın yatay yeri)
  hiz: 280,                 // başlangıç ilerleme hızı
  hizArtisi: 22,            // her 1000 birimde artış
  enFazlaHiz: 520,
  bosluk: 600,              // mağaranın başlangıç yüksekliği
  enDarBosluk: 270,
  daralma: 7,               // her 1000 birimde daralma
  guvenliBaslangic: 900,    // ilk bu kadar yol düz ve geniş
  kucukSonar: { hiz: 950, menzil: 430, guc: 0.85 },
  buyukSonar: { hiz: 1500, menzil: 2600, guc: 1.8 },   // sonik dalga: daha uzağa gider, değdiği yer daha uzun görünür (güç > 1 → tam parlak kalır; Harun 09.12)
  buyukSonarEsigi: 0.3,     // bu kadar basılı tutunca sonik dalga (büyük yankı)
  sonikSuzulme: 0.4,        // sonik dalga kullanılırken yarasa süzülür (düşmez); dalga çıktıktan sonra da bu kadar sn (Harun 09.12)
  enerjiDolumu: 0,          // sonik dalga enerjisinin kendiliğinden dolumu / sn (Harun'un kararı 05.12: 0, yalnız ateş böceğiyle dolar)
  bocekBasinaEnerji: 0.1,   // her ateş böceği sonik dalga enerjisinin bu payını doldurur (0,1 → 10 böcek = 1 dalga; Harun'un kararı 05.12)
  dalgaKalinligi: 34,
  sonmeSuresi: 1.3,         // duvar ışığının sönme hızı (sn)
  belirmeSuresi: 0.09,      // yankı değince duvarın yumuşakça parlaması (sn; anında değil)
  ornekAraligi: 10,         // duvar örneklerinin aralığı
  bocekAraligi: [380, 760] as [number, number],
  bocekPuani: 5,
  bocekYaricap: 34,
  yenidenBaslamaBeklemesi: 0.7,
  /** Oyun başlarken geri sayım (sn; 0 = hemen başlar). Harun'un isteği 12.12. */
  geriSayim: 3,
  // yarasa nişanı (Harun'un isteği 12.12): ara ara çıkan ödül; birikir (kayıtta saklanır), ölünce harcanıp kalınan yerden canlanılır
  nisanBaslangic: 2000,     // ilk nişanın çıktığı yol
  nisanAraligi: [3000, 5000] as [number, number],
  nisanYaricap: 26,
  canlanmaBedeli: { ilk: 1, ikinci: 3, ucuncu: 5, sonraki: 7 },   // aynı uçuşta 1., 2., 3. canlanmanın bedeli; 4. ve sonrakiler "sonraki"
  canlanmaKoruma: 2,        // canlanınca bu kadar sn kalkan (etkiler ve alev işlemez)
  canlanmaTemizlik: 450,    // canlanınca yarasanın önünde bu kadar yol engelsiz bırakılır
  isinma: 6000,             // zorluk bu kadar yol boyunca yavaş yavaş artar (ilk ~25 sn yumuşak başlangıç)
  sivriBaslangic: 1200,     // sarkıt ve dikitler bu noktadan sonra başlar (Harun 05.12: daha erken)
  sivriAraligi: [650, 1300] as [number, number],   // iki sivri arası (ilerledikçe sıklaşır)
  sivriBoyu: [60, 150] as [number, number],
  sivriTaban: [46, 74] as [number, number],
  sivriGecit: 230,          // sivrinin yanında her zaman kalan en dar geçit
  // ölümcül olmayan tehlikeler (ÖRNEK değerler; his ayarında değişebilir)
  tehlikeBaslangic: 1800,
  tehlikeAraligi: [950, 1800] as [number, number],
  agYaricap: 30,
  agSuresi: 2.2,            // ağa takılınca kanat zayıf kalır (sn)
  agKanatCarpani: 0.72,     // ... kanat gücü bu oranla çarpılır
  agHizCarpani: 0.8,        // ... ilerleme biraz yavaşlar
  damlaYaricap: 9,
  damlaDusmeMesafesi: 330,  // yarasa bu kadar yaklaşınca damla kopar
  damlaSuresi: 4,           // ıslanınca ağırlaşma süresi (sn)
  damlaYercekimiCarpani: 1.3,
  // yankıyı yutan yosun (ÖRNEK): bu bölgelerde duvar yankıyı yutar, çok soluk görünür (1 = hiç görünmez)
  yosunBaslangic: 2500,
  yosunAraligi: [2600, 5200] as [number, number],
  yosunUzunlugu: [320, 720] as [number, number],
  yosunYutma: 0.85,
  // yarasa sürüsü (Harun'un kararı 07.12: ölümcül değil ama kontrolü gerçekten zorlaştırır; değerler ÖRNEK)
  suruBaslangic: 2000,      // sonsuz mağarada ilk sürünün çıktığı yer
  suruAraligi: [2600, 4600] as [number, number],   // iki sürü arası
  suruYaricap: 75,          // sürünün büyüklüğü (içine girme yarıçapı)
  suruHizi: 140,            // sürü yarasaya doğru uçar (birim/sn)
  suruSuresi: 2.5,          // sürüden çıktıktan sonra etkinin sürmesi (sn)
  suruKanatCarpani: 0.6,    // sürüdeyken kanat gücü bu oranla çarpılır
  suruItme: 2600,           // sürüdeyken yarasayı rastgele yukarı/aşağı iten ivme (birim/sn²)
  suruGecikme: 0.14,        // sürüdeyken kanat çırpışı bu kadar geç gelir (sn)
  // olumsuz etkiler üst üste gelmesin (Harun 09.12): ağ, damla ve sürü arasında en az bu kadar yol; bir etki sürerken yenisi işlemez
  engelAraligi: 900,
  // element haritaları (Harun'un kararı 09.12; değerler ÖRNEK): standart mağarada rastgele element portalı gelir, girmek isteğe bağlı;
  // element haritasında ara ara çıkış portalı gelir. Element haritalarında ateş böceği yok; sonik dalga kendiliğinden dolar ve kalkan da açar.
  portalBaslangic: 3500,    // ilk element portalının çıktığı yer
  portalAraligi: [5000, 8000] as [number, number],   // standart mağarada iki element portalı arası
  cikisAraligi: [3500, 6000] as [number, number],    // element haritasında iki çıkış portalı arası
  portalYaricap: 55,        // portalın büyüklüğü (içinden geçen girer)
  sonikKendiliginden: 0.04, // element haritalarında sonik dalganın saniyede kendiliğinden dolan payı (0,04 → 25 sn)
  kalkanSuresi: 3,          // element haritalarında sonik dalganın açtığı ışık kalkanının süresi (sn): o sırada engellerin etkisi işlemez
  // Buz mağarası: her şey yavaşlar, puan da yavaş kazanılır
  buzHizCarpani: 0.6,       // ilerleme hızı
  buzYercekimiCarpani: 0.6, // düşüş
  buzKanatCarpani: 0.78,    // kanat gücü (yerçekimi azaldığı için kanat da yumuşar)
  buzDalgaCarpani: 0.7,     // yankı dalgalarının yayılma hızı
  buzPuanCarpani: 0.5,      // mesafe puanı çarpanı
  // Ateş mağarası: tabandan/tavandan ateş püskürmesi (önce uyarı ışığı; alevin içine girersen oyun biter — Harun'un kararı 09.12),
  // daha büyük alevli yaratık sürüleri; biraz daha hızlı, puan ×2. Alev kendi ışığını verir: uyarı ve alev yankısız da görünür.
  atesHizCarpani: 1.1,
  atesPuanCarpani: 2,
  atesAraligi: [700, 1300] as [number, number],   // iki püskürme yeri arası
  atesUyari: 0.9,           // alevden önce titreşen uyarı ışığının süresi (sn)
  atesAlevSuresi: 0.8,      // alev sütununun süresi (sn)
  atesDinlenme: 1.6,        // alev söndükten sonra yeniden uyarıya kadar (sn)
  atesBoy: 0.55,            // alev sütununun boyu (geçidin oranı)
  atesGenislik: 44,         // alev sütununun genişliği
  atesSuruBuyukluk: 1.4,    // ateş mağarasında yaratık sürülerinin büyüklük çarpanı
  // Rüzgâr mağarası: önden ya da arkadan, rastgele şiddette rüzgârlar (önce uyarı çizgileri); geri savrulursan puan düşer
  ruzgarPuanCarpani: 1.8,
  ruzgarAraligi: [2.5, 5] as [number, number],    // iki rüzgâr arası (sn)
  ruzgarSuresi: [1.5, 3] as [number, number],     // bir rüzgârın süresi (sn)
  ruzgarUyari: 1,           // rüzgârdan önce görünen çizgilerin süresi (sn)
  ruzgarIleri: 0.9,         // arkadan rüzgâr ilerleme hızını en çok bu oranda artırır
  ruzgarGeri: 1.6,          // önden rüzgâr ilerleme hızını en çok bu katı kadar azaltır (1'den büyükse geri savrulursun)
  ruzgarSavurma: 1600,      // rüzgârın yarasayı yukarı/aşağı savurma gücü (birim/sn²)
  // Şimşek mağarası: rastgele çakmalar (önce uyarı ışıltısı); çakma denk gelirse kontrol zorlaşır (sürü gibi)
  simsekPuanCarpani: 1.4,
  simsekAraligi: [1.6, 3.4] as [number, number],  // iki çakma arası (sn)
  simsekUyari: 0.7,         // çakmadan önce tavanda ve tabanda ışıltı (sn)
  simsekGenislik: 45,       // çakmanın vurduğu yarı genişlik
  simsekSuresi: 2,          // çarpılınca kontrolün zor kaldığı süre (sn)
  // Toprak mağarası: dönen kum hortumları; yakalanırsan savrulur, geri gidersin, puan düşer
  toprakPuanCarpani: 1.6,
  hortumAraligi: [1200, 2200] as [number, number],
  hortumYaricap: 60,
  hortumHizi: 70,           // hortum yarasaya doğru ilerler (birim/sn)
  toprakGeriItme: 900,      // yakalanınca geri savrulma hızı (birim/sn; zamanla azalır)
  toprakSavrulmaSuresi: 1.1,
};

/** Harita türleri. "standart" ana mağara; diğerleri element haritaları (şimdilik yalnız Buz oynanır, diğerleri sırada). */
export type HaritaTuru = "standart" | "buz" | "ates" | "ruzgar" | "simsek" | "toprak";
/** Portalla gidilebilen (yapılmış) element haritaları. Yeni harita yapıldıkça buraya eklenir. */
export const OYNANAN_HARITALAR: HaritaTuru[] = ["buz", "ates", "ruzgar", "simsek", "toprak"];
export const HARITA_ADLARI: Record<HaritaTuru, string> = { standart: "Mağara", buz: "Buz mağarası", ates: "Ateş mağarası", ruzgar: "Rüzgâr mağarası", simsek: "Şimşek mağarası", toprak: "Toprak mağarası" };
/** Haritanın yazı rengi (ekranda adı). */
export const HARITA_RENGI: Record<HaritaTuru, string> = { standart: "#e8e4f2", buz: "#a8e4ff", ates: "#ffb070", ruzgar: "#c8f0e0", simsek: "#fff3a0", toprak: "#e8c890" };
/** Haritanın puan çarpanı. */
export function puanCarpani(h: HaritaTuru): number {
  return h === "buz" ? AYAR.buzPuanCarpani : h === "ates" ? AYAR.atesPuanCarpani : h === "ruzgar" ? AYAR.ruzgarPuanCarpani
    : h === "simsek" ? AYAR.simsekPuanCarpani : h === "toprak" ? AYAR.toprakPuanCarpani : 1;
}
/** Ateş püskürmesi: x'te tavandan (ust) ya da tabandan; faz döngüsü uyarı → alev → dinlenme. */
export interface Puskurme { x: number; ust: boolean; t: number }
/** Püskürmenin şu anki evresi ve ilerleyişi (0–1). */
export function puskurmeEvresi(p: Puskurme): { evre: "uyari" | "alev" | "dinlen"; oran: number } {
  const u = AYAR.atesUyari, a = AYAR.atesAlevSuresi, d = AYAR.atesDinlenme, dongu = u + a + d;
  const z = ((p.t % dongu) + dongu) % dongu;
  return z < u ? { evre: "uyari", oran: z / u } : z < u + a ? { evre: "alev", oran: (z - u) / a } : { evre: "dinlen", oran: (z - u - a) / d };
}
/** Rüzgâr: yon +1 arkadan (hızlandırır), -1 önden (yavaşlatır/geri savurur); guc 0–1; uyari > 0 iken henüz esmiyor. */
export interface Ruzgar { yon: 1 | -1; guc: number; uyari: number; kalan: number }
/** Şimşek: x'te; uyari > 0 iken ışıltı, sonra kısa çakma (cakma süresi). */
export interface Simsek { x: number; uyari: number; cakma: number; vurdu: boolean }
/** Kum hortumu: yarasaya doğru döne döne ilerler; yalnız yankıyla görünür. */
export interface Hortum { x: number; y: number; faz: number; isik: number; yakaladi: boolean; duyuldu: boolean }
/** Portal: `hedef` gidilecek harita ("standart" = çıkış portalı). Yalnız yankıyla görünür; içinden geçen girer. */
export interface Portal { x: number; y: number; hedef: HaritaTuru; isik: number; gecildi: boolean; duyuldu: boolean }

/** Isınma eğrisi: ilk `L` birimde artış yavaş başlar (karesel), sonra normal hızda sürer. Sonuç "etkili ilerleme"dir. */
export function isinmaEgrisi(ilerleme: number, L = AYAR.isinma): number {
  if (ilerleme <= 0) return 0;
  return ilerleme < L ? (ilerleme * ilerleme) / (2 * L) : ilerleme - L / 2;
}

/** Üçgenin içinde mi (nokta, üç köşe). */
function ucgendeMi(px: number, py: number, ax: number, ay: number, bx: number, by: number, cx: number, cy: number): boolean {
  const d1 = (px - bx) * (ay - by) - (ax - bx) * (py - by);
  const d2 = (px - cx) * (by - cy) - (bx - cx) * (py - cy);
  const d3 = (px - ax) * (cy - ay) - (cx - ax) * (py - ay);
  const eksi = d1 < 0 || d2 < 0 || d3 < 0, arti = d1 > 0 || d2 > 0 || d3 > 0;
  return !(eksi && arti);
}

/** Yumuşatma ağırlıkları (7 örnek, ortası en ağır). */
const PUS = [1, 2, 3, 4, 3, 2, 1];
const PUS_TOPLAM = PUS.reduce((a, b) => a + b, 0);

/** menu: başlangıç ekranı · oyun: uçuyor · bitti: çarptı · tamam: el yapımı bölümün sonuna vardı. */
export type Durum = "menu" | "oyun" | "bitti" | "tamam";
export type Olay = "basla" | "geri_sayim" | "sayac" | "nisan" | "canlan" | "canlandi" | "cirp" | "buyuk_sonar" | "bocek" | "sonik_hazir" | "carpma" | "ag" | "damla" | "tamam" | "suru_yakin" | "suru" | "suru_dagildi" | "portal_yakin" | "portal" | "kalkan" | "ates" | "ruzgar" | "simsek_uyari" | "simsek" | "simsek_carpti" | "hortum_yakin" | "hortum";

/** Sürüdeyken yarasayı iten düzensiz kuvvetin yönü (-1..1): üst üste binen üç dalga; rastgele görünür ama hep aynıdır. */
export function suruItmesi(t: number): number {
  return Math.sin(t * 9.7) * 0.5 + Math.sin(t * 23.3 + 1.3) * 0.3 + Math.sin(t * 4.1 + 2.1) * 0.2;
}

/** Sonik dalga dolana kadar kaç ateş böceği daha gerekir (ekrandaki yazı için). */
export function sonikKalanBocek(enerji: number): number {
  if (enerji >= 1 || AYAR.bocekBasinaEnerji <= 0) return 0;
  return Math.ceil((1 - enerji) / AYAR.bocekBasinaEnerji - 1e-9);
}

/** Yarasa sürüsü: karşıdan gelen küçük yarasalardan bir bulut. Ölümcül değil; içine giren yarasanın kontrolünü zorlaştırır.
 *  Yalnız yankıyla görünür (`isik`); sonik dalga değince dağılır. */
export interface Suru { x: number; y: number; isik: number; dagildi: boolean; dagilmaT: number; carpti: boolean; duyuldu: boolean; tohum: number }
export interface Dalga { x: number; y: number; r: number; hiz: number; menzil: number; guc: number; buyuk: boolean }
/** Sarkıt (tavandan, ust = true) ya da dikit (tabandan): x'te tabanı duvarda, ucu `boy` kadar içeride. */
export interface Sivri { x: number; ust: boolean; boy: number; taban: number }
/** Ölümcül olmayan tehlike: örümcek ağı (yerinde asılı) ya da su damlası (tavandan kopup düşer). `isik`: yankıyla görünürlük (0–1). */
export interface Tehlike { tur: "ag" | "damla"; x: number; y: number; vy: number; dustu: boolean; alindi: boolean; isik: number }
/** Yankıyı yutan yosun bölgesi: x'ten başlayıp `uzunluk` boyunca tavanda, tabanda ya da ikisinde. */
export interface Yosun { x: number; uzunluk: number; kenar: "ust" | "alt" | "ikisi" }
/** Ekranda kısa süre görünen yazı (ör. "Ağa takıldın!"). */
export interface Yazi { metin: string; renk: string; x: number; y: number; omur: number }
/** Ateş böceği. `isik`: yankıyla görünürlük (0–1); kendi kendine parlamaz, yalnız yankı değince görünür (Harun'un kararı 2026-11-25). */
/** Yarasa nişanı: toplanınca birikir; yalnız yankıyla görünür. */
export interface Nisan { x: number; y0: number; y: number; faz: number; alindi: boolean; isik: number }
export interface Bocek { x: number; y0: number; y: number; faz: number; alindi: boolean; isik: number }

/** El yapımı bölüm (yanki/icerik/yanki.json → bolumler; biçim yanki/icerik/BICIM.md).
 *  Duvar ya noktalardan (x'te tavan ve taban yüksekliği) ya da sabit bir tohumdan (rastgele mağaranın hep aynısı) çizilir.
 *  Sivriler, tehlikeler ve ateş böcekleri yalnız listedekilerdir; rastgele üretilmez. */
export interface Bolum {
  id: string;
  ad: string;
  aciklama?: string;
  uzunluk: number;
  duvar: { tohum?: number; noktalar?: { x: number; ust: number; alt: number }[] };
  sivriler: Sivri[];
  tehlikeler: { tur: "ag" | "damla"; x: number; y?: number }[];
  bocekler: { x: number; y?: number }[];
  yosunlar?: Yosun[];
}

/** Tohumlu rastgele sayı üretici (mulberry32): aynı tohum, aynı mağara. */
export function rastgeleUretici(tohum: number): () => number {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Oyun {
  durum: Durum = "menu";
  /** Ekran genişliği (dünya birimi). */
  W = 560;
  kam = 0;
  y = H / 2;
  vy = 0;
  t = 0;
  kanatT = 1;
  bonus = 0;
  rekor = 0;
  enerji = 1;
  bitisT = 0;
  basili = false;
  basiliSure = 0;
  buyukKullanildi = false;
  dalgalar: Dalga[] = [];
  bocekler: Bocek[] = [];
  nisanlar: Nisan[] = [];
  /** Bu oyunda toplanan yarasa nişanı. Her yeni oyunda sıfırlanır (Harun 12.12); canlanınca harcanan düşer. */
  nisan = 0;
  /** Bu uçuşta kaç kez canlanıldı (bedel buna göre artar). */
  canlanmaSayisi = 0;
  sivriler: Sivri[] = [];
  tehlikeler: Tehlike[] = [];
  yosunlar: Yosun[] = [];
  yazilar: Yazi[] = [];
  /** Süren etkiler (kalan saniye): ağa takılma (kanat zayıf) ve ıslanma (ağırlaşma). */
  etkiler = { ag: 0, islak: 0, suru: 0, simsek: 0, kum: 0 };
  /** Element haritalarının engelleri. */
  puskurmeler: Puskurme[] = [];
  ruzgar: Ruzgar | null = null;
  simsekler: Simsek[] = [];
  hortumlar: Hortum[] = [];
  /** Şimşek çakınca bütün mağara bir an aydınlanır (0–1). */
  flas = 0;
  private sonrakiAtes = 0;
  private sonrakiRuzgar = 0;
  private sonrakiSimsek = 0;
  private sonrakiHortum = 0;
  suruler: Suru[] = [];
  /** Sürüdeyken geciken kanat çırpışının kalan süresi (sn; 0 = bekleyen yok). */
  bekleyenCirp = 0;
  /** Şu anki harita (standart ya da element haritası). */
  harita: HaritaTuru = "standart";
  portallar: Portal[] = [];
  /** Element haritasında ışık kalkanının kalan süresi (sn). */
  kalkan = 0;
  /** Mesafeden kazanılan puan (harita çarpanıyla birikir; geri savrulunca düşebilir). */
  mesafePuani = 0;
  private sonrakiPortal = 0;
  /** Sonik dalgadan sonra süzülmenin kalan süresi (sn). */
  suzulmeKalan = 0;
  /** Etkili engellerin (ağ, damla, sürü) yerleri: aralarında `engelAraligi` kalsın diye. */
  private engelXler: number[] = [];
  /** Duraklatıldıysa zaman durur; dokununca devam eder (kanat çırpmadan). */
  duraklatildi = false;
  /** Başlangıç geri sayımında kalan süre (sn); > 0 iken mağara durur, yarasa süzülür, dokunuşlar sayılmaz. */
  geriSayim = 0;
  /** Geri sayımda yarasanın süzüldüğü yükseklik. */
  private sayimY = H / 2;
  /** Geri sayım bitince gönderilecek olay ("basla" yeni uçuşta, "canlandi" canlanmada). */
  private sayimSonu: Olay = "basla";
  private sonrakiNisan = 0;
  /** Duvar örneklerinin ışığı: örnek sırası → [tavan, taban, tavan hedefi, taban hedefi] (0–1).
   *  Yankı değince hedef yükselir; görünen parlaklık hedefe kısa sürede yumuşakça yaklaşır, hedef zamanla söner. */
  isik = new Map<number, [number, number, number, number]>();
  olaylar: Olay[] = [];
  carpmaNedeni = "";
  /** Oynanan el yapımı bölüm; null = sonsuz (rastgele) mağara. */
  bolum: Bolum | null = null;
  /** Bu oyunun süresi (sn; duraklatma sayılmaz). */
  sure = 0;
  /** Oyuncunun "basılı tutma" tercihi: büyük yankı eşiği bu oranla çarpılır (ayarlar ekranı; 1 = oyunun ayarı). */
  esikCarpani = 1;
  /** Bölümün çıkışının yankıyla görünürlüğü (0–1). */
  cikisIsik = 0;
  private rnd: () => number;
  /** Nişanların kendi rastgele üreticisi: mağaranın geri kalanını (aynı tohumla aynı mağara) değiştirmesin. */
  private nisanRnd: () => number = Math.random;
  private faz: number[] = [];
  private sonrakiBocek = 0;
  private sonrakiSivri = 0;
  private sonrakiTehlike = 0;
  private sonrakiSuru = 0;
  private sonrakiYosun = 0;
  private menuDalga = 0;

  constructor(public tohum = (Math.random() * 1e9) | 0) {
    this.rnd = rastgeleUretici(tohum);
    this.sifirla();
  }

  get skor(): number { return Math.floor(this.mesafePuani) + this.bonus; }
  get yarasaX(): number { return this.kam + this.W * AYAR.yarasaKonumu; }
  get hiz(): number {
    const h = Math.min(AYAR.enFazlaHiz, AYAR.hiz + AYAR.hizArtisi * (isinmaEgrisi(this.kam) / 1000));
    const harita = this.harita === "buz" ? AYAR.buzHizCarpani : this.harita === "ates" ? AYAR.atesHizCarpani : 1;
    return (this.etkiler.ag > 0 ? h * AYAR.agHizCarpani : h) * harita;
  }

  /** Ekran oranı (genişlik / yükseklik) değişince çağrılır. */
  boyutla(oran: number): void {
    this.W = Math.max(420, Math.min(3200, H * oran));
  }

  /** Yeni bir mağara (yeni tohumdan) ve başa dönüş. */
  sifirla(yeniTohum?: number): void {
    if (yeniTohum !== undefined) { this.tohum = yeniTohum; this.rnd = rastgeleUretici(yeniTohum); }
    this.faz = [0, 0, 0, 0].map(() => this.rnd() * Math.PI * 2);
    this.kam = 0; this.y = H / 2; this.vy = 0; this.t = 0; this.kanatT = 1;
    this.bonus = 0; this.enerji = 0; this.bitisT = 0;   // sonik dalga boş başlar (Harun'un kararı 07.12) this.basiliSure = 0; this.buyukKullanildi = false;
    this.dalgalar = []; this.bocekler = []; this.sivriler = []; this.isik.clear(); this.carpmaNedeni = "";
    this.tehlikeler = []; this.yazilar = []; this.etkiler = { ag: 0, islak: 0, suru: 0, simsek: 0, kum: 0 };
    this.puskurmeler = []; this.ruzgar = null; this.simsekler = []; this.hortumlar = []; this.flas = 0;
    this.sonrakiTehlike = AYAR.tehlikeBaslangic;
    this.suruler = []; this.sonrakiSuru = AYAR.suruBaslangic; this.bekleyenCirp = 0; this.suzulmeKalan = 0; this.engelXler = [];
    this.harita = "standart"; this.portallar = []; this.kalkan = 0; this.mesafePuani = 0; this.sonrakiPortal = AYAR.portalBaslangic;
    this.sonrakiYosun = AYAR.yosunBaslangic;
    this.yosunlar = [];
    this.duraklatildi = false; this.geriSayim = 0;
    this.nisanlar = []; this.sonrakiNisan = AYAR.nisanBaslangic; this.canlanmaSayisi = 0; this.nisan = 0;
    this.nisanRnd = rastgeleUretici((this.tohum ^ 0x5bd1e995) >>> 0);
    this.sonrakiBocek = AYAR.guvenliBaslangic * 0.6;
    this.sonrakiSivri = AYAR.sivriBaslangic;
    this.menuDalga = 0.4;
    this.sure = 0; this.cikisIsik = 0;
    const b = this.bolum;
    if (b) {
      // el yapımı bölüm: her şey listeden gelir, hiçbir şey rastgele üretilmez
      if (b.duvar.tohum !== undefined) { const r = rastgeleUretici(b.duvar.tohum); this.faz = [0, 0, 0, 0].map(() => r() * Math.PI * 2); }
      this.sonrakiNisan = Infinity;   // bölümlerde nişan çıkmaz
      this.sonrakiBocek = this.sonrakiSivri = this.sonrakiTehlike = this.sonrakiYosun = this.sonrakiSuru = this.sonrakiPortal = Infinity;
      this.yosunlar = (b.yosunlar || []).map(y => ({ ...y }));
      this.sivriler = b.sivriler.map(sv => ({ ...sv }));
      this.tehlikeler = b.tehlikeler.map(t => {
        const [u, a] = this.serbestAralik(t.x);
        const y = t.y ?? (t.tur === "damla" ? this.sinir(t.x)[0] + 8 : (u + a) / 2);
        return { tur: t.tur, x: t.x, y, vy: 0, dustu: false, alindi: false, isik: 0 };
      });
      this.bocekler = b.bocekler.map(bc => {
        const [u, a] = this.serbestAralik(bc.x);
        const y0 = bc.y ?? (u + a) / 2;
        return { x: bc.x, y0, y: y0, faz: (bc.x * 0.37) % (Math.PI * 2), alindi: false, isik: 0 };
      });
    }
  }

  /** Uçuşu başlatır: ayar varsa önce geri sayım (3-2-1), sonra "basla" ve ilk kanat çırpışı. */
  private ucusuBaslat(sonOlay: Olay = "basla"): void {
    this.durum = "oyun";
    this.sayimSonu = sonOlay;
    this.sayimY = sonOlay === "basla" ? H / 2 : this.y;
    if (AYAR.geriSayim > 0) {
      this.geriSayim = AYAR.geriSayim;
      this.basili = false;
      this.olaylar.push("geri_sayim");
      this.sonar(false);   // önü görülsün diye bir yankı
    } else {
      this.olaylar.push(sonOlay);
      this.cirp();
    }
  }

  /** Bu uçuştaki bir sonraki canlanmanın bedeli (nişan). */
  get canlanmaBedeli(): number {
    const b = AYAR.canlanmaBedeli;
    return [b.ilk, b.ikinci, b.ucuncu][this.canlanmaSayisi] ?? b.sonraki;
  }
  /** Çarptıktan sonra canlanılabilir mi (sonsuz mağarada, yeterli nişan varsa). */
  get canlanabilir(): boolean { return this.durum === "bitti" && !this.bolum && this.nisan >= this.canlanmaBedeli; }

  /** Nişan harcayıp kalınan yerden devam eder: yarasa geçidin ortasına konur, önü temizlenir, kısa bir kalkan açılır, geri sayımla sürer. */
  canlan(): boolean {
    if (!this.canlanabilir) return false;
    this.nisan -= this.canlanmaBedeli;
    this.canlanmaSayisi++;
    const x = this.yarasaX, on = x + AYAR.canlanmaTemizlik, arka = this.kam - 100;
    const temizle = <T extends { x: number }>(l: T[]) => l.filter(e => e.x < arka || e.x > on);
    this.sivriler = temizle(this.sivriler);
    this.tehlikeler = temizle(this.tehlikeler);
    this.suruler = temizle(this.suruler);
    this.puskurmeler = temizle(this.puskurmeler);
    this.hortumlar = temizle(this.hortumlar);
    this.simsekler = temizle(this.simsekler);
    this.engelXler = this.engelXler.filter(e => e < arka || e > on);
    this.ruzgar = null;
    this.etkiler = { ag: 0, islak: 0, suru: 0, simsek: 0, kum: 0 };
    this.bekleyenCirp = 0;
    const [u, a] = this.serbestAralik(x);
    this.y = (u + a) / 2; this.vy = 0;
    this.kalkan = AYAR.canlanmaKoruma;
    this.carpmaNedeni = "";
    this.olaylar.push("canlan");
    this.ucusuBaslat("canlandi");
    return true;
  }

  /** El yapımı bir bölümü baştan başlatır. */
  bolumBaslat(b: Bolum): void {
    this.bolum = b;
    this.sifirla();
    this.ucusuBaslat();
  }

  /** Sonsuz (rastgele) mağarayı yeni bir tohumla başlatır. */
  sonsuzBaslat(): void {
    this.bolum = null;
    this.sifirla((this.rnd() * 1e9) | 0);
    this.ucusuBaslat();
  }

  /** Başlangıç ekranına döner (arkada yine sonsuz mağara akar). */
  menuyeDon(): void {
    this.bolum = null;
    this.sifirla((this.rnd() * 1e9) | 0);
    this.durum = "menu";
  }

  /** Bölümün ilerleme oranı (0–1); sonsuz mağarada 0. */
  get bolumIlerleme(): number { return this.bolum ? Math.min(1, Math.max(0, this.yarasaX / this.bolum.uzunluk)) : 0; }

  /** x noktasında mağaranın tavanı ve tabanı (dünya birimi; y aşağı doğru artar). */
  sinir(x: number): [number, number] {
    const n = this.bolum?.duvar.noktalar;
    if (n && n.length >= 2) return noktalardanSinir(n, x);
    const ilerleme = Math.max(0, x - AYAR.guvenliBaslangic);
    // daralma ısınma eğrisiyle yavaş başlar; kıvrım başta 0, 3000 birimde tam
    const bosluk = Math.max(AYAR.enDarBosluk, AYAR.bosluk - AYAR.daralma * isinmaEgrisi(ilerleme) / 1000);
    const kivrim = Math.min(1, ilerleme / 3000);
    const genlik = Math.max(0, (H - bosluk) / 2 - 50) * kivrim;
    const [a, b, c, d] = this.faz;
    const dalga = 0.5 * Math.sin(x * 0.0029 + a) + 0.3 * Math.sin(x * 0.0071 + b) + 0.14 * Math.sin(x * 0.0163 + c) + 0.06 * Math.sin(x * 0.041 + d);
    const orta = H / 2 + genlik * dalga;
    return [orta - bosluk / 2, orta + bosluk / 2];
  }

  // ------------------------------------------------------------------ girdi
  /** Ekrana dokunma / tuşa basma. */
  dokun(): void {
    if (this.duraklatildi) { this.devam(); return; }
    if (this.durum === "oyun" && this.geriSayim > 0) return;   // geri sayımda dokunuş sayılmaz
    this.basili = true;
    this.basiliSure = 0;
    this.buyukKullanildi = false;
    if (this.durum === "menu") {
      this.dalgalar = [];
      this.ucusuBaslat();
    } else if (this.durum === "oyun") {
      this.cirp();
    } else if (this.durum === "tamam" && this.bitisT >= AYAR.yenidenBaslamaBeklemesi) {
      this.menuyeDon();   // bölüm bitti ekranından dokununca başlangıç ekranına
    } else if (this.durum === "bitti" && this.bitisT >= AYAR.yenidenBaslamaBeklemesi && !this.canlanabilir) {
      // canlanılabiliyorsa ekrana dokunmak yeniden başlatmaz (yanlışlıkla nişan kaybı olmasın); seçim düğmelerle
      // bölümde çarptıysan aynı bölüm baştan, sonsuz mağarada yeni bir mağara
      if (this.bolum) this.sifirla(); else this.sifirla((this.rnd() * 1e9) | 0);
      this.ucusuBaslat();
    }
  }

  /** Oyunu duraklatır (yalnız oyun sürerken). */
  duraklat(): void {
    if (this.durum !== "oyun") return;
    this.duraklatildi = true;
    this.basili = false;
  }
  devam(): void { this.duraklatildi = false; this.basili = false; }
  /** Duraklatma ekranından "yeniden başla": yeni mağara, menüye dönmeden hemen başlar. */
  yenidenBasla(): void {
    if (this.bolum) this.sifirla(); else this.sifirla((this.rnd() * 1e9) | 0);
    this.ucusuBaslat();
  }

  /** x'teki serbest geçit: duvarlar ve o noktadaki sivrilerin ucu çıkarılmış [üst, alt]. */
  serbestAralik(x: number): [number, number] {
    let [ust, alt] = this.sinir(x);
    for (const sv of this.sivriler) {
      const yari = sv.taban / 2;
      if (Math.abs(x - sv.x) > yari) continue;
      const derinlik = sv.boy * (1 - Math.abs(x - sv.x) / yari);
      const [u, a] = this.sinir(sv.x);
      if (sv.ust) ust = Math.max(ust, u + derinlik); else alt = Math.min(alt, a - derinlik);
    }
    return [ust, alt];
  }

  /** Parmak kalkınca / tuş bırakılınca. */
  birak(): void { this.basili = false; }

  /** Kanat çırp: yukarı it ve küçük bir yankı gönder. */
  cirp(): void {
    // sürüdeyken çırpış gecikir (dokunuş kaybolmaz; bekleyen tek çırpış vardır)
    if ((this.etkiler.suru > 0 || this.etkiler.simsek > 0) && this.durum === "oyun") { if (this.bekleyenCirp <= 0) this.bekleyenCirp = AYAR.suruGecikme; return; }
    this.kanatCirp();
  }

  /** Kanat çırpışının kendisi: yukarı it, küçük yankı gönder. */
  private kanatCirp(): void {
    const carpan = (this.etkiler.ag > 0 ? AYAR.agKanatCarpani : 1) * (this.etkiler.suru > 0 || this.etkiler.simsek > 0 ? AYAR.suruKanatCarpani : 1);
    this.vy = -AYAR.kanatGucu * carpan * (this.harita === "buz" ? AYAR.buzKanatCarpani : 1);
    this.kanatT = 0;
    this.sonar(false);
    this.olaylar.push("cirp");
  }

  /** Yankı dalgası gönderir. Büyük sonar enerji ister; enerji yoksa false döner. */
  sonar(buyuk: boolean): boolean {
    if (buyuk) {
      if (this.enerji < 1) return false;
      this.enerji = 0;
      this.olaylar.push("buyuk_sonar");
      // element haritalarında sonik dalga ışık kalkanı da açar (Harun'un kararı 09.12)
      if (this.harita !== "standart" && this.durum === "oyun") { this.kalkan = AYAR.kalkanSuresi; this.olaylar.push("kalkan"); }
    }
    const s = buyuk ? AYAR.buyukSonar : AYAR.kucukSonar;
    const hizCarpani = this.harita === "buz" && this.durum === "oyun" ? AYAR.buzDalgaCarpani : 1;
    this.dalgalar.push({ x: this.yarasaX, y: this.y, r: 0, hiz: s.hiz * hizCarpani, menzil: s.menzil, guc: s.guc, buyuk });
    return true;
  }

  // ------------------------------------------------------------------ zaman
  adim(dt: number): void {
    if (this.duraklatildi) return;
    this.t += dt;
    this.kanatT += dt;
    this.dalgalariIlerlet(dt);

    if (this.durum === "menu") {
      // menüde mağara yavaşça akar, yarasa süzülür, ara ara yankı gider (oyunu tanıtmak için)
      this.kam += AYAR.hiz * 0.35 * dt;
      this.y = H / 2 + Math.sin(this.t * 2.4) * 18;
      if (this.kanatT > 0.55) this.kanatT = 0;
      this.menuDalga -= dt;
      if (this.menuDalga <= 0) { this.sonar(false); this.menuDalga = 1.3; }
      return;
    }
    if (this.durum === "oyun" && this.geriSayim > 0) {
      // geri sayım: mağara durur, yarasa yerinde süzülür; her saniye bir "bip" ve bir yankı (önü görünsün)
      const once = Math.ceil(this.geriSayim);
      this.geriSayim = Math.max(0, this.geriSayim - dt);
      this.y = this.sayimY + Math.sin(this.t * 2.4) * 14;
      this.vy = 0;
      if (this.kanatT > 0.55) this.kanatT = 0;
      if (this.geriSayim <= 0) { this.olaylar.push(this.sayimSonu); this.cirp(); }
      else if (Math.ceil(this.geriSayim) < once) { this.olaylar.push("sayac"); this.sonar(false); }
      return;
    }
    if (this.durum === "tamam") { this.bitisT += dt; this.kam += this.hiz * 0.5 * dt; return; }
    if (this.durum === "bitti") {
      this.bitisT += dt;
      this.vy = Math.min(this.vy + AYAR.yercekimi * dt, AYAR.enFazlaDusus);
      this.y = Math.min(this.y + this.vy * dt, H + 80);
      return;
    }

    // büyük sonar: basılı tutunca
    if (this.basili) {
      this.basiliSure += dt;
      if (!this.buyukKullanildi && this.basiliSure >= AYAR.buyukSonarEsigi * this.esikCarpani) {
        this.buyukKullanildi = this.sonar(true);
      }
      if (this.buyukKullanildi) this.suzulmeKalan = AYAR.sonikSuzulme;   // basılı tuttukça süzülme sürer
    }
    // sonik dalga kullanılırken yarasa düşmez (Harun 09.12): dalga dolu iken basılı tutulunca (kısa bir an sonra) ve dalgadan sonra kısa süre
    const suzul = this.suzulmeKalan > 0 || (this.basili && this.enerji >= 1 && this.basiliSure > 0.08);
    this.suzulmeKalan = Math.max(0, this.suzulmeKalan - (this.basili && this.buyukKullanildi ? 0 : dt));
    // sonik dalga: standart mağarada ateş böceğiyle, element haritalarında kendiliğinden yavaşça dolar
    const dolum = AYAR.enerjiDolumu + (this.harita !== "standart" ? AYAR.sonikKendiliginden : 0);
    if (this.enerji < 1 && this.enerji + dolum * dt >= 1 && dolum > 0) { this.yazilar.push({ metin: "Sonik dalga hazır!", renk: "#96dcff", x: this.yarasaX + 30, y: this.y - 60, omur: 1.4 }); this.olaylar.push("sonik_hazir"); }
    this.enerji = Math.min(1, this.enerji + dolum * dt);
    this.kalkan = Math.max(0, this.kalkan - dt);

    this.etkiler.ag = Math.max(0, this.etkiler.ag - dt);
    this.etkiler.islak = Math.max(0, this.etkiler.islak - dt);
    this.etkiler.suru = Math.max(0, this.etkiler.suru - dt);
    this.etkiler.simsek = Math.max(0, this.etkiler.simsek - dt);
    this.etkiler.kum = Math.max(0, this.etkiler.kum - dt);
    this.flas = Math.max(0, this.flas - dt * 3);
    if (this.bekleyenCirp > 0) { this.bekleyenCirp -= dt; if (this.bekleyenCirp <= 0) { this.bekleyenCirp = 0; this.kanatCirp(); } }
    for (const y of this.yazilar) { y.y -= 50 * dt; y.omur -= dt; }
    this.yazilar = this.yazilar.filter(y => y.omur > 0);

    this.sure += dt;
    // rüzgâr ve kum savrulması ilerlemeyi değiştirir (geri savrulunca kam geri gider, puan düşer)
    let hizEk = 0;
    const rz = this.ruzgar;
    if (rz && rz.uyari <= 0 && this.kalkan <= 0) hizEk += this.hiz * rz.guc * (rz.yon > 0 ? AYAR.ruzgarIleri : -AYAR.ruzgarGeri);
    if (this.etkiler.kum > 0) hizEk -= AYAR.toprakGeriItme * (this.etkiler.kum / AYAR.toprakSavrulmaSuresi) + this.hiz;
    const ilerle = (this.hiz + hizEk) * dt;
    this.kam += ilerle;
    this.mesafePuani = Math.max(0, this.mesafePuani + (ilerle / 100) * puanCarpani(this.harita));
    const g = AYAR.yercekimi * (this.etkiler.islak > 0 ? AYAR.damlaYercekimiCarpani : 1) * (this.harita === "buz" ? AYAR.buzYercekimiCarpani : 1);
    if (suzul) this.vy *= Math.exp(-dt * 14);   // süzülürken hız hızla sıfırlanır, yerçekimi işlemez
    else this.vy = Math.min(this.vy + g * dt, AYAR.enFazlaDusus);
    // sürüdeyken yarasa düzensizce yukarı/aşağı itilir (rastgele görünen ama tekrarlanabilir dalgalanma)
    const zor = Math.max(this.etkiler.suru, this.etkiler.simsek, this.etkiler.kum);
    if (zor > 0) this.vy += AYAR.suruItme * suruItmesi(this.t) * Math.min(1, zor) * dt;
    if (rz && rz.uyari <= 0 && this.kalkan <= 0) this.vy += AYAR.ruzgarSavurma * rz.guc * suruItmesi(this.t * 0.6 + 3) * dt;
    this.y += this.vy * dt;

    this.sivrileriUret();
    this.suruleriGuncelle(dt);
    this.portallariGuncelle(dt);
    this.elementEngelleri(dt);
    this.tehlikeleriGuncelle(dt);
    this.yosunlariUret();
    this.bocekleriGuncelle(dt);
    this.nisanlariGuncelle(dt);
    this.carpismalar();
    if (this.bolum && this.durum === "oyun") {
      const b = this.bolum;
      this.cikisIsik = this.yankiIsigi(b.uzunluk, (this.sinir(b.uzunluk)[0] + this.sinir(b.uzunluk)[1]) / 2, this.cikisIsik * Math.exp(-dt / AYAR.sonmeSuresi));
      if (this.yarasaX >= b.uzunluk) {
        this.durum = "tamam";
        this.bitisT = 0;
        this.olaylar.push("tamam");
      }
    }
  }

  private dalgalariIlerlet(dt: number): void {
    const ara = AYAR.ornekAraligi, kalinlik = AYAR.dalgaKalinligi;
    const son = Math.exp(-dt / AYAR.sonmeSuresi);
    const yaklas = Math.min(1, dt / AYAR.belirmeSuresi);
    // ışık söner (hedef azalır), görünen parlaklık hedefe yumuşakça yaklaşır; kameranın gerisi silinir
    const ilk = Math.floor((this.kam - 100) / ara);
    for (const [i, v] of this.isik) {
      if (i < ilk) { this.isik.delete(i); continue; }
      v[2] *= son; v[3] *= son;
      v[0] += (v[2] - v[0]) * yaklas; v[1] += (v[3] - v[1]) * yaklas;
    }
    for (const d of this.dalgalar) {
      const r0 = d.r;
      d.r += d.hiz * dt;
      // dalga ilerledikçe zayıflar
      const guc = d.guc * (1 - 0.6 * d.r / d.menzil);
      const xBas = Math.max(Math.ceil((d.x - d.r - kalinlik) / ara), ilk);
      const xSon = Math.floor((d.x + d.r + kalinlik) / ara);
      for (let i = xBas; i <= xSon; i++) {
        const x = i * ara;
        const [ust, alt] = this.sinir(x);
        let v = this.isik.get(i);
        for (const [k, yy] of [[0, ust], [1, alt]] as const) {
          const mesafe = Math.hypot(x - d.x, yy - d.y);
          // dalganın bu adımda süpürdüğü halka (hızlı dalga örnek atlamasın diye r0..r arası)
          if (mesafe >= r0 - kalinlik && mesafe <= d.r + kalinlik) {
            if (!v) { v = [0, 0, 0, 0]; this.isik.set(i, v); }
            v[k + 2] = Math.max(v[k + 2], guc * (this.yosundaMi(x, k) ? 1 - AYAR.yosunYutma : 1));
          }
        }
      }
    }
    this.dalgalar = this.dalgalar.filter(d => d.r < d.menzil);
  }

  /** Sarkıt ve dikitleri ekranın sağından önce üretir. Her sivrinin yanında en az `sivriGecit` kadar geçit kalır. */
  private sivrileriUret(): void {
    while (this.sonrakiSivri < this.kam + this.W + 300) {
      const x = this.sonrakiSivri;
      const [u, a] = this.sinir(x);
      const ust = this.rnd() < 0.5;
      const [b0, b1] = AYAR.sivriBoyu, [t0, t1] = AYAR.sivriTaban;
      const boy = Math.min(b0 + this.rnd() * (b1 - b0), a - u - AYAR.sivriGecit);
      const taban = t0 + this.rnd() * (t1 - t0);
      if (boy >= 45) this.sivriler.push({ x, ust, boy, taban });
      // ilerledikçe sıklaşır (aralık en fazla %40 kısalır)
      const sik = Math.max(0.6, 1 - (x - AYAR.sivriBaslangic) / 40000);
      const [a0, a1] = AYAR.sivriAraligi;
      this.sonrakiSivri += (a0 + this.rnd() * (a1 - a0)) * sik;
    }
    this.sivriler = this.sivriler.filter(sv => sv.x > this.kam - 120);
  }

  /** x'te, tavanda (k = 0) ya da tabanda (k = 1) yosun var mı? */
  yosundaMi(x: number, k: 0 | 1): boolean {
    for (const y of this.yosunlar) {
      if (x < y.x || x > y.x + y.uzunluk) continue;
      if (y.kenar === "ikisi" || (y.kenar === "ust") === (k === 0)) return true;
    }
    return false;
  }

  /** Sonsuz mağarada yosun bölgelerini ekranın sağından önce üretir; geride kalanları siler. */
  private yosunlariUret(): void {
    while (this.sonrakiYosun < this.kam + this.W + 400) {
      const [u0, u1] = AYAR.yosunUzunlugu, [a0, a1] = AYAR.yosunAraligi;
      const r = this.rnd();
      this.yosunlar.push({ x: this.sonrakiYosun, uzunluk: u0 + this.rnd() * (u1 - u0), kenar: r < 0.4 ? "ust" : r < 0.8 ? "alt" : "ikisi" });
      this.sonrakiYosun += a0 + this.rnd() * (a1 - a0);
    }
    this.yosunlar = this.yosunlar.filter(y => y.x + y.uzunluk > this.kam - 100);
  }

  /** Örümcek ağı ve su damlalarını üretir, damlaları düşürür. Ağ geçidin içinde, sivrilerden uzakta asılı durur. */
  private tehlikeleriGuncelle(dt: number): void {
    while (this.sonrakiTehlike < this.kam + this.W + 200) {
      const x = this.sonrakiTehlike = this.engelYeri(this.sonrakiTehlike);
      const [u, a] = this.serbestAralik(x);
      const sivriYakin = this.sivriler.some(sv => Math.abs(sv.x - x) < 120);
      if (!sivriYakin) {
        this.engelXler.push(x);
        if (this.rnd() < 0.5) {
          const pay = AYAR.agYaricap + 50;
          const y = u + pay + this.rnd() * Math.max(1, a - u - 2 * pay);
          this.tehlikeler.push({ tur: "ag", x, y, vy: 0, dustu: false, alindi: false, isik: 0 });
        } else {
          this.tehlikeler.push({ tur: "damla", x, y: this.sinir(x)[0] + 8, vy: 0, dustu: false, alindi: false, isik: 0 });
        }
      }
      const [t0, t1] = AYAR.tehlikeAraligi;
      this.sonrakiTehlike += t0 + this.rnd() * (t1 - t0);
    }
    const bx = this.yarasaX;
    for (const t of this.tehlikeler) {
      if (t.tur !== "damla") continue;
      if (!t.dustu && t.x - bx < AYAR.damlaDusmeMesafesi) t.dustu = true;
      if (t.dustu) { t.vy += 1300 * dt; t.y += t.vy * dt; }
    }
    // yankıyla görünürlük: dalga cephesi değince parlar, sonra söner
    const son = Math.exp(-dt / AYAR.sonmeSuresi);
    for (const t of this.tehlikeler) t.isik = this.yankiIsigi(t.x, t.y, t.isik * son);
    this.tehlikeler = this.tehlikeler.filter(t => !t.alindi && t.x > this.kam - 80 && t.y < H + 40 && !(t.tur === "damla" && t.y > this.sinir(t.x)[1]));
  }

  /** Yarasa sürülerini üretir, yarasaya doğru uçurur, yankıyla görünür kılar; sonik dalga değince dağıtır. */
  /** Sürünün yarıçapı (ateş mağarasında alevli yaratıklar daha büyük). */
  get suruYaricapi(): number { return AYAR.suruYaricap * (this.harita === "ates" ? AYAR.atesSuruBuyukluk : 1); }

  private suruleriGuncelle(dt: number): void {
    const R = this.suruYaricapi;
    while (this.sonrakiSuru < this.kam + this.W + 300) {
      const x = this.sonrakiSuru = this.engelYeri(this.sonrakiSuru, AYAR.suruYaricap * 2);
      this.engelXler.push(x);
      const [u, a] = this.sinir(x);
      const pay = Math.min(R, (a - u) / 2 - 10);
      const y = u + pay + this.rnd() * Math.max(1, a - u - 2 * pay);
      this.suruler.push({ x, y, isik: 0, dagildi: false, dagilmaT: 0, carpti: false, duyuldu: false, tohum: (this.rnd() * 1e6) | 0 });
      const [s0, s1] = AYAR.suruAraligi;
      this.sonrakiSuru += s0 + this.rnd() * (s1 - s0);
    }
    const son = Math.exp(-dt / AYAR.sonmeSuresi), bx = this.yarasaX;
    for (const s of this.suruler) {
      if (s.dagildi) { s.dagilmaT += dt; continue; }
      s.x -= AYAR.suruHizi * dt;
      // geçidin içinde kal (duvarlar kıvrıldıkça)
      const [u, a] = this.sinir(s.x);
      s.y = Math.max(u + R * 0.6, Math.min(a - R * 0.6, s.y));
      // yankıyla görünürlük: dalga cephesi sürünün herhangi bir yerine değerse
      let v = s.isik * son;
      for (const d of this.dalgalar) {
        const uzak = Math.hypot(s.x - d.x, s.y - d.y);
        if (Math.abs(uzak - d.r) < AYAR.dalgaKalinligi + R) v = Math.max(v, d.guc);
        // sonik dalga sürüyü dağıtır
        if (d.buyuk && uzak <= d.r + R * 0.5) {
          s.dagildi = true;
          this.yazilar.push({ metin: "Sürü dağıldı!", renk: "#c9b8ff", x: s.x, y: s.y - 50, omur: 1.3 });
          this.olaylar.push("suru_dagildi");
          break;
        }
      }
      s.isik = v;
      // kanat sesi: sürü yaklaşınca bir kez duyulur (önü kör: görmeden önce duyarsın)
      if (!s.duyuldu && s.x - bx < 700) { s.duyuldu = true; this.olaylar.push("suru_yakin"); }
    }
    this.suruler = this.suruler.filter(s => s.x > this.kam - 200 && s.dagilmaT < 1.6);
  }

  /** Portalları üretir (standart mağarada element portalı, element haritasında çıkış portalı), yankıyla görünür kılar ve
   *  içinden geçilince haritayı değiştirir. Girmek isteğe bağlıdır: yanından geçen girmez. */
  private portallariGuncelle(dt: number): void {
    while (this.sonrakiPortal < this.kam + this.W + 300) {
      const x = this.sonrakiPortal = this.engelYeri(this.sonrakiPortal);
      this.engelXler.push(x);
      const [u, a] = this.serbestAralik(x);
      const hedef: HaritaTuru = this.harita === "standart" ? OYNANAN_HARITALAR[Math.floor(this.rnd() * OYNANAN_HARITALAR.length)] : "standart";
      this.portallar.push({ x, y: (u + a) / 2, hedef, isik: 0, gecildi: false, duyuldu: false });
      const [p0, p1] = this.harita === "standart" ? AYAR.portalAraligi : AYAR.cikisAraligi;
      this.sonrakiPortal += p0 + this.rnd() * (p1 - p0);
    }
    const son = Math.exp(-dt / AYAR.sonmeSuresi), bx = this.yarasaX, R = AYAR.portalYaricap;
    for (const p of this.portallar) {
      let v = p.isik * son;
      for (const d of this.dalgalar) if (Math.abs(Math.hypot(p.x - d.x, p.y - d.y) - d.r) < AYAR.dalgaKalinligi + R) v = Math.max(v, d.guc);
      p.isik = v;
      if (!p.duyuldu && p.x - bx < 900) { p.duyuldu = true; this.olaylar.push("portal_yakin"); }
      if (!p.gecildi && Math.hypot(p.x - bx, p.y - this.y) < R) { p.gecildi = true; this.haritayaGec(p.hedef); break; }
    }
    this.portallar = this.portallar.filter(p => p.x > this.kam - 150 && !p.gecildi);
  }

  /** Haritayı değiştirir: ilerideki portallar silinir, sıradaki portal yeni haritanın aralığına göre ayarlanır. */
  haritayaGec(h: HaritaTuru): void {
    if (h === this.harita) return;
    this.harita = h;
    this.portallar = [];
    this.kalkan = 0;
    this.puskurmeler = []; this.ruzgar = null; this.simsekler = []; this.hortumlar = [];
    this.sonrakiAtes = this.sonrakiHortum = this.yarasaX + 500; this.sonrakiRuzgar = this.sonrakiSimsek = 1.5;
    const [p0, p1] = h === "standart" ? AYAR.portalAraligi : AYAR.cikisAraligi;
    this.sonrakiPortal = this.yarasaX + p0 + this.rnd() * (p1 - p0);
    const c = puanCarpani(h);
    this.yazilar.push({ metin: h === "standart" ? "Mağaraya döndün" : `${HARITA_ADLARI[h]} · puan ×${String(c).replace(".", ",")}`,
      renk: HARITA_RENGI[h], x: this.yarasaX + 20, y: this.y - 70, omur: 2 });
    this.olaylar.push("portal");
  }

  /** Etkili bir engel için yer: başka bir etkili engele `engelAraligi`ndan (ve ek payından) yakınsa ileri kaydırır. */
  private engelYeri(x: number, ekPay = 0): number {
    const ara = AYAR.engelAraligi + ekPay;
    this.engelXler = this.engelXler.filter(e => e > this.kam - 2000);
    for (let tur = 0; tur < 20; tur++) {
      const yakin = this.engelXler.find(e => Math.abs(e - x) < ara);
      if (yakin === undefined) break;
      x = yakin + ara;
    }
    return x;
  }

  /** Şu an süren olumsuz etki var mı (`haric` sayılmaz). Aynı anda yalnız bir etki olur (Harun 09.12). */
  etkiVar(haric?: "ag" | "islak" | "suru" | "simsek" | "kum"): boolean {
    return (["ag", "islak", "suru", "simsek", "kum"] as const).some(k => k !== haric && this.etkiler[k] > 0);
  }

  /** Element haritalarının kendi engelleri: ateş püskürmesi, rüzgâr, şimşek, kum hortumu. Yalnız o haritadayken üretilir. */
  private elementEngelleri(dt: number): void {
    const bx = this.yarasaX, h = this.harita;
    // --- Ateş püskürmeleri (alev kendi ışığını verir)
    if (h === "ates") {
      if (this.sonrakiAtes < this.kam) this.sonrakiAtes = this.kam + this.W;
      while (this.sonrakiAtes < this.kam + this.W + 300) {
        const x = this.sonrakiAtes;
        if (!this.sivriler.some(sv => Math.abs(sv.x - x) < 90)) this.puskurmeler.push({ x, ust: this.rnd() < 0.5, t: -this.rnd() * (AYAR.atesUyari + AYAR.atesAlevSuresi + AYAR.atesDinlenme) });
        const [a0, a1] = AYAR.atesAraligi;
        this.sonrakiAtes += a0 + this.rnd() * (a1 - a0);
      }
    }
    for (const p of this.puskurmeler) {
      const once = puskurmeEvresi(p).evre;
      p.t += dt;
      if (once !== "alev" && puskurmeEvresi(p).evre === "alev" && Math.abs(p.x - bx) < this.W) this.olaylar.push("ates");
    }
    this.puskurmeler = this.puskurmeler.filter(p => p.x > this.kam - 100);
    // --- Rüzgâr
    if (h === "ruzgar") {
      if (!this.ruzgar) {
        if (this.sonrakiRuzgar <= 0) this.sonrakiRuzgar = AYAR.ruzgarAraligi[0];
        this.sonrakiRuzgar -= dt;
        if (this.sonrakiRuzgar <= 0) {
          const [s0, s1] = AYAR.ruzgarSuresi, [a0, a1] = AYAR.ruzgarAraligi;
          this.ruzgar = { yon: this.rnd() < 0.5 ? 1 : -1, guc: 0.4 + this.rnd() * 0.6, uyari: AYAR.ruzgarUyari, kalan: s0 + this.rnd() * (s1 - s0) };
          this.sonrakiRuzgar = a0 + this.rnd() * (a1 - a0);
          this.olaylar.push("ruzgar");
        }
      } else {
        const r = this.ruzgar;
        if (r.uyari > 0) r.uyari -= dt; else { r.kalan -= dt; if (r.kalan <= 0) this.ruzgar = null; }
      }
    } else this.ruzgar = null;
    // --- Şimşek (uyarı ışıltısı ve çakma kendi ışığıyla görünür; çakma bütün mağarayı bir an aydınlatır)
    if (h === "simsek") {
      if (this.sonrakiSimsek <= 0) this.sonrakiSimsek = AYAR.simsekAraligi[0];
      this.sonrakiSimsek -= dt;
      if (this.sonrakiSimsek <= 0) {
        const x = bx + this.hiz * AYAR.simsekUyari * (0.5 + this.rnd() * 1.2);
        this.simsekler.push({ x, uyari: AYAR.simsekUyari, cakma: 0.18, vurdu: false });
        const [a0, a1] = AYAR.simsekAraligi;
        this.sonrakiSimsek = a0 + this.rnd() * (a1 - a0);
        this.olaylar.push("simsek_uyari");
      }
    }
    for (const sm of this.simsekler) {
      if (sm.uyari > 0) {
        sm.uyari -= dt;
        if (sm.uyari <= 0) {
          this.olaylar.push("simsek");
          this.flas = 1;
          // bir an her şey görünür: duvar ışığı ve nesneler
          for (const v of this.isik.values()) { v[2] = Math.max(v[2], 0.9); v[3] = Math.max(v[3], 0.9); }
          for (const t of this.tehlikeler) t.isik = Math.max(t.isik, 0.9);
          for (const b of this.bocekler) b.isik = Math.max(b.isik, 0.9);
          for (const n of this.nisanlar) n.isik = Math.max(n.isik, 0.9);
          for (const sv of this.suruler) sv.isik = Math.max(sv.isik, 0.9);
          for (const ho of this.hortumlar) ho.isik = Math.max(ho.isik, 0.9);
          for (const pt of this.portallar) pt.isik = Math.max(pt.isik, 0.9);
          // ışık kaydı olmayan duvar örneklerini de ekrana kadar aydınlat
          const ara = AYAR.ornekAraligi;
          for (let i = Math.floor(this.kam / ara); i <= Math.ceil((this.kam + this.W) / ara); i++) { const v = this.isik.get(i) || [0, 0, 0, 0]; v[2] = Math.max(v[2], 0.9); v[3] = Math.max(v[3], 0.9); this.isik.set(i, v as [number, number, number, number]); }
        }
      } else {
        if (!sm.vurdu && Math.abs(sm.x - bx) < AYAR.simsekGenislik + AYAR.yarasaYaricap) {
          sm.vurdu = true;
          if (!this.etkiVar("simsek") && this.kalkan <= 0) {
            this.etkiler.simsek = AYAR.simsekSuresi;
            this.yazilar.push({ metin: "Şimşek çarptı!", renk: "#fff3a0", x: bx + 30, y: this.y - 40, omur: 1.2 });
            this.olaylar.push("simsek_carpti");
          }
        }
        sm.cakma -= dt;
      }
    }
    this.simsekler = this.simsekler.filter(sm => sm.uyari > 0 || sm.cakma > 0);
    // --- Kum hortumları (yalnız yankıyla görünür; yaklaşınca uğultu duyulur)
    if (h === "toprak") {
      if (this.sonrakiHortum < this.kam) this.sonrakiHortum = this.kam + this.W;
      while (this.sonrakiHortum < this.kam + this.W + 300) {
        const x = this.sonrakiHortum = this.engelYeri(this.sonrakiHortum);
        this.engelXler.push(x);
        const [u, a] = this.sinir(x);
        this.hortumlar.push({ x, y: (u + a) / 2, faz: this.rnd() * 6.28, isik: 0, yakaladi: false, duyuldu: false });
        const [a0, a1] = AYAR.hortumAraligi;
        this.sonrakiHortum += a0 + this.rnd() * (a1 - a0);
      }
    }
    const son = Math.exp(-dt / AYAR.sonmeSuresi), R = AYAR.hortumYaricap;
    for (const ho of this.hortumlar) {
      ho.faz += dt;
      ho.x -= AYAR.hortumHizi * dt;
      const [u, a] = this.sinir(ho.x);
      ho.y = (u + a) / 2 + Math.sin(ho.faz * 0.9) * Math.max(0, (a - u) / 2 - R);
      let v = ho.isik * son;
      for (const d of this.dalgalar) if (Math.abs(Math.hypot(ho.x - d.x, ho.y - d.y) - d.r) < AYAR.dalgaKalinligi + R) v = Math.max(v, d.guc);
      ho.isik = v;
      if (!ho.duyuldu && ho.x - bx < 700) { ho.duyuldu = true; this.olaylar.push("hortum_yakin"); }
      if (!ho.yakaladi && Math.hypot(ho.x - bx, ho.y - this.y) < R + AYAR.yarasaYaricap * 0.5) {
        ho.yakaladi = true;
        if (!this.etkiVar("kum") && this.kalkan <= 0) {
          this.etkiler.kum = AYAR.toprakSavrulmaSuresi;
          this.vy = (this.rnd() < 0.5 ? -1 : 1) * 500;
          this.yazilar.push({ metin: "Kum hortumu! Geri savruldun", renk: "#e8c890", x: bx + 30, y: this.y - 40, omur: 1.4 });
          this.olaylar.push("hortum");
        }
      }
    }
    this.hortumlar = this.hortumlar.filter(ho => ho.x > this.kam - 150 && !ho.yakaladi);
  }

  /** Bir noktanın yankı ışığı: bir dalganın cephesi o noktadan geçiyorsa dalganın gücü, yoksa verilen (sönmekte olan) değer.
   *  Önü karanlıktır: yarasanın kendi ışığı hiçbir şeyi göstermez, yalnız yankı gösterir. */
  yankiIsigi(x: number, y: number, mevcut: number): number {
    let v = mevcut;
    for (const d of this.dalgalar) if (Math.abs(Math.hypot(x - d.x, y - d.y) - d.r) < AYAR.dalgaKalinligi + 12) v = Math.max(v, d.guc);
    return v;
  }

  private bocekleriGuncelle(dt: number): void {
    // yeni ateş böcekleri ekranın sağından gelir
    while (this.sonrakiBocek < this.kam + this.W + 100) {
      const x = this.sonrakiBocek;
      if (this.harita !== "standart") { this.sonrakiBocek += AYAR.bocekAraligi[0]; continue; }   // element haritalarında ateş böceği yok
      const [ust, alt] = this.serbestAralik(x);   // sivrilerin içine düşmesin
      const pay = 60;
      const y0 = ust + pay + this.rnd() * Math.max(1, alt - ust - 2 * pay);
      this.bocekler.push({ x, y0, y: y0, faz: this.rnd() * Math.PI * 2, alindi: false, isik: 0 });
      const [a, b] = AYAR.bocekAraligi;
      this.sonrakiBocek += a + this.rnd() * (b - a);
    }
    const son = Math.exp(-dt / AYAR.sonmeSuresi);
    for (const b of this.bocekler) {
      b.faz += dt;
      b.y = b.y0 + Math.sin(b.faz * 2.2) * 14;
      b.isik = this.yankiIsigi(b.x, b.y, b.isik * son);
    }
    this.bocekler = this.bocekler.filter(b => !b.alindi && b.x > this.kam - 60);
  }

  private nisanlariGuncelle(dt: number): void {
    while (this.sonrakiNisan < this.kam + this.W + 100) {
      const x = this.sonrakiNisan;
      const [ust, alt] = this.serbestAralik(x);
      const pay = 80;
      const y0 = ust + pay + this.nisanRnd() * Math.max(1, alt - ust - 2 * pay);
      this.nisanlar.push({ x, y0, y: y0, faz: this.nisanRnd() * Math.PI * 2, alindi: false, isik: 0 });
      const [a, b] = AYAR.nisanAraligi;
      this.sonrakiNisan += a + this.nisanRnd() * (b - a);
    }
    const son = Math.exp(-dt / AYAR.sonmeSuresi);
    for (const n of this.nisanlar) {
      n.faz += dt;
      n.y = n.y0 + Math.sin(n.faz * 1.6) * 10;
      n.isik = this.yankiIsigi(n.x, n.y, n.isik * son);
    }
    this.nisanlar = this.nisanlar.filter(n => !n.alindi && n.x > this.kam - 60);
  }

  private carpismalar(): void {
    const r = AYAR.yarasaYaricap, x = this.yarasaX;
    // kanat ucu da çarpabilsin diye yarasanın önü, ortası ve arkası denetlenir
    for (const dx of [-r * 0.8, 0, r * 0.8]) {
      const [ust, alt] = this.sinir(x + dx);
      if (this.y - r * 0.85 < ust || this.y + r * 0.85 > alt) {
        this.ol(this.y - r < ust ? "Tavana çarptın" : "Yere çarptın");
        return;
      }
    }
    // sarkıt ve dikitler: yarasanın çevresindeki 8 nokta üçgenin içine girerse çarpar
    for (const sv of this.sivriler) {
      if (Math.abs(sv.x - x) > sv.taban / 2 + r) continue;
      const [u, a] = this.sinir(sv.x);
      const tabanY = sv.ust ? u - 4 : a + 4, ucY = sv.ust ? u + sv.boy : a - sv.boy;
      for (let k = 0; k < 8; k++) {
        const aci = (k / 8) * Math.PI * 2;
        const px = x + Math.cos(aci) * r * 0.8, py = this.y + Math.sin(aci) * r * 0.8;
        if (ucgendeMi(px, py, sv.x - sv.taban / 2, tabanY, sv.x + sv.taban / 2, tabanY, sv.x, ucY)) {
          this.ol(sv.ust ? "Sarkıta çarptın" : "Dikite çarptın");
          return;
        }
      }
    }
    // ateş püskürmesi: alevin içine giren yarasa yanar (kalkan korur)
    for (const p of this.puskurmeler) {
      if (this.kalkan > 0 || Math.abs(p.x - x) > AYAR.atesGenislik / 2 + r * 0.6) continue;
      const ev = puskurmeEvresi(p);
      if (ev.evre !== "alev") continue;
      const [u, a] = this.sinir(p.x), boy = (a - u) * AYAR.atesBoy * Math.min(1, ev.oran * 4);
      if (p.ust ? this.y - r * 0.6 < u + boy : this.y + r * 0.6 > a - boy) { this.ol("Ateşe yakalandın"); return; }
    }
    for (const t of this.tehlikeler) {
      if (t.alindi) continue;
      const yar = t.tur === "ag" ? AYAR.agYaricap * 0.85 : AYAR.damlaYaricap;
      if (Math.hypot(t.x - x, t.y - this.y) >= yar + r * 0.8) continue;
      t.alindi = true;
      if (this.etkiVar() || this.kalkan > 0) continue;   // başka bir etki sürerken ya da kalkan açıkken yenisi işlemez (engel zararsızca geçilir)
      if (t.tur === "ag") {
        this.etkiler.ag = AYAR.agSuresi;
        this.yazilar.push({ metin: "Ağa takıldın!", renk: "#e8e4f2", x: x + 30, y: this.y - 40, omur: 1.2 });
        this.olaylar.push("ag");
      } else {
        this.etkiler.islak = AYAR.damlaSuresi;
        this.yazilar.push({ metin: "Islandın!", renk: "#8cc8ff", x: x + 30, y: this.y - 40, omur: 1.2 });
        this.olaylar.push("damla");
      }
    }
    for (const s of this.suruler) {
      if (s.dagildi || Math.hypot(s.x - x, s.y - this.y) >= this.suruYaricapi + r * 0.5) continue;
      if (this.etkiVar("suru") || this.kalkan > 0) continue;   // ağ ya da ıslaklık sürerken ya da kalkan açıkken sürü etkilemez
      this.etkiler.suru = AYAR.suruSuresi;   // içindeyken sürekli tazelenir
      if (!s.carpti) {
        s.carpti = true;
        this.yazilar.push({ metin: "Sürüye daldın!", renk: "#c9b8ff", x: x + 30, y: this.y - 40, omur: 1.2 });
        this.olaylar.push("suru");
      }
    }
    for (const n of this.nisanlar) {
      if (!n.alindi && Math.hypot(n.x - x, n.y - this.y) < AYAR.nisanYaricap + r) {
        n.alindi = true;
        this.nisan++;
        this.yazilar.push({ metin: "+1 yarasa nişanı", renk: "#ffc24a", x: x + 30, y: this.y - 50, omur: 1.3 });
        this.olaylar.push("nisan");
      }
    }
    for (const b of this.bocekler) {
      if (!b.alindi && Math.hypot(b.x - x, b.y - this.y) < AYAR.bocekYaricap + r) {
        b.alindi = true;
        this.bonus += AYAR.bocekPuani;
        this.olaylar.push("bocek");
        // sonik dalga enerjisi ateş böceğiyle dolar; dolduğu an haber ver
        const once = this.enerji;
        this.enerji = Math.min(1, this.enerji + AYAR.bocekBasinaEnerji);
        if (once < 1 && this.enerji >= 1 - 1e-9) {
          this.enerji = 1;
          this.yazilar.push({ metin: "Sonik dalga hazır!", renk: "#96dcff", x: x + 30, y: this.y - 60, omur: 1.4 });
          this.olaylar.push("sonik_hazir");
        }
      }
    }
  }

  private ol(neden: string): void {
    this.durum = "bitti";
    this.carpmaNedeni = neden;
    this.bitisT = 0;
    this.vy = Math.max(this.vy, 0);
    if (!this.bolum && this.skor > this.rekor) this.rekor = this.skor;   // rekor sonsuz mağaranındır
    this.olaylar.push("carpma");
  }

  /** Bir duvar örneğinin ekranda görünen parlaklığı (k: 0 tavan, 1 taban). Komşu örneklerle yumuşatılır ki
   *  duvar parça parça (pencere pencere) değil, akarak belirsin ve sönsün. */
  parlaklik(i: number, k: 0 | 1): number {
    let top = 0;
    for (let j = -3; j <= 3; j++) {
      const v = this.isik.get(i + j);
      if (v) top += v[k] * PUS[j + 3];
    }
    return top / PUS_TOPLAM;
  }

  /** Biriken olayları verir ve listeyi boşaltır (ses, titreşim için). */
  olaylariAl(): Olay[] {
    const l = this.olaylar;
    this.olaylar = [];
    return l;
  }
}

/** Noktalardan duvar: iki nokta arası yumuşak (kosinüs) geçiş; ilk noktadan önce ve sondan sonra düz devam. */
export function noktalardanSinir(n: { x: number; ust: number; alt: number }[], x: number): [number, number] {
  if (x <= n[0].x) return [n[0].ust, n[0].alt];
  const son = n[n.length - 1];
  if (x >= son.x) return [son.ust, son.alt];
  let i = 1;
  while (n[i].x < x) i++;
  const a = n[i - 1], b = n[i];
  const t = (1 - Math.cos(Math.PI * (x - a.x) / Math.max(1e-6, b.x - a.x))) / 2;
  return [a.ust + (b.ust - a.ust) * t, a.alt + (b.alt - a.alt) * t];
}
