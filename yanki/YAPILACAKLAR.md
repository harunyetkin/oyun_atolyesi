# Yankı — Yapılacaklar

Her madde yaklaşık bir gecelik çalışmadır. Sıra önemlidir; üstten başla.

## Sırada
- [ ] **Harun'un isteği (05.12) — 1. Şimdilik yalnız sonsuz mağara:** menüden bölüm listesini kaldır; açılışta doğrudan sonsuz mağara.
      Bölüm kodu ve `icerik/yanki.json`'daki bölümler silinmez, yalnız gizlenir (ileride geri açılabilsin). Bölüme özgü ekranlar
      ("Bölüm bitti", ilerleme ekranındaki bölüm listesi ve "bitirilen bölüm" kutucuğu) da gizlenir. Atölye'nin bölüm düzenleyicisi
      durur ama Atölye gecesinde "oyunda şimdilik kapalı" notu eklenecek.
- [ ] **Harun'un isteği (05.12) — 2. Büyük yankının adı "Sonik dalga" olsun:** oyundaki bütün yazılar (öğretici, menü yönergesi,
      ayarlar "…için basılı tutma", ilerleme ekranı kutucuğu), BICIM.md ve Atölye'deki ayar adları (Atölye gecesinde).
- [ ] **Harun'un isteği (05.12) — 3. Sonik dalga zamanla/yol aldıkça dolmasın, ateş böceği toplayınca dolsun:** şimdi 5 saniyede
      kendiliğinden doluyor (çok hızlı). Yeni kural (Harun'un kararı 05.12): **10 ateş böceği = 1 sonik dalga** (yeni ayar
      `bocekBasinaEnerji` 0,1), zamanla dolum kalkar (`enerjiDolumu` 0); enerji çubuğu dolan payı göstersin. Oyun başında dolu mu boş mu başlasın: ÖNERİ dolu.
      Ateş böceği sıklığı da gözden geçirilecek ki dolum "çok hızlı" olmasın; değerler ÖRNEK, Harun dener.
- [ ] **Harun'un isteği (05.12) — 4. Zorluklar daha erken gelsin:** sarkıt/dikit (şimdi 2500), ağ/damla (3600), yosun (5000) daha erken
      başlasın (ÖNERİ: yaklaşık yarısı: 1200 / 1800 / 2500).
- [ ] **Harun'un isteği (05.12) — 5. Yeni engel: yarasa sürüsü** (oyunda henüz yoktu; Harun istedi). Karşıdan gelen, kanat çırpan küçük
      yarasalardan bir bulut. Önü kör kuralı geçerli: yalnız yankı değince görünür, ama kanat sesiyle yaklaştığı duyulur.
      ÖNERİ (Harun onaylayınca kesinleşir): ölümcül değil; içinden geçerken yarasayı savurur ve biraz yavaşlatır; **sonik dalga sürüyü
      dağıtır** (sonik dalgaya bir amaç verir). Sonsuz mağarada erken başlar (ÖNERİ ~2000 birim). Ayarları yanki.json'da (başlangıç,
      aralık, büyüklük, hız, etki) ve BICIM.md'de; Atölye'ye karşılığı (ayar kartı) YAPILACAKLAR'a eklenir. Ses ve titreşim; testler.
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
