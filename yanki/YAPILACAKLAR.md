# Yankı — Yapılacaklar

Her madde yaklaşık bir gecelik çalışmadır. Sıra önemlidir; üstten başla.

## Sırada
- [ ] **Harun'un isteği (09.12) — 1. Sonik dalgayı kullanırken yarasa düşmesin, sabit kalsın:** şimdi basılı tutarken kanat çırpılmadığı için
      yarasa aşağı düşüyor. Basılı tutma başlayınca (ve dalga çıktıktan sonra kısa bir süre, ÖNERİ ~0,4 sn) yarasa olduğu yükseklikte
      süzülsün (düşme hızı sıfırlanır, yerçekimi işlemez); sonra normal uçuşa döner. Sürü itmesi de bu sırada durur mu: ÖNERİ hayır
      (sürüdeyken zorluk sürsün). Ayar: `sonikSuzulme` (sn).
- [ ] **Harun'un isteği (09.12) — 2. Sonik dalga daha geniş alanı aydınlatsın, ileriyi görebilelim:** menzil büyüsün (ÖNERİ 1500 → 2600),
      dalga daha kalın (duvara değme kalınlığı) ve aydınlattığı yer daha uzun görünsün (sonik dalganın değdiği yerler normal yankıdan
      ~2 kat uzun söner). Dikey telefonda ekranın sağ kenarının ötesi de (yaklaşık 1–1,5 ekran ilerisi) aydınlanmalı; testte ölçülecek.
- [ ] **Harun'un isteği (09.12) — 3. Aynı anda birden fazla olumsuz etki olmasın; engeller aralıklı gelsin:** ağ, damla ve yarasa sürüsü
      aynı yerde/üst üste gelmesin: üretimde aralarında en az bir mesafe (ÖNERİ ~900 birim, yaklaşık 3 sn) bırakılsın (sarkıt/dikit ve yosun
      da tehlikelerin dibine konmasın). Güvence olarak bir etki sürerken yenisi başlamasın (yeni engel etkisizce geçilir ya da önceki
      bitince başlar: ÖNERİ etkisiz geçer). Testte: üretilen mağarada iki etkili engel arası ≥ bu mesafe; iki etki aynı anda hiç olmaz.
- [ ] **Giriş tanıtımı (Harun'un isteği 09.12; PLAN "Giriş tanıtımı"):** oyunun girişinde mekanikleri ve nesneleri etkileriyle tanıtan sayfalar,
      İleri / Atla düğmeleri, her sayfada nesnenin oyundaki canlı çizimi. İlk açılışta kendiliğinden; Ayarlar'da "Tanıtımı yeniden göster".
      Yeni nesne eklendikçe tanıtıma sayfası eklenir (element haritaları geldikçe).
- [ ] **Element haritaları 1 — altyapı (Harun'un isteği 09.12; PLAN "Element haritaları"):** harita türü (standart / ateş / buz / rüzgâr /
      şimşek / toprak), rastgele gelen **element portalı** (girmek isteğe bağlı) ve element haritasında ara ara gelen **çıkış portalı**
      (Harun'un kararı: çıkış oyuncunun seçimi); haritaya göre renk ve ışık; **puan çarpanı** (tek skor, ekranda "×2" gibi; geri savrulunca
      puan düşer); element haritalarında ateş böceği yok, **sonik dalga kendiliğinden dolar**; sonik dalga **aydınlatır + ışık kalkanı**
      (Harun'un kararı 09.12). Ayarlar `yanki.json`'a; ilk harita olarak en basiti (Buz) ile uçtan uca denenir.
- [ ] **Element haritaları 2 — Buz:** her şey yavaşlar (akış, yarasa, düşüş, dalga), puan ×0,5 (ÖRNEK); buz rengi, buz sarkıtları.
- [ ] **Element haritaları 3 — Ateş:** ateş mağarası görünümü, tabandan/tavandan ateş püskürmesi (uyarı ışığı → alev sütunu), daha büyük alevli
      yaratık sürüleri; zorluk ve puan ×2 (ÖRNEK). Püskürmeye çarpınca **oyun biter** (Harun'un kararı 09.12); uyarı ışığı mutlaka önceden görünsün.
- [ ] **Element haritaları 4 — Rüzgâr:** önden/arkadan rastgele ve farklı şiddette rüzgârlar (önceden görünen çizgiler + uğultu); hızlandırır,
      yavaşlatır, savurur; geri savrulunca puan düşer; puan ×1,8 (ÖRNEK).
- [ ] **Element haritaları 5 — Şimşek:** rastgele çakmalar (uyarı ışıltısı → çakma, bir an her şeyi aydınlatır); denk gelirse kontrol zorlaşır;
      puan ×1,4 (ÖRNEK).
- [ ] **Element haritaları 6 — Toprak:** dönen kum hortumları; yakalanınca savrulur, geri gider, puan düşer; puan ×1,6 (ÖRNEK).
- [ ] Element haritalarının müzikleri ve sesleri; tanıtıma her haritanın sayfası.
- [ ] Harun'un telefonda deneme geri bildirimine göre his ayarı (kanat gücü, yerçekimi, mağara genişliği, yankının görünme süresi,
      sarkıt/dikit sıklığı). Geri bildirim gelene kadar bu madde bekler; sıradakine geç.
- [ ] Bölüm sistemi: Mor → Buz → Lav (renk, ses, fizik farkı) — Harun'un onayından sonra.
- [ ] Yol ayrımları — Harun'un onayından sonra.

## Mobil oyunda olması gerekenler (Harun'un sürekli görevi, 2026-11-25)
Harun'un isteği: "mobil bir oyunda olması gereken her şeyi zamanla buraya ekleyerek geliştirmeye devam et". Sıradaki işler bittikçe
bu listeden en üste alınır; yeni fikirler buraya eklenir. **Mağazaya yükleme yok:** oyun bütün testlerden geçip Harun onaylamadan
Google Play / App Store'a gönderilmez (hesaplar henüz açılmadı; açmak ve ödemek Harun'un kararı).
- [ ] **Uygulama kabuğu ve otomatik paket (Harun'un onayı 2026-11-25):** Capacitor ile Android ve iOS kabuğu (`yanki/uygulama/`);
      GitHub Actions her sürümde Android `.apk` (telefona doğrudan kurulur) + `.aab` (Play Store) ve iOS derlemesi (macOS makinesi) üretir,
      Release'e koyar. İmza anahtarları Harun'un: GitHub sitesinde "Secrets"e nasıl ekleneceği adım adım yazılır; anahtar yokken imzasız deneme paketi.
- [ ] **Uygulama içine özgü özellikler** (Apple'ın "yalnız web sitesi" reddine karşı): yerel titreşim (Haptics), çentik/güvenli alan
      kenar boşlukları, durum çubuğunu gizleme, ekran yönünü kilitleme, geri tuşu (Android) → duraklat/menü.
- [ ] **Açılış ekranı (splash) ve uygulama simgeleri** bütün boyutlarda; mağaza görselleri (ekran görüntüleri, öne çıkan görsel) — yüklemeden önce.
- [ ] **Gizlilik politikası sayfası** (oyun veri toplamaz; GitHub Pages'te tek sayfa) ve mağaza açıklama metinleri (TR + EN).
- [ ] **Başarımlar** (ör. "ilk 1000 birim", "hiç büyük yankı kullanmadan 2000"); ilerleme ekranında gösterilir (kayıt 05.12'de hazır).
- [ ] **Bölüm kilitleri** (bir bölüm bitmeden sonrakini açmamak) — Harun'un kararına bağlı; ilerleme kaydı buna hazır.
- [ ] Uygulama kabuğunda ilerleme kaydının yedeği (Capacitor Preferences; tarayıcı belleği temizlenince kaybolmasın).
- [ ] Müzik, ikinci adım: bölüme / dünyaya göre değişen müzik (Mor/Buz/Lav kararıyla birlikte), bölüm sonunda kısa melodi geçişi.
- [ ] **Dil seçeneği:** Türkçe + İngilizce (yazılar tek dosyada).
- [ ] **Erişilebilirlik:** renk körlüğüne uygun renkler, büyük yazı seçeneği, titreşimle yankı ipucu.
- [ ] **Pil ve hız:** düşük güç kipi (30 kare/sn), eski telefonlarda otomatik düşük kalite; kare süresi ölçümü testte.
- [ ] **Kesintiler:** telefon çağrısı / bildirim / ekran kilidinde otomatik duraklat ve kaldığı yerden devam (bugünkü arka plan duraklatmasının uygulamadaki karşılığı).
- [ ] **Tam test listesi (yüklemeden önce şart):** gerçek Android ve iPhone'da deneme listesi, farklı ekran boyutları, çevrimdışı, ses kapalı/açık,
      uzun oyun (bellek), Harun'un onayı. Play'in kapalı test kuralı (12 test kullanıcısı, 14 gün) planlanır.

## Küçük iyileştirmeler
- [ ] Çarpınca kısa ekran sarsıntısı ve yarasanın dönerek düşmesi
- [ ] Ateş böceği alınca küçük ışık patlaması ve "+5" yazısı
- [ ] Yatay ekranda menü yazılarının yerleşimi

## Tamamlandı
- [x] 2026-12-09 (gece) — **Yarasa sürüsü ve boş başlayan sonik dalga** (Harun'un 05.12 isteği ve 07.12 kararları): karşıdan uçan 16 küçük
      yarasalık bulut; yalnız yankıyla görünür, yaklaşınca kanat sesi; içine girince ölmezsin ama 2,5 sn boyunca kanat %60 güçte ve 0,14 sn
      geç çırpar, yarasa düzensizce itilir ve sallanır ("Sürü: kontrol zor"); sonik dalga sürüyü dağıtır. 2000'den sonra ~2600–4600 arayla.
      Ayarlar `suru*` (8 alan; ÖRNEK). Sonik dalga boş başlar; öğretici sırası: dokun → ateş böceği → (dalga dolunca) basılı tut.
      Otomatik pilotla ölçüm (30 tohum, 60 sn): sürüsüz 15/30, sürülü 8/30 yaşadı (sonik dalgayı kullanan pilot 12/30) — "gerçekten zor".
      Atölye'ye eklenecek: Yarasa sürüsü ayar kartı (Atölye testi yine kırılacak; Atölye gecesinde onarılır). Testler: 50 birim + 112 oynanış.
- [x] 2026-12-07 (gece) — **Harun'un 05.12 istekleri (1–4):** menüde yalnız sonsuz mağara (bölümler dosyada saklı, `BOLUM_MODU` ile geri
      açılır; `?bolum=` yine çalışır; ilerleme ekranında bölüm kutucuğu/listesi gizli) · "büyük yankı" her yerde **sonik dalga** ·
      sonik dalga zamanla dolmuyor, **10 ateş böceği = 1 dalga** (`bocekBasinaEnerji` 0,1; oyun dolu başlar; altta "N ateş böceği daha";
      dolunca "Sonik dalga hazır!" yazısı, sesi, kısa titreşim) · zorluklar erken: sarkıt/dikit 1200, ağ/damla 1800, yosun 2500.
      Atölye'ye eklenecek: `bocekBasinaEnerji` ayarı (Atölye'nin "her ayar şemada" testi bu yüzden kırılacak; Atölye gecesinde onarılır).
      Testler: 48 birim + 104 oynanış.
- [x] 2026-12-05 (gece) — **İlerleme kaydı ve istatistik ekranı:** tek kayıt (`yanki.ilerleme`): sonsuz mağara rekoru, her bölümün en iyi süresi,
      deneme ve bitirme sayısı, toplam uçuş/yol/ateş böceği/büyük yankı/süre/çarpma. Eski rekor ve süreler kendiliğinden taşınır.
      Menüde ★ düğmesi → **İlerleme** ekranı (8 kutucuk + bölüm listesi, iki dokunuşla sıfırlama). Testler: 46 birim + 99 oynanış.
- [x] 2026-12-03 (gece) — **Yankıyı yutan yosun:** yosunlu duvar yankıyı yutar (normalin %15'i kadar parlar; `yosunYutma` 1 → hiç görünmez),
      kenarı yeşil ve tüylü; sonsuz mağarada 5000'den sonra rastgele, bölümlerde `yosunlar[]` ile elle (Dar geçit ve Uzun mağaraya örnek).
      Atölye'ye eklenecek: yosun ayarları ve bölüm düzenleyicide yosun aracı. Testler: 41 birim + 90 oynanış.
- [x] 2026-12-01 (gece) — **Mağara müziği:** kodla üretilen (dosyasız) sakin müzik: derinden uğultu, la minör çevresinde yavaş akorlar,
      yankılı su damlası notaları; oyunda biraz daha canlı, menüde ve duraklatınca kısık; uygulama arka plana geçince susar.
      Ayarlara ayrı **Müzik** düzeyi (efektlerden bağımsız; saklanır). Testler: 37 birim + 89 oynanış.
- [x] 2026-11-29 (gece) — **Ayarlar ekranı ve ilk açılış öğreticisi:** menüde ⚙ ve duraklatmada "⚙ Ayarlar": ses düzeyi, titreşim,
      büyük yankı için basılı tutma (kısa/normal/uzun), düğmelerin yeri (sağ/sol el), "öğreticiyi yeniden göster"; tercihler saklanır.
      İlk oyunda 3 adımlı ipucu (dokun ×3 → basılı tut → ateş böceği; takılırsa süreyle geçer). `?bolum=<kimlik>` bölümü doğrudan açar
      (Atölye için). Müzik henüz yok; müzik düzeyi müzikle birlikte gelecek. Testler: 33 birim + 84 oynanış.
- [x] 2026-11-27 (gece) — **Atölye'den düzenlenebilir içerik ve el yapımı bölümler (Harun'un kararı 25.11):** `icerik/yanki.json` (sürüm 1:
      bütün ayarlar + bölümler) ve `icerik/BICIM.md`; oyun içeriği gömülü → `icerik.json` → varsayılan sırasıyla okur, hatalı alanı atlar.
      Menüde **Sonsuz mağara** ve bölüm listesi (en iyi süre); bölümde noktalı ya da tohumlu duvar, yalnız listedeki sivri/tehlike/böcek,
      yankıyla görünen çıkış, ilerleme çubuğu, "Bölüm bitti" ekranı (süre, böcek, puan, en iyi süre), Tekrar/Menü; duraklatmada Menü.
      3 ÖRNEK bölüm. Geçit denetimi (Atölye için). Testler: 29 birim (pilot her bölümü bitiriyor) + 69 oynanış kontrolü (Yanki.html dahil).
- [x] 2026-11-25 (gece) — **Ölümcül olmayan tehlikeler:** örümcek ağı (kanat gücü ×0,72 ve ilerleme ×0,8, 2,2 sn) ve su damlası
      (yarasa 330 birim yaklaşınca tavandan kopar; değerse yerçekimi ×1,3, 4 sn). 3600'den sonra, sivrilerin dibine konmaz; yalnız yankı
      ya da yarasa ışığıyla görünür (`Tehlike.isik`). Uçan yazı ("Ağa takıldın!", "Islandın!"), yarasanın üstünde ağ telleri/damlacıklar,
      altta kalan süre göstergesi, ses ve kısa titreşim. Testler: 18 birim + 56 oynanış kontrolü.
- [x] 2026-11-23 (gece) — **Yumuşak başlangıç, duraklat, sarkıt ve dikitler:** zorluk (hızlanma ve daralma) ilk ~6000 birimde
      `isinmaEgrisi` ile yavaş artıyor, kıvrım 3000 birimde tamamlanıyor. Duraklat düğmesi (sol üst), "Duraklatıldı / devam için
      dokun" ekranı, "Yeniden başla"; Esc/P; arka plana geçince kendiliğinden duraklıyor. Sarkıt/dikitler (`sivriler`): 2500'den
      sonra, yanında en az 230 birim geçit, yalnız yankı ya da yarasa ışığıyla görünüyor, çarpışma üçgen içinde nokta testiyle;
      ateş böcekleri sivrilerin içine düşmüyor (`serbestAralik`). Testler: 15 birim + 54 oynanış kontrolü.
- [x] 2026-11-21 (gece) — **Geniş ekran ve akıcı mağara (Harun'un geri bildirimi):** oyun alanı her ekran oranında ortalanıp
      ölçekleniyor (dünya genişliği sınırı 1900 → 3200; dışında kalan yerler koyu), her karede bütün tuval temizleniyor
      (sağdaki iz/leke sorunu). Duvar ışığı: yankı değince hedef yükselir, görünen parlaklık 0,09 sn'de yumuşakça yükselir
      (`isik` artık 4 değer), 7 örnekli yumuşatma (`Oyun.parlaklik`), 40 basamak ve 6 ince kat; yarasa ışığının kenarı yumuşak.
      Testler: 11 birim testi (yan yana dilimler arası sıçrama < 0,12) + 44 oynanış kontrolü (1916×939, 2560×1080, 1024×768,
      360×900 ekranlar; tuvalin tamamen yeniden çizildiği denetleniyor).
- [x] 2026-11-19 (gece) — **İlk oynanabilir sürüm (v0.1):** `yanki/` kuruldu (CLAUDE.md, PLAN, günlük). Karanlık mağara,
      yarasa, dokun = kanat + yankı, basılı tut = büyük yankı, duvar ışığı ve sönmesi, ateş böcekleri, skor ve rekor,
      çarpma ve yeniden başlama, sesler, titreşim, ses düğmesi, uygulama simgesi, çevrimdışı çalışma.
      10 birim testi + telefon öykünmeli 31 oynanış kontrolü.
