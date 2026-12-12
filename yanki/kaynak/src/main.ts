// Yankı: ekran, dokunma, döngü, ses, titreşim, rekor kaydı ve çevrimdışı çalışma.
import "./stil.css";
import { AYAR, H, Oyun, type Bolum } from "./oyun/dunya";
import { icerigiUygula, type Icerik } from "./oyun/icerik";
import { ciz, tanitimCizimi } from "./ciz";
import { arkaPlan, muzikDuzeyiAyarla, muzikDurumu, muzikHarita, muzikNesnesi, olayiCal, sesDuzeyi, sesiAc, sessizMi, sessizYap } from "./ses";
import { HASSASIYET_CARPANI, tercihleriOku, tercihleriYaz, type Tercihler } from "./tercihler";
import { bitirilenSayisi, bosIlerleme, ilerlemeOku, ilerlemeYaz, mesafeYaz, sureYaz, ucusuIsle, type UcusSonucu } from "./ilerleme";
import { tanitimAtla, tanitimBaslat, tanitimGeri, tanitimIleri, tanitimSayfalari, type Tanitim } from "./tanitim";
import { ogreticiBaslat, ogreticiIlerle, OGRETICI_BITTI, type Ogretici } from "./ogretici";

const parametre = new URLSearchParams(location.search);
const testKipi = parametre.has("test");
/** Bölüm modu (el yapımı bölümler). Harun'un kararı 05.12: şimdilik yalnız sonsuz mağara; bölümler menüde ve ilerleme ekranında görünmez.
 *  Bölümler dosyada saklanır; `?bolum=<kimlik>` (Oyun Atölyesi'nin "bu bölümü oyna"sı) yine çalışır. Geri açmak için true yap. */
const BOLUM_MODU = false;
/** Testlerde geri sayım kapalıdır (dokununca hemen başlasın); `?geriSayim=1` ile açılır. */
function testGeriSayimi() { if (testKipi && !parametre.has("geriSayim")) AYAR.geriSayim = 0; }
testGeriSayimi();
const tohum = parametre.has("tohum") ? Number(parametre.get("tohum")) : undefined;

const tuval = document.getElementById("oyun") as HTMLCanvasElement;
const c = tuval.getContext("2d", { alpha: false })!;
const oyun = new Oyun(tohum);

// ---------------------------------------------------------------- ilerleme kaydı (rekor, bölüm süreleri, istatistikler; ilerleme.ts)
let ilerleme = ilerlemeOku();
ilerlemeYaz(ilerleme);   // eski ayrı anahtarlardan taşındıysa yeni biçimde sakla
oyun.rekor = ilerleme.rekor;
oyun.nisan = ilerleme.nisan;
/** Süren uçuşta toplananlar (olaylardan sayılır; uçuş bitince kayda işlenir). */
const ucusSayac = { bocek: 0, buyukYanki: 0 };
/** Çizime giden ek bilgiler: yeni rekor ve bölüm sonucu. */
const durum: { yeniRekor: boolean; bolumEnIyi: number; bolumYeniEnIyi: boolean; ogretici: Ogretici | null } =
  { yeniRekor: false, bolumEnIyi: 0, bolumYeniEnIyi: false, ogretici: null };

// ---------------------------------------------------------------- oyuncu tercihleri (ayarlar ekranı)
const tercih: Tercihler = tercihleriOku();
function tercihleriUygula() {
  sessizYap(tercih.sessiz);
  sesDuzeyi(tercih.ses);
  muzikDuzeyiAyarla(tercih.muzik);
  oyun.esikCarpani = HASSASIYET_CARPANI[tercih.hassasiyet];
  document.body.classList.toggle("sol-el", tercih.el === "sol");
}
/** Titreşim (tercih kapalıysa titremez). */
function titret(desen: number | number[]) {
  if (!tercih.titresim) return;
  try { navigator.vibrate?.(desen); } catch { /* yok say */ }
}

// ---------------------------------------------------------------- içerik: ayarlar ve el yapımı bölümler
// Sıra: tek dosyalık Yanki.html'e gömülü içerik → yayındaki icerik.json → koddaki varsayılanlar.
let bolumler: Bolum[] = [];
async function icerigiYukle() {
  let ic = (window as any).YANKI_ICERIK as Icerik | undefined;
  if (!ic) {
    try { const r = await fetch("icerik.json", { cache: "no-cache" }); if (r.ok) ic = await r.json(); } catch { /* dosya yok: varsayılanlar */ }
  }
  const sonuc = icerigiUygula(ic);
  bolumler = sonuc.bolumler;
  testGeriSayimi();
  if (sonuc.uyarilar.length) console.warn("Yankı içerik uyarıları:", sonuc.uyarilar);
  if (oyun.durum === "menu") oyun.sifirla(oyun.tohum);   // yeni ayarlarla menüdeki mağara
  menuyuKur();
  // ?bolum=<kimlik>: o bölüm doğrudan açılır (Oyun Atölyesi'nin "bu bölümü oyna" bağlantısı için)
  const istenen = bolumler.find(b => b.id === parametre.get("bolum"));
  if (istenen && oyun.durum === "menu") oyun.bolumBaslat(istenen);
}

/** Bir bölümün en iyi süresi (sn; küçük daha iyi; 0 = henüz bitirilmedi). */
function enIyiSure(id: string): number { return ilerleme.bolumler[id]?.enIyi || 0; }
/** Şu anki uçuşun sonucu (kayda işlenecek hâli). */
function ucusSonucu(son: "tamam" | "carpma"): UcusSonucu {
  return { bolumId: oyun.bolum ? oyun.bolum.id : null, son, mesafe: oyun.kam, bocek: ucusSayac.bocek,
    buyukYanki: ucusSayac.buyukYanki, sure: oyun.sure, skor: oyun.skor };
}
/** Biten uçuşu ilerleme kaydına işler ve saklar. */
function ucusuKaydet(son: "tamam" | "carpma", u: UcusSonucu = ucusSonucu(son)) {
  const r = ucusuIsle(ilerleme, u);
  ilerleme.nisan = oyun.nisan;
  ilerlemeYaz(ilerleme);
  return r;
}
/** Çarpınca canlanılabiliyorsa uçuş hemen kaydedilmez (canlanırsa sürer); oyuncu yeniden başlarsa ya da menüye dönerse kaydedilir. */
let bekleyenUcus: UcusSonucu | null = null;
function bekleyeniKaydet() {
  if (bekleyenUcus) { ucusuKaydet("carpma", bekleyenUcus); bekleyenUcus = null; }
}
/** Nişan sayısını hemen saklar (toplanınca ve harcanınca). */
function nisaniSakla() { ilerleme.nisan = oyun.nisan; ilerlemeYaz(ilerleme); }

// ---------------------------------------------------------------- ekran boyutu
let olcek = 1, ox = 0, oy = 0;
function boyutla() {
  // pil için çözünürlük en fazla 2× (çok yoğun ekranlarda 3× gereksiz yük)
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = window.innerWidth, h = window.innerHeight;
  tuval.width = Math.round(w * dpr);
  tuval.height = Math.round(h * dpr);
  tuval.style.width = w + "px";
  tuval.style.height = h + "px";
  oyun.boyutla(w / h);
  // Oyun alanı (oyun.W × 1000) ekrana sığacak kadar büyütülür ve ortalanır. Oran sınırların içindeyse ekranı
  // tam doldurur; çok dar ekranda üstte/altta, çok genişte yanlarda koyu boşluk kalır.
  olcek = Math.min(tuval.height / H, tuval.width / oyun.W);
  ox = (tuval.width - oyun.W * olcek) / 2;
  oy = (tuval.height - H * olcek) / 2;
}
window.addEventListener("resize", boyutla);
boyutla();

// ---------------------------------------------------------------- girdi
function bas() { sesiAc(); oyun.dokun(); }
function birak() { oyun.birak(); }
tuval.addEventListener("pointerdown", e => { e.preventDefault(); tuval.setPointerCapture?.(e.pointerId); bas(); });
tuval.addEventListener("pointerup", e => { e.preventDefault(); birak(); });
tuval.addEventListener("pointercancel", birak);
window.addEventListener("keydown", e => {
  if (e.repeat) return;
  if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") { e.preventDefault(); bas(); }
});
window.addEventListener("keyup", e => {
  if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") birak();
});
// uzun basınca telefonun menü/yakınlaştırma açmasını engelle
tuval.addEventListener("contextmenu", e => e.preventDefault());

const sesDugmesi = document.getElementById("ses") as HTMLButtonElement;
function sesDugmesiniGuncelle() { sesDugmesi.textContent = sessizMi() ? "🔇" : "🔊"; sesDugmesi.setAttribute("aria-label", sessizMi() ? "Sesi aç" : "Sesi kapat"); }
tercihleriUygula();
sesDugmesiniGuncelle();
sesDugmesi.addEventListener("pointerdown", e => e.stopPropagation());
sesDugmesi.addEventListener("click", () => {
  tercih.sessiz = !sessizMi();
  sessizYap(tercih.sessiz);
  tercihleriYaz(tercih);
  try { localStorage.setItem("yanki.sessiz", tercih.sessiz ? "1" : "0"); } catch { /* yok say */ }
  sesDugmesiniGuncelle();
});

// ---------------------------------------------------------------- başlangıç ekranı (menü) ve bölüm sonu
const menuPaneli = document.getElementById("menu-paneli") as HTMLDivElement;
const bolumListesi = document.getElementById("bolum-listesi") as HTMLDivElement;
const sonPaneli = document.getElementById("son-paneli") as HTMLDivElement;
for (const el of [menuPaneli, sonPaneli]) el.addEventListener("pointerdown", e => e.stopPropagation());
(document.getElementById("sonsuz") as HTMLButtonElement).addEventListener("click", () => { sesiAc(); oyun.sonsuzBaslat(); });
(document.getElementById("tekrar") as HTMLButtonElement).addEventListener("click", () => {
  sesiAc();
  bekleyeniKaydet();
  if (oyun.bolum) oyun.bolumBaslat(oyun.bolum); else oyun.sonsuzBaslat();
});
(document.getElementById("son-menu") as HTMLButtonElement).addEventListener("click", () => { bekleyeniKaydet(); oyun.menuyeDon(); menuyuKur(); });
// canlan: biriken yarasa nişanından harcayıp kalınan yerden devam (bedel uçuş içinde artar)
const canlanDugmesi = document.getElementById("canlan") as HTMLButtonElement;
canlanDugmesi.addEventListener("click", () => { sesiAc(); if (oyun.canlan()) { bekleyenUcus = null; nisaniSakla(); } });
window.addEventListener("pagehide", bekleyeniKaydet);   // uygulama kapanırken bekleyen uçuş kaybolmasın
/** Bölüm düğmelerini (ad ve en iyi süre) yeniden yazar. */
function menuyuKur() {
  bolumListesi.replaceChildren();
  if (!BOLUM_MODU || !bolumler.length) return;
  const baslik = document.createElement("div");
  baslik.className = "baslik";
  baslik.textContent = "Bölümler";
  bolumListesi.append(baslik);
  for (const b of bolumler) {
    const d = document.createElement("button");
    d.type = "button";
    d.dataset.bolum = b.id;
    if (b.aciklama) d.title = b.aciklama;
    const ad = document.createElement("span");
    ad.textContent = b.ad;
    const rek = document.createElement("span");
    rek.className = "rekor";
    const en = enIyiSure(b.id);
    rek.textContent = en ? `✓ ${en.toFixed(1)} sn` : "";
    d.append(ad, rek);
    d.addEventListener("click", () => { sesiAc(); oyun.bolumBaslat(b); });
    bolumListesi.append(d);
  }
}

// ---------------------------------------------------------------- ayarlar ekranı
const ayarlarDugmesi = document.getElementById("ayarlar-dugmesi") as HTMLButtonElement;
const ayarlarPaneli = document.getElementById("ayarlar-paneli") as HTMLDivElement;
const sesKaydirici = document.getElementById("ses-duzeyi") as HTMLInputElement;
const muzikKaydirici = document.getElementById("muzik-duzeyi") as HTMLInputElement;
const muzikDegeri = document.getElementById("muzik-degeri") as HTMLSpanElement;
const sesDegeri = document.getElementById("ses-degeri") as HTMLSpanElement;
const titresimKutusu = document.getElementById("titresim") as HTMLInputElement;
for (const el of [ayarlarDugmesi, ayarlarPaneli]) el.addEventListener("pointerdown", e => e.stopPropagation());
function ayarlariGoster() {
  sesKaydirici.value = String(Math.round(tercih.ses * 100));
  sesDegeri.textContent = `%${sesKaydirici.value}`;
  muzikKaydirici.value = String(Math.round(tercih.muzik * 100));
  muzikDegeri.textContent = `%${muzikKaydirici.value}`;
  titresimKutusu.checked = tercih.titresim;
  for (const [kap, deger] of [["hassasiyet", tercih.hassasiyet], ["el", tercih.el]] as const)
    document.querySelectorAll<HTMLButtonElement>(`#${kap} button`).forEach(b => b.classList.toggle("secili", b.dataset.deger === deger));
}
function ayarlariAc() { if (oyun.durum === "oyun") oyun.duraklat(); ayarlariGoster(); ayarlarPaneli.hidden = false; }
function degisti() { tercihleriUygula(); tercihleriYaz(tercih); ayarlariGoster(); sesDugmesiniGuncelle(); }
ayarlarDugmesi.addEventListener("click", ayarlariAc);
(document.getElementById("duraklat-ayarlar") as HTMLButtonElement).addEventListener("click", ayarlariAc);
(document.getElementById("ayarlar-kapat") as HTMLButtonElement).addEventListener("click", () => { ayarlarPaneli.hidden = true; });
sesKaydirici.addEventListener("input", () => {
  tercih.ses = Number(sesKaydirici.value) / 100;
  if (tercih.ses > 0 && tercih.sessiz) tercih.sessiz = false;   // düzeyi açan sesi duymak ister
  degisti();
});
muzikKaydirici.addEventListener("input", () => {
  tercih.muzik = Number(muzikKaydirici.value) / 100;
  if (tercih.muzik > 0 && tercih.sessiz) tercih.sessiz = false;
  sesiAc();
  degisti();
});
sesKaydirici.addEventListener("change", () => { sesiAc(); olayiCal("bocek"); });   // örnek ses
titresimKutusu.addEventListener("change", () => { tercih.titresim = titresimKutusu.checked; degisti(); titret(40); });
document.querySelectorAll<HTMLButtonElement>("#hassasiyet button").forEach(b =>
  b.addEventListener("click", () => { tercih.hassasiyet = b.dataset.deger as Tercihler["hassasiyet"]; degisti(); }));
document.querySelectorAll<HTMLButtonElement>("#el button").forEach(b =>
  b.addEventListener("click", () => { tercih.el = b.dataset.deger as Tercihler["el"]; degisti(); }));
(document.getElementById("ogretici-tekrar") as HTMLButtonElement).addEventListener("click", () => {
  tercih.ogreticiGoruldu = false; tercihleriYaz(tercih); durum.ogretici = null;
  ayarlarPaneli.hidden = true;
  if (oyun.durum !== "menu") { bekleyeniKaydet(); oyun.menuyeDon(); menuyuKur(); }   // sonraki oyunda baştan gösterilir
});

// ---------------------------------------------------------------- ilerleme ekranı (istatistikler)
const ilerlemeDugmesi = document.getElementById("ilerleme-dugmesi") as HTMLButtonElement;
const ilerlemePaneli = document.getElementById("ilerleme-paneli") as HTMLDivElement;
const sifirlaDugmesi = document.getElementById("ilerleme-sifirla") as HTMLButtonElement;
for (const el of [ilerlemeDugmesi, ilerlemePaneli]) el.addEventListener("pointerdown", e => e.stopPropagation());
/** Bir kutucuk: büyük değer, altında küçük ad. */
function kutucuk(ad: string, deger: string, kimlik: string): HTMLDivElement {
  const d = document.createElement("div");
  d.className = "kutucuk";
  d.dataset.ad = kimlik;
  const b = document.createElement("b"); b.textContent = deger;
  const s = document.createElement("span"); s.textContent = ad;
  d.append(b, s);
  return d;
}
function ilerlemeyiGoster() {
  const t = ilerleme.toplam;
  (document.getElementById("ilerleme-ozet") as HTMLDivElement).replaceChildren(
    kutucuk("Sonsuz mağara rekoru", String(ilerleme.rekor), "rekor"),
    ...(BOLUM_MODU ? [kutucuk("Bitirilen bölüm", `${bitirilenSayisi(ilerleme, bolumler.map(b => b.id))} / ${bolumler.length}`, "bitirilen")] : []),
    kutucuk("Uçuş", String(t.ucus), "ucus"),
    kutucuk("Toplam yol", mesafeYaz(t.mesafe), "mesafe"),
    kutucuk("Ateş böceği", String(t.bocek), "bocek"),
    kutucuk("Sonik dalga", String(t.buyukYanki), "buyukYanki"),
    kutucuk("Uçuş süresi", sureYaz(t.sure), "sure"),
    kutucuk("Çarpma", String(t.carpma), "carpma"));
  const liste = document.getElementById("ilerleme-bolumler") as HTMLDivElement;
  liste.replaceChildren();
  for (const b of BOLUM_MODU ? bolumler : []) {
    const k = ilerleme.bolumler[b.id];
    const satir = document.createElement("div");
    satir.className = "bolum-satiri";
    satir.dataset.bolum = b.id;
    const ad = document.createElement("span"); ad.textContent = (k?.bitirme ? "✓ " : "") + b.ad;
    const bilgi = document.createElement("span");
    bilgi.className = "soluk";
    bilgi.textContent = !k ? "denenmedi" : k.enIyi ? `${k.enIyi.toFixed(1)} sn · ${k.deneme} deneme` : `${k.deneme} deneme`;
    satir.append(ad, bilgi);
    liste.append(satir);
  }
  sifirlaDugmesi.textContent = "İlerlemeyi sıfırla";
  delete sifirlaDugmesi.dataset.emin;
}
ilerlemeDugmesi.addEventListener("click", () => { ilerlemeyiGoster(); ilerlemePaneli.hidden = false; });
(document.getElementById("ilerleme-kapat") as HTMLButtonElement).addEventListener("click", () => { ilerlemePaneli.hidden = true; });
// sıfırlama geri alınamaz: ilk dokunuşta sorar, ikincisinde siler
sifirlaDugmesi.addEventListener("click", () => {
  if (!sifirlaDugmesi.dataset.emin) { sifirlaDugmesi.dataset.emin = "1"; sifirlaDugmesi.textContent = "Emin misin? Silmek için yine dokun"; return; }
  ilerleme = bosIlerleme();
  ilerlemeYaz(ilerleme);
  oyun.rekor = 0;
  oyun.nisan = 0;
  ilerlemeyiGoster();
  menuyuKur();
});

// ---------------------------------------------------------------- giriş tanıtımı (İleri / Geri / Atla)
const tanitimPaneli = document.getElementById("tanitim-paneli") as HTMLDivElement;
const tanitimTuval = document.getElementById("tanitim-cizim") as HTMLCanvasElement;
const tanitimIleriDugme = document.getElementById("tanitim-ileri") as HTMLButtonElement;
const tanitimGeriDugme = document.getElementById("tanitim-geri") as HTMLButtonElement;
let tanitim: Tanitim | null = null;
tanitimPaneli.addEventListener("pointerdown", e => e.stopPropagation());
function tanitimGoster() {
  if (!tanitim) return;
  const sayfalar = tanitimSayfalari(), s = sayfalar[tanitim.sayfa];
  (document.getElementById("tanitim-baslik") as HTMLElement).textContent = s.baslik;
  (document.getElementById("tanitim-metin") as HTMLElement).textContent = s.metin;
  const nokta = document.getElementById("tanitim-noktalar") as HTMLDivElement;
  nokta.replaceChildren(...sayfalar.map((_, i) => { const e = document.createElement("i"); if (i === tanitim!.sayfa) e.className = "secili"; return e; }));
  tanitimGeriDugme.disabled = tanitim.sayfa === 0;
  tanitimIleriDugme.textContent = tanitim.sayfa === sayfalar.length - 1 ? "Başla" : "İleri ›";
  tanitimPaneli.dataset.sayfa = String(tanitim.sayfa);
}
function tanitimAc() {
  if (oyun.durum === "oyun") oyun.duraklat();
  ayarlarPaneli.hidden = true;
  tanitim = tanitimBaslat();
  tanitimPaneli.hidden = false;
  tanitimGoster();
}
function tanitimKapat() {
  tanitim = null;
  tanitimPaneli.hidden = true;
  tercih.tanitimGoruldu = true;
  tercihleriYaz(tercih);
}
tanitimIleriDugme.addEventListener("click", () => { if (!tanitim) return; sesiAc(); tanitimIleri(tanitim); if (tanitim.bitti) tanitimKapat(); else tanitimGoster(); });
tanitimGeriDugme.addEventListener("click", () => { if (tanitim) { tanitimGeri(tanitim); tanitimGoster(); } });
(document.getElementById("tanitim-atla") as HTMLButtonElement).addEventListener("click", () => { if (tanitim) { tanitimAtla(tanitim); tanitimKapat(); } });
(document.getElementById("tanitim-tekrar") as HTMLButtonElement).addEventListener("click", tanitimAc);
/** Tanıtımın küçük çizimini her karede yeniden çizer (yalnız açıkken). */
function tanitimKaresi(simdi: number) {
  if (!tanitim) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1), w = 300, h = 170;
  if (tanitimTuval.width !== w * dpr) { tanitimTuval.width = w * dpr; tanitimTuval.height = h * dpr; }
  const g = tanitimTuval.getContext("2d")!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  tanitimCizimi(g, w, h, tanitimSayfalari()[tanitim.sayfa].cizim, simdi / 1000);
}
// İlk açılışta kendiliğinden (testte yalnız ?tanitim=1 ile; diğer testler doğrudan menüden başlasın)
if (!tercih.tanitimGoruldu && (!testKipi || parametre.has("tanitim")) && !parametre.has("bolum")) tanitimAc();

// ---------------------------------------------------------------- duraklatma
const duraklatDugmesi = document.getElementById("duraklat") as HTMLButtonElement;
const duraklatPaneli = document.getElementById("duraklat-paneli") as HTMLDivElement;
for (const el of [duraklatDugmesi, duraklatPaneli]) el.addEventListener("pointerdown", e => e.stopPropagation());
duraklatDugmesi.addEventListener("click", () => oyun.duraklat());
(document.getElementById("yeniden") as HTMLButtonElement).addEventListener("click", () => { sesiAc(); oyun.yenidenBasla(); });
(document.getElementById("menuye") as HTMLButtonElement).addEventListener("click", () => { oyun.menuyeDon(); menuyuKur(); });
window.addEventListener("keydown", e => {
  if (e.code === "Escape" || e.code === "KeyP") { if (oyun.duraklatildi) oyun.devam(); else oyun.duraklat(); }
});
/** Düğmeler yalnız gerektiğinde görünür: duraklat oyun sürerken, "yeniden başla" duraklatılmışken. */
function dugmeleriGuncelle() {
  const oynuyor = oyun.durum === "oyun";
  duraklatDugmesi.hidden = !oynuyor || oyun.duraklatildi;
  duraklatPaneli.hidden = !(oynuyor && oyun.duraklatildi);
  menuPaneli.hidden = oyun.durum !== "menu";
  ayarlarDugmesi.hidden = oyun.durum !== "menu" || !ayarlarPaneli.hidden || !ilerlemePaneli.hidden || !tanitimPaneli.hidden;
  ilerlemeDugmesi.hidden = ayarlarDugmesi.hidden;
  if (oyun.durum !== "menu") ilerlemePaneli.hidden = true;
  sonPaneli.hidden = !((oyun.durum === "tamam" || oyun.durum === "bitti") && oyun.bitisT >= AYAR.yenidenBaslamaBeklemesi);
  canlanDugmesi.hidden = !oyun.canlanabilir;
  if (oyun.canlanabilir) {
    const yazi = `Canlan · ${oyun.canlanmaBedeli} nişan`;
    if (canlanDugmesi.textContent !== yazi) canlanDugmesi.textContent = yazi;
  }
}

// ---------------------------------------------------------------- döngü (sabit adım: her cihazda aynı fizik)
const ADIM = 1 / 120;
let birikim = 0, onceki = performance.now(), duraklatildi = false;
function olaylariIsle(dt: number) {
  const olaylar = oyun.olaylariAl();
  // ilk oyunda öğretici: "basla" ile açılır, oyuncu her adımı yapınca ilerler
  if (!tercih.ogreticiGoruldu && olaylar.includes("basla") && !durum.ogretici) durum.ogretici = ogreticiBaslat();
  if (durum.ogretici && oyun.durum === "oyun" && !oyun.duraklatildi && ogreticiIlerle(durum.ogretici, olaylar, dt, oyun.enerji >= 1)) {
    tercih.ogreticiGoruldu = true;
    tercihleriYaz(tercih);
  }
  if (durum.ogretici && durum.ogretici.adim >= OGRETICI_BITTI) durum.ogretici = null;
  for (const olay of olaylar) {
    olayiCal(olay);
    if (olay === "carpma") {
      titret(70);
      if (oyun.canlanabilir) {
        bekleyenUcus = ucusSonucu("carpma");   // canlanırsa uçuş sürer; yoksa yeniden başlarken kaydedilir
        durum.yeniRekor = !oyun.bolum && oyun.skor > ilerleme.rekor;
      } else durum.yeniRekor = ucusuKaydet("carpma").yeniRekor;
    }
    if (olay === "nisan") { nisaniSakla(); titret([10, 30, 10]); }
    if (olay === "basla") { durum.yeniRekor = false; durum.bolumYeniEnIyi = false; ucusSayac.bocek = 0; ucusSayac.buyukYanki = 0; }
    if (olay === "tamam" && oyun.bolum) {
      const r = ucusuKaydet("tamam");
      durum.bolumYeniEnIyi = r.yeniEnIyi;
      durum.bolumEnIyi = r.enIyi;
      titret([30, 60, 30]);
    }
    if (olay === "buyuk_sonar") ucusSayac.buyukYanki++;
    if (olay === "bocek") { ucusSayac.bocek++; titret(12); }
    if (olay === "sonik_hazir") titret([15, 40, 15]);
    if (olay === "suru") titret([25, 30, 25, 30, 25]);
    if (olay === "suru_dagildi") titret(20);
    if (olay === "portal") titret([20, 40, 60]);
    if (olay === "simsek_carpti" || olay === "hortum") titret([30, 30, 30, 30, 30]);
    if (olay === "simsek") titret(15);
    if (olay === "ag" || olay === "damla") titret(30);
  }
}
function kare(simdi: number) {
  const dt = Math.min(0.1, (simdi - onceki) / 1000);
  onceki = simdi;
  if (!duraklatildi) {
    birikim += dt;
    while (birikim >= ADIM) { oyun.adim(ADIM); birikim -= ADIM; }
    olaylariIsle(dt);
  }
  muzikHarita(oyun.harita);
  muzikDurumu(oyun.durum === "oyun" && !oyun.duraklatildi ? "oyun" : oyun.duraklatildi ? "durakli" : "menu");
  ciz(c, oyun, olcek, ox, oy, durum);
  tanitimKaresi(simdi);
  dugmeleriGuncelle();
  requestAnimationFrame(kare);
}
requestAnimationFrame(kare);
// başka uygulamaya geçince oyun durur (pil ve adil oyun için)
document.addEventListener("visibilitychange", () => {
  duraklatildi = document.hidden;
  onceki = performance.now();
  arkaPlan(document.hidden);   // müzik arka planda çalmaya devam etmesin
  if (document.hidden) { oyun.birak(); oyun.duraklat(); }   // dönünce "devam etmek için dokun" ekranı
});

// ---------------------------------------------------------------- testler için
(window as any).__yanki = oyun;
(window as any).__bolumler = () => bolumler;
(window as any).__durum = durum;
(window as any).__tercih = tercih;
(window as any).__ilerleme = () => ilerleme;
(window as any).__tanitim = () => tanitim;
(window as any).__muzik = muzikNesnesi;
void icerigiYukle();
(window as any).__cizim = () => ({ olcek, ox, oy, W: oyun.W, tw: tuval.width, th: tuval.height });

// ---------------------------------------------------------------- çevrimdışı çalışma (yalnız yayında; testte değil)
if (!testKipi && import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => { /* yok say */ }); });
}
