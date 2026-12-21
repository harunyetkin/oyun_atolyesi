# Oyun Atölyesi — Kullanım Kılavuzu

Bu kılavuz, Oyun Atölyesi'ndeki **her ekranı, her düğmeyi ve her menüyü** ve aracın
**hangi adımlarla geliştirildiğini** anlatır. Claude her çalışmada kılavuzu günceller.
Yeni bir düğme eklenince, değişince ya da bir özellik "yakında" olmaktan çıkınca burası da değişir.

> Son güncelleme: 2026-11-24 (gece) · Araç sürümü: 0.8 (Oyun içeriği: karakterler ve can, haritadaki kişiler, günlük programlar, kalabalık, eşyalar, sandıklar, görevler, mekânlar, gün-gece ve harita ayarları)

**İçindekiler**
1. [Temel kavramlar](#1-temel-kavramlar)
2. [Başlangıç ekranı](#2-başlangıç-ekranı)
3. [Editör ekranının bölümleri](#3-editör-ekranının-bölümleri)
4. [Menü çubuğu](#4-menü-çubuğu)
5. [Araç çubuğu](#5-araç-çubuğu)
6. [Sol panel: Nesneler ve Sahne](#6-sol-panel-nesneler-ve-sahne)
7. [Orta alan: Sahne, Olaylar, Arayüz](#7-orta-alan-sahne-olaylar-arayüz)
8. [Sağ panel: Özellikler](#8-sağ-panel-özellikler)
9. [Hazır davranışlar](#9-hazır-davranışlar)
10. [Alt panel: Varlıklar, Değişkenler, Konsol, Sürümler](#10-alt-panel-varlıklar-değişkenler-konsol-sürümler)
11. [Durum çubuğu](#11-durum-çubuğu)
12. [Pencereler](#12-pencereler)
13. [Oyunu oynatmak](#13-oyunu-oynatmak)
14. [Klavye kısayolları](#14-klavye-kısayolları)
15. [Adım adım: ilk oyununu kur](#15-adım-adım-ilk-oyununu-kur)
16. [Oyun içeriği (3D hikâye oyunu)](#16-oyun-içeriği-3d-hikâye-oyunu)
    - [Yankı düzenleyicisi](#16b-yankı-düzenleyicisi)
17. [Geliştirme adımları (sürüm geçmişi)](#17-geliştirme-adımları-sürüm-geçmişi)

Rozetler: <kbd>Aşama N</kbd> yazan, soluk görünen bir düğme henüz çalışmaz; o aşamada gelecektir.

---

## 1. Temel kavramlar

| Kavram | Anlamı |
|---|---|
| **Proje** | Bir oyunun tamamı. Belgeler\OyunAtolyesi klasöründe saklanır, otomatik kaydedilir. |
| **Sahne** | Oyunun bir ekranı (ör. ana oyun, menü, bitiş). Bir projede birden fazla olabilir. |
| **Nesne türü** | Bir nesnenin tarifi: neye benzediği, nasıl hareket ettiği (ör. "Boru"). |
| **Örnek** | Sahneye yerleştirilmiş bir nesne türü. Aynı türden çok örnek olabilir; türü değiştirince hepsi değişir. |
| **Bileşen** | Nesne türüne eklenen yetenek: Görünüm, Fizik, Çarpışma alanı, Işık kaynağı, Davranışlar. |
| **Davranış** | Hazır hareket kalıbı: "Tuşla zıpla", "Sabit hızla kay" gibi. |
| **Katman** | Sahnedeki çizim sırası: Arka plan → Oyun → Arayüz (üstteki önde görünür). |
| **Etiket** | Nesneleri gruplamak için ad ("engel", "oyuncu"). Kurallarda kullanılacak (Aşama 2). |
| **Olay kuralı** | "Şu olunca → bunu yap" satırı (Aşama 2'de düzenlenebilir olacak). |
| **Değişken** | Skor, can gibi oyun sırasında değişen sayı/yazı. |
| **Sürüm** | Projenin notlu bir yedeği; istediğinde geri dönebilirsin. |

## 2. Başlangıç ekranı

![Başlangıç ekranı](kilavuz/baslangic.png)

Uygulama açılınca gelir.
- **Projelerin:** kayıtlı projelerin kartları. Bir karta tıkla → proje editörde açılır.
- **Yeni proje:** Yeni proje penceresini açar (ad yaz, boş ya da şablondan başla).
- **Oyun içeriğini aç:** 3D hikâye oyununun (hikaye_oyun) karakterlerini, haritalarını ve eşyalarını
  düzenleme ekranına geçer. İlk seferde oyun klasörünü seçmeni ister. Ayrıntı: [Bölüm 16](#16-oyun-içeriği-3d-hikâye-oyunu).
- **Proje klasörünü aç:** projelerin saklandığı klasörü Windows Gezgini'nde açar.
- İlk açılışta "Örnek: Kanat Çırp" projesi kendiliğinden oluşturulur.
- Eski (v0.1) projeler açılınca yeni biçime otomatik dönüştürülür; konsola bir not düşülür.

## 3. Editör ekranının bölümleri

![Editör](kilavuz/editor.png)

| Yer | Ne var |
|---|---|
| En üst | **Menü çubuğu** (Dosya, Düzen, Görünüm, Oyun, Yardım), proje adı, kayıt durumu, Ctrl+K düğmesi |
| Üstün altı | **Araç çubuğu**: araçlar, ızgara, mıknatıs, oynat/duraklat/durdur, panel düğmeleri |
| Sol | **Nesneler** ve **Sahne** (ağaç) sekmeleri |
| Orta | **Sahne**, **Olaylar**, **Arayüz** sekmeleri |
| Sağ | **Özellikler**: seçili şeyin bütün ayarları |
| Alt | **Varlıklar**, **Değişkenler**, **Konsol**, **Sürümler** |
| En alt | **Durum çubuğu** |

Paneller arasındaki ince çizgileri sürükleyerek panelleri genişletip daraltabilirsin. Düzen hatırlanır.

## 4. Menü çubuğu

Menüdeki her komut **komut paletinde** (Ctrl+K) de aranabilir.

**Dosya**
| Komut | Kısayol | Ne yapar |
|---|---|---|
| Yeni proje… | Ctrl+N | Yeni proje penceresi |
| Proje aç… | Ctrl+O | Başlangıç ekranına döner, oradan proje seçilir |
| Kaydet | Ctrl+S | Hemen kaydeder (normalde zaten otomatik kaydedilir) |
| Sürüm kaydet… | Ctrl+Shift+S | Alt paneldeki Sürümler sekmesini açar, not kutusuna götürür |
| Proje ayarları… | — | Oyun adı, ekran boyutu, başlangıç sahnesi |
| Proje klasörünü aç | — | Projelerin klasörünü açar |
| Dışa aktar: HTML oyun | — | <kbd>Aşama 5</kbd> |
| Dışa aktar: Windows .exe | — | <kbd>Aşama 5</kbd> |

**Düzen**
| Komut | Kısayol | Ne yapar |
|---|---|---|
| Geri al | Ctrl+Z | Son değişikliği geri alır. Bir sürükleme, bir yazı kutusuna yazılan kelime ya da art arda ok tuşu basışları tek adım sayılır. En fazla 200 adım geriye gidilir. Proje kapanınca geçmiş sıfırlanır. |
| Yinele | Ctrl+Y (ya da Ctrl+Shift+Z) | Geri alınanı yeniden yapar. Geri aldıktan sonra yeni bir değişiklik yaparsan yinelenecek adımlar silinir. |
| Sahnedeki her şeyi seç | Ctrl+A | Açık sahnedeki bütün nesneleri seçer (gizli ya da kilitli katmandakiler hariç) |
| Seçimi kaldır | Esc | Seçili nesneleri bırakır |
| Çoğalt | Ctrl+D | Seçili örnekleri (birden fazlaysa hepsini) ya da nesne türünü kopyalar; kopyalar seçili olur |
| Sil | Delete | Seçili örnekleri siler; nesne türü seçiliyse türü ve bütün örneklerini siler |
| Yeni nesne türü | Ctrl+Shift+N | Listeye yeni bir mavi kare ekler |
| Ayarlar… | Ctrl+, | Ayarlar penceresi |

**Düzen → Hizala bölümü** (en az bir nesne seçiliyken; sağ paneldeki **Hizala** kartında düğme olarak da var)
| Komut | Kısayol | Ne yapar |
|---|---|---|
| Sola hizala / Yatay ortala / Sağa hizala | Alt+A / Alt+H / Alt+D | Birden fazla nesne seçiliyse sol kenarlarını, ortalarını ya da sağ kenarlarını aynı hizaya getirir. **Tek nesne** seçiliyse sahneye göre hizalar (ör. Yatay ortala → sahnenin tam ortasına). |
| Üste hizala / Dikey ortala / Alta hizala | Alt+W / Alt+V / Alt+S | Aynısı, yukarı-aşağı yönde |
| Yatay eşit dağıt / Dikey eşit dağıt | — | En az 3 nesne seçiliyken: en soldaki ve en sağdaki (ya da en üst/alttaki) yerinde kalır, aradaki boşluklar eşitlenir |

Hizalamada döndürülmüş nesnelerin kapladığı alan hesaba katılır.

![Hizalama](kilavuz/hizalama.png)

**Görünüm**
| Komut | Kısayol | Ne yapar |
|---|---|---|
| Komut paleti | Ctrl+K | Bütün komutları arayıp çalıştırma kutusu |
| Sol / Sağ / Alt paneli göster-gizle | Ctrl+B / Ctrl+Alt+B / Ctrl+J | Panelleri açar-kapar |
| Izgarayı göster/gizle | Ctrl+' | Sahnedeki kareli çizgiler |
| Çarpışma alanlarını göster/gizle | Ctrl+Shift+C | Nesnelerin çarpışma sınırlarını çizer (kırmızı = içinden geçilmez, yeşil = geçilir) |
| Izgaraya yapış (mıknatıs) | Shift+M | Sürüklenen nesneler ızgaraya hizalanır |
| Yakınlaştır / Uzaklaştır | Ctrl++ / Ctrl+- | Sahne yakınlaştırma |
| Sahneyi ekrana sığdır | Ctrl+0 | Bütün sahneyi görünür yapar |
| Sahne / Olay kuralları / Arayüz düzenleyici | Ctrl+1 / 2 / 3 | Orta sekmeler arası geçiş |
| Araç: Seç / Taşı / Döndür / Ölçekle / Kaydır | V / W / E / R / H | Araç seçimi (oynarken çalışmaz, o tuşlar oyuna gider) |

**Oyun**
| Komut | Kısayol | Ne yapar |
|---|---|---|
| Oynat | F5 | Sahneyi oynatır |
| Duraklat / devam | F6 | Oyunu dondurur / sürdürür |
| Durdur | Shift+F5 | Oyunu bitirip düzenlemeye döner (oyun projeyi değiştirmez) |
| Ölümsüz test modu | — | <kbd>Aşama 2</kbd> |

**Oyun → Oyun içeriği bölümü** (3D hikâye oyunu; [Bölüm 16](#16-oyun-içeriği-3d-hikâye-oyunu))
| Komut | Kısayol | Ne yapar |
|---|---|---|
| Oyun içeriğini aç… | Ctrl+Shift+O | Oyun içeriği ekranına geçer (klasör daha önce seçildiyse doğrudan açar) |
| Oyun klasörünü değiştir… | — | Başka bir oyun klasörü seçtirir (kaydedilmemiş değişiklik varsa önce kaydetmeni ister) |
| Oyun içeriğini dosyalardan yeniden oku | — | Dosyaları diskten yeniden okur (ör. GitHub Desktop'ta Pull yaptıktan sonra) |

**Yardım:** Klavye kısayolları (F1), Oyun Atölyesi hakkında.

**Sağ üst köşe:** proje adı · kayıt durumu (Kaydediliyor… / Kaydedildi / Kaydedilemedi) · **Ctrl+K** düğmesi (komut paleti).

## 5. Araç çubuğu

Soldan sağa:
| Düğme | Ne yapar |
|---|---|
| ↶ Geri al (Ctrl+Z) | Son değişikliği geri alır; geri alınacak bir şey yoksa soluk görünür |
| ↷ Yinele (Ctrl+Y) | Geri alınanı yeniden yapar |
| 🖱 Seç (V) | Nesneye tıklayıp seçer, sürükleyerek taşır; boş alanda sürükleyince kutu seçimi yapar |
| ✥ Taşı (W) | Sürükleyerek taşır (Seç gibi kutu seçimi de yapar) |
| ↻ Döndür (E) | Nesneyi tutup çevirerek döndürür; Shift ile 15°'lik adımlar |
| ⤢ Ölçekle (R) | Nesneyi tutup merkezden uzaklaştırarak büyütür/küçültür |
| ✋ Kaydır (H) | Sahne görüntüsünü kaydırır (Boşluk basılı tutup sürüklemek ya da orta fare tuşu da aynı işi yapar) |
| ▦ Izgara | Izgarayı aç/kapa |
| 🧲 Mıknatıs | Izgaraya yapışmayı aç/kapa |
| ▶ Oynat (ortada) | Oyunu başlatır; duraklatılmışsa sürdürür |
| ⏸ Duraklat | Oynarken ▶ yerine görünür |
| ■ Durdur | Oyunu bitirir |
| Sağdaki üç panel simgesi | Sol, alt ve sağ paneli açar/kapar |

Aktif olan düğme mavi çerçeveli görünür. Üstüne gelince adı ve kısayolu yazar.

## 6. Sol panel: Nesneler ve Sahne

**Nesneler sekmesi**
- **Nesne ara** kutusu: ada ya da etikete göre süzer.
- **+** düğmesi: yeni nesne türü.
- Listedeki satır: küçük resim, ad ve ilk etiket. **Tıkla** → türün ayarları sağda açılır.
  **Sahneye sürükle** ya da **çift tıkla** → sahneye bir örnek eklenir.

**Sahne sekmesi (ağaç)**
- **Sahneler** listesi ve yanındaki **+** (yeni sahne). "başlangıç" rozeti oyunun açıldığı sahneyi gösterir.
- **Katmanlar ve nesneler:** her katmanın yanında 👁 (gizle/göster) ve 🔒 (kilitle: o katmandaki
  nesneler tıklanıp taşınamaz). Altında o katmandaki örnekler ve konumları; tıklayınca seçilir.
  **Shift ya da Ctrl ile tıklarsan** seçime eklenir/çıkarılır. Seçili satırlar mavi görünür.

## 7. Orta alan: Sahne, Olaylar, Arayüz

**Sahne sekmesi**
- Mavi kesik çizgili çerçeve oyun ekranının sınırıdır; oynarken yeşile döner.
- **Fare tekerleği:** imlecin olduğu yere yakınlaşır/uzaklaşır.
- **Sol üst:** sahne seçici (açılır liste). Oynarken yanında "Oynuyor · <tuşlar>" şeridi çıkar.
- **Sağ üst:** − / yüzde / + / ⛶ (sığdır).
- **Seçme:** nesneye tıkla. **Shift+tık** seçime ekler ya da seçimden çıkarır. **Boş bir yerden
  sürüklersen** mavi bir kutu çizilir; kutuya değen bütün nesneler seçilir (Shift basılıysa eskilerin
  üstüne eklenir). Gizli ya da kilitli katmandaki nesneler seçilmez.
  ![Kutu seçimi](kilavuz/kutu_secimi.png)
- **Tek nesne seçiliyken** etrafında mavi kutu, köşelerde beyaz kareler ve üstte yuvarlak bir tutamaç görünür:
  - **Köşe karesini sürükle** → boyutlandırır; karşı köşe yerinde kalır. **Shift** basılıysa en-boy oranı korunur.
  - **Üstteki yuvarlağı sürükle** → döndürür (Döndür aracını seçmeye gerek yok). **Shift** ile 15°'lik adımlar.
  - Fare tutamaçların üstüne gelince imleç şekil değiştirir.
- **Birden fazla nesne seçiliyken** her birinin çerçevesi ve hepsini saran kesikli bir kutu görünür.
  Herhangi birini sürüklersen **hepsi birlikte taşınır**. Koyu mavi çerçeveli olan "asıl seçili" nesnedir;
  sağ panel onun ayarlarını gösterir.
- **Ok tuşları** seçili nesneleri 1 piksel, **Shift + ok** 10 piksel kaydırır (yazı kutusundayken değil).
- Sahnenin altında sahne adı ve boyutu yazar.

**Olaylar sekmesi** ![Olaylar](kilavuz/olaylar.png)
Her satır bir kural: solda **koşullar**, sağda **eylemler**. Şimdilik yalnızca gösteriliyor;
"Kural ekle", "Grup ekle", "+ koşul ekle", "+ eylem ekle" <kbd>Aşama 2</kbd>.

**Arayüz sekmesi:** skor yazısı, can çubuğu gibi ekran öğeleri — <kbd>Aşama 2 ve 4</kbd>.

## 8. Sağ panel: Özellikler

Ne seçiliyse onun ayarları görünür. Her kart başlığına tıklayınca katlanır/açılır; kartın sağındaki
🗑 o bileşeni kaldırır.

**Hiçbir şey seçili değilken — Sahne kartı:** Ad, Boyut (G genişlik, Y yükseklik), Arka plan rengi.

**Üst kısım:** nesnenin küçük resmi, adı (yazarak değiştirilebilir), "Sahnedeki örnek" ya da
"Nesne türü · sahnede N örnek", **Çoğalt** ve **Sil** düğmeleri.

**Hizala** (sahnedeki bir örnek seçiliyse): 8 düğme — sola, yatay ortaya, sağa, üste, dikey ortaya,
alta hizala, yatay ve dikey eşit dağıt. Başlıkta kaç nesne seçili olduğu yazar ("sahneye göre" yazıyorsa
tek nesne seçilidir ve sahnenin kenarlarına göre hizalanır). Ayrıntı: Düzen → Hizala.

**Dönüşüm** (yalnızca sahnedeki bir örnek seçiliyse): Konum X/Y, Açı, Ölçek X/Y, Katman.
Bunlar yalnızca o örneği etkiler. Altındaki kartlar türün bütün örneklerini etkiler.

**Etiketler:** virgülle ayrılmış adlar (ör. `engel, tehlike`).

**Görünüm:** Şekil (daire, kare, üçgen, elmas, yıldız, kuş, yarasa), Renk, Boyut G/Y, Saydamlık,
"Kendi çizimini yap" <kbd>Aşama 5</kbd>.

**Fizik:**
| Ayar | Anlamı |
|---|---|
| Yerçekimi | Aşağı doğru çekiş. 0 = havada asılı kalır. Kuş için ~1800 |
| Başlangıç hızı X/Y | Oyun başlarken sahip olduğu hız (sağa +X, aşağı +Y) |
| En yüksek hız | Nesnenin ulaşabileceği en yüksek hız. 0 = sınırsız |
| Sürtünme (0–1) | Her 0,1 saniyede yatay hızın bu oranı kaybolur (0,2 → yaklaşık 1 saniyede durur) |

**Çarpışma alanı:**
| Ayar | Anlamı |
|---|---|
| Biçim | Daire ya da Kutu |
| Ölçek | Alanı görünüme göre küçültür/büyütür (0,8 = biraz bağışlayıcı) |
| Katı — İçinden geçilemez | İşaretliyse fizikli nesneler içinden geçemez, üstünde durur |

İpucu: Görünüm menüsünden "Çarpışma alanlarını göster"i açarak alanları görebilirsin.

**Işık kaynağı:** Yarıçap, Güç, Renk (ayarlanabiliyor; karanlık efekti <kbd>Aşama 3</kbd>).

**Davranışlar:** eklenen her davranış bir kutu olarak görünür; ayarları altındadır, 🗑 kaldırır.
**+ Davranış ekle…** listesinden yenisi eklenir. Ayrıntı için bir sonraki bölüm.

**+ Bileşen ekle…:** türde olmayan bileşenleri ekler. Parçacık yayıcı <kbd>Aşama 3</kbd>,
Ses kaynağı <kbd>Aşama 4</kbd>, Animasyon <kbd>Aşama 5</kbd>.

## 9. Hazır davranışlar

![Davranış ayarları](kilavuz/davranislar.png)

| Davranış | Ayarlar | Ne yapar |
|---|---|---|
| **Tuşla zıpla / uç** | Tuş (Boşluk, Yukarı/Aşağı/Sol/Sağ ok, W, A, S, D, Enter, Fare tıklaması), Güç | Tuşa her basışta nesneyi yukarı fırlatır. Basılı tutmak tekrar zıplatmaz. Fizik bileşeniyle kullan. |
| **Sabit hızla kay** | Hız, Yön (sola/sağa/yukarı/aşağı) | Nesneyi saniyede "Hız" piksel kaydırır (borular, engeller). |
| **Ekrandan çıkınca yok ol** | Kenar payı | Nesne sahnenin tamamen dışına çıkınca silinir. Sahnenin dışında doğan nesne önce içeri girmelidir. |
| Rastgele üretici | — | <kbd>Aşama 2</kbd> |
| Aşağı yukarı süzül | — | <kbd>Aşama 3</kbd> |
| Platform karakteri, Yukarıdan bakış hareketi | — | <kbd>Aşama 5</kbd> |

## 10. Alt panel: Varlıklar, Değişkenler, Konsol, Sürümler

- **Varlıklar:** projedeki çizimler, resimler, sesler. "İçe aktar", "Yeni çizim" <kbd>Aşama 5</kbd>, "Ses üret" <kbd>Aşama 4</kbd>.
- **Değişkenler:** tablo (Ad, Tür: Sayı/Metin/Doğru-Yanlış, Başlangıç değeri, Kalıcı). Başlıktaki
  **+** yeni değişken ekler. "Kalıcı" işaretliyse oyun kapanınca da saklanır (rekor gibi; <kbd>Aşama 2</kbd>).
- **Konsol:** aracın mesajları (proje açıldı, oyun başladı, hatalar). Renkler: normal / uyarı / hata.
- **Sürümler:** not kutusu + **Sürüm kaydet**. Listede her sürümün tarihi ve notu, yanında
  **Geri yükle** düğmesi (yanlışlıkla basılmasın diye "Emin misin? Tekrar tıkla" der, ikinci tıklamada
  geri yükler). Geri yüklemeden önce mevcut hal otomatik olarak yedeklenir.

## 11. Durum çubuğu

Soldan: durum noktası ve yazısı (gri **Düzenleme**, yeşil **Oynuyor**, sarı **Duraklatıldı**),
sahne adı · nesne sayısı · tür sayısı. Sağda: imlecin sahnedeki konumu (x, y), yakınlaştırma yüzdesi, FPS (saniyedeki kare).

## 12. Pencereler

- **Yeni proje:** Proje adı, "Boş proje" ya da "Şablondan başla: Örnek: Kanat Çırp", Oluştur/Vazgeç.
  Ad boşsa ya da aynı adda proje varsa uyarır.
- **Proje ayarları:** proje adı, oyun ekranı boyutu, başlangıç sahnesi.
- **Ayarlar:** Izgara boyutu (8–64 piksel), Izgara göster, Çarpışma alanları göster, Mıknatıs,
  Otomatik kayıt, Arayüz ölçeği (%90–%125), Tema (koyu; açık tema yakında).
- **Komut paleti (Ctrl+K):** ![Komut paleti](kilavuz/komut_paleti.png) Yaz → ok tuşlarıyla seç → Enter.
- **Klavye kısayolları (F1)** ve **Hakkında**.
- Pencereler Esc ile kapanır.

## 13. Oyunu oynatmak

![Oynarken çarpışma alanları](kilavuz/oynatma_carpisma.png)

1. ▶ düğmesine ya da **F5**'e bas. Üstte yeşil şerit ve "Oynuyor · Boşluk" gibi tuş ipucu çıkar.
2. Oyun, davranışlarda seçtiğin tuşlarla ya da fare tıklamasıyla oynanır.
3. **F6** duraklatır, **Shift+F5** durdurur. Oynarken olan hiçbir şey projeni değiştirmez;
   durdurunca her şey eski yerine döner.
4. Şimdilik çalışanlar: yerçekimi, hız, sürtünme, katı nesneler, üç hazır davranış.
   Skor, oyun bitti gibi kurallar <kbd>Aşama 2</kbd>.

## 14. Klavye kısayolları

| Kısayol | İş | Kısayol | İş |
|---|---|---|---|
| Ctrl+N | Yeni proje | F5 | Oynat |
| Ctrl+Shift+O | Oyun içeriğini aç | | |
| Ctrl+O | Proje aç | F6 | Duraklat / devam |
| Ctrl+S | Kaydet | Shift+F5 | Durdur |
| Ctrl+Shift+S | Sürüm kaydet | Ctrl+K | Komut paleti |
| Ctrl+Z | Geri al | Ctrl+Y / Ctrl+Shift+Z | Yinele |
| Ctrl+A | Sahnedeki her şeyi seç | Esc | Seçimi kaldır |
| Oklar / Shift+oklar | Seçileni 1 / 10 px kaydır | Shift+tık | Seçime ekle / çıkar |
| Alt+A / Alt+H / Alt+D | Sola / yatay orta / sağa hizala | Alt+W / Alt+V / Alt+S | Üste / dikey orta / alta hizala |
| Ctrl+D | Çoğalt | F1 | Kısayollar |
| Delete | Sil | Ctrl+, | Ayarlar |
| Ctrl+Shift+N | Yeni nesne türü | Ctrl+B / Ctrl+Alt+B / Ctrl+J | Sol / sağ / alt panel |
| V W E R H | Seç, Taşı, Döndür, Ölçekle, Kaydır | Ctrl+' | Izgara |
| Shift+M | Mıknatıs | Ctrl+Shift+C | Çarpışma alanları |
| Ctrl++ / Ctrl+- / Ctrl+0 | Yakınlaştır / uzaklaştır / sığdır | Ctrl+1/2/3 | Sahne / Olaylar / Arayüz |
| Boşluk + sürükle | Sahneyi kaydır | Fare tekerleği | Yakınlaştır |
| Boş alanda sürükle | Kutu ile seç | Shift (köşe / döndürme tutamacında) | Oranı koru / 15° adım |

## 15. Adım adım: ilk oyununu kur

Şu an yapılabilen en basit oyun: zıplayan bir top ve kayan engeller.
1. **Ctrl+N** → ad yaz ("Top") → Boş proje → Oluştur.
2. Soldaki **+** ile yeni nesne türü oluştur, sağda adını "Top" yap; Şekil: Daire.
3. **+ Bileşen ekle → Fizik** (Yerçekimi 1500). **+ Bileşen ekle → Çarpışma alanı** (Biçim: Daire).
4. **+ Bileşen ekle → Davranışlar**, sonra **+ Davranış ekle → Tuşla zıpla / uç** (Tuş: Boşluk, Güç: 500).
5. Yeni bir tür daha: "Zemin", Boyut G 960 / Y 60, Çarpışma alanı (Kutu, **Katı** işaretli).
6. Yeni bir tür daha: "Engel", Çarpışma alanı (Kutu, Katı), Davranışlar: **Sabit hızla kay** + **Ekrandan çıkınca yok ol**.
7. Nesneleri soldan sahneye sürükle: Top sola, Zemin alta, birkaç Engel sağa.
8. **F5** ile oyna, Boşluk ile zıpla. Beğendiğin hali **Ctrl+Shift+S** ile sürüm olarak kaydet.

## 16. Oyun içeriği (3D hikâye oyunu)

Oyun Atölyesi, 3D hikâye oyununun (`hikaye_oyun`) **içerik dosyalarını** kod yazmadan düzenler.
Oyun bu dosyaları her açılışta okur; yani burada değiştirip **kaydedince**, oyunu yeniden başlatman yeter
(Unreal'de derleme gerekmez).

> **Her kutunun ne işe yaradığı** ayrı bir belgede: **ALAN_REHBERI.md** (alan alan açıklama, birim ve örnekler).
> Araçta da her kutunun altında aynı kısa açıklama yazar.

**Nasıl açılır:** Başlangıç ekranında **Oyun içeriğini aç** (ya da Oyun menüsü → Oyun içeriğini aç…, **Ctrl+Shift+O**).
İlk seferde bir klasör seçme penceresi açılır: oyunun ana klasörünü seç (GitHub Desktop'un indirdiği
`hikaye_oyun` klasörü; içinde `icerik` klasörü olan). Seçim hatırlanır.

![Oyun içeriği: karakterler](kilavuz/oyun_karakterler.png)

**Ekranın bölümleri**
| Yer | Ne var |
|---|---|
| Üst çubuk | Geri al / Yinele, **Kaydet (n)** (n = kaydedilmemiş dosya sayısı), **Değişiklikleri at**, **Klasörü değiştir**, **Başlangıç** |
| Sol | **İçerik dosyaları**: Karakterler, Haritalar, Diyaloglar, Genel (Arayüz), Strateji, Yerleşim, Diğer. Sarı nokta = kaydedilmemiş değişiklik var |
| Orta | Seçili dosyanın düzenleyicisi |
| Alt | Oyun klasörü ve açık dosya |

**Karakterler → Oyuncu sekmesi.** Kartlar halinde bütün oyuncu ayarları (başlığa tıklayınca açılır/kapanır):
- **Beden ve animasyon:** MetaHuman bedeninin, Animation Blueprint'in ve hareket karışımının Unreal yolları (`/Game/...`), hız çarpanı.
- **Kontrol biçimi:** *Kameraya göre yürü* anahtarı (açık = W/A/S/D kameranın baktığı yöne göre yürütür, karakter gittiği yöne döner;
  kapalı = eski biçim, A/D karakteri döndürür) ve serbest dönüş hızı / çevikliği / ivmesi.
- **Can ve dayanıklılık:** can, dayanıklılık, yenilenmeler, tükenme eşiği, koşu/kaçınma/yumruk/tekme/zıplama bedelleri, darbelerde can kaybı, gard, bayılma süresi.
- **Hareket**, **Kaçınma**, **Kamera**, **Animasyon geçişi**, **Dövüş**, **Doğallık**, **Etkileşim anları** (0–1 arası; kaydırıcı da var),
  **Çanta** (göster, konum, boyut, renk), **Animasyonlar** (her hareketin Unreal yolu; oturma, itme, darbe alma, yere düşme, yerden kalkma dahil),
  **Animasyon yuvaları**. Dövüş kartında yumruğun ve tekmenin değdiği an (0–1), yumruk/tekme mesafeleri ve "en uzak an"lar da var.
- **Bankta oturma:** otur-kalk animasyonunun oturuş/kalkış saniyeleri, banka yürüme hızı, otururken sırayla oynayan **bekleme
  hareketleri** (Unreal yolu listesi: **Yol ekle** ile eklenir, çöp kutusuyla kaldırılır), otururken konuşma ve oturuş yerinin cm ayarları.
- **Kamera** kartında omuz kamerası (sağa/yukarı kaydırma), koşarken geride kalma ve görüş genişlemesi; **Etkileşim anları** kartında
  sandık açma ve yerden alma anları, animasyonun yalnız bir bölümünü oynatmak için başlangıç/bitiş saniyeleri.
- Oyun dosyasındaki açıklama notları (ör. "Bankta oturma (Park Life)…") kartın üstünde soluk yazıyla **Oyunun notu** olarak görünür.
- Her sayının yanında birimi yazar (cm/sn, °, sn…). Kutuyu **boş bırakırsan** oyun kendi varsayılanını kullanır.
  Virgül de nokta da olur. Kutudayken **↑/↓** tuşları değeri bir adım artırıp azaltır (Shift ile 10 adım).
- Oyuna sonradan eklenen ve henüz açıklaması yazılmamış bir ayar da ilgili kartta **yeni** rozetiyle görünür ve düzenlenebilir.
- Yanlış yazılmış bir Unreal yolu (ör. `/Game/` ile başlamıyor) kutunun altında sarı uyarıyla gösterilir.

**Karakterler → Kişiler (beden ve can) sekmesi.** En üstteki **Kişilerin canı (ortak)** kartı bütün kişilerin can ayarlarıdır (can, hafif/güçlü darbede kayıp, gardda kayıp oranı, yenilenme, kalkınca can oranı); haritada bir kişiye özel değer yazılırsa onunki geçerli olur. Altında Haritalardaki her kişinin (npc) MetaHuman bedeni:
kimlik, beden yolu, isteğe bağlı Animation Blueprint. Kartın sağ üstündeki çöp kutusu kişiyi siler.
Altta, haritada olup bedeni seçilmemiş kişiler için hazır **+ ekle** düğmeleri çıkar. Kimlik yalnız küçük harf, rakam ve `_` olabilir;
haritada olmayan bir kimlik yazarsan üstteki **Dikkat** kutusu uyarır.

**Harita → Kişiler sekmesi** (harita açılınca ilk bu sekme gelir). Haritada dolaşan kişiler (npc) ve kalabalık.

![Oyun içeriği: haritadaki kişiler](kilavuz/oyun_harita_kisiler.png)

- Üstteki **kroki**de her kişinin dolaşma alanı mor kesikli bir dairedir. **Daireyi sürükleyerek** alanı taşırsın (tuttuğun yerden kayar).
  Bir kişiyi seçince (daireye ya da kartına tıkla) daire maviye döner ve **kenarında beyaz bir nokta** çıkar: onu çekerek alanı büyütüp küçültürsün.
  Krokide boş bir yere tıklamak seçimi bırakır. Kroki **yolda yürür** kişilerin yaya şeridini de mor düz çizgi olarak gösterir;
  seçiliyken şeridin **iki ucundaki beyaz noktaları** çekerek şeridi uzatır, kısaltır ya da yana kaydırırsın.
- Her kişinin kartı:
  - **Kimlik, Ad.** Kimliği değiştirirsen haritadaki görev adımları ("… ile konuş") ve Karakterler → Kişiler (beden ve can)'daki kaydı da yeni kimliğe geçer.
  - **Davranış:** *Dolaşır* (varsayılan), *Yerinde bekler*, *Oturur* (alanın ortasına en yakın boş banka oturur), *Yolda yürür* (yaya şeridinde ileri geri). Altında kısa açıklaması yazar.
  - **Yer ve hareket:** alanın ortası (X: yolun sağı/solu, Z: yol boyunca; metre), yarıçap, **yürüme hızı** (m/sn; oyun 0–3 arasına kırpar),
    **durma mesafesi** (oyuncu bu kadar yaklaşınca kişi durup ona döner). *Yolda yürür* seçiliyse **Yaya şeridi** (yan, baş, son; metre) çıkar;
    **Varsayılana dön** şeridi siler (oyun alanın ortasından ±20 m'lik şerit kullanır).
  - **Bakış yönü** (beklerken baktığı yön, °) ve varsa **Grup** (ör. köy).
  - **Günlük program:** saat saat ne yapacağı. Her satır bir durak: **Saat** (0–24; 7.5 = 07:30), **iş** (*Dolaşır / Bekler / Oturur*),
    **yer** (X, Z; metre) ve dolaşırken yarıçap (r) ya da beklerken bakış yönü (°). **+ Durak ekle** son durağın 2 saat sonrasını ekler;
    **Saate göre sırala** satırları sıraya koyar; çöp kutusu durağı siler. Program varsa kişinin davranışını saate göre program belirler.
    Kişi seçiliyken krokide durakları turuncu kareler (üstünde saati) ve aralarındaki kesikli yol olarak görürsün; **bir durağı
    sürükleyerek** yerini değiştirebilirsin.
  - **Konuşma ve sözler:** **Konuşma** (diyalog dosyası seçilir; "konuşmaz" seçilirse yalnız dolaşır), **Selamlaşma** (tokalaşır / el sallar / selamlaşmaz),
    **Yanından geçerken** söylediği kısa sözler (**+ Söz ekle**, satırın yanındaki çöp kutusu siler).
  - **Çarpışma ve saldırı:** **Saldırıya uğrayınca** tavrı (*Karışık* varsayılan, *Kaçar*, *Savunur*, *Karşılık verir*) ve
    **Çarpınca / İtilince / Vurulunca** söylediği sözler.
  - **Bu kişinin canı:** can, darbelerde kayıp, gard oranı, yenilenme… Boş kutular **Karakterler → Kişiler** sekmesindeki ortak
    değerleri kullanır (kutuda soluk olarak görünür); bir değer yazarsan yalnız bu kişi için geçerli olur.
  - **Görünüş:** **Beden (MetaHuman)** yolu. Boş bırakırsan Karakterler → Kişiler (beden ve can)'daki beden, o da yoksa oyuncunun bedeni kullanılır.
    Eski Godot görünümü (cinsiyet, yaş, boy, kıyafet) yalnız özet olarak gösterilir, burada değiştirilmez.
  - Kartın sağ üstünde **Çoğalt** (kopyayı biraz ileriye koyar) ve **Sil**; en altta **+ Kişi ekle**.
- **Kalabalık** kartı: Unreal'de otomatik üretilmiş MetaHuman'lardan (klasördeki, adı belli bir önekle başlayanlar) yolda dolaşan kişiler:
  kişi sayısı, görünen ad, MetaHuman klasörü, ad öneki, dolaşma yarıçapı, konuşma ve yanından geçerken söyledikleri.
  Haritada kalabalık yoksa **Kalabalık ekle** düğmesi çıkar; çöp kutusu kalabalığı kaldırır.
- Sorunlar (iki kez kullanılan kimlik, 3 m/sn'den hızlı kişi, bulunamayan konuşma dosyası, yanlış Unreal yolu, ters yaya şeridi) üstteki **Dikkat** kutusunda listelenir.

**Harita → Mekânlar sekmesi.** Kapılar ve iç mekânlar, meşaleler ve özel alanlar.

![Oyun içeriği: mekânlar](kilavuz/oyun_mekanlar.png)

- Krokide kapılar turkuaz dikdörtgen, meşaleler sarı nokta, iç mekânlar mavi ev, zeminler kahverengi, görünmez duvarlar kırmızı kesikli,
  ot serpilmeyen alanlar yeşil kesikli. **Hepsi sürüklenerek taşınır**; listede bir satıra tıklayınca krokide seçilir (ve tersi).
- **Kapılar ve geçişler:** her satır bir kapı: kimlik, oyunda görünen yazı ("[F] Gir: Han"), **kapının yeri** (X, Y, Z) → **gidilen yer** (X, Y, Z)
  ve varınca bakılan yön (°). ⇄ düğmesi kapının **dönüş kapısına** (gidilen yerdeki kapıya) atlar. **Kapı çifti ekle** bir giriş ve bir
  dönüş kapısını birlikte ekler (iç mekân uzakta varsayılır; yerlerini sonra düzelt). Dönüş kapısı olmayan giriş **Dikkat** kutusunda uyarılır.
- **İç mekânlar:** Unreal'de hazır bir sahne (seviye) bu konuma yüklenir: kimlik, ad, seviyenin yolu, konum, açı; istersen **silme kutusu**
  (kutunun dışındaki her şey silinir).
- **Meşaleler:** üstte bütün meşalelerin **ışık gücü** ve **erimi**; her satırda tür (**Direk** yere dikili / **Duvar** duvara asılı), yer (X, Z),
  yükseklik ve yön. **+ Meşale ekle**.
- **Zeminler** (kaldırım, meydan: merkez, en, boy, yükseklik, renk, malzeme, karo boyu), **Görünmez duvarlar** ve **Ot serpilmeyen alanlar**
  (merkez, en, boy). Her bölümün başlığına tıklayınca bölüm kapanır/açılır.

**Krokide gezinme:** Sağ üstteki düğmeler: **+ / −** yakınlaştırır ve uzaklaştırır, **yakın görünüm** (çerçeve simgesi) haritanın
kalabalık bölgesine döner, **hepsini sığdır** (çapraz oklar) her şeyi gösterir. Farenin **tekerleği** imlecin olduğu yere yakınlaştırır;
**boş bir yeri sürükleyerek** krokiyi kaydırırsın. Büyük haritalarda (ör. Köy meydanı) kroki önce kalabalık bölgeyi gösterir; uzaktaki
kişileri görmek için “hepsini sığdır”a bas.

**Harita → Eşyalar sekmesi.** Yerdeki alınabilir eşyalar (oyunda yaklaşınca “[F] Al”).

![Oyun içeriği: eşyalar ve kroki](kilavuz/oyun_esyalar.png)

- Üstte haritanın **krokisi** (üstten görünüş, yol soldan sağa ilerler): yeşil üçgen başlangıç, yeşil çizgi bitiş,
  sarı çizgiler kapılar, mor kesikli daireler kişilerin dolaşma alanı, turuncu dikdörtgenler sandıklar, gri noktalar dekor, renkli daireler eşyalar.
  **Bir eşyayı sürükleyerek yerini değiştirebilirsin**; tıklayınca kartı seçilir.
- Her eşyanın kartı: kimlik, ad, konum (metre), açı, renk, mesaj (alınca ekranda yazan), **puanlar** (ölçek seç + sayı; **+ Puan ekle**),
  **Elde duruşu** (isteğe bağlı: eşyanın sağ eldeki konumu/açısı; **Varsayılana dön** ile kaldırılır).
- Kartın sağ üstünde **Çoğalt** ve **Sil**; en altta **+ Eşya ekle** (yolun kenarına yeni bir eşya koyar).

**Harita → Sandıklar sekmesi.** Açılabilir sandıklar (oyunda “[F] Aç”; açılınca içindeki eşya çantaya girer).
- Kroki bu sekmede sandıkları (turuncu dikdörtgen) öne çıkarır: **bir sandığı sürükleyerek** yerini değiştirirsin, tıklayınca kartı seçilir.
- Kart: kimlik, ad, konum, açı; **İçindeki eşya** (adı, çantadaki açıklaması, açınca çıkan mesaj, **puanlar**);
  **Unreal'de görünüş** (isteğe bağlı: gövde ve kapak modeli, ön yön düzeltmesi, kapak menteşesi, kapak ekseni yana/öne-arkaya, kapağın açılma açısı;
  boş bırakılırsa oyunun hazır sandığı kullanılır).
- Sandığın kimliğini değiştirirsen o sandığı hedef alan görev adımları da yeni kimliğe geçer. Çoğalt, Sil ve **+ Sandık ekle** düğmeleri var.

**Harita → Görevler sekmesi.** Görevler ve adımları (oyunun görev biçimi sürüm 2).
- Her görevde **Başlangıç** (oyun başında ya da bir kişi konuşmada verince), **Sıralı** (adımlar sırayla), **Ödül** (altın ve eşya kataloğundan eşyalar).
- Adım türleri: **Biriyle konuş**, **Birine eşya ver** (iki seçim: kime ve ne), **Çantada eşya biriktir**, **Birini yen**, **Bir konuşmayı yap**,
  **Yerden eşya al**, **Sandık aç**, **Kapı seç**, **Yolun sonuna var**. Her adımın **adet** kutusu var (ör. 3 odun). Türün üstüne gelince ne zaman
  tamamlandığı yazar. Ayrıntı: ALAN_REHBERI.md, bölüm 5.
- Bir kişinin ya da eşyanın kimliği değişince görev adımları (verme adımının iki parçası dahil) yeni kimliği izler.

![Oyun içeriği: görevler](kilavuz/oyun_gorevler.png)

- Her görevin kimliği, adı ve açıklaması var. **Adımlar** satır satır: oyuncunun gördüğü yazı, **tür** ve **hedef**.
  Türler: *Biriyle konuş*, *Eşya al*, *Sandık aç*, *Kapı seç*, *Yolun sonuna var*. Hedef listesi haritadan gelir (o haritadaki kişiler, eşyalar,
  sandıklar, kapılar); **(herhangi biri)** seçilirse o türden herhangi biri yeter. “Yolun sonu”nun hedefi olmaz.
- Satırın sağındaki **↑ / ↓** adımın sırasını değiştirir, çöp kutusu siler; altta **+ Adım ekle**. Kartın sağ üstünde görevi silme, en altta **+ Görev ekle**.
- Yazısı boş adım, haritada bulunamayan hedef ya da bilinmeyen tür üstteki **Dikkat** kutusunda gösterilir.
- Görevlerin içeriği (hangi görev, ne anlatır) senin kararın; araç yalnızca düzenlemeyi kolaylaştırır.

**Kroki hakkında:** Krokinin boyutu haritadaki şeylere (yol, dekor, kişiler, eşyalar, sandıklar, kapılar) göre ayarlanır. Bitiş çizgisi
çok uzaktaysa (ör. Köy meydanında 500 m ileride) kroki onu göstermek için küçülmez; yolun altında “bitiş … m ileride →” yazar.

**Harita → Harita ayarları sekmesi.** Genel (ad, tema, not), **Unreal seviyesi** (zemin ve yollar Unreal'deki elle kurulmuş seviyedeyse anahtar açık; seviyenin yolu), **Gün ve gece** (başlangıç saati, bir oyun gününün gerçek dakika olarak süresi, öğlen güneşin yüksekliği ve yönü, ay ışığı, gece pozlaması ve gece gök ışığı), **Pozlama ve ışık gölgeleri** (gölge ve parlak kontrastı, lamba ışıklarının gölgesi), **Unreal: dekor, zemin ve yol yüzeyi** (model açı düzeltmesi,
zemin/yol malzeme klasörleri ve karo boyları), Yol (uzunluk, genişlik, renkler, orta şerit), Işık ve gökyüzü, Başlangıç ve bitiş.

**Genel → Arayüz (menü ve ekran)** (`arayuz.json`). Oyunun menülerinin ve ekran yazılarının görünüşü:
- **Renkler:** yazı, vurgu, panel, soluk yazı, olumlu, menü şeridi, karartma, pasif. Kutu boşsa oyunun kendi rengi kullanılır
  ("oyunun varsayılanı" yazar). Renk kutusuna tıklayıp seçebilir ya da `#rrggbb` yazabilirsin; renk verilince yanında **saydamlık
  kaydırıcısı** çıkar (sağ = tam opak; `#rrggbbaa` olarak kaydedilir). **Varsayılana dön** rengi boşaltır. Geçersiz yazı kabul edilmez.
- **Yazı tipleri, logo ve müzik:** büyük ve orta yazı tipinin, logonun ve menü müziğinin Unreal yolları.
- **Ana menü sahnesi:** arkadaki karakterin ışığa göre duruş açısı ve dolgu ışığının gücü.
- **Yapımcılar ekranı:** bölümler (başlık + satırlar). Her satır iki sütun: solda iş ya da eser, sağda kişi ya da kaynak. Oklarla
  sıralanır, çöp kutusuyla silinir; **Satır ekle**, **Bölüm ekle**.

**Strateji, Yerleşim ve diğer dosyalar (genel form).** Özel ekranı olmayan her dosya (strateji kuralları, isimler, kültürler, olaylar,
hazır haritaların senaryoları, yerleşim kuralları, halk, beceriler, eşya kataloğu…) alanlarının türüne göre form olarak açılır:
sayılar kutu, evet/hayır anahtar, renkler renk seçici, `[en az, en çok]` iki kutu, ad listeleri satır listesi, nesne listeleri (ör. arazi türleri,
konsey koltukları) sıralanabilir kartlar (oklar, **çoğalt**, **sil**, **Ekle** = son öğenin kopyası). İç içe bölümler başlığa tıklayınca açılır.
Oyunun kendi açıklama notları soluk eğik yazıyla görünür. Üstte **arama** kutusu (alan adı ya da yazı içinde arar) ve **Ham JSON** görünümü.
Harita ızgaraları ve ölçülmüş ekipman gibi araçlarla üretilen büyük veri dosyaları listede gizlidir (altta sayısı yazar).
**Diyaloglar** kendi düzenleyicisinde açılır (v0.23; aşağıda "Diyaloglar: konuşma ağacı").

**Strateji → Harita: <ad>** (hazır haritanın `senaryo.json`'u) kendi ekranında açılır:
- Üstte haritanın adı ve açıklaması; altında **Ülke / Kültür / Din** düğmeleri (harita o kipe göre boyanır) ve **Boya** listesi.
- **Harita:** illerin sınırları ve renkleri; başkentler küçük noktadır. Bir ile tıklamak onu seçer. **Boya**da bir ülke (kültür, din) seçiliyse
  tıkladığın her il o ülkeye (kültüre, dine) geçer. Haritanın altındaki renkli etiketler o kipteki ülkeler/kültürler/dinler ve il sayılarıdır;
  birine tıklamak onu boya yapar.
- Sağda **il kartı**: ad, ülke, kültür, din, başkent (açınca ülkenin eski başkenti kapanır), nüfus çarpanı, kaynaklar, ana ürün.
- **Ülkeler:** renk, ad, kimlik (değişince illeri ve tarihî olaylar da güncellenir), kültür, din, il sayısı; illeri olan ülke silinemez.
  **Ülke ekle** yeni ülkeyi boya olarak seçer: haritada illerine tıkla.
- **Bütün alanlar … genel form**: ticaret yolları, tarihî olaylar, zorluk gibi diğer alanlar.
- Haritanın şekli üreticiden gelen `harita.json`'dadır; Atölye onu yalnız okur.

**Strateji → Kurallar** iki sekmeyle açılır: **Yenilik ağacı** ve **Bütün alanlar** (genel form).
- Yenilik ağacında her **çağ** bir sütundur (üstteki kutu çağın adı; **Çağ ekle** yeni sütun). Kartlarda yeniliğin adı, araştırma puanı,
  gerekli sayısı ve etkileri (yeşil). Bir karta tıklayınca gerektirdikleri mavi, onu gerektirenler sarı çerçeveli olur.
- Altta seçili yenilik: kimlik (değişince gereklilikler güncellenir), ad, açıklama, çağ, maliyet, **gerekli** (aynı ya da önceki çağlardan;
  onu gerektirenler listede çıkmaz ki döngü olmasın) ve **etkiler** (vergi, asker gücü, ticaret, erzak…; "+ etki ekle"). Çöp kutusu siler ve
  onu gerektirenlerin listesinden de çıkarır. Sorunlar (aynı kimlik, sonraki çağdan gereklilik, döngü, bilinmeyen etki) üstte kırmızı uyarıdır.

**Strateji → Olaylar** (`strateji/olaylar.json`) kendi düzenleyicisinde açılır:
- Üstte **Cevap süresi** (oyuncu bu kadar ayda seçmezse ilk seçenek uygulanır) ve sorun varsa sarı **Dikkat** kutusu (bir uyarıya tıklamak o olayı seçer).
- Solda olay listesi (başlık, aylık olasılık ya da "yolda", roller, seçenek sayısı; sorunlu olay sarı çizgili) ve **Olay ekle**.
- Sağda seçili olay: oklarla sırala, **çoğalt**, **sil**; kimlik, başlık, metin (yer tutucular altta: `{ad}`, `{hukumdar}`, `{ulke}`, `{bolge}`, `{es}`),
  aylık olasılık, bekleme (yıl), "bir kez".
- **Koşullar** (hepsi isteğe bağlı): roller, yaş, özelliği olsun / olmasın, nitelik en az, altın en az, sadakat en çok, savaşta / evli / yolda
  (Evet · Hayır · Fark etmez), meslek, afet. Özellik, afet ve meslek kutuları oyunun kendi listelerinden (kurallar.json, meslekler.json) seçilir;
  seçilenler küçük etiket olur, × ile kalkar.
- **Seçenekler:** ilki **varsayılan** rozetlidir. Her seçeneğin altında **sonuçlar**: tür (altın, nitelik, özellik ekle/sil, sadakat, memnuniyet,
  ilişki, şan, yara, meslek deneyimi, afeti kısalt, 3D sahneye in…), gerekiyorsa hedef (açılır liste), değer ve olasılık (boş = her zaman).

**Kaydetme ve güvenlik**
- Hiçbir şey kendiliğinden kaydedilmez: **Kaydet** (Ctrl+S) değişen bütün dosyaları birden yazar.
- Her kayıttan önce dosyanın eski hâli `Belgeler\OyunAtolyesi\icerik_yedekleri\<tarih>\` altına kopyalanır.
- Dosyadaki düzenleyicide görünmeyen alanlara (ör. dekor listesi) dokunulmaz; girinti ve sıra korunur.
- **Ctrl+Z / Ctrl+Y** bu ekranda da çalışır (krokide bir sürükleme tek adım). **Değişiklikleri at** son kayda döner.
- Kaydetmeden **Başlangıç**'a basarsan düğme "Kaydetmeden çık?" olur; ikinci basışta çıkar.
- Kaydettikten sonra değişiklikler oyun klasöründedir; GitHub Desktop'ta görünür, oradan commit edebilirsin.

### Varlıklar: 3B modeller (v0.28)

**Oyun içeriği → (sol listenin altında) Varlıklar → 3B modeller**. Oyun klasöründeki `varliklar/` altında bulunan bütün 3B modelleri (glTF / GLB) gösterir;
modellere dokunmaz, yalnız görüntüler.

- **Sol liste:** modeller klasörlerine göre gruplu (modeller, insanlar_mh/erkek…), yanlarında dosya boyutu; üstte **Model ara** kutusu.
- **Sahne:** seçilen model ortada. Fareyle **sürükle** = döndür, **tekerlek** = yaklaş/uzaklaş, **sağ tuş** ile sürükle = kaydır. **Ortala** kamerayı
  modele yeniden yerleştirir. Zemindeki ızgaranın her karesi 1 metre (çok büyük modelde ızgara büyür).
- **Bilgi satırı:** boyut (en × boy × derinlik, metre), üçgen sayısı, malzeme sayısı, dosya boyutu. Modelin dokularından ya da `.bin` dosyasından biri
  bulunamazsa kırmızı "Okunamayan dosyalar" yazar.
- Eski bir Atölye paketiyle açarsan "modelleri okuyamıyor" uyarısı çıkar: `exe_yap.bat` ile yeniden paketle.

### Genel (ölçekler): puan önizleme (v0.27)

**Oyun içeriği → Diğer → Genel (ölçekler)** iki sekmeyle açılır: **Puan önizleme** ve **Bütün alanlar** (ölçeklerin adı, açıklaması ve oyunun diğer genel ayarları).

- Puan önizleme, oyundaki **bütün seçimlerin** (konuşma cevapları, karakter oluşturma soruları ve görünüm seçenekleri, haritadaki kapılar, eşyalar, sandıklar)
  hangi ölçeğe ne kadar puan verdiğini tek tabloda gösterir. Üstte kaç seçimin puan verdiği, kaçının puansız olduğu yazar.
- **Ölçek kartları:** her ölçeğin adı, kimliği, kaç seçimin ona puan verdiği ve toplam artı / eksi puan. Karta tıklayınca tablo yalnız o ölçeğe puan veren
  seçimleri gösterir (bir daha tıkla: hepsi). oyun.json'da tanımlı olmayan bir ölçeğe puan veriliyorsa kırmızı kenarlı "tanımsız" kart çıkar.
- **Süzgeçler:** dosya türü (konuşmalar / karakter oluşturma ve bedenler / haritalar / diğer), arama kutusu, **Puansız seçimleri de göster**.
- **Tablo:** dosya, seçim (ör. "selam › Bilmiyorum, …", "Soru › Cevap", "Kıyafet › Üst › Gömlek") ve her ölçeğin sütunu (artı yeşil, eksi kırmızı); altta toplam.
  Bir satıra tıklayınca o dosya açılır; puanı orada değiştirirsin.
- **Dikkat** kutusu: hiçbir seçimin puan vermediği ölçek, tanımsız ölçek kimliği.

### Karakter oluşturma (v0.24)

**Oyun içeriği → Diğer → Karakter oluşturma** üç sekmeyle açılır (seçtiğin sekme hatırlanır):

- **Sorular:** oyuncunun karakterini oluştururken cevapladığı kişilik soruları. Her soru kartında **Kimlik**, **Soru** yazısı ve **Cevaplar**
  (yazı, kimlik — kararlar bu adla kaydedilir —, **Puanlar**: ölçeklere eklenen puanlar). Oklarla sırala, çöp kutusuyla sil; **Cevap ekle**, **Soru ekle**.
  Üstteki **Dikkat** kutusu: boş soru, iki cevaptan az, puansız cevap, aynı kimlik. (Sorular ve puanlar psikolojiye dayalı olmalı; şimdikiler ÖRNEK.)
- **Görünüm seçenekleri:** ekrandaki sekmeler (Kimlik, Beden, Yüz…) üstte; yanlarında kaç ayar olduğu yazar, **+** yeni sekme açar. Sekme kartında
  **Ad**, **Kamera** (beden ya da yüz), sıra okları ve sil. Altında sekmenin **ayarları**: başlığa tıklayınca açılır.
  - Hepsinde: **Ad**, **Kimlik**, **Hedef** (görünümde değiştirdiği alan: `sac`, `yas_yil`, `ayarlar.kas`…), **Kimde görünür** (herkeste / yalnız erkek / yalnız kadın).
  - **Kaydırıcı:** **Gösterim** (yüzde: dosyada −1…1; yıl / cm / kg: doğrudan değer), **En az / En çok**, **Varsayılan**, **Sol uç / Sağ uç** yazıları.
  - **Seçim:** **Boş olabilir** ve **Seçenekler** (parça adı — boşsa "yok" —, ekrandaki adı, kimde görünür; sırala, kaldır, **Seçenek ekle**).
    Parça adı kutusu (v0.25) oyunun parça listesinden (`varliklar/insanlar_mh/bilgi.json`) o grubun parçalarını **açılır liste** olarak önerir
    (seçenek yalnız erkek/kadınsa o bedeninkileri); listede olmayan parça sarı uyarıyla gösterilir ve üstteki Dikkat kutusuna düşer.
    Oyun klasöründe parça listesi yoksa ad elle yazılır.
  - **Renk:** renk listesi (renk seçici; **Renk ekle**).
  - **+ ayar ekle** listesinden yeni kaydırıcı, seçim ya da renk. Uyarılar: hedefsiz ayar, aynı alanı değiştiren iki ayar, ters sınır, sınır dışı varsayılan,
    seçeneksiz seçim, geçersiz renk, aynı değer iki kez.
- **Bütün alanlar:** dosyanın tamamı genel formda (başlangıç görünümleri `temel_erkek` / `temel_kadin` dahil).

### Diyaloglar: konuşma ağacı (v0.23)

**Oyun içeriği → Diyaloglar → <konuşma>**. Kişinin konuşması bir ağaçtır: her **düğüm** kişinin bir sözü ve oyuncunun cevaplarıdır; her cevap başka bir
düğüme götürür ya da konuşmayı bitirir.

- Üst kart: **Kimlik** (görevlerde ve kişilerde bu adla anılır; değiştirilemez), **Başlangıç** düğümü ve **Koşullu başlangıçlar** (koşul türü:
  görev başlamadıysa / sürüyorsa / bittiyse / çantada eşya varsa + görev ya da eşya kimliği → düğüm; koşulu tutan ilk satırdan başlar).
- **Liste / Ağaç** (v0.26): düğümleri liste ya da **ağaç** olarak gösterir (seçim hatırlanır). Ağaçta her düğüm bir kutudur (adı, sözünün başı, cevap
  sayısı ve kaçının konuşmayı bitirdiği); her cevap bir oktur. Soldan sağa başlangıçtan uzaklaşır; hiçbir yerden gelinmeyen düğümler en sağdadır.
  Başlangıç yeşil, sorunlu düğüm kırmızı, seçili düğüm mavi çerçevelidir; seçili düğüme giren ve çıkan oklar mavi ve cevap numaralıdır. Geri dönen
  (döngü yapan) oklar kutuların altından kavisle çizilir. Kutuya tıklayınca düğüm altta düzenlenir; **Düğüm ekle** ağacın altında.
- **Sol liste:** düğümler. Her kartta düğümün adı, kişinin sözünün başı ve cevapların nereye gittiği (→ düğüm, ■ biter). Başlangıç rozetli;
  hiçbir yerden gelinmeyen düğüm soluk, sorunlu düğüm kırmızı kenarlı. **Düğüm ekle** en altta.
- **Düğüm kartı:** **Ad** (değişince ona giden cevaplar ve başlangıçlar da güncellenir), **Kişinin sözü**, **Söz çeşitleri** (biri rastgele söylenir;
  ilki sözün kendisi). Çöp kutusu düğümü siler (ona giden cevaplar konuşmayı bitirir).
- **Oyuncunun cevapları:** her cevapta yazı, sıra okları ve sil; **Sonra** (gideceği düğüm ya da "konuşma biter"; **Git** o düğüme geçer, gidecek yeri
  yoksa **Yeni düğüm** açıp bağlar), **Puanlar** (ölçeklere), **Koşul** (tutmazsa cevap görünmez) ve **+ ek alan**: Görev başlat, Eşya ver, Eşya al,
  Adet, Altın, Ödül (eski), Görev olayı, Değişken varsa, Alım-satım açar. **Cevap ekle** en altta.
- Yerleşim rollerinin konuşmaları (`diyaloglar/yerlesim/…`) ortak dosyanın düğümlerini de kullanır; bunlar **Sonra** listesinde "(ortak)" diye görünür.
- Üstteki **Dikkat** kutusu: başlangıç yok, olmayan düğüme giden cevap, hiçbir yerden gelinmeyen düğüm, boş söz, cevapsız düğüm, boş cevap.

### Strateji → 3B harita: kale krokisi (v0.22)

**Oyun içeriği → Strateji → 3B harita (kaleler)** iki sekmeyle açılır: **Kale krokisi** ve **Bütün alanlar** (ağaçlar, su, evler… genel form).

- Üstteki düğmeler dosyadaki kaleleri seçer: **Varsayılan (temasız)** ve kendi kalesi olan kültür temaları (Orman, Dağ…). Kalesi olmayan bir tema
  varsayılan kaleyi kullanır; **+ tema için kale** listesinden seçince o temaya varsayılan kalenin kopyası eklenir.
- **Kroki** kuşbakışıdır: bir kare yarım hücre (100 cm), aşağısı **güney** (oyunda kameraya bakan yön). Kule gibi yüksekliği verilen parçalar
  daire, tabanı verilenler kare, kapılar dikdörtgen çizilir (büyüklükleri yaklaşık). Sarı kesik daire kalenin **yarıçapı**: kentin evleri bunun dışında başlar.
- Parçayı **sürükle**: yeri 0,05 hücre adımla değişir (Ctrl+Z bir sürüklemeyi tek seferde geri alır). Parçaya **tıkla**: sağda parça kartı açılır —
  **Model** (Unreal yolu, /Game/… ), **Ölçü** (boy yüksekliğin mi tabanın mı ölçüsü), **Boy** (cm), **Konum** (doğu–batı, güney–kuzey; hücre),
  **Dönüş** (derece; kapı 0'da kuzey–güney, 90'da doğu–batı uzanır). Üstte **Çoğalt** ve **Sil**.
- Kale kartı: **Dönüş** (bütün kale; −1 her başkentte rastgele), **Yarıçap** (cm), **Bayrak yüksekliği** (cm), **Parça ekle**. Tek modelli eski
  biçimdeki kalede **Parçalara çevir** düğmesi çıkar.
- Krokinin altındaki **Dikkat** kutusu: parçasız kale, modeli boş ya da Unreal yolu olmayan parça, boyu olmayan parça, yarıçapın dışına taşan parça.
  Satıra tıklayınca o parça seçilir.

### Kimlik alanlarında açılır listeler (v0.20)

Genel formda (Bütün alanlar) bazı kutular başka bir dosyadaki bir kimliği tutar. Bu kutulara tıklayınca ya da yazarken **açılır liste**
geçerli kimlikleri önerir; listede olmayan bir değer yazarsan değer yine kaydedilir ama altında sarı bir uyarı çıkar ("… içinde yok").

| Dosya → alan | Öneriler nereden |
|---|---|
| Halk → roller → **program** | Halkın günlük programları (aynı dosya) |
| Halk → roller → **binalar** | Yerleşim → binalar (`yerlesim/yerlesim.json`) |
| Halk → roller → satıcı → **ürünler** ve **kültür ürünleri** | Eşya kataloğu (`esyalar.json`) |
| Halk → **genel rol** (yerleşim türüne göre) | Halkın rolleri |
| Eşya kataloğu → ekonomi → **başlangıç eşyaları** | Eşya kataloğu |

Kaynak dosya klasörde yoksa öneri ve uyarı da çıkmaz.

### Yerleşim → Halk: günlük programlar (v0.19)

**Oyun içeriği → Yerleşim → Halk** iki sekmeyle açılır: **Günlük programlar** ve **Bütün alanlar** (dosyanın geri kalanı, genel form).

- Her satır bir **program** (ör. `isci`, `ciftci`, `sehirli`). Yanındaki yazı onu kaç rolün kullandığını söyler.
- Sağdaki **şerit** günün 24 saatidir (üstte 00, 03, 06… saat cetveli). Her renkli **dilim** bir adımdır ve bir sonraki adımın saatine kadar
  sürer; son adım gece yarısına kadar. Renk gidilen yeri gösterir (üstteki açıklama: Ev, Evin önü, İş yeri, Meydan, Kuyu, Tarla); dilimin
  üstünde çalışırken nerede çalıştığı (İş yeri, Kuyu, Tarla…), değilse işin adı (Evde, Dolaşır, Devriye) yazar.
- Bir **dilime tıkla**: altta düzenleme kartı açılır.
  - **Başlangıç saati** (7,5 = 07:30; çeyrek saat adımlarla). Saat sonraki adımı geçerse adımlar kendiliğinden yeniden sıralanır.
  - **İş** (Evde, Çalışır, Dolaşır, Bekler, Devriye) ve **Yer**. İş "Dolaşır" ise **Dolaşma yarıçapı** (m) da görünür.
  - Adımın ek çalışma ayarları varsa (kuyuda sohbet gibi) bir not çıkar; onlar **Bütün alanlar → programlar**'da.
  - **Böl**: dilimi ortasından ikiye ayırır (aynı iş ve yerle yeni adım). **Çöp kutusu**: adımı siler (önceki adım o saatleri de kaplar).
- **Program ekle**: Evde → İş yeri (08:00) → Evde (20:00) taslağıyla yeni program. Programın adını soldaki kutudan değiştirebilirsin; onu
  kullanan rollerin programı da yeni adı alır. Bir rolün kullandığı program silinemez (önce rolü başka programa geçir).
- Üstteki **Dikkat** kutusu: adımsız program, gece yarısında (00:00) başlamayan gün, aynı saatte iki adım, rolün tanımsız programı.

## 16b. Yankı düzenleyicisi

Yarasa oyunu **Yankı**'nın his ayarları ve el yapımı bölümleri (`yanki/icerik/yanki.json`). Başlangıç ekranında **Yankı'yı düzenle**
(ya da komut paletinde "Yankı'yı düzenle"). Atölye'nin yanındaki `yanki` klasörünü kendisi bulur; bulamazsa bir kez klasör sorar.
Ekran Oyun içeriğiyle aynıdır: solda tek dosya (**Yankı: ayarlar ve bölümler**), üstte Kaydet, Geri al / Yinele, Değişiklikleri at.

- **Bölümler sekmesi:** bölüm listesi (oyunun menüsündeki sıra; oklarla sıralanır, çoğaltılır, silinir, **Bölüm ekle**) ve seçili bölümün
  **yandan görünüşü**:
  - Araç çubuğu: **Seç** (sürükle: taşı; boş yeri sürükle: kaydır; tekerlek: yakınlaş), **Sarkıt**, **Dikit**, **Ağ**, **Damla**,
    **Ateş böceği**, **Yosun**, **Duvar noktası** (+). Bir araç seçip mağaraya tıklayınca o şey oraya konur ve seçili olur.
  - **Yosun** (filiz simgesi): tavana yakın tıklarsan tavana, tabana yakın tıklarsan tabana 400 birimlik yeşil bir şerit koyar. Yosunlu duvar
    yankıyı yutar, oyunda çok soluk görünür. Şeridi sürükleyince yeri, sağ ucundaki tutamaçla uzunluğu değişir; **Seçili** kartında
    başlangıç, uzunluk ve **Nerede** (Tavan / Taban / İkisi).
  - Duvarın kareleri tavanı ve tabanı taşır; sarkıt/dikitin ucundaki beyaz nokta boyunu değiştirir; yeşil kesik çizgi bölümün sonudur.
  - **Kırmızı bölge**: yarasanın geçemeyeceği kadar dar yer (sağ üstte sayısı yazar). Her yer geçilebilirse "Her yerden geçilebilir".
  - Araç çubuğunun sağında **uçuş önizlemesi** (otomatik pilotun yolu; "Pilot bitirdi" ya da "…'de çarptı") ve ▷ **bu bölümü oyna**
    (kaydedilmiş oyunu bu bölümle açar). Seçili nesne **Delete** tuşuyla silinir.
  - Altta **Bölüm** kartı (ad, kimlik, açıklama, uzunluk, duvar türü; tohumlu duvarı "Noktalara çevir") ve **Seçili** kartı (seçili
    nesnenin sayıları, çöp kutusuyla silme). Kaydırıcı bölüm boyunca gezdirir; ⤢ bütün bölümü, ✋ gerçek oranı gösterir.
- **Ayarlar sekmesi:** kartlar üstteki **alt sekmelerde** (v0.21; yanında kaç kart olduğu yazar, seçtiğin sekme hatırlanır):
  - **Temel:** Uçuş (başlangıç geri sayımı dahil), Yankı (sonar; sonik dalga, süzülme), Sonsuz mağara.
  - **Engeller:** Örümcek ağı ve su damlası (engeller arası en az yol), Yarasa sürüsü, Yankıyı yutan yosun.
  - **Mağaralar:** Element haritaları (portallar), Buz, Ateş, Rüzgâr, Şimşek, Toprak mağarası.
  - **Ödüller:** Ateş böcekleri, Yarasa nişanı ve canlanma.
  - **Hepsi:** bütün kartlar alt alta.
  Her kutunun altında ne işe yaradığı yazar.
- **Kaydet (Ctrl+S)**: dosya yazılır, eski hâli yedeklenir ve bilgisayarda çift tıklanan **Yanki.html** de yenilenir.
  **Oyna (Yanki.html)** kaydedilmiş oyunu tarayıcıda açar (kaydedilmemiş değişiklik varsa önce kaydetmeni ister).
- Telefonda görmek için değişikliği GitHub Desktop'ta Commit + Push yap; GitHub Pages bağlantısı birkaç dakikada güncellenir.

## 17. Geliştirme adımları (sürüm geçmişi)

Her satır bir çalışma oturumudur; ayrıntılar GUNLUK.md'de.

| Tarih | Adım | Neler geldi |
|---|---|---|
| 2026-11-14 | **v0.1** — ilk deneme | Yarasa oyununa özel ayar paneli, canlı önizleme, 7 dokunma etkisi, sürümler, HTML dışa aktarma. (Şimdi `eski_v01/` altında.) |
| 2026-11-14 akşam | **v0.2** — yeni arayüz | Genel amaçlı oyun aracına geçiş: menüler, araç çubuğu, paneller, sahne düzenleyici, nesne türleri ve bileşenler, olaylar önizlemesi, değişkenler, sürümler, komut paleti, ayarlar, eski projeleri dönüştürme. |
| 2026-11-14 gece | **Oyun motoru** | Gerçek fizik (yerçekimi, hız sınırı, sürtünme), daire/kutu çarpışma, içinden geçilemeyen nesneler; tuşu seçilebilen "Tuşla zıpla", yönlü "Sabit hızla kay", "Ekrandan çıkınca yok ol"; çarpışma alanlarını gösterme. |
| 2026-11-15 | Kılavuz | Bu kullanım kılavuzu başlatıldı. |
| 2026-11-15 gece | **v0.3** — Aşama 1 tamam | Köşe tutamaçlarıyla boyutlandırma, üst tutamaçla döndürme, çoklu seçim (Shift+tık, kutu seçimi, Ctrl+A), toplu taşıma/silme/çoğaltma, ok tuşlarıyla kaydırma, Düzen → Hizala (6 hizalama + 2 eşit dağıtma), geri al / yinele (araç çubuğunda da). |

| 2026-11-16 gece | **v0.4** — Oyun içeriği | Oyunun klasörünü açma (atolye.py, yol güvenliği, kayıttan önce yedek), **Oyun içeriği** ekranı: karakterler.json (oyuncunun bütün ayarları, kameraya göre kontrol, kişilerin MetaHuman bedenleri), harita (Unreal zemin/yol ve model açısı, yol, ışık, başlangıç/bitiş), **eşyalar** (kart + sürüklenebilir kroki, puanlar), uyarılar, ayrı geri al/yinele. |
| 2026-11-17 gece | **v0.5** — Haritadaki kişiler | Harita → **Kişiler** sekmesi: krokide dolaşma alanını sürükleme ve kenardan büyütme, yaya şeridinin uçlarını çekme; davranış (dolaş/bekle/otur/yolda yürü), hız, durma mesafesi, konuşma, selamlaşma, yanından geçerken sözler, saldırıya tavır, çarpma/itilme/vurulma sözleri, beden; **Kalabalık** kartı; kimlik değişince görev ve beden kaydı da güncellenir. Oyuncu animasyonlarına oturma/itme/darbe/düşme/kalkma, dövüşe vuruş anı adları. |
| 2026-11-20 gece | **v0.6** — Sandıklar ve görevler | Harita → **Sandıklar** (krokide sürükleme, içindeki eşya, puanlar, Unreal model/kapak ayarları) ve **Görevler** (adımlar: yazı, tür, haritadan seçilen hedef; sıralama; uyarılar). Kişi/eşya/sandık kimliği değişince görev adımları da güncellenir. Kroki boyutu içeriğe göre (uzak bitiş okla gösterilir); yeni ana harita Köy meydanı ile denendi. |
| 2026-11-22 gece | **v0.7** — Günlük program, gün-gece, can | Kişi kartında **günlük program** (duraklar, krokide sürüklenir), bakış yönü, kişiye özel can; oyuncunun **can ve dayanıklılık** kartı ve kişilerin **ortak canı**; Harita ayarlarında **Unreal seviyesi**, **Gün ve gece**, **Pozlama**. Krokide **yakınlaştırma/kaydırma**, yakın görünüm ve hepsini sığdır (Köy meydanı gibi büyük haritalar için). |
| 2026-11-24 gece | **v0.8** — Mekânlar | Harita → **Mekânlar**: kapılar ve geçişler (dönüş kapısına atlama, kapı çifti ekleme), iç mekânlar, meşaleler (ortak ışık gücü/erim), zeminler, görünmez duvarlar, ot serpilmeyen alanlar; hepsi krokide sürüklenir; dönüşü olmayan kapı uyarısı. |
| 2026-11-25 | Alan rehberi | **ALAN_REHBERI.md**: Oyun içeriğindeki her kutunun ne işe yaradığı; açıklaması eksik 129 alana açıklama yazıldı (araçta kutunun altında görünür). Rehberin form tabloları araçtan otomatik üretilir, testi eskiyince uyarır. |
| 2026-11-26 gece | **v0.9** — Arayüz ve oyuncunun yeni ayarları | **Genel → Arayüz** (`arayuz.json`): menü renkleri (boş = oyunun rengi, saydamlık kaydırıcısı), yazı tipleri, logo, menü müziği, ana menü ışığı, **Yapımcılar ekranı** düzenleyicisi. Oyuncuya **Bankta oturma** kartı (bekleme hareketleri listesi), omuz kamerası, tekme mesafeleri/anları, vuruşların en uzak anları, sandık açma ve yerden alma ayarları, 16 yeni animasyon yolu; 59 yeni alan adlı ve açıklamalı. Oyunun notları kartın üstünde. |
| 2026-11-28 gece | **v0.10** — Yankı düzenleyicisi | Başlangıçta **Yankı'yı düzenle**: Yankı'nın ayarları (5 kart) ve **bölümler**: liste + yandan görünüşlü düzenleyici (duvar noktaları, sarkıt/dikit, ağ, damla, ateş böceği; tıkla-koy, sürükle, uçtan boy), **dar yer** uyarısı, tohumlu duvarı noktalara çevirme; kayıtta Yanki.html yenilenir, **Oyna** ile açılır. |
| 2026-11-30 gece | **v0.11** — Görevler sürüm 2, Yankı önizlemesi | Görevlerde oyunun yeni biçimi: başlangıç, sıralı, ödül (altın + eşyalar), yeni adım türleri (konuş, ver, biriktir, yen, diyalog) ve adet; eşya kataloğu sol listede. Yankı düzenleyicisinde **uçuş önizlemesi**, **bu bölümü oyna** ve Delete ile silme. |
| 2026-12-02 gece | **v0.12** — Genel form | Strateji, yerleşim, beceriler, eşya kataloğu gibi özel ekranı olmayan bütün dosyalar form olarak düzenlenir (alan türüne göre giriş, sıralanabilir listeler, oyunun notları, arama, ham JSON); üretilmiş büyük veri dosyaları gizli. |
| 2026-12-04 gece | **v0.13** — Yosun | Yankı'ya eklenen **yankıyı yutan yosun** Atölye'de: bölüm düzenleyicisinde yosun aracı (koy, sürükle, uçtan uzat, tavan/taban/ikisi) ve Ayarlar'da **Yankıyı yutan yosun** kartı (yutma oranı, sonsuz mağarada başlangıç/aralık/uzunluk). Yankı'nın yeni ayarları yüzünden kırılan test onarıldı. |
| 2026-12-06 gece | **v0.14** — Olay düzenleyicisi | **Strateji → Olaylar** kendi ekranında: olay listesi, koşullar (oyunun özellik/afet/meslek listelerinden seçim), seçenekler ve sonuçlar (tür, hedef, değer, olasılık), uyarılar (aynı kimlik, seçeneksiz olay, bilinmeyen yer tutucu ya da hedef, yol olayının olasılığı). Yankı ayarlarında "büyük yankı" artık "sonik dalga"; bölümler sekmesinde "oyunda şimdilik kapalı" notu. |
| 2026-12-08 gece | **v0.15** — Harita senaryosu | Hazır strateji haritalarında **illere tıklayarak** ülke, kültür ve din değiştirme (Boya), il kartı (başkent, nüfus, kaynaklar, ana ürün), ülkeler listesi (renk, kimlik, kültür, din), uyarılar. Yankı'nın yeni ayarı "ateş böceği başına dolum" (kırılan test önce onarıldı). |
| 2026-12-10 gece | **v0.16** — Yankı: yarasa sürüsü | Yankı → Ayarlar'da **Yarasa sürüsü** kartı (başlangıç, aralık, büyüklük, hız, etki süresi, kanat gücü, savrulma, kanat gecikmesi), **sonik dalgada süzülme** ve **engeller arası en az yol**. Bu geceden itibaren Atölye, Yankı'nın yeniliklerini aynı gece alıyor. |
| 2026-12-11 gece | **v0.17** — Yenilik ağacı | Strateji → Kurallar'da **Yenilik ağacı** sekmesi: çağ sütunları, öncül/ardıl vurgusu, yenilik ekleme/silme, gereklilik ve etki düzenleme, uyarılar. |
| 2026-12-22 gece | **v0.28** — 3B model önizleme | **Varlıklar → 3B modeller**: oyun klasöründeki glTF/GLB modellerin listesi (klasöre göre, arama) ve seçilen modelin döndürülebilir 3B görüntüsü (sürükle, yaklaş, kaydır, Ortala); boyut, üçgen ve malzeme sayısı. |
| 2026-12-21 gece | **v0.27** — Puan önizleme | **Genel (ölçekler)** iki sekmeli: **Puan önizleme** (bütün seçimlerin hangi ölçeğe ne kadar puan verdiği tek tabloda; ölçek kartları, süzgeçler, toplam; satıra tıklayınca o dosya açılır) ve **Bütün alanlar**. |
| 2026-12-20 gece | **v0.26** — Konuşma ağacının kutu-ok görünümü | Diyaloglarda **Liste / Ağaç** düğmeleri: Ağaç'ta her düğüm bir kutu, her cevap bir ok; başlangıç yeşil, sorunlu kırmızı, seçili mavi; seçili düğümün okları numaralı; kutuya tıklayınca altta düzenlenir. |
| 2026-12-19 gece | **v0.25** — Karakter parçaları açılır listede | Karakter oluşturma → Görünüm seçenekleri'nde saç, kıyafet, ayakkabı, şapka… seçeneklerinin parça adı kutusu oyunun parça listesinden (`varliklar/insanlar_mh/bilgi.json`) **açılır liste** öneriyor; o bedende olmayan parça uyarılıyor. |
| 2026-12-18 gece | **v0.24** — Karakter oluşturma düzenleyicisi | **Karakter oluşturma** üç sekmeli: **Sorular** (soru, cevaplar, ölçek puanları), **Görünüm seçenekleri** (ekrandaki sekmeler ve ayarları: kaydırıcı, seçim, renk; kimde görünür) ve **Bütün alanlar**; uyarılar. |
| 2026-12-17 gece | **v0.23** — Konuşma ağacı düzenleyicisi | **Diyaloglar** artık düzenleniyor: düğüm listesi, kişinin sözü ve çeşitleri, cevaplar (gideceği düğüm, Git / Yeni düğüm, puanlar, koşul, görev başlat, eşya ver/al, altın, alım-satım…), başlangıç ve koşullu başlangıçlar, ad değişince bağlantılar, uyarılar. |
| 2026-12-16 gece | **v0.22** — Kale krokisi | **Strateji → 3B harita (kaleler)** iki sekmeli: **Kale krokisi** (başkent kalesinin parçaları kuşbakışı; sürükleyerek taşı, tıklayıp model/ölçü/boy/konum/dönüş düzenle, çoğalt, sil, parça ekle; kültür teması için kale ekle; kalenin dönüşü, yarıçapı, bayrak yüksekliği; uyarılar) ve **Bütün alanlar**. |
| 2026-12-15 gece | **v0.21** — Yankı ayarlarında alt sekmeler | Yankı → Ayarlar'daki 14 kart **Temel / Engeller / Mağaralar / Ödüller / Hepsi** alt sekmelerine ayrıldı (kart sayısı rozetle; seçilen sekme hatırlanır). |
| 2026-12-14 gece | **v0.20** — Kimlik alanlarında açılır listeler | Genel formda başka bir dosyadaki kimliği tutan kutular yazarken **açılır liste** önerir ve listede olmayan değeri sarı uyarıyla gösterir: halkta rolün **programı**, **binaları**, **satılan eşyalar** (kültüre göre olanlar dahil), **genel rol**; eşya kataloğunda **başlangıç eşyaları**. |
| 2026-12-13 gece | **v0.19** — Halkın günlük programları; Yankı'nın yenileri | **Yerleşim → Halk** iki sekmeli: **Günlük programlar** (her program 24 saatlik renkli bir şerit; dilime tıkla → başlangıç saati, iş, yer, dolaşma yarıçapı; **Böl**, sil; program ekle, adını değiştir — rolleri de güncellenir; kullanılan program silinemez; uyarılar) ve **Bütün alanlar**. Yankı → Ayarlar'a **Ateş / Rüzgâr / Şimşek / Toprak mağarası** kartları, **Yarasa nişanı ve canlanma** kartı ve **başlangıç geri sayımı**. |
| 2026-12-12 gece | **v0.18** — Yankı: element haritaları | Yankı → Ayarlar'da **Element haritaları (portallar)** kartı (ilk portal, portal ve çıkış aralığı, portal büyüklüğü, kendiliğinden dolum, kalkan süresi) ve **Buz mağarası** kartı (hız, düşüş, kanat, yankı hızı, puan çarpanı). |

**Sıradaki adımlar:** Aşama 2 — 3D görünüm (3D Harita sekmesi, yörünge kamerası, glTF modeller,
taşı/döndür/ölçekle tutamaçları, ışık ve gökyüzü önizlemesi).
