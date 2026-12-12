# Yankı — Çalışma Günlüğü

En yeni girdi en üsttedir.

## 2026-12-12 (gündüz, 6) — Yarasa nişanları her oyunda sıfırlanıyor
**Senin isteğinle.** Nişanlar artık yalnız o oyun içinde birikiyor. Çarptığında harcamayıp "Tekrar oyna" ya da "Menü"ye basarsan kalan
nişanlar siliniyor; yeni oyun 0 nişanla başlıyor. Canlanınca oyun sürdüğü için kalan nişanlar duruyor. Nişanlar artık telefona kaydedilmiyor.
Tanıtım sayfası da buna göre düzeltildi. Testler: birim 70/70, oynanış 160/160.

## 2026-12-12 (gündüz, 5) — Portallar artık "Girdap"
**Senin seçiminle.** Dört seçenek çizdim (Girdap, Işık kapısı, Rün halkası, Ufuk geçidi). Sen **A · Girdap**'ı seçtin.
Portallar artık içe doğru dönen beş spiral kollu, ortası karanlık, kenarı parlak bir girdap. Rengi yine gidilecek mağaranın rengi
(Buz mavi, Ateş turuncu, Çıkış mor…). Yine yalnız yankıyla görünüyor; tanıtımdaki portal sayfası da yeni görünüşte.

![Seçenekler](gunluk/2026-12-12/portal_secenekleri.png) ![Oyunda](gunluk/2026-12-12/portal_girdap.png)

**Test:** birim 70/70, oynanış 160/160.

## 2026-12-12 (gündüz, 4) — Yarasa nişanı küçüldü
**Senin isteğinle.** Mağaradaki nişan eskisinin yaklaşık %60'ı boyunda; ateş böceğinden biraz büyük. Toplama alanı da buna göre biraz daraldı
(`nisanYaricap` 30 → 26). Üstteki sayaç simgesi aynı kaldı. Testler: birim 70/70, oynanış 160/160.

## 2026-12-12 (gündüz, 3) — Yarasa nişanı ve canlanma
**Senin isteğinle.** Mağarada ara ara **altın renkli bir yarasa nişanı** çıkıyor.
- **Görünüş:** Kendi tasarımımız, parıldayan altın bir yarasa silüeti. Batman logosunun kendisini kullanmadım; o tescilli bir marka.
  Ateş böcekleri gibi yalnız yankı değince görünür.
- **Toplama:** Topladıkça birikiyor. Sayısı ekranın en üstünde, ortada, simgesiyle yazıyor. Her ekranda görünüyor.
  Biriken nişanlar telefonda saklanıyor; oyunu kapatsan da yeni uçuşa başlasan da kaybolmuyor.
- **Canlanma:** Çarpınca, yeterli nişanın varsa altın renkli **"Canlan · 1 nişan"** düğmesi çıkıyor. Basınca:
  - kaldığın yerden, puanın ve mesafen korunarak devam ediyorsun;
  - yarasa geçidin ortasına konuyor, önündeki engeller temizleniyor;
  - 3-2-1 geri sayım ve 2 saniyelik kalkan geliyor.
- **Bedel:** Aynı uçuşta 1., 2., 3., 4. canlanma sırasıyla **1, 3, 5, 7** nişan. Yeni uçuşta yine 1'den başlıyor.
- **Küçük kararlar (istersen değiştiririm):**
  - 4. canlanmadan sonra her canlanma 7 nişan.
  - Canlanabilecekken ekrana yanlışlıkla dokunmak oyunu yeniden başlatmıyor; seçim düğmelerle yapılıyor.
  - Nişan yetmiyorsa ekranda "Canlanmak için 3 yarasa nişanı gerekli (sende 2)" yazıyor.
  - Nişan bütün mağaralarda çıkıyor: ilki 2000 birim yolda, sonra her 3000–5000 birimde bir (başta yaklaşık 12–18 saniyede bir).
  - Giriş tanıtımına "Yarasa nişanı" sayfası eklendi.
  - İlerleme ekranındaki "sıfırla" düğmesi nişanları da siliyor.

**Nasıl denenir:**
1. Oyunu aç ve uç. 10–15 saniye içinde yankınla altın bir yarasa görmelisin. İçinden geçince "+1 yarasa nişanı" yazmalı ve üstteki sayı artmalı.
2. Çarp: "Canlan · 1 nişan" düğmesi çıkmalı. Basınca 3-2-1 sayımından sonra aynı yerden devam etmelisin.
3. Yine çarp: bu kez bedel 3 nişan olmalı.

![Nişan](gunluk/2026-12-12/nisan.png) ![Canlan](gunluk/2026-12-12/canlan.png)

**Test:** birim testleri 70/70 (2 yeni: nişan, canlanma bedelleri 1-3-5-7 ve kalınan yerden devam), oynanış testi 160/160 (8 yeni kontrol).

## 2026-12-12 (gündüz, 2) — Başlarken 3 saniye geri sayım
**Senin isteğinle.** Oyun artık dokununca hemen başlamıyor: ekranda büyük **3 – 2 – 1** ve "Hazır ol…" yazısı çıkıyor, her saniye kısa bir bip
çalıyor; sonunda daha tiz bir bip ile uçuş başlıyor.
- Geri sayımda mağara durur, yarasa yerinde süzülür (düşmez); bu sırada ekrana dokunmak bir şey yapmaz (yanlışlıkla çırpış olmaz).
- Her saniye küçük bir yankı gider, böylece başlamadan önünü biraz görürsün.
- Çarpıp yeniden başlarken ve duraklatma ekranındaki "Yeniden başla"da da geri sayım var. Duraklatırsan geri sayım da durur.
- Süre bir ayar (`geriSayim`, 3 sn); 0 yapılırsa eskisi gibi hemen başlar. (Küçük karar: duraklatmadan **devam ederken** geri sayım koymadım; istersen eklerim.)

**Nasıl denenir:** Oyunu aç, ekrana dokun → 3-2-1 görmelisin, yarasa yerinde durmalı; sonra oyun başlamalı. Çarp ve tekrar dokun → yine geri sayım.

![Geri sayım](gunluk/2026-12-12/geri_sayim.png)

**Test:** birim testleri 68/68 (2 yeni: geri sayım, yeniden başlarken ve duraklatınca), oynanış testi 152/152 (4 yeni kontrol).

## 2026-12-12 (gündüz) — Dört element haritası daha: Ateş, Rüzgâr, Şimşek, Toprak
**Senin isteğinle hemen yapıldı** ("söylediklerimin hepsini şimdi yap"). Portallar artık beş haritaya rastgele açılıyor.
- **Ateş mağarası** (kızıl, kor renkli): tabandan ve tavandan **alev püskürüyor**. Önce duvarda kor gibi titreyen bir **uyarı ışığı** yanıyor,
  sonra alev sütunu çıkıyor; **aleve girersen oyun biter** (senin kararın). Alev kendi ışığını verdiği için yankısız da görünüyor (yoksa adil
  olmazdı). **Alevli yaratık sürüleri** daha büyük ve turuncu. Mağara biraz daha hızlı; puan **×2**.
- **Rüzgâr mağarası** (yeşilimsi): önden ya da arkadan, rastgele şiddette rüzgârlar esiyor. Gelmeden önce ekranda çizgiler ve uğultu var.
  Arkadan rüzgâr çok hızlandırıyor; önden rüzgâr yavaşlatıyor, güçlüyse **geri savuruyor** ve **puan düşüyor**; ayrıca yukarı aşağı savuruyor. Puan **×1,8**.
- **Şimşek mağarası** (mor): tavanda ve tabanda ışıltı görünce oraya **şimşek çakıyor**; çakınca bir an bütün mağara aydınlanıyor (ileriyi
  görmek için fırsat!). Denk gelirsen 2 saniye kontrol zorlaşıyor (sürüdeki gibi). Puan **×1,4**.
- **Toprak mağarası** (kum rengi): dönen **kum hortumları** geliyor (uğultusu duyuluyor, yankı gösteriyor). Yakalanırsan savruluyor, **geri
  gidiyorsun ve puanın düşüyor**. Puan **×1,6**.
- Her haritanın kendi renkleri, sesleri ve **müziği** var (Buz yüksek ve seyrek, Ateş pes ve sık…). Sonik dalganın **ışık kalkanı** bütün bu
  engellere karşı koruyor; "aynı anda tek etki" kuralı yeni etkilere de geçerli.
- **Tanıtım**a dört sayfa eklendi (toplam 15).
- Testler: 66 birim testi (6'sı yeni) + 148 oynanış kontrolü (yeni: dört haritanın her biri); hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-12/dort_harita.png` (soldan: Ateş, Rüzgâr, Şimşek, Toprak)

**Telefonda nasıl denenir**
- `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (birkaç dakikada güncellenir). Portallar ~15. saniyeden sonra gelir; rengi gideceği
  haritayı gösterir (mavi Buz, turuncu Ateş, yeşil Rüzgâr, sarı Şimşek, kum rengi Toprak). Tanıtımda hepsi var: ⚙ → Tanıtımı yeniden göster.

**Senin kararın gereken konular**
- Her haritanın zorluğu ve puan çarpanları denedikten sonra uygun mu? (Hepsi Atölye'den değişebilecek.)

**Sıradaki adım:** Planlı işler: his ayarı (senin geri bildiriminle) ve mobil liste (başarımlar, Android paketi…).

## 2026-12-12 (gece) — Portallar ve ilk element haritası: Buz mağarası
**Bu gece yapılanlar** (senin 9 Aralık tarifin ve kararların)
- **Portallar:** standart mağarada ilk ~15 saniyeden sonra ara ara bir **element portalı** çıkıyor (dönen ışık halkası; önü kör kuralı
  geçerli, yankıyla görünüyor; yaklaşınca çınlayan bir ses geliyor). **İçinden geçersen** o haritaya giriyorsun, istemezsen yanından geç.
  Element haritasında ara ara **çıkış portalı** geliyor; çıkmak da senin seçimin.
- **Puan:** tek skor, haritanın çarpanıyla birikiyor; skorun altında "Buz mağarası · puan ×0,5" yazıyor.
- **Element haritalarında:** ateş böceği yok; **sonik dalga kendiliğinden** yavaşça doluyor (~25 sn). Basılı tutunca hem uzağı aydınlatıyor
  hem de yarasanın çevresinde 3 saniyelik bir **ışık kalkanı** açıyor: kalkan sürerken ağ, damla ve sürüler sana bir şey yapamıyor
  (bitmeye yakın yanıp sönüyor).
- **Buz mağarası:** mağara buz mavisine dönüyor; her şey yavaşlıyor (ilerleme, düşüş, kanat, yankı dalgası). Uçmak kolaylaşıyor ama
  puan yarı hızda geliyor (×0,5).
- **Tanıtım**a iki sayfa eklendi: "Portallar" ve "Buz mağarası".
- Diğer haritalar (Ateş, Rüzgâr, Şimşek, Toprak) sırada; şimdilik portallar yalnız Buz'a açılıyor.
- Testler: 60 birim testi (4'ü yeni: portaldan girme/yanından geçme/çıkış, portal üretimi, Buz'un yavaşlığı ve puanı, kendiliğinden dolum,
  kalkan) + 138 oynanış kontrolü; hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-12/buz_portali.png` (yankının gösterdiği portal), `gunluk/2026-12-12/buz_magarasi.png` (Buz mağarası,
kalkan açık)

**Telefonda nasıl denenir**
- `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/`; ilk portal yaklaşık 15. saniyede gelir. Önüne yankı gönder, mavi halkanın içinden geç.
- Buz'da sonik dalganın dolmasını bekle, basılı tut: çevrende kalkan görmelisin.

**Senin kararın gereken konular**
- Portal sıklığı (şimdi ~20–30 sn'de bir) ve Buz'un yavaşlığı uygun mu?
- Kalkan 3 saniye yeterli mi?

**Sıradaki adım:** Ateş mağarası (ateş püskürmesi → çarpınca oyun biter, önceden uyarı ışığı; alevli yaratık sürüleri; puan ×2).

## 2026-12-11 (gece) — Giriş tanıtımı
**Bu gece yapılanlar** (senin 9 Aralık isteğin)
- Oyunun girişine **tanıtım** geldi: oyunu ilk açışta 9 kısa sayfa çıkıyor. Her sayfada üstte o şeyin oyundaki görünüşüne benzeyen
  **canlı küçük bir çizim**, altında adı ve ne yaptığı:
  dokun/yankı · basılı tut/sonik dalga · ateş böceği · sarkıt ve dikit · örümcek ağı · su damlası · yosun · yarasa sürüsü · aynı anda tek etki.
- Altta **Atla**, **‹ Geri** ve **İleri ›** düğmeleri; son sayfada İleri'nin yerinde **Başla** yazıyor. Noktalar kaçıncı sayfada olduğunu gösteriyor.
- Tanıtım bir kez görülünce bir daha kendiliğinden çıkmıyor; **Ayarlar → Tanıtımı yeniden göster** ile istediğin zaman açılıyor.
  Oyunun içindeki kısa 3 adımlı ipuçları da duruyor (adı "Oyun içi ipuçlarını yeniden göster" oldu).
- Sayfalardaki süreler ayarlardan geliyor: Atölye'de ağın süresini değiştirirsen tanıtımdaki yazı da değişiyor.
- Element haritaları geldikçe tanıtıma onların sayfaları eklenecek.
- Testler: 56 birim testi (3'ü yeni) + 132 oynanış kontrolü (18'i yeni: iki telefonda açılış, İleri/Geri/Atla, çizim, ekrana sığma,
  tekrar açılmama, Ayarlar'dan açma); hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-11/tanitim.png` (Yarasa sürüsü sayfası)

**Telefonda nasıl denenir**
- `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (birkaç dakikada güncellenir). Sen oyunu daha önce açtığın için tanıtım
  kendiliğinden çıkmayabilir: **⚙ Ayarlar → Tanıtımı yeniden göster**.

**Senin kararın gereken konular**
- Metinler ve sıra uygun mu? Değiştirmek istediğin bir cümle varsa yaz.

**Sıradaki adım:** Element haritalarının altyapısı (portal, çıkış portalı, puan çarpanı, kendiliğinden dolan sonik dalga ve ışık kalkanı), ilk harita Buz.

## 2026-12-10 (gece) — Sonik dalgada süzülme, daha geniş aydınlatma, aralıklı engeller
**Bu gece yapılanlar** (senin 9 Aralık isteklerin)
- **Sonik dalgayı kullanırken yarasa düşmüyor:** dalga doluyken basılı tutunca yarasa olduğu yükseklikte süzülüyor; dalga çıktıktan sonra
  da sen bırakana kadar ve bıraktıktan sonra 0,4 saniye sabit kalıyor, sonra normal uçuşa dönüyor. Dalga boşken basılı tutmak süzdürmüyor
  (yoksa bedava "havada durma" olurdu). Sürüdeyken itilme yine sürüyor.
- **Sonik dalga çok daha geniş:** neredeyse iki kat uzağa gidiyor (1500 → 2600) ve daha hızlı yayılıyor; dikey telefonda ekranın 2–3 katı
  ileriyi aydınlatıyor. Değdiği duvarlar normal yankıdan yaklaşık bir saniye daha uzun tam parlak kalıyor.
- **Olumsuz etkiler üst üste gelmiyor:** ağ, damla ve yarasa sürüsü arasında her zaman en az ~3 saniyelik yol var. Yine de bir etki
  sürerken başka bir engele değersen o engel zararsızca geçiliyor: aynı anda yalnız bir etki olabiliyor.
- Testler: 53 birim testi (3'ü yeni: süzülme, sonik dalganın menzili, engellerin aralığı ve tek etki kuralı) + 114 oynanış kontrolü
  (yeni: basılı tutarken yarasanın düşmemesi); hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-10/genis_sonik_dalga.png` (sonik dalgadan sonra ekranın sağ kenarına kadar aydınlanan mağara)

**Telefonda nasıl denenir**
- `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (birkaç dakikada güncellenir; eski hâli görürsen oyunu kapatıp yeniden aç).
- 10 ateş böceği topla, basılı tut: yarasa havada durmalı, mağaranın çok uzak kısmı görünmeli.

**Senin kararın gereken konular**
- Süzülme süresi (bıraktıktan sonra 0,4 sn) ve sonik dalganın genişliği yeterli mi?

**Sıradaki adım:** Giriş tanıtımı (İleri / Atla düğmeli sayfalar), sonra element haritalarının altyapısı.

## 2026-12-09 (gece) — Yarasa sürüsü ve boş başlayan sonik dalga
**Bu gece yapılanlar** (senin 7 Aralık kararların)
- **Yarasa sürüsü** geldi: karşıdan sana doğru uçan, 16 küçük yarasadan oluşan bir bulut.
  - Önü kör kuralı geçerli: sürü **yalnız yankı değince görünür**. Ama yaklaştığında uzaktan "pır pır" kanat sesi duyuluyor.
  - İçine girersen **ölmüyorsun** ama kontrol gerçekten zorlaşıyor: yaklaşık 2,5 saniye boyunca kanat çırpışın zayıf (%60) ve
    biraz geç geliyor, yarasa düzensizce yukarı aşağı itiliyor ve sallanıyor. Altta "Sürü: kontrol zor 1,8 sn" yazıyor; ses ve titreşim var.
  - **Sonik dalga sürüyü dağıtıyor:** yarasalar dört bir yana kaçışıyor ("Sürü dağıldı!"). Ateş böceklerini toplamanın yeni bir amacı oldu.
  - Sonsuz mağarada ilk sürü yaklaşık 7–8. saniyede (2000 birim) geliyor, sonra her 10–15 saniyede bir.
- **Sonik dalga boş başlıyor:** ilk dalga için 10 ateş böceği toplaman gerekiyor.
- **Öğretici yeni sıraya geçti:** 1) dokun, 2) ateş böceklerini topla (10'u bir sonik dalga), 3) dalga dolunca "Sonik dalga hazır: basılı tut".
- Zorluğu ölçtüm: otomatik pilot (kusursuz değil, mağaranın ortasından uçuyor) 30 farklı mağarada 60 saniye uçtu.
  Sürüsüz 15'inde, sürülü 8'inde hayatta kaldı; sonik dalgayı sürülere karşı kullanınca 12'sinde. Yani sürü gerçekten zorlaştırıyor ama
  sonik dalgayla başa çıkılıyor. Bütün sayılar **ÖRNEK**: çok zor/kolay gelirse söyle, ayarlardan değişir.
- Testler: 50 birim testi (yeni: sürünün yankıyla görünmesi, sesinin duyulması, ölümcül olmaması, kanadın zayıflayıp gecikmesi, itme,
  etkinin bitmesi, sonik dalganın dağıtması, sürülerin mağara içinde doğması; öğreticinin yeni sırası) + 112 oynanış kontrolü; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-09/yarasa_surusu.png` (yankının aydınlattığı sürü, yarasanın sağında)

**Telefonda nasıl denenir**
- `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (birkaç dakikada güncellenir; eski hâli görürsen oyunu kapatıp yeniden aç).
- Uçarken "pır pır" sesini duyunca önüne yankı gönder: sürüyü gör. İçine dal ve kontrolün nasıl zorlaştığını hisset.
- 10 ateş böceği toplayıp sonik dalgayı bir sürüye karşı kullan: dağılmalı.

**Senin kararın gereken konular**
- Sürünün zorluğu: (a) böyle kalsın, (b) daha sert (daha uzun süre / daha güçlü itme), (c) daha yumuşak.
- Sürü çok sık mı geliyor (şimdi ~10–15 sn'de bir)?

**Sıradaki adım:** Senin deneme sonrası his ayarı; ya da mobil listeden başarımlar / Android deneme paketi.

## 2026-12-07 (gece) — Yalnız sonsuz mağara, sonik dalga ve erken gelen zorluklar
**Bu gece yapılanlar** (senin 5 Aralık'taki isteklerin)
- **Yalnız sonsuz mağara:** menüde artık yalnız "∞ Sonsuz mağara" düğmesi var; bölüm listesi kalktı. Yaptığımız bölümler silinmedi,
  dosyada duruyor; istersen tek bir anahtarla geri açarım. İlerleme ekranındaki bölüm kutucuğu ve bölüm listesi de gizlendi.
- **Sonik dalga:** "büyük yankı"nın adı her yerde (menü, öğretici, ayarlar, ilerleme ekranı) **sonik dalga** oldu.
- **Sonik dalga artık zamanla dolmuyor, ateş böceğiyle doluyor:** her ateş böceği çubuğun onda birini dolduruyor; **10 ateş böceği = 1 sonik dalga**.
  Altta "Sonik dalga: 4 ateş böceği daha" gibi yazıyor; dolunca yarasanın üstünde **"Sonik dalga hazır!"** çıkıyor, kısa bir ses ve titreşim geliyor.
  Oyun başında dalga **dolu** başlıyor (küçük seçimim: ilk dalgayı hemen deneyebilesin diye); istersen boş başlatırım.
- **Zorluklar daha erken:** sarkıt/dikit yaklaşık 4–5. saniyede (1200 birim; önce 2500), örümcek ağı ve su damlası 1800'de (önce 3600),
  yosun 2500'de (önce 5000) başlıyor.
- Testler: 48 birim testi (2'si yeni: dalganın zamanla dolmaması, her böceğin 1/10 doldurması ve 10.'da "hazır"; zorlukların erken başlaması)
  + 104 oynanış kontrolü (yeni: menüde yalnız sonsuz mağara, dalganın zamanla dolmaması, böcekle dolması, "hazır" yazısı); hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-07/menu_yalniz_sonsuz.png`, `gunluk/2026-12-07/sonik_hazir.png`

**Telefonda nasıl denenir**
- `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (birkaç dakika içinde güncellenir; eski hâli görürsen oyunu kapatıp yeniden aç).
- Menüde yalnız Sonsuz mağara olmalı. Bir kez basılı tutup sonik dalgayı kullan; çubuk boşalmalı ve kendiliğinden dolmamalı.
  Ateş böceği topladıkça dolduğunu, 10.'da "Sonik dalga hazır!" yazısını gör. İlk sarkıtlar birkaç saniye içinde gelmeli.

**Senin kararın gereken konular**
- **Yarasa sürüsü** (sıradaki iş): (a) ölümcül değil, yarasayı savurur ve yavaşlatır, sonik dalga sürüyü dağıtır (önerim), (b) çarpınca oyun biter.
- Sonik dalga oyun başında dolu mu (şimdiki) boş mu başlasın?
- Ateş böceği sıklığına dokunmadım (ortalama ~1,5–2 sn'de bir); 10 böcek kaçırmadan toplanırsa ~20 sn'de bir dalga. Yavaş/hızlı gelirse söyle.

**Sıradaki adım:** Yarasa sürüsü (yeni engel).

## 2026-12-05 (gece) — İlerleme kaydı ve istatistik ekranı
**Bu gece yapılanlar** (sıradaki işler senin geri bildirimini/onayını beklediği için mobil listeden "ilerleme kaydı"nı aldım)
- Oyun artık ilerlemeni **tek bir kayıtta** tutuyor: sonsuz mağara rekoru, her bölümün en iyi süresi, kaç kez denediğin ve bitirdiğin,
  ayrıca toplam uçuş sayısı, uçtuğun yol, topladığın ateş böceği, büyük yankı sayısı, toplam süre ve çarpma sayısı.
- Daha önce kaydedilmiş rekorun ve bölüm sürelerin **kaybolmuyor**: ilk açılışta yeni kayda kendiliğinden taşınıyor.
- Menüde, ⚙ düğmesinin yanında yeni bir **★** düğmesi var → **İlerleme** ekranı: 8 kutucukta istatistikler, altında bölümlerin
  listesi (bitirdiklerinde ✓, en iyi süre ve deneme sayısı; hiç girmediğin bölüm "denenmedi").
- **İlerlemeyi sıfırla** düğmesi yanlışlıkla silmesin diye iki dokunuş istiyor ("Emin misin? Silmek için yine dokun").
- Küçük seçim: yolu metre olarak gösteriyorum (100 oyun birimi = 1 puan = yaklaşık 1 m sayılıyor).
- Testler: 46 birim testi (5'i yeni: rekor, en iyi süre, deneme/bitirme, bozuk kayıt, eski kayıttan taşıma) + 99 oynanış kontrolü
  (9'u yeni: kayda yazma, ★ ekranı, 1/3 bölüm, bölüm satırları, ekrana sığma, iki dokunuşla sıfırlama, eski kayıttan taşıma); hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-12-05/menu_yildiz.png` (sol üstte ★), `gunluk/2026-12-05/ilerleme.png` (İlerleme ekranı)

**Telefonda nasıl denenir**
- Oyunun bağlantısını aç (GitHub Pages güncellenince birkaç dakika sürer). Birkaç kez sonsuz mağarada uç, bir bölümü bitir.
- Menüde ★'a dokun: uçuş sayısı, yol, ateş böceği ve bitirdiğin bölüm görünmeli. Rekorun daha önceki oyunlardan da gelmeli.
- Bilgisayarda: GitHub Desktop'ta Fetch/Pull, sonra `yanki/Yanki.html`.

**Senin kararın gereken konular**
- **Bölüm kilitleri:** bir bölümü bitirmeden sonrakinin açılmaması istenir mi? (a) hepsi hep açık (şimdiki), (b) sırayla açılsın.
- Önceki sorular hâlâ açık: yosunun körlüğü (%15 / görünmez / %30), bölüm ödülü (süre / yıldız), müziğin havası, sıradaki büyük özellik
  (Mor→Buz→Lav dünyaları ya da Android paketi).

**Sıradaki adım:** Başarımlar (ilerleme kaydının üstüne) ya da Android deneme paketi için uygulama kabuğu.

## 2026-12-03 (gece) — Yankıyı yutan yosun
**Bu gece yapılanlar**
- Mağaraya yeni bir zorluk geldi: **yosun**. Yosunla kaplı duvar yankıyı **yutuyor**: yankı değdiğinde normalin yalnız %15'i kadar parlıyor.
  Önünü görmek zorlaşıyor; yosunlu bölgeleri ezberleyerek ya da öbür duvardan tahmin ederek geçmen gerekiyor.
- Yosunlu duvarın kenarı soluk **yeşil ve tüylü** görünüyor; böylece "burada yosun var" diye anlayabiliyorsun.
- Sonsuz mağarada yosun ilk ~20 saniyeden sonra (5000 birim) başlıyor; tavanda, tabanda ya da ikisinde birden olabiliyor.
- Bölümlerde yosun elle konuyor (`yosunlar`); örnek olarak *Dar geçit*'e iki, *Uzun mağara*'ya bir yosun bölgesi koydum.
- Yutma oranı ayarlanabilir (`yosunYutma`): 1 yaparsan yosunlu duvar hiç görünmez (önceki planda yazdığım gibi "tamamen görünmez");
  bence o çok sert olduğu için şimdilik %15 görünür bıraktım. Bu bir **ÖRNEK** değer; sen denedikten sonra karar verelim.
- Testler: 41 birim testi (yosunun yankıyı yutması, yutma 1'de hiç görünmemesi, sonsuz mağarada üretim, bölüm dosyasından okuma) +
  90 oynanış kontrolü; hepsi geçiyor.

**Ekran görüntüsü:** `gunluk/2026-12-03/yosun.png` (tavandaki yeşil tüylü çizgi yosun; taban normal parlıyor)

**Nasıl denenir**
- Bilgisayarda: GitHub Desktop'ta Fetch/Pull, sonra `yanki/Yanki.html` → **Dar geçit** bölümü (yolun ortalarında tavanda yosun var).
- Sonsuz mağarada ~20 saniye uçunca yosunlar çıkmaya başlar.

**Senin kararın gereken konular**
- Yosun ne kadar "kör" etsin? (a) şimdiki gibi çok soluk (%15), (b) tamamen görünmez, (c) biraz daha görünür (%30).
- Önceki sorular hâlâ açık: bölüm ödülü (süre / yıldız), müziğin havası, sıradaki büyük özellik (Mor→Buz→Lav dünyaları ya da Android paketi).

**Sıradaki adım:** Cevap gelmezse Android deneme paketi için uygulama kabuğu hazırlığı (Capacitor) ya da his ayarı.

## 2026-12-01 (gece) — Mağara müziği
**Bu gece yapılanlar**
- Yankı'nın artık **müziği** var. Hiçbir ses dosyası kullanmadan, tamamen kodla üretiliyor (lisans derdi yok, oyun büyümüyor):
  - derinden gelen, yavaşça "nefes alan" bir **uğultu**,
  - la minör çevresinde, her biri ~8 saniye süren, yavaşça belirip sönen **yumuşak akorlar**,
  - ara ara yüksek, kısa **su damlası** notaları; mağaradaymış gibi yankılanıyorlar.
- Oyun sırasında damlalar sıklaşıyor ve müzik biraz açılıyor; menüde ve duraklatınca kısılıyor. Telefonda başka uygulamaya geçince
  müzik **susuyor**, dönünce devam ediyor. Sağ üstteki ses düğmesi müziği de kapatıyor.
- **Ayarlar**'da artık iki ayrı kaydırıcı var: **Ses efektleri** ve **Müzik** (müzik %0 yapılınca yalnız efektler kalır). Telefonda saklanıyor.
- Testler: 37 birim testi (nota frekansları, akor sırası, menü/oyun/duraklat ses düzeyi, müzik tercihinin saklanması) + 89 oynanış kontrolü
  (müziğin ilk dokunuşta başlaması, akor ve damlaların çalması, müzik %0'da susması) — hepsi geçiyor.
- Not: Müziği bu sanal bilgisayarda kulakla dinleyemiyorum; testler çaldığını ölçüyor ama **kulağa nasıl geldiğini sen söylemelisin**.

**Ekran görüntüsü:** `gunluk/2026-12-01/ayarlar_muzik.png`

**Nasıl denenir**
- Bilgisayarda: GitHub Desktop'ta Fetch/Pull, sonra `yanki/Yanki.html`'e çift tıkla, ekrana bir kez dokun (tarayıcı sesi ilk dokunuşta açar).
  Kulaklıkla dinlemeni öneririm: uğultu alçaktan geliyor.
- ⚙ → **Müzik** kaydırıcısıyla düzeyi değiştir; %0'da müzik susmalı, efektler kalmalı.
- Telefonda: `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (GitHub Pages açıksa).

**Senin kararın gereken konular**
- Müziğin havası nasıl? (a) böyle sakin ve gizemli kalsın, (b) daha ritmik/gerilimli olsun (oyun hızlandıkça hızlansın),
  (c) daha az belirgin, neredeyse yalnız uğultu ve damlalar.
- Pazar e-postasındaki sorular hâlâ açık (bölüm ödülü, sıradaki büyük özellik).

**Sıradaki adım:** Senin seçimine göre; cevap gelmezse **yankıyı yutan yosun bölgeleri** (listede sıradaki iş) ve Android deneme paketi hazırlığı.

## 2026-11-29 (gece) — Ayarlar ekranı ve ilk açılış öğreticisi
**Bu gece yapılanlar**
- **Ayarlar ekranı:** menüde sol üstteki **⚙** düğmesi; oyun sırasında da duraklatınca **⚙ Ayarlar**. İçinde:
  - **Ses düzeyi** (kaydırıcı; bırakınca örnek ses çalar),
  - **Titreşim** aç/kapa,
  - **Büyük yankı için basılı tutma:** Kısa / Normal / Uzun (yanlışlıkla büyük yankı çıkıyorsa "Uzun", zor çıkıyorsa "Kısa"),
  - **Düğmelerin yeri:** Sağ el / Sol el (solak oyuncu için duraklat ve ses düğmelerinin yeri değişir),
  - **Öğreticiyi yeniden göster.** Hepsi telefonda saklanıyor; oyunu kapatıp açınca kalıyor.
- **İlk açılış öğreticisi:** oyunu ilk kez oynayan birine ekranın altında küçük bir kutu, 3 adım: "Dokun: kanat çırp ve yankı gönder"
  (3 kez) → "Basılı tut: büyük yankı" → "Ateş böceklerini topla". Her adım yapılınca sıradakine geçiyor; yapamayan takılıp kalmasın
  diye bir süre sonra kendiliğinden geçiyor. Bir kez bitince bir daha çıkmıyor (ayarlardan yeniden açılabilir).
- Oyun Atölyesi için: oyunun adresine `?bolum=dar_gecit` gibi bir ek konunca o bölüm doğrudan açılıyor (Atölye'ye "bu bölümü oyna" gelecek).
- Müzik henüz olmadığı için ayarlarda müzik düzeyi yok; müzik eklenince gelecek (listede).
- Testler: 33 birim testi + 84 oynanış kontrolü (ayarların uygulanması ve saklanması, sol el yerleşimi, öğreticinin başlayıp ilerlemesi,
  doğrudan bölüm açma dahil); hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-11-29/ayarlar_ekrani.png`, `ogretici.png`, `menu.png`

**Telefonda nasıl denenir**
- Bilgisayarda: GitHub Desktop'ta Fetch/Pull, sonra `yanki/Yanki.html`'e çift tıkla. İlk oyunda öğretici çıkar; menüde ⚙'ye bas.
- Telefonda: GitHub Pages açıksa `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` (açık değilse aşağıdaki haftalık incelemeye bak).

## Haftalık inceleme (23–29 Kasım 2026) — Oyun Atölyesi + Yankı

**Bu hafta eklenenler**
- *Yankı:*
  - sarkıt ve dikitler (sonra "duvardan uzayan kaya" görünüşü), duraklat düğmesi, yumuşak başlangıç;
  - öldürmeyen tehlikeler: örümcek ağı ve su damlası;
  - **önü tamamen kör** (senin kararın: ateş böcekleri dahil her şey yalnız yankıyla görünür);
  - **bölümler** (menüde bölüm listesi, bölüm sonu ekranı, en iyi süre, 3 örnek bölüm) ve ayarların/bölümlerin tek dosyaya taşınması;
  - **ayarlar ekranı** ve **öğretici**;
  - mobil oyun yol haritası (uygulama kabuğu, otomatik paket, mağaza öncesi tam test kuralı).
- *Oyun Atölyesi:*
  - **Mekânlar** sekmesi (köyün 88 kapısı, 43 meşalesi, iç mekânlar, zeminler);
  - **Alan rehberi** (her kutunun ne işe yaradığı; açıklaması eksik 129 alana açıklama);
  - **Arayüz** (menü renkleri, yazı tipleri, logo, müzik, yapımcılar) ve oyuncunun 59 yeni ayarı (bankta oturma, tekme, omuz kamerası…);
  - **Yankı düzenleyicisi** (Yankı'nın ayarları ve yandan görünüşlü bölüm düzenleyici: sarkıt, ağ, damla, böcek, duvar; dar yer uyarısı).

**Denemen gereken 5 şey**
1. *Atölye → Yankı'yı düzenle → Bölümler:* kendi küçük bölümünü yap. **Bölüm ekle**, birkaç sarkıt ve ateş böceği koy, sonra
   **Kaydet** ve **Oyna**. Tarayıcıda menüden bölümünü seç.
2. *Yankı → İlk uçuş:* sonuna kadar uç. "Bölüm bitti" ekranında sürene bak, sonra daha hızlı bitirmeyi dene.
3. *Yankı'da ⚙:* "Basılı tutma"yı Kısa/Uzun yapıp hangisi sana rahat geliyor dene. Bulduğun ayarı bana yaz.
4. *Atölye → Oyun içeriğini aç → Genel → Arayüz:* menünün vurgu rengini değiştir, Unreal'de oyunu aç ve menüye bak.
5. *Telefonda Yankı:* GitHub'da oyun_atolyesi deposu → **Settings → Pages** → Branch: **main**, klasör: **/ (root)** → **Save**.
   Birkaç dakika sonra `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/` adresini telefonda aç, tarayıcı menüsünden
   "Ana ekrana ekle" de. Yeni gelen öğreticiyi telefonda dene.

**Tasarım ve yön soruları** (cevabını sohbete yazman yeterli)
- *Bölümlerde ödül:* (a) yalnız en kısa süre (şimdiki), (b) ateş böceklerine göre 1–3 yıldız, (c) ikisi birden (yıldız + süre).
- *Sıradaki büyük Yankı özelliği:* (a) **müzik** (kodla üretilen mağara ambiyansı), (b) **yankıyı yutan yosun** bölgeleri,
  (c) **Mor → Buz → Lav** dünyaları (renk, ses, fizik farkı), (d) **uygulama kabuğu** (telefona kurulabilen Android paketi).
- *Atölye'de önce hangisi:* (a) seçilebilir bedenler (ana menüdeki karakter seçimi), (b) dekor nesneleri ve binaları taşıma
  (oyun tarafı hazır olunca), (c) konuşma ağacı (diyalog) düzenleyicisi.

**Gelecek haftanın planı**
- *Yankı:* müzik ve müzik düzeyi, Atölye için uçuş önizlemesine yardımcı olacak küçük işler, sonra yosun ya da senin seçtiğin özellik;
  uygulama kabuğunun ilk denemesi (Android için imzasız deneme paketi).
- *Atölye:* seçilebilir bedenler ve modeller.json; Yankı düzenleyicisine "bu bölümü oyna" ve uçuşun önizlemesi.

**Ekran görüntüsü serisi (bu hafta)**
- *Yankı:* `gunluk/2026-11-23/sarkit_dikit.png` → `gunluk/2026-11-25/ag_ve_damla.png` → `gunluk/2026-11-27/menu_bolumler.png` →
  `gunluk/2026-11-27/bolum_bitti.png` → `gunluk/2026-11-29/ayarlar_ekrani.png` → `gunluk/2026-11-29/ogretici.png`
- *Atölye* (kök klasörde): `gunluk/2026-11-24/mekanlar.png` → `gunluk/2026-11-26/arayuz_renkler.png` →
  `gunluk/2026-11-28/yanki_bolum_duzenleyici.png` → `gunluk/2026-11-28/yanki_dar_yer.png`

## 2026-11-27 (gece) — Bölümler geldi; ayarlar ve bölümler artık bir dosyada
**Bu gece yapılanlar**
- Senin kararınla (ayarlar + el yapımı bölümler) Yankı'nın tarafı tamamlandı:
  - Oyunun bütün his ayarları (yerçekimi, kanat gücü, yankının süresi, sarkıt sıklığı…) ve bölümleri artık tek bir dosyada:
    `yanki/icerik/yanki.json`. Her alanın anlamı `yanki/icerik/BICIM.md`'de. Oyun Atölyesi bu dosyayı düzenleyecek (sıradaki Atölye gecesi).
  - **Başlangıç ekranı** değişti: **∞ Sonsuz mağara** düğmesi (eskisi gibi her seferinde yeni mağara) ve altında **Bölümler** listesi.
    Ekranın boş bir yerine dokunmak da eskisi gibi sonsuz mağarayı başlatır.
  - **Bölümler:** her bölümün mağara şekli, sarkıt/dikitleri, ağları, damlaları ve ateş böcekleri elle yerleştirilmiş; her oynayışta aynı.
    Üstte bölümün adı ve ne kadar yol kaldığını gösteren ince bir çubuk var. Sonunda bir **çıkış** var; o da (önü kör kuralı) yalnız yankı
    değince yeşil bir perde olarak görünüyor.
  - Sona varınca **"Bölüm bitti!"**: süre, toplanan ateş böcekleri, puan ve **en iyi süre**. **Tekrar oyna** ya da **Menü**.
    En iyi süre telefonda saklanıyor ve menüde bölümün yanında görünüyor (✓ 16.5 sn gibi).
  - Bölümde çarparsan aynı bölüm baştan başlar. Duraklatma ekranına **Menü** düğmesi eklendi.
- Denemen için **3 ÖRNEK bölüm** koydum: *İlk uçuş* (geniş, kolay), *Dar geçit* (kıvrımlı, sarkıt sırası, ağ ve damlalar),
  *Uzun mağara* (duvarı sabit bir "tohumdan" çizilen uzun bölüm). Bunlar örnek; asıl bölümleri sen Atölye'de yapacaksın.
- Bir bölümün hiçbir yerinde yarasanın geçemeyeceği kadar dar yer olmadığını ölçen bir **geçit denetimi** yazdım; Atölye'de dar yerleri
  kırmızı göstermek için kullanılacak.
- Testler: 29 birim testi (otomatik pilot üç bölümü de baştan sona bitiriyor; aynı bölüm hep aynı) + 69 oynanış kontrolü (telefonda bölüm
  seçme, bitirme, en iyi sürenin saklanması, Yanki.html'in gömülü bölümlerle açılması dahil). Hepsi geçiyor.

**Ekran görüntüleri:** `gunluk/2026-11-27/menu_bolumler.png`, `bolumde.png`, `bolum_bitti.png`

**Nasıl denenir**
- Bilgisayarda: GitHub Desktop'ta Fetch/Pull, sonra `yanki/Yanki.html`'e çift tıkla. Menüde **İlk uçuş**'a tıkla, sonuna kadar uç.
- Telefonda: GitHub Pages açıldıysa bağlantıyı yenile (açık değilse: GitHub'da depo → Settings → Pages → "main" ve "/ (root)" → Save;
  bağlantı `https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/`).

**Senin kararın gereken konular**
- Bölümlerde puan yerine **en kısa süre** öne çıkıyor (sonsuz mağarada rekor puan kalıyor). İstersen bölümlerde ateş böceği sayısı da
  "yıldız" gibi ödüle dönüşebilir (ör. hepsini toplarsan 3 yıldız). Böyle bir şey ister misin?

**Sıradaki adım:** Atölye gecesinde **Yankı düzenleyicisi** (ayarlar sayfası + yandan görünüşlü bölüm düzenleyici); Yankı'nın bir sonraki
gecesinde **ayarlar ekranı** (ses/müzik düzeyi, titreşim, dokunma hassasiyeti) ve ilk açılış öğreticisi.

## 2026-11-25 (gündüz, 2) — Sarkıtlar artık duvardan uzuyor; Atölye'den düzenleme planı
- Sarkıt ve dikitlerin görünüşü değişti: kökleri duvarın içine gömülü ve genişliyor, kenarları hafif pürüzlü ve eğri; kenar çizgileri
  duvarın kenar çizgisine bağlanıyor. Artık duvarın üstüne konmuş üçgen gibi değil, kayadan uzayan sivri gibi görünüyorlar.
- Senin seçiminle (**ayarlar + el yapımı bölüm**) iki iş sıraya girdi: Yankı gecesinde Yankı'nın ayarları ve bölümleri bir dosyaya
  (`yanki/icerik/yanki.json`) taşınacak ve menüye bölümler gelecek; ardından Atölye gecesinde Oyun Atölyesi'ne **Yankı düzenleyicisi**
  gelecek (ayarlar ve yandan görünüşlü bölüm düzenleyicide sarkıt/dikitleri tek tek koyup sürükleme).

## 2026-11-25 (gündüz) — Önü tamamen kör (senin isteğin)
- Yarasanın kendi ışığını kaldırdım: artık yakınındaki duvarlar, sarkıtlar, ağlar ve damlalar kendiliğinden görünmüyor.
- **Ateş böcekleri de artık parlamıyor**: onları da yalnız yankı değdiğinde, kısa bir süre görüyorsun; sonra sönüyorlar.
- Ekranda yarasanın kendisi ve yankı halkaları dışında hiçbir şey yok; her şeyi yankıyla bulman gerekiyor.
- Testlere bir piksel denetimi ekledim: yankı yokken ekranın ön tarafında parlayan hiçbir nokta olmamalı (geçiyor). 19 birim + 58 oynanış kontrolü.
- **Denemek için:** GitHub Desktop'ta Fetch/Pull, sonra `Yanki.html`'e çift tıkla (ya da sohbetteki dosyayı indir).

## 2026-11-25 (gece) — Örümcek ağları ve su damlaları
**Bu gece yapılanlar**
- Mağarada artık **öldürmeyen** iki tehlike var (ilk ~15 saniyeden sonra):
  - **Örümcek ağı:** geçidin ortasında asılı duruyor. Takılırsan **"Ağa takıldın!"** yazıyor, kanatlarına ağ telleri yapışıyor ve
    2 saniye kadar **kanat çırpışın zayıflıyor**, biraz da yavaşlıyorsun. Dikkatli olmazsan sonra bir sarkıta ya da yere çarpabilirsin.
  - **Su damlası:** tavanda asılı; yanına yaklaşınca **kopup düşüyor**. Üstüne düşerse **"Islandın!"** yazıyor, kanatlarından su
    damlıyor ve 4 saniye boyunca **ağırlaşıyorsun** (daha hızlı düşüyorsun, daha sık kanat çırpman gerekiyor).
- İkisi de duvarlar gibi yalnız **yankı değince** ya da yarasanın yakınına gelince görünüyor. Ekranın altında kalan süre yazıyor
  ("Ağ: kanat zayıf 1.4 sn"). Her birinin kendi sesi var; telefonda kısa titreşim.
- Sivrilerin dibine konmuyorlar (aynı yerde hem sarkıt hem ağ olmasın).
- Bilgisayarda çift tıklanan **Yanki.html** güncellendi.
- Testler: 18 birim testi (ağ ve damlanın etkisi, damlanın yaklaşınca kopması, etkinin süre sonunda geçmesi, yankıyla görünme) +
  56 otomatik oynanış kontrolü; hepsi geçiyor.

**Nasıl denenir**
- **Bilgisayarda:** GitHub Desktop'ta **Fetch origin → Pull origin**, `oyun_atolyesi\yanki\Yanki.html`'e çift tıkla. 15–20 saniye uç;
  yankı attıkça önünde beyaz bir ağ ya da mavi bir damla görebilirsin. Ağa gir: kanat çırpışın zayıflamalı.
- **Telefonda** (GitHub Pages açıksa): https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/

**Ekran görüntüleri**
![Ağa takılan yarasa, önünde bir damla](gunluk/2026-11-25/ag_ve_damla.png)

**Küçük kararlar (ben seçtim)**
- Değerler ÖRNEK: ağ kanat gücünü %28 azaltıyor (2,2 sn), damla yerçekimini %30 artırıyor (4 sn). Oynayınca fazla/az gelirse söyle.

**Senin kararın gereken konular**
- Önceki sorular hâlâ açık: yarasa soldan sağa mı, aşağıdan yukarı mı uçsun; Mor/Buz/Lav bölümleri ve yol ayrımları uygun mu?
  Cevabını gece çalışmasının sohbetine yazabilirsin.

**Sıradaki adım**
- Yankıyı yutan yosun bölgeleri (o bölgede duvarlar görünmez); ardından bölüm sistemi (senin onayınla).

## 2026-11-23 (gece) — Sarkıtlar, dikitler, duraklat ve yumuşak başlangıç
**Bu gece yapılanlar**
- **Sarkıt ve dikitler:** Mağaranın tavanından sarkan ve yerden yükselen sivri kayalar geldi. Duvarlar gibi onlar da **yalnız yankı
  değince** (ya da yarasanın kendi soluk ışığına girince) görünüyor; çarparsan oyun biter ("Sarkıta çarptın"). Her birinin yanında
  her zaman geçilecek kadar yer bırakıyorum; oyunun başında (ilk ~10 saniye) hiç yok, ilerledikçe biraz sıklaşıyorlar.
  Ateş böcekleri artık sivrilerin içine düşmüyor.
- **Duraklat:** Oyun sırasında sol üstte **❚❚** düğmesi. Basınca oyun durur, "Duraklatıldı — Devam etmek için dokun" yazar ve altında
  **Yeniden başla** düğmesi çıkar. Telefonda başka uygulamaya geçip dönersen oyun kendiliğinden bu ekranda bekler. Bilgisayarda **Esc** ya da **P**.
- **Yumuşak başlangıç:** Telefonda denemenden haber gelmediği için zorluğu kendim yumuşattım: hızlanma ve mağaranın daralması ilk
  ~25 saniyede çok yavaş başlıyor, kıvrımlar da daha yavaş geliyor. Sonrası eskisi gibi zorlaşıyor.
- Bilgisayarda çift tıklanan **Yanki.html** güncellendi.
- Testler: 15 birim testi (otomatik pilot 4 farklı mağarada 50 saniye sarkıtlara çarpmadan uçabiliyor; sarkıta çarpınca biter;
  duraklatınca zaman durur) + 54 otomatik oynanış kontrolü; hepsi geçiyor.

**Nasıl denenir**
- **Bilgisayarda:** GitHub Desktop'ta **Fetch origin → Pull origin**, `oyun_atolyesi\yanki\Yanki.html`'e çift tıkla. ~10 saniye uç:
  yankı attıkça tavandan sarkan ve yerden çıkan sivriler görünmeli. **P**'ye bas: oyun durmalı; tekrar Boşluk: devam.
- **Telefonda** (GitHub Pages açıksa): https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/ — sol üstteki ❚❚ ile duraklat,
  başka uygulamaya geçip geri dön: "Devam etmek için dokun" görünmeli.

**Ekran görüntüleri**
![Sarkıt ve dikit](gunluk/2026-11-23/sarkit_dikit.png)
![Duraklatıldı](gunluk/2026-11-23/duraklat.png)

**Senin kararın gereken konular**
- **Zorluk:** Oyunu oynadıysan: başı kolay mı, sarkıtlar çok mu sık? Kısaca yazman yeterli, ayarları ona göre değiştiririm.
- Önceki sorular hâlâ açık: yarasa (A) soldan sağa mı, (B) aşağıdan yukarı mı uçsun; Mor/Buz/Lav bölümleri ve yol ayrımları uygun mu?
  Cevabını gece çalışmasının sohbetine yazabilirsin.

**Sıradaki adım**
- Ölümcül olmayan tehlikeler: örümcek ağı (yavaşlatır) ve su damlası (ağırlaştırır).

## 2026-11-21 (gece) — Geniş ekrana tam sığıyor, mağara akarak beliriyor
**Bu gece yapılanlar** (senin ekran görüntülü geri bildirimin)
- **Ekrana sığma:** Geniş bilgisayar ekranında oyun artık pencerenin tamamını dolduruyor. Önceden oyun alanı belli bir genişlikte
  duruyordu ve sağda kalan şerit hiç temizlenmediği için orada eski karelerin izleri (yeşil lekeler) birikiyordu. Artık her
  karede bütün ekran baştan çiziliyor; çok dar ya da çok geniş ekranlarda oyun ortalanıyor, kenarlar koyu kalıyor.
- **Akıcı belirme:** Duvarlar artık "pencere pencere" değil, yankı dalgası ilerledikçe duvar boyunca **akarak** beliriyor ve yavaşça
  sönüyor. Yankı değdiği anda duvar birden parlamıyor, saniyenin onda biri içinde yumuşakça aydınlanıyor; yan yana parçalar
  arasındaki keskin sınırlar ve basamaklar kalktı. Kayanın içe doğru kararması da daha yumuşak.
- Bilgisayarda çift tıklanan **Yanki.html** de güncellendi.
- Testler: 11 birim testi (yan yana duvar parçaları arasında ani parlaklık sıçraması olmadığını ölçen yeni test dahil) +
  44 otomatik oynanış kontrolü: telefonlar ve 4 farklı bilgisayar ekranı (senin 1916×939 ekranın dahil); her birinde ekranın
  tamamının her karede yeniden çizildiği denetleniyor. Hepsi geçiyor.

**Nasıl denenir**
- **Bilgisayarda:** GitHub Desktop'ta **Fetch origin → Pull origin**, sonra `oyun_atolyesi\yanki\Yanki.html`'e çift tıkla. Tarayıcıyı tam
  ekran yap (F11) ve oyna: sağda şerit ya da leke kalmamalı; duvarlar yankıyla akarak görünmeli.
- **Telefonda:** GitHub Pages açıksa aynı bağlantı (https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/); oyunu bir kez kapatıp aç.

**Ekran görüntüleri**
![Senin ekran boyutunda (1916×939)](gunluk/2026-11-21/genis_ekran.png)
![Çok geniş ekran (2560×1080)](gunluk/2026-11-21/cok_genis_ekran.png)
![Telefonda](gunluk/2026-11-21/telefon_ucus.png)

**Küçük kararlar**
- Geniş ekranda ileriyi daha çok görüyorsun (ekran ne kadar genişse o kadar). Bu bilgisayarda oyunu biraz kolaylaştırıyor;
  istersen geniş ekranda görüşü sınırlayıp yanları koyu bırakabilirim.

**Senin kararın gereken konular**
- Önceki sorular hâlâ açık: yarasa (A) soldan sağa mı, (B) aşağıdan yukarı mı uçsun; Mor/Buz/Lav bölümleri ve yol ayrımları uygun mu?
  Cevabını gece çalışmasının sohbetine yazabilirsin.

**Sıradaki adım**
- Duraklat düğmesi, ardından sarkıt ve dikitler.

## 2026-11-19 (gece) — Yankı doğdu: telefonda oynanabilen ilk sürüm
**Bu gece yapılanlar**
- Yarasa oyunu **Yankı**'yı sıfırdan, telefonda oynanacak şekilde kurdum. Oyun Atölyesi deposunun içinde ama araçtan
  ayrı, kendi `yanki` klasöründe; kendi planı, yapılacaklar listesi ve günlüğü var.
- **Nasıl oynanıyor:** Mağara zifiri karanlık. Ekrana **dokununca** yarasa kanat çırpıp yükselir ve küçük bir **yankı** gönderir;
  yankı dalgası duvarlara değince duvarlar mor renkte bir an parlar, sonra yavaşça söner. **Basılı tutarsan** çok daha uzağa
  giden **büyük yankı** çıkar (alttaki mavi çubuk dolunca, ~5 saniyede bir). Yeşil **ateş böcekleri** +5 puan.
  Tavana ya da yere çarpınca oyun biter; skor ve **rekor** görünür, dokununca yeni (her seferinde farklı) bir mağara başlar.
- Mağara başta düz ve geniştir, ilerledikçe **kıvrılır, daralır** ve yarasa hızlanır.
- Sesler kodla üretildi (yankı "tık"ı, büyük yankı, böcek, çarpma); sağ üstte **ses düğmesi**. Çarpınca telefon kısa titrer (Android).
- **Uygulama gibi:** Telefonda ana ekrana eklenince kendi simgesiyle, tam ekran açılır; bir kez açtıktan sonra **internetsiz de** çalışır.
- Testler: 10 birim testi (mağara hiç kapanmıyor, otomatik pilot 40 saniye uçabiliyor vb.) + Pixel 7 ve iPhone 14 öykünmesiyle
  31 otomatik oynanış kontrolü (dokunma, büyük yankı, çarpma, yeniden başlama, ses düğmesi, internetsiz açılış); hepsi geçiyor.

**Bilgisayarda nasıl oynanır** (eklendi, 19.11): GitHub Desktop'ta **Fetch origin → Pull origin**, sonra `oyun_atolyesi\yanki`
klasöründeki **Yanki.html** dosyasına çift tıkla. Tarayıcıda açılır; **Boşluk** (ya da fare tıkı) = kanat çırp, basılı tut = büyük yankı.

**Telefonda nasıl denenir** (bir kerelik kurulum, 1 dakika)
1. Bilgisayardan GitHub'da `oyun_atolyesi` deposunu aç → üstte **Settings** → soldan **Pages**.
2. "Build and deployment" altında **Source: Deploy from a branch**, **Branch: main**, klasör **/ (root)** seç → **Save**.
3. 1–2 dakika sonra oyun şu adreste açılır: **https://harunyetkin.github.io/oyun_atolyesi/yanki/oyun/**
   Bu bağlantıyı telefonuna gönder (kendine e-posta/WhatsApp) ve aç.
4. Ana ekrana ekle: **Android (Chrome):** sağ üstteki ⋮ → "Ana ekrana ekle". **iPhone (Safari):** alttaki paylaş düğmesi → "Ana Ekrana Ekle".
5. Oyna: dokun, basılı tut, ateş böceklerini topla. Rekorunu kır.
Sonraki gecelerde yaptığım değişiklikler aynı bağlantıya kendiliğinden gelir (telefonda oyunu bir kez kapatıp açman yeter).

**Ekran görüntüleri**
![Menü](gunluk/2026-11-19/menu.png)
![Uçuş: yankıyla görünen duvarlar ve ateş böceği](gunluk/2026-11-19/ucus.png)
![Çarpınca](gunluk/2026-11-19/bitti.png)

**Küçük kararlar (ben seçtim, istersen değiştiririz)**
- Yarasa soldan sağa uçuyor (eski Yankı gibi), telefon dik tutuluyor. Dik ekranda ileriyi daha az görürsün; bu yüzden
  hız biraz düşük ve büyük yankı uzağı gösteriyor.
- Kanat çırpmak her seferinde küçük bir yankı da gönderiyor (ayrı bir düğme yok): tek parmakla oynansın diye.
- Duvarlar hem tavanda hem tabanda öldürücü; sarkıt, örümcek ağı gibi şeyler henüz yok (sırada).

**Senin kararın gereken konular**
- **Yön:** Yarasa (A) soldan sağa mı uçsun (şimdiki), yoksa (B) telefonun dikliğine uygun olarak **aşağıdan yukarı**, bacadan
  çıkar gibi mi? (B) dik ekranda ileriyi daha çok gösterir ama eski Yankı'dan farklı olur.
- **Bölümler:** PLAN'daki Mor → Buz → Lav bölümleri ve yol ayrımları önerimi uygun buluyor musun? Onaylarsan sıraya alırım.
- Cevabını gece çalışmasının sohbetine ya da `yanki/GERI_BILDIRIM.md`'ye yazabilirsin.

**Sıradaki adım**
- Telefonda deneyince söylediklerine göre his ayarı; sonra duraklat düğmesi ve sarkıt/dikitler.
