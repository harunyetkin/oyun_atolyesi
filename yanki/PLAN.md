# Yankı — Plan

## Oyun nedir
Karanlık bir mağarada uçan bir yarasa. Mağara görünmez; yarasa **yankı** (sonar) gönderdikçe dalga duvarlara değer ve
duvarlar bir süre parlayıp söner. Oyuncu bu kısa görüntüyü aklında tutarak duvarlara çarpmadan ilerler.
Telefonda tek parmakla oynanır. (Kaynak: Oyun Atölyesi'nin PLAN.md'sindeki Yankı tarifi, `eski_v01/` yarasa
denemesi ve araçtaki "Karanlık Mağara" örneği; Harun'un kararıyla 2026-11-18'de sıfırdan, mobil web oyunu olarak başladı.)

## Temel kararlar
- **Biçim (Harun'un kararı):** telefonda tarayıcıda açılan web oyunu; ana ekrana eklenince uygulama gibi tam ekran açılır,
  internetsiz çalışır. Android ve iPhone'da aynı oyun. Mağaza ve ücret yok.
- **Ekran:** dikey telefon öncelikli; yatay ekranda ve bilgisayarda da oynanır (daha geniş görüş).
- **Kontrol:** dokun = kanat çırp + küçük yankı; basılı tut = büyük yankı (enerji ister, dolması ~5 sn).

## Aşamalar
1. **İlk oynanabilir sürüm** ✅ (2026-11-19): yarasa, karanlık mağara (her oyunda yeni, ilerledikçe daralan ve kıvrılan),
   dokununca kanat çırpma ve yankı, duvarların yankıyla görünmesi, büyük yankı, ateş böcekleri (+5), skor, rekor,
   çarpınca yeniden başlama, sesler, titreşim, ses düğmesi, çevrimdışı çalışma, uygulama simgesi.
2. **Telefonda yayın ve his ayarı:** GitHub Pages bağlantısı, Harun'un telefonda denemesi; zorluk eğrisi, yankının süresi,
   kanat gücü gibi ayarların Harun'un geri bildirimine göre ince ayarı; titreşim/ses ayarları; "duraklat" düğmesi ✅ (2026-11-23).
3. **Mağaranın içi (ÖNERİ):** sarkıt ve dikitler (çarpınca biter) ✅ (2026-11-23), **ölümcül olmayan tehlikeler**: örümcek ağı (yavaşlatır),
   su damlası (ağırlaştırır) ✅ (2026-11-25), yankıyı yutan yosun (o bölgede duvarlar görünmez). Ateş böceği sürüleri.
4. **Bölümler:** eski Mor → Buz → Lav önerisinin yerini **element haritaları** aldı (Harun'un kararı 09.12; aşağıda). Yol ayrımları sonra.
5. **İlerleme (ÖNERİ):** toplanan ateş böcekleriyle açılan yarasa renkleri/kanat izleri, günlük mağara (herkes aynı tohum),
   başarımlar.
6. **Oyun Atölyesi bağlantısı (Harun'un kararı 2026-11-25):** ayarlar ve **el yapımı bölümler** `yanki/icerik/yanki.json`'da; Atölye'de
   ayar sayfası ve yandan görünüşlü bölüm düzenleyicisi (sarkıt/dikit, ağ, damla, ateş böceği tek tek konur ve sürüklenir).
   Sonsuz rastgele mağara da kalır. Yankı tarafı ✅ (2026-11-27: içerik dosyası, bölüm kipi, menü); Atölye'deki düzenleyici sırada.

7. **Mağaza uygulaması (Harun'un kararı 2026-11-25):** Capacitor kabuğuyla Android ve iOS uygulaması, GitHub Actions ile otomatik
   paketleme; ayarlar ekranı, öğretici, ilerleme kaydı, başarımlar, müzik, dil, erişilebilirlik gibi bir mobil oyunda olması gereken her şey
   zamanla eklenir (liste YAPILACAKLAR'da). **Oyun tam testten geçip Harun onaylamadan mağazaya yüklenmez;** hesapları Harun açar.

## Giriş tanıtımı ve element haritaları (Harun'un kararı 2026-12-09)
Harun'un tarifi; "ÖNERİ" yazanlar benim doldurduğum ayrıntılar, Harun değiştirebilir.

**Giriş tanıtımı (tutorial):** oyunun girişinde, oyundaki mekanikleri ve nesneleri **etkileriyle birlikte** kısaca tanıtan sayfalar;
**İleri** ve **Atla** düğmeleri. ÖNERİ: ilk açılışta kendiliğinden, sonra Ayarlar'dan ("Tanıtımı yeniden göster"). Her sayfa: küçük
canlı çizim (nesnenin oyundaki görünüşü) + bir başlık + bir-iki satır etki. Sayfalar: dokun/yankı · basılı tut/sonik dalga · ateş böceği ·
sarkıt/dikit · örümcek ağı · su damlası · yosun · yarasa sürüsü · portallar ve element haritaları (her biri bir satır). Oyundaki kısa
ipuçları (şimdiki 3 adımlı öğretici) kalır ya da tanıtım bunun yerini alır (ÖNERİ: kalır, kısa hatırlatma olarak).

**Element haritaları:** oyun standart mağarada başlar. Yolda ilerlerken rastgele bir **element portalı** gelir; girmek zorunlu değildir
(portalın içinden geçen girer, yanından geçen girmez). Element haritasında ara ara **çıkış portalı** gelir; girip girmemek yine oyuncunun
elindedir (Harun'un kararı 09.12). Puan tek skordur; her haritanın **puan çarpanı** ekranda yazar (Harun'un kararı 09.12). Geri savrulunca puan düşer.
- Element haritalarında **ateş böceği yoktur**; **sonik dalga kendiliğinden yavaşça dolar** (ÖNERİ ~25 sn). Basılı tutunca sonik dalga hem
  geniş alanı **aydınlatır** hem de birkaç saniye o haritanın engellerinden koruyan bir **ışık kalkanı** açar (Harun'un kararı 09.12; ÖNERİ 3 sn).
- **Ateş:** mağara ateş mağarasına döner (kızıl ışık, kor renkli duvarlar). Tabandan ve tavandan **ateş püskürmesi** (önce titreşen bir
  uyarı ışığı, sonra alev sütunu; çarpınca **oyun biter** — Harun'un kararı 09.12), **daha büyük, alevli yaratık sürüleri**. Zorluk ve puan çarpanı
  artar (ÖNERİ ×2).
- **Buz:** her şey yavaşlar (mağaranın akışı, yarasa, düşüş, yankı dalgası). Görece kolay ama puan kazanımı da yavaşlar (ÖNERİ ×0,5).
  ÖNERİ: buzdan sarkıtlar, soğuk mavi ışık.
- **Rüzgâr:** önden ya da arkadan rastgele, farklı şiddetlerde rüzgârlar (ekranda akan rüzgâr çizgileri ve uğultuyla önceden belli olur);
  çok hızlandırır, yavaşlatır ya da savurur. Puan kazanımı fazla (ÖNERİ ×1,8); **geri savrulursan puan kaybedersin** (geri gidilen yol kadar).
- **Şimşek:** rastgele şimşek çakmaları (önce yerde/tavanda kısa bir uyarı ışıltısı, sonra çakma; çakma bir an bütün mağarayı aydınlatır).
  Karaktere denk gelirse kontrol zorlaşır (ÖNERİ: sürüdeki gibi 2 sn sarsıntı + kanat zayıf). Puan biraz fazla (ÖNERİ ×1,4).
- **Toprak:** dönen **kum hortumları** gelir; yakalanırsan savrulur ve **geri gidersin, puan düşer**. Puan görece fazla (ÖNERİ ×1,6).
- Her harita kendi müziği/sesi ve renkleriyle (müzik ikinci adımı bununla birlikte).
- Hepsinin sayıları `yanki.json`'da (Atölye'den düzenlenir): portal sıklığı, çarpanlar, her haritanın engel ayarları.

## Kabul ölçütleri
- Her sürüm telefonda (Pixel 7 / iPhone 14 öykünmesi) otomatik testten geçer, 60 kare/sn hedefinde çalışır.
- Yeni oyuncu hiçbir açıklama okumadan ilk 10 saniyede nasıl oynanacağını anlar (menüdeki üç satır yeter).
