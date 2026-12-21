# Çalışma Günlüğü

En yeni girdi en üsttedir.

## 2026-12-22 (gece) — 3B model önizleme
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (sıradaki iş sorusuna cevap gelmediği için duyurduğum gibi (a)'ya başladım: 3D önizlemenin ilk adımı)
- **Oyun içeriği**'nin sol listesinin altında yeni bölüm: **Varlıklar → 3B modeller**. Oyun klasöründeki bütün 3B modeller (taşlar, ağaçlar, sandık,
  bank, MakeHuman parçaları…) klasörlerine göre listeleniyor; arama kutusu ve dosya boyutları var.
- Bir modele tıklayınca sağda **3B olarak** açılıyor: fareyle sürükleyince dönüyor, tekerlekle yaklaşıyor, sağ tuşla kayıyor; **Ortala** kamerayı modele
  geri getiriyor. Zemindeki ızgaranın her karesi 1 metre, yani modelin oyundaki büyüklüğünü görebiliyorsun.
- Altta modelin boyutu (metre), üçgen sayısı, malzeme sayısı ve dosya boyutu. Modelin dokusu ya da parçası bulunamazsa uyarıyor. Oyunun 135 dış dosya
  bağlantısının hepsi doğru çözülüyor.
- Atölye modellere dokunmuyor, yalnız gösteriyor. 3B kısım büyük olduğu için yalnız bu sayfa açılınca yükleniyor (Atölye'nin açılışı yavaşlamadı).
- Masaüstü kısmına model okuma eklendi: bu yüzden `exe_yap.bat` ile yeniden paketlemek gerekiyor.
- Testler: 96 birim testi (2'si yeni) + Chrome'da 269 otomatik kontrol (5'i yeni, modelin gerçekten çizildiği piksel denetimi dahil) + dosya işleri testi;
  hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-22/modeller.png` (deneme kipindeki örnek sandık modeli)

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat` (bu sefer gerekli), sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Varlıklar → 3B modeller** → listeden "painted_wooden_bench" ya da "sandik_govde"yi seç; modeli fareyle döndür. Boyutun gerçekçi
   olup olmadığına bak (bank yaklaşık 1,5–2 m olmalı).

**Senin kararın gereken konular**
- 3D önizlemenin sıradaki adımı ne olsun? (a) modelin **çarpışma silindirini** (modeller.json) üstünde gösterip ayarlatmak, (b) **MakeHuman karakterini**
  karakter oluşturma ayarlarıyla (saç, kıyafet) giydirilmiş görmek, (c) **kaleyi** 3B parçalarıyla görmek. Cevap gelmezse (a) ile devam edeceğim
  (en küçüğü ve oyundaki çarpışmaları doğrudan etkiliyor).

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra seçtiğin 3D adımı (cevap yoksa çarpışma silindiri).

## 2026-12-21 (gece) — Puan önizleme
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (sıradaki iş sorusuna cevap gelmediği için duyurduğum gibi (c)'yi yaptım)
- **Genel (ölçekler)** artık iki sekmeli: **Puan önizleme** ve **Bütün alanlar**.
- Puan önizleme, oyundaki **bütün seçimlerin** hangi ölçeğe ne kadar puan verdiğini tek tabloda gösteriyor: konuşma cevapları, karakter oluşturma
  soruları ve görünüm seçenekleri, haritadaki kapılar, eşyalar ve sandıklar.
- Üstte her ölçeğin kartı: kaç seçimin ona puan verdiği ve toplam puan. Karta tıklayınca yalnız o ölçeğe puan veren seçimler kalıyor. Dosya türüne göre
  süzme, arama ve puansız seçimleri de gösterme var; altta toplam satırı.
- Bir satıra tıklayınca o seçimin dosyası (ör. o konuşma) açılıyor; puanı orada değiştiriyorsun.
- Hiçbir seçimin puan vermediği ölçek ya da oyun.json'da tanımlı olmayan bir ölçeğe verilen puan uyarılıyor. Senaryolarını ve ölçeklerini dengelerken
  (her ölçeğe yeterince ve dengeli puan veriliyor mu) işine yarar diye düşündüm.
- Testler: 94 birim testi (2'si yeni) + Chrome'da 264 otomatik kontrol (5'i yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-21/puan_onizleme.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Genel (ölçekler) → Puan önizleme**: ölçek kartlarından birine tıkla; tablo o ölçeğe puan veren seçimlere inmeli. Bir satıra tıkla:
   o konuşma ya da dosya açılmalı.

**Senin kararın gereken konular**
- Sıradaki büyük iş: (a) **3D önizleme** (modelleri, kaleyi ve karakteri araçta döndürerek görmek; birkaç gece), (b) konuşma ağacında okları
  **sürükleyerek bağlama**. Cevap gelmezse (a)'ya başlayacağım: önce modellerin listesi ve tek bir modeli araçta döndürerek görme.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra 3D önizlemenin ilk adımı (ya da seçtiğin iş).

## 2026-12-20 (gece) — Konuşma ağacının kutu-ok görünümü; haftalık inceleme
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (sıradaki iş sorusuna cevap gelmediği için duyurduğum gibi (b)'yi yaptım)
- **Diyaloglar**'da üstte **Liste / Ağaç** düğmeleri. **Ağaç**'ta konuşmanın şekli bir bakışta görünüyor: her düğüm bir kutu (adı, kişinin sözünün başı,
  kaç cevabı olduğu ve kaçının konuşmayı bitirdiği), her cevap bir ok. Soldan sağa başlangıçtan uzaklaşıyor; hiçbir yere bağlı olmayan düğümler en sağda.
- Başlangıç düğümü yeşil, sorunlu düğüm kırmızı, seçili düğüm mavi; seçili düğüme giren ve çıkan oklar mavi ve cevap numaralı. Geri dönen (döngü yapan)
  oklar kutuların altından kavisle çiziliyor. Kutuya tıklayınca düğüm altta düzenleniyor.
- Test sırasında ara ara bozulan bir yenilik ağacı testi vardı; nedenini bulup düzelttim (seçim değişmeden yazmaya çalışıyordu).
- Testler: 92 birim testi (1'i yeni) + Chrome'da 259 otomatik kontrol (3'ü yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-20/diyalog_agac.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Diyaloglar → nene → Ağaç**: selam, iş, bekliyor, sonra… kutuları ve aralarındaki oklar görünmeli. Bir kutuya tıkla, altta sözünü değiştir.

**Senin kararın gereken konular**
- Sıradaki büyük iş: (a) **3D önizleme** (modelleri, kaleyi ve karakteri araçta döndürerek görmek; birkaç gece), (b) ağaçta okları **sürükleyerek bağlama**,
  (c) **puan önizleme** (bir haritadaki ya da konuşmadaki bütün cevapların hangi ölçeğe ne kadar puan verdiğini tek tabloda görmek). Cevap gelmezse (c) ile devam
  edeceğim: senaryolarını ve puanlarını gözden geçirirken işine yarar.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra puan önizleme (ya da seçtiğin iş).

### Haftalık inceleme (14.12 – 20.12)
**Bu hafta Atölye'ye eklenenler**
- v0.20 (14.12) **Kimlik alanlarında açılır listeler** (rolün programı, binaları, satılan eşyalar…; bilinmeyen değere uyarı).
- v0.21 (15.12) **Yankı ayarlarında alt sekmeler** (Temel / Engeller / Mağaralar / Ödüller / Hepsi).
- v0.22 (16.12) **Kale krokisi** (başkent kalelerinin parçaları kuşbakışı; sürükle, düzenle, tema kalesi).
- v0.23 (17.12) **Konuşma ağacı düzenleyicisi** (düğümler, sözler, cevaplar, puan, koşul, görev/eşya/altın).
- v0.24 (18.12) **Karakter oluşturma düzenleyicisi** (sorular ve puanlar; görünüm seçenekleri).
- v0.25 (19.12) **Karakter parçaları açılır listede** (oyunun parça listesinden; olmayan parçaya uyarı).
- v0.26 (20.12) **Konuşma ağacının kutu-ok görünümü**.
Artık oyunun içerik dosyalarının hiçbiri yalnız okunur değil: hepsi araçta düzenlenebiliyor.

**Denemen için 5 şey**
1. Konuşma: Diyaloglar → nene → Ağaç; "is" kutusuna tıkla, bir cevaba "+ ek alan → Altın" ekle, kaydet, oyunda dene.
2. Karakter oluşturma: Sorular'da bir sorunun yazısını değiştir; Görünüm seçenekleri → Saç'a listeden yeni bir saç ekle; oyunda karakter oluşturma ekranına bak.
3. Kale: Strateji → 3B harita (kaleler) → Dağ; ortadaki kulenin boyunu artır, oyunda dağ kültürlü bir başkente bak.
4. Halk: Yerleşim → Halk → Bütün alanlar → Roller; bir rolün programına tıkla, açılır listeden başka program seç.
5. Yankı: Yankı'yı düzenle → Ayarlar → Mağaralar; Ateş mağarasının puan çarpanını değiştir, Oyna ile dene.

**Tasarım/yön soruları**
- Sıradaki büyük iş: 3D önizleme mi, okları sürükleyerek bağlama mı, puan önizleme mi?
- Konuşma ağacında kutuları elle yerleştirmek ister misin (yerleri dosyaya kaydedilir), yoksa otomatik dizilim yeterli mi?

**Gelecek haftanın planı:** gündüz Yankı eklemelerini her gece almak; puan önizleme; ardından seçtiğin büyük iş (3D önizlemeye başlanırsa önce modellerin
listesi ve tek modeli döndürerek görme).

**Kısa görüntü serisi:** `gunluk/2026-12-20/hafta_kale.png`, `gunluk/2026-12-20/hafta_karakter.png`, `gunluk/2026-12-20/diyalog_agac.png`

## 2026-12-19 (gece) — Karakter parçaları açılır listede
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (dün sorduğum soruya cevap gelmediği için duyurduğum gibi yaptım)
- Atölye artık oyunun **parça listesini** (hangi saç, kıyafet, ayakkabı, şapka, gözlük… parçaları var; `varliklar/insanlar_mh/bilgi.json`) okuyor.
- **Karakter oluşturma → Görünüm seçenekleri**'nde bir seçim ayarının seçeneklerini düzenlerken **parça adı** kutusuna tıklayınca o grubun parçaları
  açılır liste olarak çıkıyor (seçenek yalnız erkek ya da kadınsa yalnız o bedeninkiler). Artık parça adını ezbere yazmak gerekmiyor.
- Listede olmayan bir parça yazılırsa kutunun altında "bu bedende böyle bir parça yok" uyarısı çıkıyor; üstteki Dikkat kutusu da hangi bedende
  eksik olduğunu söylüyor. Oyundaki dosyada hiç uyarı çıkmadı (bütün seçenekler gerçek parçalara bağlı).
- Bunun için Atölye'nin masaüstü kısmına küçük bir okuma işlevi eklendi; bu yüzden `exe_yap.bat` ile yeniden paketlemek gerekiyor.
- Testler: 91 birim testi (1'i yeni) + Chrome'da 256 otomatik kontrol (1'i yeni) + dosya işleri testi (parça listesi okuma dahil); hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-19/karakter_parcalar.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat` (bu sefer gerekli), sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Karakter oluşturma → Görünüm seçenekleri → Ten, saç ve sakal → Saç**'ı aç, **Seçenek ekle**, yeni satırın parça adı kutusuna tıkla:
   saç parçalarının listesi açılmalı. Birini seç, ekrandaki adını yaz, **Kaydet**; oyunda karakter oluştururken o saç seçilebilmeli.

**Senin kararın gereken konular**
- Sıradaki büyük iş: (a) 3D önizleme (modelleri ve karakteri araçta görmek), (b) konuşma ağacının kutu-ok görünümü. Cevap gelmezse (b)'yi yapacağım
  (daha küçük ve bir gecede biter); (a) birkaç gece sürer.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra konuşma ağacının kutu-ok görünümü (ya da seçtiğin iş).

## 2026-12-18 (gece) — Karakter oluşturma düzenleyicisi
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (sıradaki iş sorusuna cevap gelmediği için duyurduğum gibi (c)'yi yaptım)
- **Karakter oluşturma** artık üç sekmeli:
  - **Sorular:** oyuncunun karakter oluştururken cevapladığı kişilik soruları. Soru yazısı, cevaplar ve her cevabın **ölçek puanları**; soru ve cevap
    ekleme, sıralama, silme. Puansız cevap, iki cevaptan az soru gibi sorunlar uyarılıyor. (Şimdiki sorular ÖRNEK; gerçekleri senin.)
  - **Görünüm seçenekleri:** ekrandaki sekmeler (Kimlik, Beden, Yüz, Burun ve ağız, Gözler, Ten-saç-sakal, Kıyafet, Ayakkabı ve aksesuar) ve her
    sekmenin ayarları. **Kaydırıcı** (yaş, boy, kas…: sınırlar, başlangıç değeri, uç yazıları), **seçim** (saç, kıyafet…: seçenek ekle, adını değiştir,
    yalnız erkek/kadın), **renk** (saç rengi…: renk ekle). Yeni sekme ve yeni ayar eklenebiliyor.
  - **Bütün alanlar:** dosyanın tamamı (başlangıç görünümleri dahil).
- Oyundaki dosyada hiç uyarı çıkmadı.
- Testler: 90 birim testi (3'ü yeni) + Chrome'da 255 otomatik kontrol (10'u yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-18/karakter_sorular.png`, `gunluk/2026-12-18/karakter_gorunum.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Karakter oluşturma → Görünüm seçenekleri → Kimlik → Boy**: "En çok"u 210 yap, **Kaydet**. Oyunda karakter oluştururken boy
   kaydırıcısı 210 cm'ye kadar gitmeli. **Sorular**'da bir cevabın puanını değiştirip kaydet.

**Senin kararın gereken konular**
- Görünüm seçeneklerinde parça adlarını (saç, kıyafet) elle yazmak gerekiyor. Oyunun parça listesini (`bilgi.json`) Atölye'ye bağlayıp açılır listeden
  seçtireyim mi? (Yarın gece bunu yapmayı düşünüyorum.)
- Büyük iş sırası: (a) 3D önizleme, (b) konuşma ağacının kutu-ok görünümü. Hangisi önce?

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra parça listesi açılır listesi; ardından seçtiğin büyük iş.

## 2026-12-17 (gece) — Konuşma ağacı (diyalog) düzenleyicisi
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (sıradaki ekran sorusuna cevap gelmediği için duyurduğum gibi (b)'yi yaptım)
- **Diyaloglar** artık yalnız okunmuyor, düzenleniyor. Solda konuşmanın düğümleri (kişinin sözleri): her kartta sözün başı ve cevapların nereye
  gittiği (→ düğüm, ■ biter). Başlangıç düğümü rozetli; hiçbir yerden gelinmeyen düğüm soluk.
- Bir düğüme tıklayınca sağda: adı, kişinin sözü, söz çeşitleri (biri rastgele söylenir) ve **oyuncunun cevapları**. Her cevapta yazı, sırası,
  gideceği düğüm (**Git** ile oraya geç; gidecek yeri yoksa **Yeni düğüm** açıp bağla), puanlar, koşul (görev sürüyorsa, çantada eşya varsa…) ve
  ek alanlar: görev başlat, eşya ver/al, altın, alım-satım açar, değişken varsa…
- Üstte başlangıç düğümü ve **koşullu başlangıçlar** (ör. görev sürerken kişi başka bir selamla başlasın).
- Bir düğümün adını değiştirince ona giden bütün cevaplar da yeni adı alıyor; silinince o cevaplar konuşmayı bitiriyor.
- Sorunlar üstte uyarılıyor (olmayan düğüme giden cevap, hiçbir yerden gelinmeyen düğüm, boş söz, cevapsız düğüm). Yerleşim rollerinin konuşmaları
  ortak dosyanın düğümlerini de kullandığı için onlar "(ortak)" diye seçilebiliyor ve uyarı vermiyor. Oyunun 33 konuşmasında hiç uyarı çıkmadı.
- Testler: 87 birim testi (5'i yeni) + Chrome'da 245 otomatik kontrol (9'u yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-17/diyalog.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Diyaloglar → nene**: "selam" düğümünde kişinin sözünü değiştir, bir cevaba "+ ek alan → Altın" ekleyip 2 yaz, **Kaydet**.
   Oyunda neneyle konuşunca yeni söz görünmeli, o cevabı seçince 2 altın gelmeli.

**Senin kararın gereken konular**
- Konuşma ağacını şimdilik liste + düzenleme kartı olarak yaptım. Üstüne kutular ve oklarla bir **düğüm grafiği** görünümü ister misin
  (konuşmanın şeklini bir bakışta görmek için)? Yoksa sıradaki büyük iş (a) 3D önizleme mi, (c) karakter oluşturma düzenleyicisi mi olsun?
  Cevap gelmezse (c) ile devam edeceğim: şu an yalnız okunabilen son dosya o.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra karakter oluşturma düzenleyicisi (ya da seçtiğin iş).

## 2026-12-16 (gece) — Kale krokisi
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar**
- **Strateji → 3B harita (kaleler)** artık iki sekmeli: **Kale krokisi** ve **Bütün alanlar**.
- Kale krokisi, başkentlerdeki kalenin parçalarını kuşbakışı gösteriyor: kuleler daire, taban ölçülü binalar kare, kapılar dikdörtgen; sarı kesik daire
  kalenin yarıçapı (kentin evleri bunun dışında başlıyor). Aşağısı güney, yani oyunda kameraya bakan taraf.
- Parçayı **sürükleyerek** yerini değiştirebiliyorsun; tıklayınca sağda model, ölçü, boy, konum ve dönüş düzenleniyor; **Çoğalt** ve **Sil** var.
- Varsayılan kale ve kültür temalarının (Orman, Dağ, Bozkır, Çöl, Yayla) kaleleri ayrı ayrı seçiliyor; kalesi olmayan temaya varsayılanın kopyasıyla kale eklenebiliyor.
- Sorunlar (modeli olmayan, Unreal yolu olmayan ya da yarıçapın dışına taşan parça) krokinin altında uyarılıyor. Oyunun 6 kalesinde hiç uyarı çıkmadı.
- Testler: 82 birim testi (3'ü yeni) + Chrome'da 236 otomatik kontrol (10'u yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-16/kale_krokisi.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Strateji → 3B harita (kaleler) → Dağ**: ortadaki büyük kuleye (1) tıkla, **Boy**'u 320 yap, **Kaydet**. Oyunda dağ kültürlü
   bir başkentin ortasındaki burç daha yüksek görünmeli. Köşe kulelerinden birini biraz dışarı sürükle: yarıçap dışına taşarsa uyarı çıkar.

**Senin kararın gereken konular**
- Strateji özel ekranları listesi bitti (olaylar, yenilik ağacı, il boyama, halk programları, açılır listeler, kale krokisi). Sırada ne olsun?
  (a) Aşama 2: 3D önizleme (modelleri araçta görmek), (b) diyalog (konuşma ağacı) düzenleyicisi, (c) karakter oluşturma düzenleyicisi.
  Cevap gelmezse (b) ile başlayacağım: şu an yalnız okunabilen tek büyük içerik türü o.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra seçtiğin ekran (cevap yoksa konuşma ağacı düzenleyicisi).

## 2026-12-15 (gece) — Yankı ayarlarında alt sekmeler
**Yankı'dan gelen:** Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (dün sorduğum soruya cevap gelmediği için duyurduğum gibi yaptım; istemezsen kolayca geri alınır)
- **Yankı → Ayarlar**'daki 14 kart artık üstte beş alt sekmede:
  - **Temel** (3): Uçuş, Yankı (sonar), Sonsuz mağara.
  - **Engeller** (3): Örümcek ağı ve su damlası, Yarasa sürüsü, Yankıyı yutan yosun.
  - **Mağaralar** (6): Element haritaları, Buz, Ateş, Rüzgâr, Şimşek, Toprak.
  - **Ödüller** (2): Ateş böcekleri, Yarasa nişanı ve canlanma.
  - **Hepsi**: eskisi gibi bütün kartlar alt alta.
- Sekme düğmesinde kaç kart olduğu yazıyor; seçtiğin sekme Bölümler'e gidip dönünce de hatırlanıyor.
- Yankı'ya ileride yeni bir kart eklenince hangi sekmede duracağı belirtilmezse test uyarıyor (kart kaybolmasın diye).
- Testler: 79 birim testi (1'i yeni) + Chrome'da 226 otomatik kontrol (2'si yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-15/yanki_ayar_sekmeleri.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Yankı'yı düzenle → Ayarlar**: üstte Temel, Engeller, Mağaralar, Ödüller, Hepsi düğmeleri olmalı. **Mağaralar**'a bas: altı kart görünmeli.

**Senin kararın gereken konular**
- Kartların sekmelere dağılımı uygun mu? Ateş böceklerini "Ödüller"e koydum (sonik dalgayı doldurdukları için "Temel"e de uyar).
- Stratejide sıradaki ekran: kale parçaları için üstten çizim. Başka önceliğin varsa yaz.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra kale krokisi (`harita3d.json`).

## 2026-12-14 (gece) — Kimlik alanlarında açılır listeler
**Yankı'dan gelen:** Dün gündüzden beri Yankı'ya yeni ayar eklenmedi; Atölye'de alınacak bir şey yoktu.

**Bu gece yapılanlar** (stratejide sıradaki ekran sorusuna cevap gelmediği için duyurduğum gibi (c)'yi yaptım)
- Bazı kutular başka bir dosyadaki bir kimliği tutuyor (bir rolün programı, çalıştığı binalar, sattığı eşyalar…). Bunlara artık elle doğru
  yazmayı hatırlamak gerekmiyor: kutuya tıklayınca ya da yazarken **açılır liste** geçerli adları öneriyor.
- Listede olmayan bir şey yazılırsa değer kaydediliyor ama altında sarı uyarı çıkıyor (ör. "gece_bekcisi halkın programları içinde yok").
- Şimdilik bağlı alanlar: Halk'ta rolün **programı**, **binaları**, **satılan eşyaları** (kültüre göre olanlar dahil), **genel rol**; Eşya kataloğunda
  **başlangıç eşyaları**. Oyunun gerçek dosyalarında hiç uyarı çıkmadı (hepsi doğru bağlı).
- Modeller şimdilik bağlanmadı: oyundaki model alanlarının çoğu kimlik değil, Unreal yolu.
- Testler: 78 birim testi (1'i yeni) + Chrome'da 224 otomatik kontrol (4'ü yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-14/kimlik_listesi.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Yerleşim → Halk → Bütün alanlar → Roller →** bir rolü aç, **Program** kutusuna tıkla: programlar listesi açılmalı.
   Rastgele bir ad yaz: sarı uyarı çıkmalı. Geri al (Ctrl+Z).

**Senin kararın gereken konular**
- Stratejide sıradaki ekran: (b) kale parçaları için üstten çizim. Başka bir önceliğin varsa yaz.
- Yankı ayarları 17 kart: "Temel / Engeller / Mağaralar / Ödüller" sekmelerine ayırayım mı? (cevap gelmezse yarın gece ayırırım; geri almak kolay)

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), Yankı ayarlarını sekmelere ayırmak, ardından kale krokisi.

## 2026-12-13 (gece) — Halkın günlük programları; Yankı'nın yenileri Atölye'de
**Bu geceden itibaren** gece çalışması yalnız Atölye'yi geliştiriyor (senin kararın, 12.12). Yankı'ya gündüz eklettiklerin her gece ilk iş
Atölye'ye alınıyor.

**Yankı'dan gelenler (12.12 gündüz eklenenler)**
- **Yankı → Ayarlar**'a dört yeni kart: **Ateş mağarası** (püskürme aralığı, uyarı/alev/dinlenme süreleri, alev boyu ve genişliği, alevli sürü
  büyüklüğü, hız ve puan çarpanı), **Rüzgâr mağarası** (rüzgârlar arası, esme süresi, uyarı, arkadan/önden güç, savurma, puan), **Şimşek mağarası**
  (çakmalar arası, uyarı, genişlik, etki süresi, puan), **Toprak mağarası** (hortum aralığı, büyüklüğü, hızı, geri fırlatma, savrulma, puan).
- Yeni kart **Yarasa nişanı ve canlanma**: ilk nişanın yeri, aralık, toplama yakınlığı, 1./2./3./sonraki canlanmanın bedeli (1-3-5-7),
  canlanınca kalkan ve temiz yol. **Uçuş** kartına **başlangıç geri sayımı** (3 sn).
- Atölye'nin "her Yankı ayarı formda" testi dün geceden beri kırıktı; bu kartlarla onarıldı.

**Yeni ekran: Yerleşim → Halk → Günlük programlar** (stratejide sıradaki ekran sorusuna cevap gelmediği için (a)'yı seçtim)
- Her program (işçi, nöbetçi, çiftçi, köylü, evde, şehirli) 24 saatlik renkli bir şerit. Renk kişinin gittiği yer: ev, evin önü, iş yeri, meydan, kuyu, tarla.
- Bir dilime tıkla: başlangıç saatini, işi ve yeri değiştir; "Dolaşır"da dolaşma yarıçapı. **Böl** dilimi ortadan ikiye ayırır; çöp kutusu siler.
- Program ekleyebilir, adını değiştirebilirsin (onu kullanan roller de yeni adı alır). Bir rolün kullandığı program silinemez.
- Sorunları üstteki uyarı kutusu gösteriyor (adımsız program, gece yarısında başlamayan gün, aynı saatte iki adım, tanımsız program).
  Oyunun gerçek halk dosyasında hiç uyarı çıkmadı.
- Dosyanın geri kalanı (roller, adlar, işler…) **Bütün alanlar** sekmesinde.

**Ekran görüntüleri:** `gunluk/2026-12-13/halk_programlar.png`, `gunluk/2026-12-13/yanki_nisan_ayarlari.png`

**Testler:** 77 birim testi (4'ü yeni) + Chrome'da 220 otomatik kontrol (12'si yeni) + dosya işleri testi; hepsi geçiyor.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Yerleşim → Halk**. "isci" satırında 12:00'deki kuyu dilimine tıkla, saatini 11,5 yap, **Kaydet**. Oyunda köyde işçiler
   öğle kuyusuna yarım saat erken gitmeli.
3. **Yankı'yı düzenle → Ayarlar → Yarasa nişanı ve canlanma**: "2. canlanmanın bedeli"ni 2 yap, **Kaydet**, **Oyna**: ikinci canlanmada 2 nişan istemeli.

**Senin kararın gereken konular**
- Stratejide sıradaki ekran: (b) kale parçaları için üstten çizim mi, yoksa (c) kimlik alanlarında açılır listeler mi (bina, model, eşya kimliklerini
  yazmak yerine listeden seçmek)? Cevap gelmezse (c) ile devam edeceğim; daha küçük ve her ekranda işe yarıyor.

**Sıradaki adım:** Gündüz Yankı'ya eklenenler (varsa), sonra kimlik alanlarında açılır listeler.

### Haftalık inceleme (07.12 – 13.12)
**Bu hafta Atölye'ye eklenenler**
- v0.16 (10.12) Yankı'nın yarasa sürüsü kartı, sonik dalgada süzülme, engeller arası yol.
- v0.17 (11.12) Strateji → Kurallar → **Yenilik ağacı** (çağ sütunları, gereklilikler, etkiler, uyarılar).
- v0.18 (12.12) Yankı'nın **element haritaları** ve **Buz mağarası** kartları.
- v0.19 (13.12) **Halkın günlük programları** şeridi; Yankı'nın Ateş/Rüzgâr/Şimşek/Toprak, yarasa nişanı ve geri sayım ayarları.

**Denemen için 4 şey**
1. Yenilik ağacı: Strateji → Kurallar → "Zırhlı süvari"ye tıkla (gerektirdikleri mavi). Yeni bir yenilik ekle, bir etki ver, kaydet, oyunda araştırma ekranına bak.
2. Halk programları: köylünün akşam eve dönüşünü 21:00'den 22:00'ye çek (son "Evde" dilimi), kaydet, oyunda köyde akşamı izle.
3. Yankı ayarları: Ateş mağarası → "Uyarı süresi"ni 1,5 yap; oyunda alev uyarısı daha uzun sürmeli.
4. Yankı ayarları: Element haritaları → "İlk portalın yeri"ni 1000 yap; portal birkaç saniyede gelmeli.

**Tasarım/yön soruları**
- Strateji ekranları: sıradaki (b) kale krokisi mi, (c) açılır kimlik listeleri mi?
- Yankı ayarları uzadı (17 kart). Kartları "Temel / Engeller / Mağaralar / Ödüller" diye sekmelere ayırayım mı, yoksa böyle tek liste mi kalsın?

**Gelecek haftanın planı:** gündüz Yankı eklemelerini her gece almak; açılır kimlik listeleri; ardından kale krokisi; Yankı ayar sekmeleri (onaylarsan).

- Yankı (12.12 gündüz, 3): yarasa nişanı ve canlanma (6 yeni ayar `nisan*`, `canlanma*`; Atölye bu gece şemaya ekleyecek).
- Yankı (12.12 gündüz, 2): başlarken 3 sn geri sayım (yeni ayar `geriSayim`; Atölye bu gece şemaya ekleyecek).
- Yankı (12.12 gündüz): Ateş, Rüzgâr, Şimşek, Toprak mağaraları (ayrıntı yanki/GUNLUK.md). Not: 27 yeni ayar; Atölye bu gece kartlarını ekleyecek.

## 2026-12-12 (gece) — Yankı'nın portalları ve Buz mağarası Atölye'de
**Yankı'dan gelen:** Yankı bu gece element haritalarının altyapısını (portallar, puan çarpanı, kendiliğinden dolan sonik dalga, ışık kalkanı)
ve ilk haritası **Buz mağarası**nı ekledi. Yeni ayarları hemen Atölye'ye aldım.

**Bu gece yapılanlar**
- **Yankı → Ayarlar**'da iki yeni kart:
  - **Element haritaları (portallar):** ilk portalın yeri, iki portal arası, element haritasında iki çıkış portalı arası, portalın büyüklüğü,
    sonik dalganın kendiliğinden dolma hızı, ışık kalkanının süresi.
  - **Buz mağarası:** ilerleme hızı, düşüş, kanat gücü, yankı hızı ve puan çarpanı (×0,5).
- Her kutunun altında ne işe yaradığı yazıyor; alan rehberi yenilendi.
- Testler: 73 birim testi + Chrome'da 208 otomatik kontrol (yeni: Buz kartında değer yazma) + dosya işleri testi; hepsi geçiyor.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Yankı'yı düzenle → Ayarlar → Element haritaları**: "İlk portalın yeri"ni 1000 yap, **Kaydet**, **Oyna**: portal birkaç saniyede gelmeli.
   **Buz mağarası → Puan çarpanı**'nı değiştirip Buz'da skorun nasıl arttığına bak.

**Senin kararın gereken konular**
- Stratejide sıradaki ekran: (a) halkın günlük saat şeridi, (b) kale parçaları için üstten çizim (önceki sorudan açık).

**Sıradaki adım:** Yankı'nın Ateş mağarası ayarları (yarın), sonra strateji ekranı.

- Yankı (12.12): portallar ve ilk element haritası Buz mağarası; puan çarpanı, kendiliğinden dolan sonik dalga ve ışık kalkanı (ayrıntı yanki/GUNLUK.md).

## 2026-12-11 (gece) — Stratejinin yenilik ağacı
**Yankı'dan gelen:** Yankı bu gece giriş tanıtımını ekledi; yeni bir ayar eklemediği için Atölye'de değişen bir şey yok
(tanıtımdaki süreler Atölye'deki ayarlardan okunuyor).

**Bu gece yapılanlar**
- **Strateji → Kurallar** artık iki sekmeli: **Yenilik ağacı** ve **Bütün alanlar** (önceki form).
- Yenilik ağacında her çağ bir sütun (Kuruluş, Yükseliş, Olgunluk…). Kartlarda yeniliğin adı, araştırma puanı, kaç yeniliğe bağlı olduğu ve
  etkileri (yeşil: "Vergi +5%", "Kale erzakı +2 ay").
- Bir yeniliğe tıklayınca: onun için gereken yenilikler **mavi**, onu gerektirenler **sarı** çerçeveyle görünüyor; altta düzenleme kartı açılıyor:
  ad, açıklama, çağ, maliyet, **gerekli** yenilikler (yalnız aynı ya da önceki çağlardan; döngü olmasın diye ardılları sunulmuyor) ve
  **etkiler** ("+ etki ekle" listesinden). Yenilik ekleyip silebilir, çağların adını değiştirip yeni çağ ekleyebilirsin.
- Sorunları üstteki uyarı kutusu gösteriyor (aynı kimlik, sonraki bir çağdan gereklilik, döngü, oyunun tanımadığı etki).
  Oyunun gerçek 15 yeniliğinde hiç uyarı çıkmadı.
- Testler: 73 birim testi (4'ü yeni) + Chrome'da 207 otomatik kontrol (6'sı yeni) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-11/yenilik_agaci.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği → Strateji → Kurallar → Yenilik ağacı**. "Zırhlı süvari"ye tıkla: Üzengi ve Kuşatma makineleri mavi olmalı.
   Yeni bir yenilik ekle, etkisini seç, **Kaydet**; oyunda araştırma ekranında görünmeli.

**Senin kararın gereken konular**
- Stratejide sıradaki ekran: (a) halkın günlük saat şeridi, (b) kale parçaları için üstten çizim.

**Sıradaki adım:** Yankı'nın element haritaları ayarları (yarın Yankı altyapıyı ekleyince), sonra strateji ekranı.

- Yankı (11.12): giriş tanıtımı, İleri/Geri/Atla düğmeli 9 sayfa (ayrıntı yanki/GUNLUK.md).

## 2026-12-10 (gece) — Yankı'nın yarasa sürüsü ve yeni ayarları Atölye'de
**Bu geceden itibaren** Yankı ve Atölye her gece birlikte çalışıyor: önce Yankı, sonra Atölye; Atölye, Yankı'nın o gece eklediklerini hemen alıyor.

**Bu gece yapılanlar**
- **Yankı → Ayarlar**'da yeni **Yarasa sürüsü** kartı: sürünün başladığı yer, iki sürü arası, büyüklüğü, uçuş hızı, etki süresi, sürüdeyken
  kanat gücü, savrulma gücü ve kanat gecikmesi. Her kutunun altında ne işe yaradığı yazıyor.
- **Yankı (sonar)** kartında **Sonik dalgada süzülme** (dalgadan sonra yarasanın kaç saniye sabit kaldığı); **Örümcek ağı ve su damlası**
  kartında **Engeller arası en az yol** (engellerin üst üste gelmemesi için).
- Dünden beri kırık olan "oyunun her ayarı Atölye'de var mı" testi yeniden geçiyor. Alan rehberi yenilendi.
- Testler: 69 birim testi + Chrome'da 201 otomatik kontrol (yeni: sürü kartında değer yazma) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-10/yanki_yarasa_surusu_ayarlari.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Yankı'yı düzenle → Ayarlar → Yarasa sürüsü**: "Savrulma"yı büyüt, **Kaydet**, **Oyna**: sürüye girince daha çok savrulmalısın.

**Senin kararın gereken konular**
- Stratejide sıradaki özel ekran: (a) yenilik ağacı, (b) halkın günlük saat şeridi, (c) kale parçaları için üstten çizim (önceki sorudan açık).

**Sıradaki adım:** Yankı'nın giriş tanıtımı ve element haritaları geldikçe karşılıkları; arada strateji özel ekranı.

- Yankı (10.12): sonik dalgada süzülme, daha geniş aydınlatma, olumsuz etkiler üst üste gelmiyor (ayrıntı yanki/GUNLUK.md).

- Yankı gecesi (09.12): yarasa sürüsü (ölümcül değil, kontrolü zorlaştırır; sonik dalga dağıtır), sonik dalga boş başlar (ayrıntı yanki/GUNLUK.md). Not: Yankı'ya 8 yeni ayar (`suru*`) geldi; Atölye gecesinde şemaya eklenecek.

## 2026-12-08 (gece) — Hazır haritalarda illeri boyama
**Önce onarılan:** Dün gece Yankı'ya yeni bir ayar geldi ("ateş böceği başına sonik dalga dolumu"); Atölye'nin "oyunun her ayarı araçta var mı"
testi bu yüzden kırılmıştı. İlk iş onu ekledim: Yankı → Ayarlar → "Yankı (sonar)" kartında **Ateş böceği başına dolum** (0,1 = 10 böcek bir dalga).

**Bu gece yapılanlar**
- Stratejinin hazır haritaları (sol listede Strateji → **Harita: yesil_vadiler** gibi) artık kendi ekranında açılıyor:
  - Üstte haritanın **gerçek il haritası** çiziliyor (oyunun üreticisinin çizdiği sınırlarla); başkentler küçük noktalar.
  - **Ülke / Kültür / Din** düğmeleriyle harita o bilgiye göre boyanıyor; altında renkli etiketler ve her birinin il sayısı.
  - Bir ile **tıklayınca** sağda il kartı açılıyor: ad, ülke, kültür, din, başkent, nüfus çarpanı, kaynaklar, ana ürün.
  - **Boya:** listeden bir ülke (ya da kültür, din) seçince tıkladığın her il ona geçiyor. Sınırları böyle "boyayarak" çizebilirsin.
  - **Ülkeler** listesi: renk, ad, kimlik, kültür, din, il sayısı. **Ülke ekle** yeni ülkeyi hemen boya yapıyor: haritada illerine tıkla.
  - Sarı **Dikkat** kutusu: başkenti olmayan ya da iki başkentli ülke, hiç ili olmayan ülke, listede olmayan ülke/kültür/din/kaynak.
  - Ticaret yolları, tarihî olaylar gibi diğer alanlar en altta "Bütün alanlar" düğmesiyle açılan formda.
- Oyunun gerçek "Yeşil Vadiler" haritasıyla denedim: 203 il, 19 ülke doğru çiziliyor, hiç uyarı yok.
- Testler: 69 birim testi + Chrome'da 200 otomatik kontrol (11'i yeni: haritanın çizilmesi, tıklayıp seçme, ülke ve kültür boyama, başkent
  uyarısı, kaynak/ana ürün/nüfus, ülke ekleme, kimlik değişince illerin güncellenmesi, kaydetme) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-08/senaryo_harita.png` (ülkeler; seçili il açık renkli), `gunluk/2026-12-08/senaryo_kultur.png` (kültürler)

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği** → Strateji → **Harita: yesil_vadiler**. Bir ile tıkla, sağda bilgilerini gör.
3. **Boya**'dan bir ülke seç, komşu bir ile tıkla: il o ülkenin rengine geçmeli. **Kaydet**; oyunda yeni oyun başlatınca il o ülkenin olur.

**Senin kararın gereken konular**
- Stratejide sıradaki özel ekran: (a) yenilik ağacı (çağ sütunlu), (b) halk programlarının günlük saat şeridi, (c) kale parçaları için üstten kroki.
- Hazır haritada il **ekleme/silme** ya da sınır değiştirme üreticiyle yapılıyor (Atölye'de değil). Bunu Atölye'de de istersen söyle; büyük bir iş.

**Sıradaki adım:** Yankı'nın yarasa sürüsü ayarları gelince Atölye karşılığı; sonra senin seçeceğin strateji ekranı (cevap gelmezse yenilik ağacı).

- Yankı gecesi (07.12): yalnız sonsuz mağara, sonik dalga ateş böceğiyle doluyor, zorluklar erken (ayrıntı yanki/GUNLUK.md). Not: Yankı'ya yeni ayar `bocekBasinaEnerji` geldi; Atölye gecesinde şemaya eklenecek.

## 2026-12-06 (gece) — Strateji olayları Atölye'de; haftalık inceleme
**Bu gece yapılanlar**
- Oyunun **olaylar** dosyası (`strateji/olaylar.json`) artık genel form yerine **kendi ekranında** açılıyor (sol listede Strateji → **Olaylar**):
  - Solda olaylar (başlık, ayda ne sıklıkla geldiği ya da "yolda", hangi rollere geldiği, kaç seçeneği olduğu), altta **Olay ekle**.
  - Sağda seçili olay: kimlik, başlık, metin (altında `{ad}`, `{bolge}` gibi oyunun dolduracağı yer tutucular), aylık olasılık, bekleme, "bir kez".
  - **Koşullar:** roller, yaş, olması / olmaması gereken özellikler, nitelik alt sınırları, altın, sadakat, savaşta / evli / yolda
    (Evet · Hayır · Fark etmez), meslek, afet. Özellik, meslek ve afet kutuları **oyunun kendi listelerinden** seçiliyor; yazım hatası olmuyor.
  - **Seçenekler ve sonuçlar:** ilk seçenekte "varsayılan" rozeti (oyuncu seçmezse o olur). Her sonuçta tür (altın, nitelik, özellik ekle,
    şan, yara, afeti kısalt, 3D sahneye in…), gerekiyorsa hedef (açılır liste), değer ve olasılık.
  - Sarı **Dikkat** kutusu: aynı kimlik, seçeneği olmayan olay, oyunun tanımadığı `{yer tutucu}`, hedefi seçilmemiş sonuç, yol olayının
    olasılığının 0 olmaması gibi sorunları yazıyor; uyarıya tıklayınca o olay açılıyor. Oyunun gerçek 28 olayında hiç uyarı çıkmadı.
- Yankı için dünkü kararların: Atölye'deki Yankı ayarlarında "büyük yankı" artık **sonik dalga**; Bölümler sekmesinde "oyunda şimdilik
  yalnız sonsuz mağara var, bölümlerin saklanıyor" notu var. Asıl oyun değişiklikleri sonraki Yankı gecesinde (7→8 Aralık).
- Testler: 63 birim testi + Chrome'da 189 otomatik kontrol (16'sı yeni: koşul seçme, etiket kaldırma, sonuç türü/hedef/değer/olasılık,
  seçenek taşıma, yeni/çoğalt/sil olay, uyarılar, kaydetme) + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-06/olaylar_kosullar.png`, `gunluk/2026-12-06/olaylar_secenekler.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriği** → sol listede **Strateji → Olaylar** → **Hasat bayramı**. "Özelliği olsun"a bir özellik ekle; bir seçeneğe **Sonuç ekle**
   deyip türünü "Nitelik", hedefini "Diplomasi" yap. **Kaydet**: oyun bir sonraki açılışta olayı yeni hâliyle kullanır.

**Senin kararın gereken konular**
- Strateji için sıradaki özel ekran: (a) yenilik ağacı (çağ sütunlu), (b) hazır haritada illere tıklayıp ülke/kültür/din değiştirme,
  (c) halk programlarının günlük saat şeridi. Önerim (b): en çok elle uğraştıran iş.

**Sıradaki adım:** Senin seçimine göre strateji özel ekranı; cevap gelmezse (b) harita üstünde il düzenleme.

### Haftalık inceleme (30 Kasım – 6 Aralık; Atölye + Yankı)
**Bu hafta eklenenler**
- *Atölye:* görevler oyunun yeni biçimine geçti (başlangıç, sıralı, ödül, konuş/ver/biriktir/yen/diyalog adımları) · Yankı bölümlerinde uçuş
  önizlemesi ve "bu bölümü oyna" · strateji, yerleşim, beceriler, eşya kataloğu gibi bütün dosyalar **genel form**la düzenlenebilir ·
  Yankı'nın yosunu (araç + ayarlar) · **olay düzenleyicisi**.
- *Yankı:* kodla üretilen **mağara müziği** ve ayrı müzik düzeyi · **yankıyı yutan yosun** · **ilerleme kaydı** ve ★ İlerleme ekranı
  (rekor, süreler, toplam istatistikler; eski rekor korunur).
- *Senin kararların (05.12):* şimdilik yalnız sonsuz mağara; "sonik dalga" adı; 10 ateş böceği = 1 sonik dalga; engeller daha erken;
  yeni engel **yarasa sürüsü**. Hepsi Yankı'nın yapılacaklar listesinin başında.

**Denemen gereken 3–5 şey**
1. *Yankı telefonda:* `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (GitHub Pages açıksa) → birkaç uçuş, sonra menüde ★: istatistikler doğru mu?
2. *Yankı müziği:* ⚙ Ayarlar → Müzik %50–80; mağaranın havasına uyuyor mu? (bunu ancak sen kulakla söyleyebilirsin)
3. *Yankı yosunu:* sonsuz mağarada ~20 saniye uç; yeşil tüylü duvar fark ediliyor mu, %15 parlaklık çok mu kör ediyor?
4. *Atölye olaylar:* Strateji → Olaylar → bir olayın koşullarını ve sonuçlarını değiştir, kaydet, oyunda o olayın gelmesini bekle.
5. *Atölye genel form:* Strateji → Kurallar → arama kutusuna "vergi" yaz, bir değeri değiştir, kaydet.

**Tasarım ve yön için sorular**
- Yankı'da yarasa sürüsü: (a) ölümcül değil, savurur, sonik dalga dağıtır (önerim) · (b) çarpınca oyun biter · (c) başka bir fikrin.
- Yankı'da yosunun körlüğü: (a) %15 (şimdiki) · (b) tamamen görünmez · (c) %30.
- Yankı'nın sıradaki büyük işi: (a) Android deneme paketi (telefona uygulama olarak kurulur) · (b) Mor → Buz → Lav dünyaları · (c) başarımlar.
- Atölye strateji ekranı: yukarıdaki (a) / (b) / (c).

**Gelecek haftanın planı**
- *Yankı (7→8 Aralık'tan başlayarak):* yalnız sonsuz mağara, sonik dalga adı ve ateş böceğiyle dolum, engellerin erken gelmesi; ardından yarasa sürüsü.
- *Atölye:* Yankı'nın yeni ayarlarının (ateş böceği başına enerji, yarasa sürüsü) karşılıkları; strateji özel ekranı (senin seçimin).

**Kısa ekran görüntüsü serisi:** `gunluk/2026-11-30/gorevler_v2.png` → `gunluk/2026-12-02/strateji_kurallar_formu.png` →
`gunluk/2026-12-04/yanki_yosun.png` → `gunluk/2026-12-06/olaylar_secenekler.png`; Yankı: `yanki/gunluk/2026-12-01/ayarlar_muzik.png` →
`yanki/gunluk/2026-12-03/yosun.png` → `yanki/gunluk/2026-12-05/ilerleme.png`.

- Yankı gecesi (05.12): ilerleme kaydı ve ★ İlerleme ekranı (ayrıntı yanki/GUNLUK.md)

## 2026-12-04 (gece) — Yankı'nın yosunu Atölye'de
**Önce onarılan:** Dün gece Yankı'ya "yankıyı yutan yosun" eklenmişti; Atölye'nin "oyunun her ayarı araçta var mı" testi bu yeni
ayarları tanımadığı için kırılmıştı. Bu gece ilk iş onu düzelttim.

**Bu gece yapılanlar**
- **Bölümler** sekmesinde yeni araç: **Yosun** (küçük filiz simgesi). Mağaranın tavanına yakın tıklarsan tavana, tabanına yakın
  tıklarsan tabana yeşil bir yosun şeridi konur. Şeridi sürükleyerek taşıyorsun, sağ ucundaki tutamaçla uzatıp kısaltıyorsun.
- **Seçili** kartında yosunun başlangıcı, uzunluğu ve **Nerede** düğmeleri (Tavan / Taban / İkisi); çöp kutusu ya da Delete ile silinir.
- Bölüm listesinde her bölümün kaç yosunu olduğu yazıyor ("Dar geçit · 2 yosun").
- **Ayarlar** sekmesinde yeni kart: **Yankıyı yutan yosun** — yutma oranı (0,85 → yosunlu duvar normalin %15'i kadar parlar) ve
  sonsuz mağarada yosunun nereden başladığı, ne sıklıkla ve ne uzunlukta çıktığı. Her kutunun altında açıklaması var.
- Alan rehberine ve kullanım kılavuzuna yosun eklendi.
- Testler: 59 birim testi + Chrome'da 177 otomatik kontrol (4'ü yeni: yosun koyma, çizilmesi, kenar/uzunluk değiştirme, silme) +
  dosya işleri testi; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-04/yanki_yosun.png` (Dar geçit: tavanda ve tabanda birer yeşil yosun şeridi)

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Yankı'yı düzenle → Bölümler → İlk uçuş.** Filiz simgeli aracı seç, tavana yakın bir yere tıkla: yeşil şerit çıkmalı.
   Sağ ucunu çekip uzat; Seçili kartında **İkisi**'ne bas: şerit tabanda da görünmeli.
3. **Kaydet**, sonra ▷ (bu bölümü oyna): oyunda o yerde duvar yankıda neredeyse görünmez olmalı, kenarında yeşil tüyler.
4. **Ayarlar → Yankıyı yutan yosun → Yutma oranı**'nı 0,5 yap, kaydet ve oyna: yosunlu duvar daha görünür olmalı.

**Senin kararın gereken konular** (öncekiler hâlâ açık)
- Yosun ne kadar "kör" etsin: şimdiki %15 parlaklık mı, tamamen görünmez mi, yoksa %30 mu? Ayarlar'dan kendin de deneyebilirsin.
- Atölye'de sıradaki büyük iş: strateji için ilk özel görünüm (önerim: olay düzenleyicisi) mi, başka bir şey mi?

**Sıradaki adım:** Strateji olay düzenleyicisi (`strateji/olaylar.json`: koşullar, seçenekler ve sonuçlar açılır listelerle).

## 2026-11-28 (gece) — Yankı düzenleyicisi: bölümleri Atölye'de çiz
**Bu gece yapılanlar**
- Başlangıç ekranında yeni düğme: **Yankı'yı düzenle**. Atölye, yanındaki `yanki` klasörünü kendisi buluyor.
- **Bölümler** sekmesi: bölüm listesi (sırala, çoğalt, sil, **Bölüm ekle**) ve seçili bölümün **yandan görünüşü**:
  - Üstteki araçlardan **sarkıt, dikit, örümcek ağı, su damlası, ateş böceği** ya da **duvar noktası** seçip mağaraya tıklayınca oraya konuyor.
  - Var olanları sürükleyerek taşıyorsun; sarkıtın ucundaki beyaz noktayı çekince boyu değişiyor; duvarın küçük kareleri tavanı ve
    tabanı aşağı-yukarı taşıyor; yeşil kesik çizgi bölümün sonu (sürüklenir).
  - **Yarasanın geçemeyeceği kadar dar** bir yer oluşursa orası **kırmızı** oluyor ve üstte uyarı çıkıyor; her yer geçilebilirse
    "Her yerden geçilebilir" yazıyor. Mağara, oyunun kendi hesabıyla çiziliyor: burada gördüğün, oyunda olanın aynısı.
  - Altta **Bölüm** kartı (ad, kimlik, açıklama, uzunluk, duvar türü) ve **Seçili** kartı (seçtiğin şeyin sayıları, silme).
    "Uzun mağara" gibi tohumdan çizilen bir duvarı **Noktalara çevir** ile elle düzenlenebilir yapabilirsin.
- **Ayarlar** sekmesi: uçuş, yankı, ateş böcekleri, ağ ve damla, sonsuz mağara; her kutunun altında ne işe yaradığı yazıyor.
- **Kaydet** dosyayı yazıyor (eskisini yedekliyor) ve bilgisayarda çift tıkladığın **Yanki.html**'i de yeniliyor. **Oyna** düğmesi
  onu hemen tarayıcıda açıyor; menüden bölümünü seçip deneyebilirsin.
- Alan rehberine (ALAN_REHBERI.md) Yankı'nın ayarları ve bölüm düzenleyicisi eklendi.
- Testler: 53 birim testi + Chrome'da 160 otomatik kontrol (17'si yeni: sarkıt koyma, ucunu çekip geçidi kapatma → kırmızı uyarı,
  sürükleme, duvar noktası, ağ/böcek koyma, silme, yeni bölüm, ayarlar, kaydetme, Oyna, geri al) ve dosya işleri testi
  (Yanki.html'in gerçekten yenilendiği dahil); hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-11-28/yanki_bolum_duzenleyici.png`, `yanki_dar_yer.png`, `yanki_ayarlar.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Yankı'yı düzenle → Bölümler → İlk uçuş.** Sarkıt aracını seç, mağaranın tavanına yakın bir yere tıkla; ucundaki beyaz noktayı
   tabana kadar çek: kırmızı uyarı çıkmalı. Biraz geri çek: uyarı kalkmalı.
3. Bir ateş böceği koy, **Kaydet**, **Oyna**: tarayıcıda Yankı açılır; menüden **İlk uçuş**'u seç, yeni sarkıtın ve böceğin yerinde
   olmalı (yankıyla görünür).
4. Telefonda görmek için GitHub Desktop'ta Commit + Push yap.

**Senin kararın gereken konular**
- Yok. (Yankı'daki "ateş böceği yıldızları" sorusu hâlâ açık; Yankı gecesinin e-postasında.)

**Sıradaki adım:** Atölye: seçilebilir bedenler (ana menüdeki karakter seçimi) ve modeller.json; sonra Yankı düzenleyicisine
"bu bölümden oyna" ve uçuş önizlemesi.

## 2026-11-30 (gece) — Görevler oyunun yeni biçimine geçti; Yankı'da uçuş önizlemesi
**Bu gece yapılanlar**
- **Önce bir onarım:** oyun 26 Kasım'da görevlerin biçimini yeniledi (yeni adım türleri, ödül, başlangıç). Atölye bunları tanımadığı için
  Köy meydanının görevlerinde "Bilinmeyen tür: konus" gibi uyarılar çıkıyor ve bu adımlar düzenlenemiyordu. Artık tamamı destekleniyor:
  - Her görevde **Başlangıç** (oyun başında ya da bir kişi konuşmada verince), **Sıralı** (adımlar sırayla) ve **Ödül** (altın + eşyalar).
  - Yeni adım türleri: **Biriyle konuş**, **Birine eşya ver** (kime ve ne: iki ayrı seçim), **Çantada eşya biriktir**, **Birini yen**,
    **Bir konuşmayı yap**; eskiler de duruyor. Her adımda **adet** (ör. "3 odun topla").
  - Eşyalar oyunun **eşya kataloğundan** (esyalar.json) seçiliyor; katalog sol listede de görünüyor (şimdilik yalnız okunur).
  - Bir kişinin ya da eşyanın kimliğini değiştirince görev adımları da (verme adımının iki parçası dahil) yeni kimliği izliyor.
- **Yankı düzenleyicisi:**
  - **Uçuş önizlemesi** (yol simgesi): oyundaki otomatik pilot bölümünü uçup yolunu mavi kesik çizgiyle çiziyor; sağ üstte
    "Pilot bitirdi (16,5 sn)" ya da "Pilot 1500'de çarptı" yazıyor. Böylece bölümün geçilebilir olup olmadığını oynamadan görüyorsun.
  - **▷ Bu bölümü oyna:** kaydedilmiş oyunu tarayıcıda doğrudan o bölümle açıyor (menüden seçmen gerekmiyor).
  - Seçili sarkıt/ağ/böcek **Delete** tuşuyla da siliniyor.
- Alan rehberi (görev türleri tablosu, önizleme) ve kılavuz güncellendi. Oyunun bu hafta eklediği diğer yeni içerik (beceriler, satıcılar,
  diyalogların yeni alanları, strateji haritası) yapılacaklar listesine yazıldı.
- Testler: 55 birim testi + Chrome'da 165 otomatik kontrol + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-11-30/gorevler_v2.png`, `yanki_ucus_onizlemesi.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi` ve `hikaye_oyun`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Köy meydanı → Görevler:** "Fırının odunu" görevinde "Çantada eşya biriktir: Odun, 3 adet" ve "Birine eşya ver:
   Fırıncı / Odun" görünmeli; üstte uyarı olmamalı. Ödüle bir eşya ekle, Kaydet; oyunda görevi bitirince o eşya verilmeli.
3. **Yankı'yı düzenle → Bölümler → İlk uçuş:** yol simgesine bas (pilotun yolu çizilir). Bir sarkıtın ucunu tabana kadar çek: önizleme
   "çarptı" demeli. Geri al (Ctrl+Z), Kaydet, ▷ ile bölümü doğrudan oyna.

**Senin kararın gereken konular**
- Oyunun yeni **strateji haritası** içeriği (kurallar, kültürler, olaylar, senaryo) için Atölye'de önce hangisini düzenlemek istersin?
  (a) eşya kataloğu ve satıcılar, (b) beceriler, (c) strateji kuralları/olaylar, (d) konuşma (diyalog) düzenleyicisi.

**Sıradaki adım:** Pazar e-postasındaki üç sorunun ve bu sorunun cevabına göre; cevap gelmezse eşya kataloğu düzenleyicisi ve oyuncunun
"bekleme hareketleri" alanı.

## 2026-12-02 (gece) — Strateji ve yerleşim dosyaları Atölye'de düzenlenebilir
**Bu gece yapılanlar**
- **Önce bir onarım:** Atölye'nin yapılacaklar listesine oyun sohbetinden yazılan notlar ile benim notlarım çakışmış, dosyada
  `<<<<<<<` / `>>>>>>>` gibi birleştirme işaretleri kalmıştı. Temizledim; iki taraftaki maddeleri birleştirdim, tekrarları çıkardım.
- Oyun son günlerde çok yeni dosya kazandı: **strateji** (kurallar, isimler, kültürler, olaylar, 4 hazır harita, 3B harita) ve
  **yerleşim** (yerleşim kuralları, halk, görevler, modeller). Bunların biçimi hâlâ her gün değişiyor; her birine ayrı ekran yazmak
  yerine önce **genel bir form** yaptım: Atölye dosyada ne varsa ona bakarak formu kendisi kuruyor.
  - Sayılar kutu, evet/hayır anahtar, renkler renk seçici, "en az / en çok" alanları iki kutu, ad listeleri satır listesi.
  - Listeler (arazi türleri, konsey koltukları, yasalar, roller…) kart kart: sıralama, **çoğalt**, **sil**, **ekle**.
  - Oyunun kendi açıklama notları ("ÖRNEK: vergi, asker ve yapı değerleri yer tutucu…") alanların üstünde soluk yazıyla görünüyor.
  - Üstte **arama** (ör. "vergi" yazınca yalnız ilgili alanlar kalır) ve istersen **ham JSON** görünümü.
  - Beceriler, eşya kataloğu, ölçekler ve karakter oluşturma dosyaları da artık bu formla düzenlenebiliyor (önce yalnız okunurdu).
- Sol listede yeni gruplar: **Strateji** ve **Yerleşim**. Harita ızgaraları ve ölçülmüş ekipman verisi gibi araçlarla üretilen çok büyük
  dosyalar (her biri ~2 MB) listede gizli; böylece Atölye hızlı açılıyor (altta "6 üretilmiş veri dosyası gizlendi" yazar).
- Gerçek oyun içeriğiyle (53 dosya) denedim: kurallar dosyası anında açılıyor, değişiklik hatasız yazılıyor.
- Testler: 59 birim testi + Chrome'da 173 otomatik kontrol + dosya işleri testi; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-02/strateji_kurallar_formu.png`, `arama.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi` ve `hikaye_oyun`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Strateji → Kurallar.** "Ekonomi" kartını aç, vergi oranını değiştir, Kaydet; oyunda strateji haritasını aç.
3. Üstteki aramaya "konsey" yaz: yalnız yönetim kartı ve konsey koltukları kalır. Bir koltuğu çoğalt, adını değiştir.

**Senin kararın gereken konular**
- Strateji/yerleşim için ilk **özel görünüm** hangisi olsun? (a) olay düzenleyicisi, (b) yenilik ağacı, (c) hazır haritada illere
  tıklayarak ülke/kültür/din değiştirme, (d) halkın günlük programı için saat şeridi.

**Sıradaki adım:** Senin seçimine göre; cevap gelmezse olay düzenleyicisi.

> **2026-12-03 (gece) — Yankı gecesi:** yankıyı yutan yosun bölgeleri. Atölye'ye eklenecek: Yankı ayarlarına `yosunBaslangic/Araligi/Uzunlugu/Yutma`, bölüm düzenleyiciye `yosunlar[]` (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md), biçim: yanki/icerik/BICIM.md).

> **2026-12-01 (gece) — Yankı gecesi:** kodla üretilen mağara müziği ve ayarlarda ayrı müzik düzeyi (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

> **2026-11-29 (gece) — Yankı gecesi:** ayarlar ekranı (ses, titreşim, basılı tutma, sol el) ve ilk açılış öğreticisi; ayrıca iki projenin **haftalık incelemesi** (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

> **2026-11-27 (gece) — Yankı gecesi:** bölümler geldi (menüde bölüm listesi, bölüm sonu ve en iyi süre); ayarlar ve bölümler artık `yanki/icerik/yanki.json`'da, Atölye'den düzenlenmeye hazır (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

> **2026-11-25 (gece) — Yankı gecesi:** örümcek ağları ve su damlaları (öldürmeyen tehlikeler) (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

> **2026-11-23 (gece) — Yankı gecesi:** sarkıt ve dikitler, duraklat düğmesi, yumuşak başlangıç (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

> **2026-11-21 (gece) — Yankı gecesi:** geniş ekrana tam sığma ve mağaranın akarak belirmesi düzeltildi (ayrıntı: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

> **2026-11-19 (gece) — Yankı gecesi:** mobil yarasa oyunu Yankı'nın telefonda oynanabilen ilk sürümü kuruldu (ayrıntı ve telefonda deneme adımları: [yanki/GUNLUK.md](yanki/GUNLUK.md)).

## 2026-11-26 (gece) — Oyunun menü görünüşü ve oyuncunun yeni ayarları Atölye'de
**Bu gece yapılanlar**
- Sıradaki ilk iş (Yankı düzenleyicisi), Yankı'nın bölüm dosyası henüz hazır olmadığı için bekliyor; o dosya Yankı gecesinde
  hazırlanacak. Bu gece listedeki ikinci işi yaptım.
- Sol listede yeni bir dosya: **Genel → Arayüz (menü ve ekran)**. Oyunun menülerinin görünüşü artık buradan değişiyor:
  - **Renkler** (yazı, vurgu, panel, menü şeridi, karartma…): kutu boşsa oyunun kendi rengi kullanılır. Renk seçince yanında bir
    **saydamlık kaydırıcısı** çıkıyor (ör. menü açıkken arkadaki yarı saydam perde). **Varsayılana dön** rengi boşaltır.
  - **Yazı tipleri, logo, menü müziği** ve **ana menüdeki karakterin ışığı**.
  - **Yapımcılar ekranı:** bölümler ve iki sütunlu satırlar ("iş — kişi"); ekle, sil, oklarla sırala.
- Oyuncu ayarlarında oyuna sonradan eklenmiş, adı ve açıklaması olmayan **59 alan** artık adlı ve açıklamalı (kalan 3 "engel izi" oyunun ölçtüğü
  hareket verisi; elle düzenlenmez, gösterilmiyor):
  **Bankta oturma** kartı (oturuş/kalkış saniyeleri, otururken sırayla oynayan bekleme hareketleri listesi, oturuş yeri ayarları),
  **omuz kamerası**, koşarken kamera, **tekme mesafeleri** ve değdiği anlar, vuruşların "en uzak an"ları, sandık açma ve yerden alma
  ayarları, **16 yeni animasyon** (tekme, tırmanma, engel atlama, kişilerin darbe tepkileri…).
- Oyun dosyasındaki açıklama notları ayrı bir kutu olarak değil, kartın üstünde soluk yazıyla "Oyunun notu" olarak görünüyor.
- Atölye ilk açılışta yine **Karakterler**'i açıyor (yeni dosya alfabede öne geçmesin diye).
- Alan rehberi (ALAN_REHBERI.md) bu yeni alanlarla güncellendi.
- Testler: 45 birim testi + Chrome'da 143 otomatik kontrol (14'ü yeni) ve dosya işleri testi; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-11-26/arayuz_renkler.png`, `arayuz_yapimcilar.png`, `oyuncu_oturma.png`

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Genel → Arayüz.** "Vurgu" rengini değiştir, **Kaydet**, Unreal'de Play: menüde seçili satır yeni renkte olmalı.
   "Varsayılana dön" deyip kaydedince eski renge döner.
3. **Yapımcılar** kartında bir satır ekle (solda iş, sağda adın), Kaydet: oyunun Yapımcılar ekranında görünmeli.
4. **Karakterler → Oyuncu → Bankta oturma:** "Kalça yüzeyin üstünde" değerini değiştir: karakter oturağa gömülüyorsa artır, havada
   duruyorsa azalt.

**Senin kararın gereken konular**
- Yok.

**Sıradaki adım:** Yankı'nın bölüm dosyası hazır olunca Yankı düzenleyicisi; o zamana kadar seçilebilir bedenler (ana menüdeki
karakter seçimi) ve modeller.json.

## 2026-11-24 (gece) — Köyün kapıları, iç mekânları ve meşaleleri Atölye'de
**Bu gece yapılanlar**
- Haritada yeni bir sekme: **Mekânlar**. Köy meydanındaki **88 kapı** (44 giriş + 44 "Dışarı çık"), **43 meşale** ve haritanın özel
  alanları artık burada düzenleniyor.
- **Kapılar ve geçişler:** her satırda kapının yazısı ("Gir: Han"), kapının yeri ve oyuncunun gideceği yer. ⇄ düğmesi kapının
  **dönüş kapısına** atlıyor. **Kapı çifti ekle** bir giriş ve onun "Dışarı çık" kapısını birlikte ekliyor. Dönüş kapısı olmayan bir
  giriş sarı uyarıyla gösteriliyor (oyuncu içeride mahsur kalmasın).
- **Meşaleler:** direk ya da duvar meşalesi, yeri, yüksekliği, yönü; üstte bütün meşalelerin **ışık gücü** ve **erimi**.
- **İç mekânlar** (Unreal'deki hazır sahneler), **zeminler** (kaldırım, meydan), **görünmez duvarlar** ve **ot serpilmeyen alanlar**.
- **Krokide** kapılar, meşaleler ve alanlar görünüyor ve **sürüklenerek taşınıyor**; listede bir satıra tıklayınca krokide de seçiliyor.
  "Yakın görünüm" artık köyün kendisini gösteriyor (uzaktaki iç mekân kapıları görünümü kaydırmıyor).
- Testler: 41 birim testi + Chrome'da 129 otomatik kontrol (10'u bu gece) ve dosya işleri testi; hepsi geçiyor. Gerçek Köy meydanı
  dosyalarıyla da açtım: 88 kapı ve 43 meşale hatasız ve hızlı (0,3 sn) açılıyor, hiç uyarı yok.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi` ve `hikaye_oyun`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Köy meydanı → Mekânlar.** Krokide sarı meşale noktalarından birini biraz kaydır, **Kaydet**. Oyunda akşam
   olunca o meşale yeni yerinde yanmalı.
3. "Gir: Han" satırındaki yazıyı "Gir: Han (açık)" yap, **Kaydet**: oyunda hanın kapısına yaklaşınca yeni yazı görünmeli.
4. ⇄ düğmesiyle hanın içindeki "Dışarı çık" kapısına atla; satır seçilir.

**Ekran görüntüleri**
![Köy meydanının mekânları](gunluk/2026-11-24/koy_mekanlar.png)
![Mekânlar sekmesi](gunluk/2026-11-24/mekanlar.png)
![Meşaleler ve zeminler](gunluk/2026-11-24/mesaleler_zeminler.png)

**Küçük kararlar (ben seçtim)**
- Meşale bilgisi BICIM.md'de henüz yazılı değildi; alanları (tür, yer, yükseklik, yön, ışık gücü, erim) oyunun kodundan okudum.
- Listeler uzun olduğu için her kapı/meşale bir **satır** (kart değil); bölümler başlığına tıklayınca kapanıyor.
- Yeni kapı çiftinde iç mekân tarafı köyden uzağa (z = -1200) konuyor; oyundaki iç sahneler de böyle uzakta duruyor.

**Senin kararın gereken konular**
- Haftalık incelemedeki sorular hâlâ açık: Atölye'de sıradaki büyük adım (konuşma ağacı mı, 3D görünüm mü), kroki mi 3D mi.
  Cevabını gece çalışmasının sohbetine yazabilirsin.

**Sıradaki adım**
- `arayuz.json` (menü görünüşü) ve ana menüdeki karakter seçimi (seçilebilir bedenler ve ekipmanları).

## 2026-11-22 (gece) — Kişilerin günlük programı, gün-gece ve can ayarları
**Bu gece yapılanlar**
- **Günlük program:** Oyundaki köylülerin artık saat saat bir programı var (ör. demirci 07:00'de dükkânında bekler, 19:00'da hana
  gider). Atölye'de bir kişinin kartında **Günlük program** bölümü çıktı: her satır bir durak (saat, iş: dolaşır / bekler / oturur,
  yer, yarıçap ya da bakış yönü). **+ Durak ekle**, **Saate göre sırala**, sil. Kişiyi seçince krokide durakları **turuncu kareler**
  olarak (üstünde saati) ve aralarındaki yolu görüyorsun; **bir durağı sürükleyerek yerini değiştirebiliyorsun**.
- **Can:** Kişi kartında **Bu kişinin canı** (boş kutular ortak değeri kullanır; ortak değer kutuda soluk yazıyor). Karakterler'de
  oyuncunun **Can ve dayanıklılık** kartı (can, yenilenme, koşu/kaçınma/yumruk/tekme bedelleri, bayılma…) ve **Kişiler (beden ve can)**
  sekmesinde bütün kişilerin **ortak canı**.
- **Harita ayarları:** **Gün ve gece** (başlangıç saati, bir günün kaç gerçek dakika sürdüğü, öğlen güneşi, ay ışığı, gece
  karanlığı), **Pozlama** (gölge ve parlaklık kontrastı, lambaların gölgesi) ve **Unreal seviyesi** (köy haritası gibi zemini
  Unreal'de kurulmuş haritalar).
- **Kroki artık yakınlaşıyor:** Köy meydanında 27 kişi var ve bazıları yüzlerce metre uzakta; kroki her şeyi sığdırınca her şey
  noktaya dönüyordu. Artık kroki önce **kalabalık bölgeyi** gösteriyor; sağ üstteki düğmelerle (+, −, yakın görünüm, hepsini sığdır),
  **fare tekerleğiyle** yakınlaşıp **boş yeri sürükleyerek** gezebiliyorsun. Uzaklaşınca işaretler ve isimler okunaklı kalacak kadar büyüyor.
- Testler: 40 birim testi + Chrome'da 119 otomatik kontrol (14'ü bu gece) ve dosya işleri testi; hepsi geçiyor. Gerçek Köy meydanı
  dosyalarıyla da açıp gezdim, hata yok.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi` ve `hikaye_oyun`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Köy meydanı → Kişiler.** Listeden **Demirci**'nin kartına tıkla: krokide turuncu duraklar (7:00, 19:00, 23:00)
   görünmeli. 19:00 durağını biraz kaydır, **Kaydet**. Unreal'de saati 19'a getir (oyunun saat komutuyla): demirci yeni yere gitmeli.
3. **Harita ayarları → Gün ve gece**: "Bir günün süresi"ni 48'den 10'a indir, **Kaydet**; oyunda gün 10 dakikada geçmeli.
4. Krokide tekerlekle yakınlaş/uzaklaş, boş yeri sürükle, sağ üstte **hepsini sığdır**'a bas: uzaktaki Balıkçı reisi ve Ebe görünmeli.

**Ekran görüntüleri**
![Seçili kişinin programı krokide](gunluk/2026-11-22/program_kroki.png)
![Program durakları](gunluk/2026-11-22/program_duraklari.png)
![Köy meydanı krokisi (yakın görünüm)](gunluk/2026-11-22/koy_kroki.png)

**Küçük kararlar (ben seçtim)**
- Yeni durak, son durağın 2 saat sonrasına ve aynı yere konuyor; "bekler" işiyle başlıyor.
- Karakterler'deki "Kişilerin bedenleri" sekmesinin adı **"Kişiler (beden ve can)"** oldu.

### Haftalık inceleme — 16–22 Kasım haftası
**Bu hafta neler eklendi**
- **Oyun Atölyesi** (v0.4 → v0.7): oyunun içerik dosyalarını açıp düzenleyen **Oyun içeriği** ekranı (16 Kasım); haritada **kişiler**
  (kroki üzerinde alan, şerit; davranış, sözler, saldırı tavrı, kalabalık — 17 Kasım); **sandıklar ve görevler** (20 Kasım);
  **günlük program, gün-gece, can** ve yakınlaşan kroki (bu gece). Her biri oyunun o hafta eklediği yeni alanlara göre yapıldı.
- **Yankı** (yeni!): telefonda oynanan yarasa oyunu sıfırdan kuruldu (19 Kasım), bilgisayarda çift tıklanan **Yanki.html**,
  geniş ekrana tam sığma ve mağaranın akarak belirmesi (21 Kasım, senin geri bildirimin).
- Gece çalışması artık tek sohbette, geceler sırayla Atölye / Yankı.

**Bu hafta denemeni önerdiğim 5 şey**
1. **Bir köylünün günü:** Atölye → Köy meydanı → bir kişinin programına yeni bir durak ekle (ör. 12:00 kuyunun başında bekle) → Kaydet → oyunda saati ilerlet.
2. **Sandık + görev:** Sandıklar'da bir sandık ekle, içine bir eşya koy; Görevler'de "Köy bilgesiyle konuş → sandığı aç" görevi kur; oyunda bitir.
3. **Bir kişinin canı:** Demirci'nin canını 200 yap (kişiye özel), oyunda dövüşte farkı gör; sonra kutuyu boşaltıp ortak değere döndür.
4. **Yankı bilgisayarda:** `oyun_atolyesi\yanki\Yanki.html`'e çift tıkla, F11 ile tam ekran; rekorunu yaz.
5. **Yankı telefonda:** GitHub'da Settings → Pages → main → Save (bir kerelik), sonra telefondan https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/ → ana ekrana ekle.

**Tasarım ve yön için sorular** (cevabını gece çalışmasının sohbetine yazman yeterli)
- **Atölye'de sıradaki büyük adım:** (A) iç mekânlar, geçişler ve meşaleler (köyün kalanı), (B) **konuşma ağacı düzenleyicisi** (diyaloglar şimdi
  yalnız okunuyor), (C) 3D harita görünümü. Ben (A)'yı sıraya koydum.
- **Kroki mi, 3D mi?** Köy büyüdükçe kroki yetmeyebilir: (A) krokiyi geliştirmeye devam (zemin ve binaların ana hatlarını çizmek), (B) doğrudan 3D görünüme geçmek.
- **Yankı'nın yönü:** (A) soldan sağa (şimdiki), (B) aşağıdan yukarı. Ve Mor → Buz → Lav bölümleri ile yol ayrımları uygun mu?

**Gelecek haftanın planı**
- Atölye: iç mekânlar ve geçişler, meşaleler, zeminler ve görünmez duvarlar; ardından `arayuz.json` (menü görünüşü) ve oturaklar.
- Yankı: duraklat düğmesi, sarkıt ve dikitler, örümcek ağı / su damlası gibi ölümcül olmayan tehlikeler.

**Kısa ekran görüntüsü serisi**
![Oyun içeriği: karakterler (16 Kasım)](gunluk/2026-11-16/oyun_karakterler.png)
![Haritadaki kişiler (17 Kasım)](gunluk/2026-11-17/harita_kisiler.png)
![Görevler (20 Kasım)](gunluk/2026-11-20/gorevler.png)
![Günlük program (22 Kasım)](gunluk/2026-11-22/program_kroki.png)
![Yankı geniş ekranda (21 Kasım)](yanki/gunluk/2026-11-21/genis_ekran.png)

**Sıradaki adım**
- Atölye'nin sıradaki gecesinde: iç mekânlar ve geçişler.

## 2026-11-20 (gece) — Sandıklar ve görevler artık Atölye'de
**Bu gece yapılanlar**
- Haritanın üstünde iki yeni sekme var: **Sandıklar** ve **Görevler**.
- **Sandıklar:** Krokide sandıklar turuncu kutular; **sürükleyerek yerlerini değiştirebiliyorsun**. Her sandığın kartında adı, yeri, açısı ve
  **içindeki eşya** var: eşyanın adı, çantada görünen açıklaması, açınca ekranda çıkan mesaj ve **puanları**. İstersen Unreal'deki
  görünüşünü de (gövde/kapak modeli, kapağın nereden ve ne kadar açılacağı) ayarlayabiliyorsun; boş bırakırsan oyunun hazır sandığı kullanılır.
- **Görevler:** Her görevin adı, açıklaması ve **adımları** var. Bir adım şöyle yazılıyor: *"Kuyu bilgesiyle konuş"* + tür (**Biriyle konuş /
  Eşya al / Sandık aç / Kapı seç / Yolun sonuna var**) + hedef. Hedef listesi haritadan geliyor: kişiler, eşyalar, sandıklar, kapılar;
  "herhangi biri" de seçilebiliyor. Adımların sırasını ↑ ↓ ile değiştirebiliyorsun.
- Bir kişinin, eşyanın ya da sandığın kimliğini değiştirirsen görev adımları da **kendiliğinden** yeni kimliğe geçiyor.
- Yazısı boş adım ya da haritada artık olmayan bir hedef (ör. silinmiş sandık) sarı **Dikkat** kutusunda görünüyor.
- Oyunun yeni ana haritası **Köy meydanı** ile denedim. Bitiş çizgisi 500 m ileride olduğu için kroki çok ince bir şeride dönüşüyordu;
  artık kroki haritadaki şeylere göre boyutlanıyor ve uzak bitiş "bitiş … m ileride →" diye gösteriliyor.
- Testler: 39 birim testi + Chrome'da 105 otomatik kontrol (13'ü bu gece eklendi) ve dosya işleri testi; hepsi geçiyor.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi` ve `hikaye_oyun`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Köy meydanı → Sandıklar → + Sandık ekle.** Krokide sandığı Köy bilgesinin yanına sürükle, içindeki eşyaya
   bir ad ver (ör. "Eski anahtar"), **Kaydet**. Unreal'de oyunu başlat: sandık o yerde olmalı, açınca eşya çantaya girmeli.
3. **Görevler → + Görev ekle.** Birinci adım: "Köy bilgesiyle konuş" / Biriyle konuş / Köy bilgesi. **+ Adım ekle**: "Sandığı aç" / Sandık aç /
   yeni sandık. **Kaydet**. Oyunda görev listesinde bu iki adım görünmeli ve yaptıkça işaretlenmeli.

**Ekran görüntüleri**
![Sandıklar](gunluk/2026-11-20/sandiklar.png)
![Görevler](gunluk/2026-11-20/gorevler.png)
![Köy meydanının krokisi](gunluk/2026-11-20/koy_meydani_kroki.png)

**Küçük kararlar (ben seçtim, istersen değiştiririz)**
- Görevleri (A) seçeneğindeki gibi her haritanın içinde, basit adım listesi olarak yaptım (sorduğum soruya cevap gelmediği için).
- Yeni sandık yolun sol kenarına konuyor (eşyalar sağ kenara konuyordu); karışmasınlar diye.

**Senin kararın gereken konular**
- Oyuna son günlerde çok şey eklendi (kişilerin günlük programı, gün-gece saati, iç mekânlar ve geçişler, menü görünüşü `arayuz.json`…).
  Sırayı ben şöyle koydum: **(1)** kişi programı + gün-gece ve ortam ayarları, **(2)** iç mekânlar/geçişler, **(3)** menü görünüşü.
  Önce görmek istediğin başka bir şey varsa bu sohbete yazman yeterli.

**Sıradaki adım**
- Atölye'nin sıradaki gecesinde: kişilerin günlük programı ve gün-gece/ortam ayarları.

## 2026-11-17 (gece) — Haritadaki kişiler artık Atölye'de düzenleniyor
**Bu gece yapılanlar**
- Bir haritayı açınca artık ilk **Kişiler** sekmesi geliyor. Oyunun son günlerde kişilere eklediği her şey burada:
  - **Krokide** her kişinin dolaşma alanı mor bir daire. **Daireyi sürükleyerek** kişinin yerini değiştiriyorsun; kişiyi seçince
    dairenin kenarında **beyaz bir nokta** çıkıyor, onu çekerek alanı büyütüp küçültüyorsun.
  - **Davranış:** dolaşır / yerinde bekler / bankta oturur / **yolda yürür**. "Yolda yürür" seçince krokide kişinin yaya şeridi
    (düz mor çizgi) çıkıyor; uçlarını çekerek şeridi uzatıp kısaltabiliyorsun.
  - **Yürüme hızı** (oyunun sınırı 3 m/sn; daha büyüğünü yazarsan 3'e iniyor), **durma mesafesi** (oyuncu ne kadar yaklaşınca durup döner).
  - **Konuşma** (hangi diyalog dosyası; listeden seçiliyor), **selamlaşma** (tokalaşır / el sallar / yok), **yanından geçerken** söylediği sözler.
  - **Saldırıya uğrayınca:** kaçar / savunur / karşılık verir / karışık. Ve **çarpınca, itilince, vurulunca** söylediği sözler.
  - **Beden (MetaHuman)** yolu. Eski Godot görünümü yalnız özet olarak duruyor (Unreal okumuyor).
  - Kişi **ekle / çoğalt / sil**. Bir kişinin kimliğini değiştirirsen görevdeki "… ile konuş" adımı ve Karakterler'deki beden kaydı da kendiliğinden yeni kimliğe geçiyor.
- Aynı sekmede **Kalabalık** kartı: otomatik üretilen MetaHuman'lardan kaç kişinin yolda dolaşacağı, hangi klasörden, ne konuşacakları.
- Küçük eklemeler: eşyalara **açıklama** (çantada görünen), Harita ayarlarında **güneşin yavaşça alçalması** ve yeni **Sesler** kartı
  (adım, rüzgâr, kuş, darbe sesleri ve şiddetleri); oyuncunun animasyon listesinde oturma, itme, darbe alma, yere düşme, yerden kalkma adları.
- Testler: 37 birim testi + Chrome'da 94 otomatik kontrol (20'si bu gece eklendi) ve dosya işleri testi; hepsi geçiyor.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (`oyun_atolyesi` ve `hikaye_oyun`), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. **Oyun içeriğini aç → Deneme yolu**. Kişiler sekmesi açılır; krokide "Yolcu"nun dairesini biraz ileri sürükle.
3. Yolcu'nun kartında **Saldırıya uğrayınca → Kaçar** seç, **Yanından geçerken**'e yeni bir söz ekle (ör. "Yolun açık olsun!"). **Kaydet**.
4. Unreal'de oyunu başlat: Yolcu yeni yerinde dolaşmalı, yanından geçince yeni sözü söyleyebilmeli, ona vurunca kaçmalı.
5. İstersen bir kişiyi **Yolda yürür** yap ve krokide şeridin uçlarını çek; oyunda o çizgi boyunca ileri geri yürümeli.

**Ekran görüntüleri**
![Haritadaki kişiler ve kroki](gunluk/2026-11-17/harita_kisiler.png)
![Bir kişinin kartı](gunluk/2026-11-17/kisi_karti.png)

**Küçük kararlar (ben seçtim, istersen değiştiririz)**
- Harita açılınca ilk **Kişiler** sekmesi geliyor (en çok değişen kısım bu olduğu için).
- Yaya şeridi oyunda Unreal ölçüsüyle (cm) yazılıyor; ekranda ise diğer konumlar gibi **metre** (yan / baş / son) gösteriliyor.
- Kişinin görünüşü (eski Godot kıyafet/yaş alanları) düzenlenmiyor; Unreal'de beden MetaHuman olduğu için yalnız **beden yolu** düzenleniyor.

**Senin kararın gereken konular**
- Sırada **sandıklar ve görevler** var. Görevleri nasıl düzenlemek istersin? **(A)** Basit liste: her adım bir satır ("Yolcu ile konuş" + tür + hedef),
  ya da **(B)** görevleri haritadan bağımsız, ayrı bir "Görevler" ekranında toplamak. Bir şey demezsen (A)'yı yapacağım.

**Sıradaki adım**
- Sandıklar (kart + krokide sürükleme) ve görevler; sonra oturaklar, ana menüdeki karakter seçimi ve model çarpışmaları.

## 2026-11-16 (gece) — Oyununun içeriği artık Atölye'de düzenlenebiliyor
**Bu gece yapılanlar**
- Başlangıç ekranına yeni bir düğme geldi: **Oyun içeriğini aç**. Bu, 3D hikâye oyununun (hikaye_oyun)
  dosyalarını açan yepyeni bir ekran. İlk seferde senden oyunun klasörünü seçmeni istiyor (GitHub Desktop'un
  indirdiği `hikaye_oyun` klasörü); sonra hatırlıyor.
- **Karakterler → Oyuncu:** Oyuncunun bütün ayarları kartlar halinde: MetaHuman bedeni ve animasyon yolları,
  **Kontrol biçimi** (yeni "Kameraya göre yürü" anahtarı ve dönüş hızı/çevikliği/ivmesi), hareket hızları, kaçınma,
  kamera, dövüş, doğallık (beden dili), etkileşim anları, çanta ve bütün animasyon yolları. Her sayının yanında birimi
  (cm/sn, °, sn) ve kısa bir açıklama var. Oyuna ileride yeni bir ayar eklersem, açıklamasını yazmasam bile ilgili kartta
  "yeni" rozetiyle görünür ve değiştirilebilir.
- **Karakterler → Kişilerin bedenleri:** Haritadaki her kişinin (Yolcu, Bekleyen kişi, Gezginler) MetaHuman bedenini
  seçtiğin yer. Haritada olup bedeni olmayan kişiler için hazır "+ ekle" düğmeleri çıkıyor.
- **Harita → Eşyalar:** Yerdeki alınabilir eşyalar (defter, çiçek…). Üstte haritanın **krokisi** var: yol, kapılar, kişilerin
  dolaşma alanları ve eşyalar üstten görünüyor; **bir eşyayı fareyle sürükleyerek yerini değiştirebiliyorsun**.
  Her eşyanın adı, rengi, mesajı, puanları (ölçek seç + sayı) ve isteğe bağlı "elde duruşu" düzenleniyor. Eşya ekle, çoğalt, sil.
- **Harita → Harita ayarları:** Unreal'deki model açı düzeltmesi, zemin ve yol malzeme klasörleri ve karo boyları,
  yolun boyu/genişliği/renkleri, ışık ve gökyüzü, başlangıç ve bitiş.
- Yanlış yazılan bir şey (ör. `/Game/` ile başlamayan bir Unreal yolu ya da Türkçe harfli bir kimlik) sarı uyarıyla gösteriliyor.
- **Güvenlik:** Hiçbir şey kendiliğinden kaydedilmiyor; **Kaydet** (Ctrl+S) değişen dosyaları birden yazıyor ve her kayıttan önce
  eski hâli `Belgeler\OyunAtolyesi\icerik_yedekleri` klasörüne kopyalıyor. Dosyada bu ekranda görünmeyen şeylere (ör. 83 dekor
  nesnesi) dokunulmuyor. Ctrl+Z / Ctrl+Y burada da çalışıyor. Kaydetmeden çıkmaya kalkarsan bir kez daha soruyor.
- Diyaloglar ve diğer dosyalar şimdilik yalnızca okunuyor (düzenleyicileri Aşama 4'te).
- Testler: 35 birim testi + Chrome'da 74 otomatik kontrol (27'si bu gece eklendi) ve dosya işleri testi; hepsi geçiyor.

**Nasıl denenir**
1. GitHub Desktop: **Fetch origin → Pull origin** (hem `oyun_atolyesi` hem `hikaye_oyun` için), sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
2. Başlangıç ekranında **Oyun içeriğini aç** → açılan pencerede `hikaye_oyun` klasörünü seç.
3. **Karakterler → Kontrol biçimi**'nde "Kameraya göre yürü" anahtarını kapat, **Kaydet**. Unreal'de oyunu başlat:
   A/D artık karakteri döndürmeli (eski biçim). Sonra anahtarı yeniden aç ve kaydet.
4. **Deneme yolu → Eşyalar**: krokide "Eski bir defter"i yolun öbür yanına sürükle, adını değiştir, **+ Puan ekle** de, kaydet.
   Oyunda defter yeni yerinde ve yeni adıyla ("[F] Al: …") görünmeli.
5. GitHub Desktop'ta `hikaye_oyun` deposunda yalnızca değiştirdiğin satırların değiştiğini görebilirsin.

**Ekran görüntüleri**
![Oyuncu ayarları](gunluk/2026-11-16/oyun_karakterler.png)
![Eşyalar ve kroki](gunluk/2026-11-16/oyun_esyalar.png)
![Kişilerin bedenleri ve uyarı](gunluk/2026-11-16/oyun_kisiler.png)

**Küçük kararlar (ben seçtim, istersen değiştiririz)**
- Oyun içeriği **otomatik kaydedilmiyor** (2D projelerden farklı): oyunun dosyalarına sen "Kaydet" demeden yazmak istemedim.
- Kroki **yaklaşık** bir üstten görünüş; yol soldan sağa ilerliyor. Gerçek 3D görünüm Aşama 2'de gelecek.
- Bir kutuyu boş bırakmak "oyunun varsayılanını kullan" demek (alan dosyadan silinir).
- Sayıların biçimi: dosyada `1.0` yazan bir değer kaydedince `1` olarak yazılıyor; oyun ikisini aynı okuyor.

**Senin kararın gereken konular**
- Sırada iki seçenek var, hangisini önce istersin?
  **(A)** Aynı ekranda kişilerin dolaşma alanlarını ve kapı seçimlerini krokiden düzenlemek (hızlı, hemen işe yarar), ya da
  **(B)** doğrudan 3D görünüme (Aşama 2) geçmek. Bir şey demezsen önce (A)'yı yapacağım.

**Sıradaki adım**
- Oyun içeriği ekranında kişiler (dolaşma alanı, hız, konuşma) ve kapı seçimleri.

## 2026-11-15 (gece) — Sahne düzenleyici tamam, geri al / yinele geldi (Aşama 1 bitti)
**Bu gece yapılanlar**
- **Geri al / yinele** artık çalışıyor: **Ctrl+Z** geri alır, **Ctrl+Y** yeniden yapar. Araç çubuğunun
  en solunda iki ok düğmesi de var. Bir nesneyi sürüklemek, bir kutuya bir kelime yazmak ya da ok tuşuna
  art arda basmak **tek adım** sayılıyor; yani tek Ctrl+Z ile hepsi geri geliyor. 200 adım geriye gidebilirsin.
  Bir sürümü geri yüklemek de geri alınabiliyor.
- **Tutamaçlar:** Bir nesne seçince köşelerdeki beyaz kareleri sürükleyerek **boyutlandırabiliyorsun**
  (karşı köşe yerinde kalır; Shift basılıysa oranı korunur). Üstteki yuvarlağı sürükleyerek
  **döndürebiliyorsun**; Döndür aracını seçmen gerekmiyor (Shift ile 15°'lik adımlar).
- **Çoklu seçim:** **Shift+tık** ile nesne ekle/çıkar, **boş bir yerden sürükleyerek kutu** çiz,
  **Ctrl+A** ile hepsini seç, **Esc** ile bırak. Seçili nesneleri birlikte taşıyabilir, silebilir,
  çoğaltabilirsin. Sol paneldeki sahne ağacında da Shift/Ctrl ile çoklu seçim var.
- **Ok tuşları:** seçili nesneleri 1 piksel, Shift ile 10 piksel kaydırır.
- **Hizalama:** Düzen menüsünde yeni **Hizala** bölümü ve sağ panelde **Hizala** kartı (8 düğme):
  sola/ortaya/sağa, üste/ortaya/alta hizala, yatay/dikey eşit dağıt. Tek nesne seçiliyse sahneye göre
  hizalar (ör. "Yatay ortala" nesneyi sahnenin tam ortasına koyar).
- Menülerdeki "Aşama 1" rozetleri kalktı. Böylece **Aşama 1 (Çekirdek) tamamlandı.**
- Testler: 25 birim testi + Chrome'da 47 otomatik kontrol (15'i bu gece eklendi), hepsi geçiyor.

**Nasıl denenir**
- GitHub Desktop: **Fetch origin → Pull origin**, sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
- "Örnek: Kanat Çırp"ı aç. Kuş'a tıkla, sağ alt köşedeki beyaz kareyi dışarı sürükle → kuş büyür.
  Üstteki yuvarlağı çevir → kuş döner. Sonra **Ctrl+Z**'ye iki kez bas → ikisi de geri gelir.
- Sahnenin dışındaki koyu alandan başlayıp bütün sahneyi kapsayan bir kutu çiz → her şey seçilir.
  **Delete** → hepsi silinir. **Ctrl+Z** → hepsi geri gelir.
- İki boruya Shift ile tıkla, sağdaki **Hizala** kartından "Üste hizala"yı dene.
- Bir nesne seçip ok tuşlarıyla (ve Shift+ok ile) oynat.

**Ekran görüntüleri**
![Kutu seçimi](gunluk/2026-11-15/kutu_secimi.png)
![Hizalama](gunluk/2026-11-15/hizalama.png)
![Tutamaçlar](gunluk/2026-11-15/tutamaclar.png)

**Küçük kararlar (ben seçtim, istersen değiştiririz)**
- Hizalama kısayolları **Alt+A/H/D** (sol/orta/sağ) ve **Alt+W/V/S** (üst/orta/alt). W/A/S/D yön tuşlarına benzesin diye seçtim.
- Birden fazla nesne seçiliyken sağ panel yalnızca "asıl seçili" (ilk tıkladığın, koyu mavi çerçeveli)
  nesnenin ayarlarını gösteriyor. Hepsinin ayarını birlikte değiştirmek gerekirse sonra eklerim.
- Kutu seçimi, kutuya **değen** nesneleri seçiyor (tamamen içinde olmasına gerek yok).
- Geri al geçmişi proje kapanınca sıfırlanıyor (kalıcı yedek için Sürümler var).

**Senin kararın gereken konular**
- Aşağıdaki haftalık incelemedeki sorulara bakabilirsin.

**Sıradaki adım**
- Aşama 2: aracın ortasına **3D Harita** sekmesi (three.js ile döndürülebilir 3D görünüm, ızgara zemin).

## Haftalık inceleme (9–15 Kasım 2026)
*(Bu inceleme Pazar gecesi çalışmasında yazıldı; İstanbul saatiyle gece yarısını biraz geçmişti.)*

**Bu hafta neler eklendi**
- **v0.1:** yarasa oyununa özel ilk ayar paneli (artık `eski_v01/` altında duruyor).
- **v0.2:** baştan yeni, modern arayüz — menüler, araç çubuğu, paneller, komut paleti (Ctrl+K),
  nesne türleri ve bileşenler (Görünüm, Fizik, Çarpışma, Işık, Davranışlar), sürümler, değişkenler.
- **Oyun motoru:** gerçek fizik, çarpışma, içinden geçilemeyen nesneler; 3 hazır davranış
  (tuşla zıpla, sabit hızla kay, ekrandan çıkınca yok ol); çarpışma alanlarını gösterme.
- **Yön kararı (senin):** araç, **3D hikâye oyununun içerik editörü** olacak; 2D hedefi ertelendi.
  Oyun bu hafta Unreal Engine'e geçti; içerik yine aynı JSON dosyalarında, yani araç için yol değişmedi.
- **Bu gece:** sahne düzenleyici tamamlandı ve geri al / yinele geldi → **Aşama 1 bitti.**

**Bu hafta denemen gereken 5 şey**
1. **Güncelle:** GitHub Desktop → Fetch origin → Pull origin → `exe_yap.bat` → `OyunAtolyesi.exe`.
2. **Geri al:** Örnek projede birkaç nesneyi sürükle, sil, rengini değiştir; sonra Ctrl+Z'ye art arda
   basıp her şeyin sırayla geri geldiğini gör, Ctrl+Y ile ileri al.
3. **Tutamaçlar:** Bir boruyu seç, köşesinden uzat, üstteki yuvarlakla eğ. Shift basılıyken tekrar dene.
4. **Çoklu seçim + hizalama:** Bulutları kutu ile seç (boş yerden sürükle), sağdaki Hizala kartından
   "Üste hizala" ve "Yatay eşit dağıt"ı dene.
5. **Oyna:** F5 ile oyunu başlat, Boşluk ile kuşu uçur; Görünüm → "Çarpışma alanlarını göster"i açıp tekrar oyna.

**Ekran görüntüsü serisi**
![Başlangıç](gunluk/2026-11-15/hafta_1_baslangic.png)
![Editör](gunluk/2026-11-15/hafta_2_editor.png)
![Düzen menüsü ve çoklu seçim](gunluk/2026-11-15/duzen_menusu.png)
![Oynarken çarpışma alanları](gunluk/2026-11-15/hafta_3_oynatma.png)
![Komut paleti](gunluk/2026-11-15/hafta_4_komut_paleti.png)

**Tasarım ve yön soruları** (birini seçmen yeterli; sohbette ya da GERI_BILDIRIM.md'ye yazabilirsin)
1. **3D görünüm nerede dursun?**
   a) Ortadaki sekmelere "3D Harita" diye yeni bir sekme (Sahne/Olaylar/Arayüz'ün yanına) — *benim önerim*
   b) 3D projeler açılınca 2D sahne tamamen 3D görünümle yer değiştirsin
   c) Ekran ikiye bölünsün: solda üstten 2D harita, sağda 3D görünüm
2. **3D'de kamera nasıl dönsün?**
   a) Unreal gibi: sağ tık basılıyken fareyle bak, W/A/S/D ile uç — *oyun Unreal'de olduğu için önerim*
   b) Blender/Godot gibi: orta tuşla bir noktanın etrafında dön
   c) İkisi de olsun, Ayarlar'dan seçilsin
3. **İlk hangi içerik editörü gelsin?** (3D görünüm hazır olunca)
   a) Harita: modelleri yerleştirme, ışık ve gökyüzü
   b) Karakter oluşturma ekranının seçenekleri (kaydırıcılar, sorular, puanlar)
   c) Konuşma ağacı (diyalog) düzenleyici
4. **Araç oyunun dosyalarına nasıl bağlansın?**
   a) Araçta "Oyun klasörünü seç" düğmesi; araç doğrudan oyunun `icerik/` klasörünü düzenler — *önerim*
   b) Araç kendi kopyasında çalışsın, "Oyuna gönder" deyince dosyaları oyuna kopyalasın

**Gelecek haftanın planı**
- 3D Harita sekmesi: döndürülebilir kamera, ızgara zemin, eksen göstergesi.
- glTF/GLB modelleri yükleyip gösterme; varlık listesinde 3D küçük resimler.
- 3D'de seçme ve taşı/döndür/ölçekle tutamaçları (bu gece yapılan geri al ve çoklu seçim altyapısı kullanılacak).
- Fırsat kalırsa: güneş yönü, gökyüzü rengi ve sis önizlemesi.

## 2026-11-14 (gece) — Oyun motoru: fizik, çarpışma ve hazır davranışlar
**Bu gece yapılanlar**
- ▶ Oynat artık gerçek bir **oyun motoru** çalıştırıyor (önceki "basit önizleme" gitti). Bu motor
  editörden ayrı; ileride dışa aktarılan oyunlar da aynısını kullanacak.
  - **Fizik:** yerçekimi, başlangıç hızı, en yüksek hız ve sürtünme ayarları gerçekten çalışıyor.
  - **Çarpışma:** nesnelerin daire ya da kutu biçimli çarpışma alanı var. "İçinden geçilemez"
    işaretli nesnelerin içinden geçilmiyor: örnekte kuş artık zeminin üstünde duruyor, borulara
    çarpınca itiliyor. (Çarpınca oyunun bitmesi gibi sonuçlar Aşama 2'deki olay kurallarıyla gelecek.)
  - Oyun her bilgisayarda aynı hızda ilerliyor (ekranın kare hızından bağımsız).
- **Hazır davranışlar** yenilendi ve ayarları gerçekten çalışıyor:
  - **Tuşla zıpla / uç:** tuşu seçebiliyorsun (Boşluk, ok tuşları, W/A/S/D, Enter, fare tıklaması).
  - **Sabit hızla kay:** hız ve artık **yön** de var (sola, sağa, yukarı, aşağı).
  - **Ekrandan çıkınca yok ol:** sahnenin dışına çıkan nesne silinir; sahnenin dışında doğan
    nesneler (ileride borular böyle doğacak) önce içeri girene kadar silinmez.
  - Yeni davranış eklemek artık tek dosyalık iş (benim için; sana fark etmez ama ileride hızlanır).
- **Görünüm > Çarpışma alanlarını göster** (Ctrl+Shift+C): kırmızı = içinden geçilemez,
  yeşil = değince haber verir ama geçilir. Ayarlar penceresinde de var.
- Oynarken üstteki şerit hangi tuşla oynandığını yazıyor ("Oynuyor · Boşluk").
- Oynarken W/E/R/H/V tuşları artık araç değiştirmiyor (oyun tuşu olabilecekleri için).
- Testler: 20 motor birim testi + Chrome'da 32 otomatik kontrol, hepsi geçiyor.

**Nasıl denenir**
- GitHub Desktop: **Fetch origin → Pull origin**, sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
- "Örnek: Kanat Çırp"ı aç, ▶ Oynat (F5). Kuş zemine düşüp durmalı; Boşluk'la uçmalı; borular sola kaymalı.
- Kuş'u seç → sağda Davranışlar → Tuş'u "Yukarı ok" yap, tekrar oynat: artık ok tuşuyla uçuyor.
- Görünüm menüsünden "Çarpışma alanlarını göster"i aç, oynat ve çerçeveleri gör.
- Boru'nun "Sabit hızla kay" yönünü "Sağa" yapmayı dene.

**Ekran görüntüleri**
![Oynarken çarpışma alanları](gunluk/2026-11-14/motor_carpisma_alanlari.png)
![Davranış ayarları](gunluk/2026-11-14/motor_davranis_ayarlari.png)

**Küçük kararlar (ben seçtim, istersen değiştiririz)**
- Sürtünme 0–1 arası: her 0,1 saniyede yatay hızın bu oranı kaybolur (0,2 → 1 saniyede hız neredeyse biter).
- Döndürülmüş kutu biçimli nesnelerde çarpışma alanı, nesneyi saran düz bir kutu olarak hesaplanıyor.
  Eğik engeller için daha hassas çarpışma (çokgen) gerekirse sonra eklenir.

**Senin kararın gereken konular**
- Şimdilik yok.

**Sıradaki adım**
- Sahne düzenleyiciyi tamamlamak: köşelerden boyutlandırma, üstteki tutamaçtan döndürme, çoklu seçim,
  ok tuşlarıyla kaydırma, hizalama. Ardından geri al / yinele.

## 2026-11-14 (akşam) — v0.2: yeni arayüz
**Bugün yapılanlar** (Harun'la birlikte)
- Araç, genel amaçlı bir oyun yapım ortamı olacak şekilde **baştan kuruldu**. Yeni, modern arayüz:
  - **Başlangıç ekranı:** projelerin ve şablonlar.
  - **Üstte** menüler (Dosya, Düzen, Görünüm, Oyun, Yardım) ve araç çubuğu: seç, taşı, döndür,
    ölçekle, kaydır, ızgara, mıknatıs, ▶ oynat / ■ durdur, panelleri aç-kapa.
  - **Sol:** nesne türleri (sahneye sürükle-bırak) ve sahne ağacı (sahneler, katmanlar, nesneler).
  - **Orta:** sahne düzenleyici (yakınlaştırma, kaydırma, ızgara), olay kuralları sayfası
    (şimdilik okunur önizleme) ve arayüz düzenleyici (yakında).
  - **Sağ:** özellikler. Nesnelere "bileşen" ekleniyor: Görünüm, Fizik, Çarpışma, Işık, Davranışlar.
  - **Alt:** varlıklar, değişkenler, konsol, sürümler.
  - **Ctrl+K** komut paleti, **F1** kısayollar, ayarlar penceresi.
- ▶ ile basit bir önizleme çalışıyor (yerçekimi, zıplama, kayma). Çarpışma ve kurallar sonraki işler.
- Eski projelerin (Karanlık Mağara gibi) açılınca yeni biçime dönüştürülüyor.
- Bir oyun aracında olması gereken bütün özelliklerin listesi: **OZELLIKLER.md**.
- Otomatik test: arayüzün tamamını Chrome'da kullanan 20 kontrol + birim testleri, hepsi geçiyor.

**Nasıl denenir**
- GitHub Desktop: **Fetch origin → Pull origin**, sonra `exe_yap.bat`, sonra `OyunAtolyesi.exe`.
- "Örnek: Kanat Çırp" projesini aç, nesnelere tıkla, sürükle, sağdan ayarlarla oyna, ▶ ile dene.

**Ekran görüntüleri**
![Başlangıç](gunluk/2026-11-14/v02_baslangic.png)
![Editör](gunluk/2026-11-14/v02_editor.png)
![Olay kuralları](gunluk/2026-11-14/v02_olaylar.png)

**Sıradaki adım**
- Gece çalışması: motor çekirdeği (fizik + çarpışma), ardından hazır davranışlar.

## 2026-11-14 — v0.1
**Bugün yapılanlar**
- Oyun Atölyesi'nin ilk sürümü hazır. Uygulama penceresinde:
  - **Sol:** Dünya, Oyuncu ve nesnelerin listesi; "+ Engel", "+ Tehlike", "+ Toplanabilir" ile ekleme.
  - **Orta:** Canlı oyun önizlemesi (Oyna, Duraklat, Baştan, ölümsüz Test modu).
  - **Sağ:** Seçili şeyin bütün ayarları: kaydırıcılar, renk seçiciler, açılır menüler.
    Değiştirdiğin anda oyun da değişir.
  - **Alt:** Sürüm kaydetme ve eski sürüme geri dönme.
  - **Üst:** Proje seçme, yeni proje (şablondan), oyunu dışa aktarma, klasörü açma.
- Nesnelerin dokununca yapabileceği 7 etki: oyunu bitirir, yavaşlatır, ağırlaştırır,
  kanadı zayıflatır, sersemletir, puan verir, kalkan verir.
- İki örnek proje: **Karanlık Mağara** (Yankı benzeri) ve **Kuş Uçuşu**.
- Değişiklikler otomatik kaydediliyor (Belgeler\OyunAtolyesi).

**Nasıl denenir**
- README'deki "İlk kurulum" adımlarıyla `exe_yap.bat` → `OyunAtolyesi.exe`.

**Ekran görüntüleri**
![Karanlık Mağara](gunluk/2026-11-14/karanlik_magara.png)
![Özellik paneli](gunluk/2026-11-14/ozellik_paneli.png)
![Kuş şablonu](gunluk/2026-11-14/kus_sablonu.png)

**Senin kararın gereken konular**
- Sıradaki büyük adım için tercihin: kendi şekillerini çizebileceğin bir çizim editörü mü,
  yoksa enerji/özel yetenek/bölüm gibi oyun kuralları mı?

**Sıradaki adım**
- Senin ilk kullanım yorumların, ardından YAPILACAKLAR'daki ilk işler.
