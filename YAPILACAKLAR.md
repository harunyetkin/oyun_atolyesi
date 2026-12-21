# Yapılacaklar

Her madde yaklaşık bir günlük çalışmadır. Sıra önemlidir; üstten başla.

> Not (2026-11-15): Oyun Unreal Engine 5.8'e geçti (`hikaye_oyun/unreal`). İçerik biçimi aynı (`icerik/*.json`, BICIM.md); araç yine bu dosyaları düzenler. Godot'ya özel alanları (ör. `tur: mh` görünüm parçaları) yeni iş olarak ekleme; MetaHuman görünüm alanları BICIM.md'ye eklenince araca taşı.

## Sırada
- [ ] **Yankı'nın yenilikleri Atölye'ye (Harun'un kararı 12.12: gece ajanı yalnız Atölye'yi geliştirir; Yankı'ya eklemeleri Harun gündüz yaptırır):**
      Her gece ilk iş, gündüz Yankı'ya eklenen ayar ya da içerik türlerini (yanki/icerik/BICIM.md "Değişiklikler") almaktır. ~~Yarasa sürüsü,
      süzülme, engel aralığı~~ (12-10), ~~element haritaları + Buz~~ (12-12), ~~Ateş, Rüzgâr, Şimşek, Toprak; geri sayım; yarasa nişanı ve canlanma~~ (12-13).
- [ ] **Yankı'nın 05.12 değişiklikleri Atölye'ye** (Yankı gecesinde oyuna eklenince): ~~`bocekBasinaEnerji` ayarı~~ (2026-12-08), yarasa sürüsü ayar kartı (ve bölüm düzenleyicisinde sürü aracı, bölüm modu geri açılırsa), bölüm modu kapalıyken
      Bölümler sekmesinin davranışı. "Büyük yankı" → "Sonik dalga" adı ve "bölümler şimdilik kapalı" notu 2026-12-06'da yapıldı.
- [ ] **Strateji ve yerleşim için özel görünümler** (genel form 2026-12-02'de geldi; her alan şimdiden düzenlenebilir). Sıradaki özel
      görünümler, aşağıdaki uzun maddedeki "en kullanışlısı" notlarına göre: ~~(1) `olaylar.json` olay düzenleyicisi~~ (2026-12-06'da geldi), ~~(2) `devlet.yenilikler` çağ sütunlu yenilik ağacı~~ (2026-12-11), ~~(3) hazır haritalarda illere tıklayıp ülke/kültür/din değiştirme~~ (2026-12-08'de geldi; harita.json ızgarasından çizim), (3 eski not) `onizleme.jpg` üstünde
      illere tıklayıp ülke/kültür/din değiştirme, ~~(4) `harita3d.json` kale parçaları için üstten sürükle-bırak kroki~~ (2026-12-16), ~~(5) `halk.json`
      programlarının günlük saat şeridi~~ (2026-12-13), ~~(6) kimlik alanlarında açılır listeler~~ (2026-12-14: rol programı/binaları/satılan eşyalar, genel rol, başlangıç eşyaları; modeller çoğunlukla Unreal yolu olduğu için şimdilik yok — yeni bağlantı: genelForm.ts KIMLIK_KURALLARI).
- [ ] (Ayrıntılı istek listesi) **Strateji içeriği (hikaye_oyun 2026-11-29, oyunun yeni ana yönü):** yeni klasör `icerik/strateji/` — `kurallar.json`
      (harita üretim ayarları, arazi türleri ve renkleri, takvim, görünüm, kamera) ve `isimler.json` (ad heceleri, ülke ad kalıpları)
      için form düzenleyicisi; renkler renk seçiciyle, `[en az, en çok]` alanları iki kutuyla. Biçim: hikaye_oyun/icerik/BICIM.md
      "strateji/". İleride: tohumla harita önizlemesi (oyunun üreticisinin aynısı gerekir; şimdilik yalnız form).
      Ek (Aşama 2): `kurallar.json` "kisiler" (özellik listesi id/ad/zıt düzenleyicisi, ölüm olasılığı [yaş, olasılık] tablosu, veraset
      seçimi) ve `isimler.json` erkek/kadın adları, hanedan kalıpları.
      Ek (Aşama 3-6): "ekonomi" (vergi düzeyleri, yapılar listesi), "askeri", "diplomasi" (ilişki etkenleri, eşikler, teklif ayarları),
      "yonetim" (konsey koltukları listesi id/ad/nitelik/açıklama; "sadakat" alt nesnesi) ve özelliklere `etkiler` anahtar-sayı
      düzenleyicisi (yz_savas, yz_guc_orani, yz_hediye, sadakat, hukumdar_sadakat, iliski). Hepsi BICIM.md "strateji/".
      Ek (Aşama 7): yeni dosya `strateji/olaylar.json` — olay düzenleyicisi (başlık, metin ve yer tutucular, koşullar formu, seçenekler
      listesi, her seçeneğe sonuç satırları: tür açılır listesi + hedef + değer + olasılık; "ilk seçenek varsayılan" uyarısı).
      Ek (2026-11-30, doğa): `kurallar.json` "kaynaklar" (14 kaynak; araziler, iklim, gelir, gereken yapı, etkiler), "afetler"
      (aylar, süre, etkiler, yayılma), "doga" (hasat, mevsim etkileri; iklim kuşağı dizileri), arazi türlerine verimlilik/mevsim
      renkleri/ağaç yoğunluğu; olaylarda `afet` koşulu ve `afet_kisalt` sonucu. İleride: harita önizlemesinde kaynak/afet katmanı.
      Ek (2026-11-30, gerçek dünya): yeni dosyalar `strateji/kulturler.json` (dinler: id/ad/grup/renk; kültürler: ad listeleri ve
      hanedan adları — liste düzenleyici) ve `strateji/senaryo_1000.json` (ülkeler + tarihî hükümdar formu; iller: ad, enlem/boylam,
      ülke/kültür/din açılır listeleri, başkent, nüfus çarpanı; nehir girişleri; iklim kutuları). En kullanışlısı: `harita_anadolu.json`
      yüksekliğini arka plan resmi olarak çizip illeri haritaya tıklayarak koymak, iklim kutularını sürükleyerek çizmek. `kurallar.json`
      "inanc" formu ve `harita.senaryo` seçimi (boş = rastgele dünya). Biçim: BICIM.md "Gerçek dünya senaryosu".
      Ek (2026-11-30, 105): senaryoya `ticaret_yollari` (durak listesi; haritada tıklayarak çizmek en kullanışlısı) ve
      `tarihi_olaylar` (tür seçimine göre form: savaş / istila / ayrılık / haber); kurallar.json "ticaret", "birlikler" (üçlü
      [piyade, okçu, süvari] alanları üç kutu), "yasalar" (yasa → seçenekler → etkiler anahtar-sayı), "yonetim".unvan formları.
      Biçim: BICIM.md "Ticaret, birlikler, yasalar, unvanlar, tarih".
      Ek (2026-11-30, 108): kurallar.json denge alanları: "ekonomi" idare_gideri / israf_esigi / israf_orani; "askeri" parali
      (alt form) ve yz_genis_savas_carpani; "yonetim".sadakat hizip (onay kutusu), genis_toprak_*, uzaklik_*, zengin_*. Biçim: BICIM.md "Denge (108)".
      Ek (2026-11-30, 109): kurallar.json "entrika" formu (sayı alanları), konsey koltuğu `casusbasi`, özellik etkisi `yz_entrika`.
      Biçim: BICIM.md "Entrika (109)".
      **Değişti (2026-11-30, 110): gerçek dünya senaryosu kaldırıldı** (`senaryo_1000.json`, `harita_anadolu.json` yok; yukarıdaki
      "gerçek dünya" maddesi geçersiz). Yerine **hayali hazır haritalar**: `kurallar.json` `harita.haritalar` (liste) + `varsayilan`;
      her harita `strateji/haritalar/<kimlik>/` (senaryo.json sürüm 2: ad, açıklama, zorluk, ülkeler, iller + sabit `kaynaklar`,
      ticaret yolları, olaylar; harita.json ızgaraları: yükselti, il, arazi, sıcaklık, nem, nehir; `renk.jpg`, `kabartma.png`,
      `onizleme.jpg`). Atölye için öneri: (1) harita listesi + her haritanın adı/açıklaması/olay ve devlet formları;
      (2) `onizleme.jpg` üstünde illere tıklayıp ülke/kültür/din/kaynak değiştirme; (3) yeni harita için üreticinin tarif formu
      (lekeler, dağ çizgileri, enlem, nem, il/devlet sayısı) ve "üret" düğmesi (`python araclar/hayali_harita_uret.py <kimlik>`).
      `kulturler.json` sürüm 2 (hayali kültür/inanç; liste düzenleyici aynı). Biçim: BICIM.md "Hazır (hayali) haritalar".
      Ek (2026-11-30, 111): yeni dosya **`strateji/harita3d.json`** (sürüm 1; 3B harita görünümü): arazi kabartması (alt_bolme,
      kabartma_cm, dag_usu), su (malzeme, dalga, dis_renk), ağaç türleri (model, boy_cm, malzeme_degistir), yerleşim (ev listesi,
      nüfus başına ev, kale `parcalar[] { model, olcu, boy_cm, konum [x,y], yaw }`, iskele, sandal), bayrak, gemi, kervan, asker.
      Atölye: sayılar için form + model yolları için seçici; kale parçaları için küçük bir üstten görünüm (parçaları sürükleyip koymak).
      Senaryoya `kapak` (menü arka planı, 1920×1080 JPG) eklendi; kurallar.json `kamera.yakin_egim/uzak_egim`, `gorunum.kar_cizgisi`.
      Biçim: BICIM.md "harita3d.json" ve "kapak.jpg".
      Ek (2026-11-30, 112): harita3d.json sürüm 2 — `temalar` (kültür grubu → ev listesi, ev boyu, kale parçaları; sürükle-bırak kale
      kroki editörü işe yarar), `agaclar.turler` / `agaclar.arazi` (arazi × bitki türü yoğunluk tablosu: ızgara form), `nehir_kiyisi`.
      Yeni dosya `strateji/kultur_temalari.json` (tema adı, tarifi, kıyafet renk eşlemesi: renk seçici, renkler terzi PALET adları).
      Tarifte `iklim_lekeleri` (haritada elips çizerek nem +/−), `nem_cesit`, `nehir_esigi`. Biçim: BICIM.md "harita3d.json sürüm 2".
      Ek (2026-11-30, 116): `kurallar.json` sürüm 2 — üç yeni form: **"gelisim"** (şöhret kademeleri tablosu: ad, eşik, etkiler
      anahtar-sayı; "san" sayı alanları; yaşam odakları listesi: id/ad/nitelik açılır listesi/açıklama; hedefler listesi: tür açılır
      listesi, değer, süre, ödül, roller çoklu seçim), **"devlet"** (çağ adları; yenilikler listesi: çağ, maliyet, "gerekli" çoklu seçim
      — en kullanışlısı çağ sütunlarında okla bağlı bir yenilik ağacı görünümü; etkiler anahtar-sayı; "arastirma", "istikrar", "borc"
      sayı alanları), **"esaret"** (sayı alanları + "erzak" alt formu). Yapılar formuna `yenilik` (yenilik açılır listesi) ve
      `arastirma` alanları. Biçim: BICIM.md "Gelişim, devlet ve esaret (116)".
- [ ] **Yerleşim kuralları (hikaye_oyun 2026-11-30, 117):** yeni dosya `icerik/yerlesim/yerlesim.json` — türler (mezra, köy, kale,
      kasaba, şehir, başkent, açık arazi: ölçüler, yol genişlikleri, bina listesi: bina açılır listesi + adet aralığı + yer açılır
      listesi + koşul), kültür düzenleri (düzen açılır listesi, aralık alanları), arazi, sur ve bina ölçüleri (bina formu: cephe/derinlik/
      yükseklik, kültüre göre ölçü tablosu, ileride kültüre göre model seçici). En kullanışlısı: seçilen tür + kültür + tohum için
      düzenin üstten önizlemesi (hikaye_oyun `araclar/yerlesim/onizle.py` ile aynı çizim; oyunun C++ üreticisi gelince ondan).
      Biçim: hikaye_oyun/icerik/BICIM.md "yerlesim/yerlesim.json".
- [ ] **Yerleşim modelleri (hikaye_oyun 2026-12-01, 119):** yeni dosya `icerik/yerlesim/modeller.json` — model kataloğu (yol,
      grup, `on_yaw` açılır listesi 0/90/180/270, `hedef` cephe/derinlik/yükseklik, `esas` açılır listesi, `carpisma` kutu/silindir/yok
      + yarıçap; `olcek` ve `gercek_m` salt okunur, hikaye_oyun `araclar/yerlesim/tripo_olcek.py` ile aynı hesap). `yerlesim.json`
      sürüm 2: bina formunda kültüre göre model seçici (`modeller.<kultur|hepsi>`), mabetlerde dine göre (`modeller_din`), sur
      türüne göre parça seçici (`sur.modeller`). Seçicilerde modeller.json kimlikleri listelensin. (120) `agaclar`: ağaç türü
      (yaprak, cam, hurma) → model listesi (kimlik ya da Unreal yolu). (121) `zemin` (malzeme; kültür taban boyası 3 kaydırıcı:
      çamur/kaldırım/yosun) ve `ortu` (kültür → ot/çiçek/taş katmanları: model listesi, yoğunluk, ölçek aralığı, uzaklık, küme
      eşiği/boyu, yer açılır listesi acik/yol_kenari/tarla, en çok). En kullanışlısı: katmanı değiştirince 3B önizleme.
      (2026-12-01, 128) modelde isteğe bağlı `arka_kaydir_m` (m) ve köprü modelleri için `guverte_cm`; kök düzeyde
      `kopru { <kultur|hepsi>: [model kimliği] }` seçici (yoldaki su geçidine konacak köprü).
      Biçim: hikaye_oyun/icerik/BICIM.md "yerlesim/modeller.json".
- [ ] **Yerleşim seçimi ve halkı (hikaye_oyun 2026-12-01, 122-123):** `yerlesim.json` → `secim` (nüfus eşikleri: 3 sayı kutusu).
      Yeni dosya `icerik/yerlesim/halk.json`: türe göre kişi sayısı (tablo), beden klasörü/öneki/hariç listesi, `zaman_kaymasi`,
      `ciftci_orani` (kaydırıcı), `roller` (kimlik, ad, bina türleri çoklu seçici — yerlesim.json bina kimlikleri, en çok, program
      açılır listesi, tercih edilen bedenler — MetaHuman listesi), `programlar` (ad → adımlar: saat, iş açılır listesi ev/bekle/dolas,
      yer açılır listesi ev/ev_onu/is/meydan/kuyu/tarla, yarıçap) ve `selamlar` (rol → ÖRNEK sözler). En kullanışlısı: bir programın
      günlük çizelgesi (saat şeridi) — **2026-12-13'te geldi** (Yerleşim → Halk → Günlük programlar); kalanlar genel formda. Kişide yeni alan: program adımında `rota` (oyun üretir; araçta salt okunur).
      (124) `modeller.json` modelinde `arka_kaydir_m` (sayı kutusu, m) ve `not`.
      (125) Diyalog düzenleyicide: düğümde `metinler` (çeşit listesi), seçenekte `degisken_var` (açılır liste), metinde `{değişken}`
      ekleme düğmesi (il, ulke, hukumdar, bey, din, kultur, yerlesim, yer_<grup>); `halk.json` → `diyalog_ortak`, `yol_tarifi`
      (grup → bina türleri), `roller[].diyalog` ve `satici.urunler` (esyalar.json seçici). Klasör `icerik/diyaloglar/yerlesim/`.
      (126) Yeni dosya `icerik/yerlesim/gorevler.json`: tür → görev sayısı tablosu; şablon formu (tür açılır listesi getir/topla/haber,
      verenler rol çoklu seçici, eşyalar esyalar.json seçici, adet ve ödül aralıkları, topla için model yolu + ölçek + eylem, metin
      listeleri {değişken} düğmeleriyle); `secenekler` ve `jurnal` metinleri. Kaynakta `model`/`olcek`/`aci`.
      (129) tür listesine `gotur` (eşyalar seçici yalnız `tur: gorev` eşyalar; metinler `hedef_selam`, `hedef_tesekkur`,
      `adim_gotur`), topla'da `yenilenme_saat`; diyalog seçeneğinde `esya_al` + `adet`; esyalar.json'da `tur: gorev`.
      Biçim: hikaye_oyun/icerik/BICIM.md "yerlesim/halk.json".
- [ ] **Yerleşim sürüm 5 (hikaye_oyun 2026-12-02, GUNLUK 146):** `yerlesim.json` bina listesine yeni kimlikler `atolye` ve `yonetim`
      (bina seçicilerde görünsün); `turler.kale` artık `ic_kale: true` olabilir (iç kaleli şehir; `tepe` iç kale tepesi).
      `halk.json`: `sade_roller` onay kutusu, `genel_rol` tablosu (yerleşim türü → rol seçici), yeni rol `sehirli`.
      `gorevler.json` verenler listesine `sehirli`. Göç: sürüm 4 → 5'te alan silinmedi, yalnız eklendi.
      Biçim: hikaye_oyun/icerik/BICIM.md "Sürüm 5" maddeleri.
- [ ] **Seviyedeki nesneleri krokide taşıma (Harun'un kararı 2026-11-25):** köy meydanındaki binalar ve dekor Unreal seviyesine elle
      konmuş. Harita → yeni "Seviye nesneleri" katmanı: `icerik/haritalar/<harita>_seviye.json`'u (oyun aracının döktüğü ad, etiket,
      model, konum, açı, taban kutusu) okuyup krokide gri kutular olarak çiz; sürükleme ve döndürme tutamacıyla taşınan her nesne için
      haritanın `yer_duzeltmeleri` listesine `{ ad, konum, aci, zemine_oturt, not }` yaz (biçim: hikaye_oyun/icerik/BICIM.md,
      "yer_duzeltmeleri"). Kayıt `ad` ile eşleşir (etiket yalnız gösterim için). Liste görünümünde "eski yerine döndür" (kaydı sil),
      çakışma uyarısı (taşınan kutu başka bir kutuya ya da yola biniyorsa sarı). Oyun tarafı canlı yenilemeyi yaparsa, oyun açıkken
      kaydetmek yeterli olur. Oyun tarafı karşılığı: hikaye_oyun/YAPILACAKLAR.md (aynı tarihli madde).
- [ ] **Oyunun 26–30 Kasım'daki yeni içeriği** (BICIM.md "Değişiklikler"): `esyalar.json` eşya kataloğu düzenleyicisi (ad, açıklama, fiyat, tür,
      etki, yuva, özellikler; `ekonomi`), `beceriler.json`, kişide `satici.urunler`, diyalogda `baslangiclar`/`kosul`/`gorev_baslat`/`esya_ver`+`adet`/
      `olay`/`odul_altin` (konuşma ağacı düzenleyicisiyle), karakterler.json `oyuncu.bekleme_hareketleri` (aralık + animasyon listesi; şu an
      formda görünmüyor), arayuz.json `dokular`, `yazi_tipleri.baslik`, `boyutlar`; haritada `su_yuzeyleri`, `kaynaklar`, `dunya_haritasi`.
- [ ] Yankı düzenleyicisi: birden çok nesneyi seçip birlikte taşıma; noktaları sürüklerken mıknatıs (ızgara).
- [ ] Oyunun yeni alanları, kalanlar: karakterler.json **`secilebilir_govdeler`** (ana menüdeki karakter seçimi: ad, beden, puanlar,
      `unreal_ekipman[]`: `karisim`, `sarkac`, `dusunce_birak`…), yeni dosya **`modeller.json`** (model çarpışma silindirleri; okunur liste + düzenleme).
- [ ] Dekor nesneleri (`nesneler`) düzenleyicisi: liste + krokide sürükleme; nesnede `zemine_oturt`, `"carpisma": "yok"`, `grup`,
      `oturak` (yön, derinlik, `tasinir`), `aktor`. (Köy meydanında şimdilik 0 nesne; dekor Unreal seviyesinde.)
- [x] Diyalog seçeneğinde `esya_ver` — konuşma ağacı düzenleyicisiyle geldi (2026-12-17).
- [ ] Oyun içeriği ekranında **kapı seçimleri**: soru, kapılar (etiket, renk, puan, ödül, mesaj); krokide kapı çizgisini sürükleme
(Aşama 2 — 3D görünüm)
- [ ] Merkezde "3D Harita" sekmesi: three.js (npm paketi, lockfile commit), yörünge kamerası
      (sağ tık döndür, orta tık kaydır, tekerlek yakınlaştır), ızgara zemin, eksen göstergesi
- [x] glTF/GLB model yükleme (2026-12-22: Oyun içeriği → Varlıklar → 3B modeller; three.js, döndürülebilir sahne, boyut/üçgen/malzeme bilgisi).
- [ ] Varlık tarayıcısında 3D küçük resim; modeller.json çarpışma silindirini modelin üstünde gösterme; MakeHuman karakterini parçalarıyla gösterme.
- [ ] 3D seçme ve taşı/döndür/ölçekle tutamaçları; özellik panelinde 3D dönüşüm
      (2D'deki geri al/yinele, çoklu seçim ve hizalama altyapısını kullan)
- [ ] Ortam: güneş ışığı yönü, gökyüzü rengi/HDR, sis önizlemesi
- [ ] Oyunun `icerik/BICIM.md` biçimine göre 3D harita proje tipi (oyun tarafı biçimi yazınca)

## Küçük iyileştirmeler (fırsat buldukça)
- [ ] Kişi düzenleyicisinde `tepkiler` listesine **`kilic`** türü (hikaye_oyun 2026-12-02, GUNLUK 145: oyuncu kılıcı çekik
      bakınca silahsız kişinin sözü; biçim `icerik/BICIM.md`)
- [ ] Kopyala / yapıştır (Ctrl+C / Ctrl+V), sahneler arası da çalışsın
- [ ] Geri al geçmişini Düzen menüsünde adım adım listeleme ("Geçmiş" paneli)
- [ ] Mıknatıs açıkken boyutlandırma ve döndürmede de ızgaraya yapışma

## Oyunun içerik türleri (hikaye_oyun/icerik/BICIM.md sürüm 1) — Aşama 3–4'te karşılıkları
Oyun 2026-11-15'te bu içerik türleriyle oynanabilir oldu; araçta her biri için düzenleyici gerekecek:
- [ ] Ölçekler (`oyun.json` → `olcekler`): ekle/sil/adlandır
- [ ] (2026-12-18: sorular ve görünüm seçenekleri geldi; 2026-12-19: parça listesi `bilgi.json`'dan açılır liste + uyarı; kalan: seçimlerde puan düzenleme, temel görünümlerin özel formu) Karakter oluşturma (biçim sürüm 3, oyundaki `icerik/BICIM.md`): `temel_erkek`/`temel_kadin`, kategoriler/sekmeler,
      kaydırıcılar (`gosterim`: yil/cm/kg/yuzde, `sol`/`sag` uç yazıları), seçimler (cinsiyete göre süzme, puanlar,
      `bos_olabilir`), renk listeleri, sorular (adimlar) ve puanları; parça listesi oyundaki
      `varliklar/insanlar_mh/bilgi.json`'dan; görünüm alanları yas_yil, boy_cm, kilo_kg, cilt, sakal, sakal_rengi,
      ust/alt/takim, gozluk; 3D önizlemede MakeHuman karakteri; sürüm 2 dosyaları için göç
- [ ] Harita: ortam (gökyüzü, güneş, sis), yol, başlangıç/bitiş, dekor yerleştirme (3D görünümde)
- [x] Kişiler (NPC): dolaşma alanı (krokide sürüklenir), hız, bağlı konuşma — 2026-11-17 yapıldı (görünüm: MetaHuman bedeni yolu)
- [ ] Kapı seçimleri: konum, soru, kapılar (etiket, renk, puan, ödül, mesaj)
- [x] Konuşma ağacı düzenleyici: düğümler ve seçenekler, puanlar, ödüller (2026-12-17, liste + düzenleme kartı).
- [x] Konuşma ağacının **düğüm grafiği** görünümü (2026-12-20: Liste / Ağaç; kutular ve oklar). Kalan: oku sürükleyerek bağlama, kutuları elle yerleştirme.
- [x] Puan önizleme: bütün seçimlerin hangi ölçeklere ne verdiği tek tabloda (2026-12-21, Genel (ölçekler) → Puan önizleme).

## Daha sonra (Aşama 3 — Oyun projesine bağlanma)
- [x] Oyun klasörünü seçme (atolye.py, yol güvenliği), `icerik/` okuma/yazma — 2026-11-16 yapıldı
- [ ] Oyunun varlıklarını (modeller, dokular, Unreal yolları) listeleme ve seçici pencere
- [ ] "Oyunda dene": oyunu seçili haritadan başlatma
- [ ] Kabul: oyunun ilk haritasını araçta aç, nesne ekle, kaydet, oyunda gör

## Ertelenen (2D hattı — Kurallar)
- [ ] Olay kuralları sayfasını düzenlenebilir yap (koşul/eylem seçici pencereleri, sürükle-bırak sıralama, gruplar)
- [ ] Koşullar: tuşa basıldı/basılı/bırakıldı, çarpıştı (etiketle), değişken karşılaştır, her X saniyede, sahne başladı
- [ ] Eylemler: değişkeni değiştir, nesne oluştur/yok et, özellik değiştir, oyunu bitir/yeniden başlat, yazı göster
- [ ] Kuralları motorda çalıştır; oynatırken tetiklenen kuralı vurgula
- [ ] Değişkenleri oynatırken canlı göster; kalıcı değişkenler (rekor)
- [ ] Arayüz (HUD) düzenleyici: yazı öğesi, değişkene bağlama
- [ ] Rastgele üretici (spawner) davranışı ve kamera takibi/kaydırma
- [ ] Kabul testi: Kanat Çırp'ı araçta sıfırdan kur, `ornekler/kanat_cirp.json` olarak kaydet, otomatik testle oynat

## Tamamlandı
- [x] 2026-12-22 (gece) — **3B model önizleme** (Oyun içeriği → Varlıklar → 3B modeller): oyunun `varliklar/` altındaki glTF/GLB modelleri listelenir
      (klasöre göre, arama, dosya boyutu); seçilen model three.js sahnesinde döndürülür (yörünge kamerası, ızgara 1 m, Ortala); boyut (m), üçgen,
      malzeme, okunamayan dış dosyalar. Masaüstüne `model_listesi`, `varlik_oku` (yalnız varliklar/, uzantı ve yol denetimli). three.js yalnız sayfa
      açılınca yüklenir. Oyunun 135 dış dosya bağlantısının hepsi çözülüyor. Testler: 96 birim + 269 arayüz + API.
- [x] 2026-12-21 (gece) — **Puan önizleme** (Genel (ölçekler), ilk sekme): bütün içerikteki `puanlar` (konuşma cevapları, karakter oluşturma soruları ve
      görünüm seçenekleri, harita kapıları/eşyaları/sandıkları) tek tabloda; ölçek kartları (kaç seçim, toplam artı/eksi; tıklayınca süzer), tür süzgeci,
      arama, puansız seçimler, toplam satırı, satıra tıklayınca dosya açılır; uyarılar (puan almayan ölçek, tanımsız ölçek). Testler: 94 birim + 264 arayüz + API.
- [x] 2026-12-20 (gece) — **Konuşma ağacının kutu-ok görünümü** (Diyaloglar → Liste / Ağaç): her düğüm bir kutu (ad, söz, cevap sayısı, başlangıç
      ve uyarı renkleri), her cevap bir ok (geri dönenler kavisli), seçili düğümün okları numaralı ve vurgulu; kutuya tıklayınca altta düzenlenir.
      Testler: 92 birim + 259 arayüz + API. Ayrıca aralıklı bozulan yenilik ağacı testi düzeltildi.
- [x] 2026-12-19 (gece) — **Karakter parçaları açılır listede**: Atölye oyunun `varliklar/insanlar_mh/bilgi.json` parça listesini okuyor (yeni
      masaüstü işlevi `insan_parcalari`); görünüm seçeneklerinde saç, kıyafet, ayakkabı, şapka… parça adı kutusu o grubun parçalarını öneriyor
      (seçeneğin cinsiyetine göre), olmayan parça uyarılıyor. Oyundaki dosyada 0 uyarı. Testler: 91 birim + 256 arayüz + API.
- [x] 2026-12-18 (gece) — **Karakter oluşturma düzenleyicisi** (üç sekme): **Sorular** (soru, cevaplar, kimlik, ölçek puanları, sıra, ekle/sil),
      **Görünüm seçenekleri** (sekmeler: ad, kamera, sıra, ekle/sil; ayarlar: kaydırıcı — gösterim, sınırlar, varsayılan, uç yazıları —, seçim —
      seçenekler, cinsiyet, boş olabilir —, renk listesi; kimde görünür; ekle/sil/sırala), **Bütün alanlar**; uyarılar. Oyundaki dosyada 0 uyarı.
      Testler: 90 birim + 255 arayüz + API.
- [x] 2026-12-17 (gece) — **Konuşma ağacı (diyalog) düzenleyicisi**: düğüm listesi (söz özeti, cevapların gittiği yerler, başlangıç rozeti, ulaşılamayan
      soluk), düğüm kartı (ad — bağlantılar güncellenir —, söz, söz çeşitleri), cevaplar (yazı, sıra, sonra/Git/Yeni düğüm, puanlar, koşul, ek alanlar:
      görev başlat, eşya ver/al, adet, altın, ödül, olay, değişken varsa, alım-satım), başlangıç ve koşullu başlangıçlar, uyarılar; yerleşim rollerinin
      ortak düğümleri. Oyunun 33 konuşmasında 0 uyarı. Testler: 87 birim + 245 arayüz + API.
- [x] 2026-12-16 (gece) — **Kale krokisi** (Strateji → 3B harita, ilk sekme): varsayılan ve tema kaleleri, parçalar kuşbakışı (kule daire, taban kare,
      kapı dikdörtgen), sürükle (0,05 hücre), parça kartı (model, ölçü, boy, konum, dönüş), çoğalt/sil/ekle, tema için kale ekle, tek modelliyi
      parçalara çevir, kale dönüşü/yarıçap/bayrak, uyarılar. Oyunun 6 kalesinde 0 uyarı. Testler: 82 birim + 236 arayüz + API.
- [x] 2026-12-15 (gece) — **Yankı ayarlarında alt sekmeler** (Temel / Engeller / Mağaralar / Ödüller / Hepsi; her kartın sekmesi sema.ts'de, test denetler).
      Testler: 79 birim + 226 arayüz + API.
- [x] 2026-12-14 (gece) — **Kimlik alanlarında açılır listeler** (genel form): halkta rolün programı, binaları (yerlesim.json), satılan ve kültüre göre
      satılan eşyalar (esyalar.json), genel rol; eşya kataloğunda başlangıç eşyaları. Yazarken öneri; listede olmayan değerde uyarı. Oyunun gerçek
      dosyalarında 0 uyarı. Testler: 78 birim + 224 arayüz + API.
- [x] 2026-12-13 (gece) — **Halkın günlük programları** (Yerleşim → Halk, ilk sekme): 24 saatlik şerit, dilim düzenleme (saat, iş, yer, yarıçap),
      böl/sil, program ekle/adlandır (roller güncellenir), kullanılan program silinemez, uyarılar. **Yankı'nın 12.12 gündüz eklenenleri**: Ateş, Rüzgâr,
      Şimşek, Toprak mağarası kartları (27 alan), Yarasa nişanı ve canlanma kartı (9 alan), başlangıç geri sayımı. Testler: 77 birim + 220 arayüz + API.
- [x] 2026-12-12 (gece) — **Yankı'nın element haritaları Atölye'de:** "Element haritaları (portallar)" kartı (6 alan) ve "Buz mağarası" kartı (5 alan),
      açıklamalı; alan rehberi yenilendi. Testler: 73 birim + 208 arayüz + API.
- [x] 2026-12-11 (gece) — **Yenilik ağacı** (Strateji → Kurallar, ilk sekme): çağ sütunları (ad düzenlenir, çağ eklenir), kartlarda puan/gerekli/etkiler,
      seçince öncül (mavi) ve ardıl (sarı) vurgusu, yenilik ekle/sil (silinen gereklilik listelerinden çıkar), kimlik değişince başvurular
      güncellenir, gereklilik (döngüye yol açan ardıllar sunulmaz), etki ekle/değiştir/kaldır, uyarılar. Oyunun gerçek 15 yeniliğinde uyarı yok.
      Yankı bu gece yeni ayar eklemedi (giriş tanıtımı ayarları okuyor). Testler: 73 birim + 207 arayüz + API.
- [x] 2026-12-10 (gece) — **Yankı'nın yeni ayarları Atölye'de:** "Yarasa sürüsü" kartı (8 alan, açıklamalı), "Sonik dalgada süzülme" (Yankı kartı),
      "Engeller arası en az yol" (ağ ve damla kartı); Atölye'nin "her ayar şemada" testi yeniden geçiyor; alan rehberi yenilendi.
      Testler: 69 birim + 201 arayüz + API.
- [x] 2026-12-08 (gece) — **Hazır harita senaryosu düzenleyicisi** (`strateji/haritalar/<kimlik>/senaryo.json`): il ızgarası `harita.json`'dan
      okunup çiziliyor (ülke/kültür/din kipi, sınırlar, başkent noktaları); ile tıkla-seç, **Boya** ile tıklanan ilin ülkesi/kültürü/dini
      değişir; il kartı (ad, ülke, kültür, din, başkent — ülkede tek, nüfus, kaynaklar, ana ürün); ülkeler listesi (renk, ad, kimlik → iller
      ve tarihî olaylar güncellenir, kültür, din, il sayısı, ilsiz ülke silinir); uyarılar; diğer alanlar genel formda. Oyunun gerçek
      "Yeşil Vadiler" haritasında (203 il, 19 ülke) uyarısız. Yankı'nın `bocekBasinaEnerji` ayarı şemaya eklendi (kırık test onarıldı).
      Testler: 69 birim + 200 arayüz + API.
- [x] 2026-12-06 (gece) — **Strateji olay düzenleyicisi** (`strateji/olaylar.json`, oyunun sürüm 3 biçimi): olay listesi + seçili olay; koşullar
      (roller, yaş, özellik olsun/olmasın, nitelik, altın, sadakat, savaşta/evli/yolda, meslek, afet; kimlikler oyunun kurallar.json ve
      meslekler.json listelerinden), seçenekler (ilki "varsayılan") ve sonuçlar (16 tür; hedef açılır listesi, değer, olasılık); uyarılar.
      Oyunun gerçek 28 olayında 0 uyarı. Yankı ayarlarında "sonik dalga" adı ve bölümler sekmesinde "şimdilik kapalı" notu.
      Testler: 63 birim + 189 arayüz + API.
- [x] 2026-12-04 (gece) — **Yankı düzenleyicisinde yosun** (Yankı 03.12'de yankıyı yutan yosunu ekledi; Atölye'nin "dosyadaki her ayar
      şemada" testi bu yüzden kırılmıştı → önce onarıldı): yosun aracı (tıkla-koy, sürükle, uçtan uzat, tavan/taban/ikisi, sil), bölüm
      listesinde yosun sayısı, Ayarlar'da "Yankıyı yutan yosun" kartı (4 alan, açıklamalı), alan rehberi. Testler: 59 birim + 177 arayüz + API.
- [x] 2026-12-02 (gece) — **Genel form düzenleyicisi:** özel ekranı olmayan her içerik dosyası (strateji kuralları, isimler, kültürler,
      olaylar, hazır haritaların senaryoları, harita3d, yerleşim/halk/görevler/modeller, beceriler, eşya kataloğu, ölçekler, karakter oluşturma)
      alan türüne göre form olarak düzenleniyor: sayı, evet/hayır, renk, yazı, [en az, en çok], sayı/yazı listeleri, tablo, sıralanabilir
      nesne listeleri (çoğalt, sil, ekle), iç içe açılır kartlar, oyunun notları soluk yazı; arama; ham JSON. Sol listede Strateji ve Yerleşim
      grupları; harita ızgaraları ve ölçülmüş ekipman gibi üretilmiş büyük veriler gizli (açılış hızı). YAPILACAKLAR'daki birleştirme
      çatışması (<<<<<<< işaretleri) giderildi. Testler: 59 birim + 173 arayüz + API; gerçek oyun içeriğiyle (53 dosya) duman testi.
- [x] 2026-11-30 (gece) — **Görevler sürüm 2** (oyunun 26.11 biçimi; eski dosyalar uyarı veriyordu): başlangıç, sıralı, ödül (altın + katalogdan eşya),
      adım türleri konuş/ver/biriktir/yen/diyalog + adet, ver'in kişi/eşya iki seçimi, kimlik değişince izleme; eşya kataloğu sol listede.
      **Yankı düzenleyicisi 2. adım:** uçuş önizlemesi (otomatik pilotun yolu ve sonucu), bu bölümü oyna (`yanki_oyna(bolum)`, yönlendirme sayfası),
      Delete ile silme. Testler: 55 birim + 165 arayüz + API.
- [x] 2026-11-28 (gece) — **Yankı düzenleyicisi (Harun'un kararı 25.11):** başlangıçta "Yankı'yı düzenle"; `atolye.py` yanki_klasoru/oku/yaz/oyna
      (yedek, oyun/icerik.json, Yanki.html yenileme); Ayarlar sekmesi (5 kart, hepsi açıklamalı); Bölümler sekmesi: liste (sırala, çoğalt, sil, ekle)
      ve yandan görünüşlü düzenleyici (duvar noktaları, sarkıt/dikit, ağ, damla, böcek; tıkla-koy, sürükle, uçtan boy; dar yer kırmızı;
      tohumlu duvarı noktalara çevirme); Oyna. Testler: 53 birim + 160 arayüz + API.
- [x] 2026-11-26 (gece) — **arayuz.json düzenleyicisi** (renkler boş/saydam, yazı tipleri, logo, müzik, ana menü ışığı, yapımcılar) ve oyuncunun 59 yeni alanının şeması (bankta oturma, omuz kamerası, tekme, en uzak anlar, etkileşim bölümleri, 16 animasyon). (`tasarim/` klasörü oyunda artık yok; madde düştü.)
- [x] 2026-11-24 (gece) — **Mekânlar (v0.8):** Harita → **Mekânlar** sekmesi (`Mekanlar.tsx`): **kapılar ve geçişler** (yazı, kapının yeri,
      gidilen yer, bakış yönü; dönüş kapısına atlama; "kapı çifti ekle" giriş + dönüş, `gecisCiftiEkle`, `donusGecisi`), **iç mekânlar**
      (kimlik, ad, Unreal seviyesi, konum, açı, silme kutusu), **meşaleler** (direk/duvar, yer, yükseklik, yön; ortak ışık gücü ve erim),
      **zeminler** (merkez, boyut, yükseklik, renk, malzeme, karo), **görünmez duvarlar**, **ot serpilmeyen alanlar**; uyarılar
      (`mekanUyarilari`: dönüşü olmayan geçiş vb.). Kroki `mod="mekan"`: kapı, meşale, alan ve iç mekân sürüklenir; etkin olmayan
      katmanlar tıklamayı engellemez; yakın görünüm uzaktaki iç mekân kapılarını saymaz. 1 birim testi + 10 arayüz kontrolü.
- [x] 2026-11-22 (gece) — **Günlük program, gün-gece ve can (v0.7):** kişi kartında **Günlük program** (`program`: saat, iş, yer,
      yarıçap / bakış yönü; durak ekle/sil, saate göre sırala; krokide seçili kişinin durakları saatleriyle, sürüklenebilir),
      bakış yönü (`aci`), `grup`, **kişiye özel can** (`nitelikler`; boş kutuda ortak değer). Karakterler: oyuncunun **Can ve
      dayanıklılık** kartı (`oyuncu.nitelikler`), Kişiler sekmesinde **ortak can** kartı (`kisi_nitelikler`). Harita ayarları:
      **Unreal seviyesi** (`seviye_zemini`, `unreal_seviye`), **Gün ve gece** (`ortam.zaman.*`), **Pozlama** (`ortam.pozlama.*`,
      `yerel_isik_golgesi`). Kroki: yakınlaştırma (tekerlek, +/−), boş yeri sürükleyerek kaydırma, "yakın görünüm" (kalabalık
      bölge) ve "hepsini sığdır"; büyük haritada işaretler ve yazılar ölçekleniyor; `seviye_zemini` haritasında düz yol çizilmiyor.
      1 birim testi + 14 arayüz kontrolü (40 birim, 119 arayüz).
- [x] 2026-11-20 (gece) — **Sandıklar ve görevler (v0.6):** Harita → **Sandıklar** (`SandiklarGorevler.tsx`): kart (kimlik, ad, konum,
      açı, içindeki eşya: ad/açıklama/mesaj/puanlar; Unreal: `model_govde`, `model_kapak`, `unreal_on_duzeltme`, `kapak_mentesesi`,
      `kapak_ekseni`, `kapak_acisi`), krokide sürükleme (`mod="sandik"`), ekle/çoğalt/sil. Harita → **Görevler**: ad, açıklama, adımlar
      (metin, tür, haritadan hedef listesi `gorevHedefleri`, "herhangi biri"), yukarı/aşağı/sil/ekle; `gorevUyarilari`, `sandikUyarilari`.
      Kişi, eşya ve sandık kimliği değişince görev hedefleri izler (`gorevHedefiniYenile`). Kroki sınırları içerikten hesaplanıyor; uzak
      bitiş okla. Yeni ana harita `koy_meydani.json` ile duman testi. 4 birim testi + 13 arayüz kontrolü.
- [x] 2026-11-17 (gece) — **Haritadaki kişiler (v0.5):** Harita → **Kişiler** sekmesi (`src/oyun/Kisiler.tsx`): krokide dolaşma
      alanını taşıma (tutulan yerden) ve kenar tutamacıyla yarıçap, "yolda yürür" kişilerin yaya şeridi (uçları çekilir; Unreal cm alanları
      `serit_y`, `serit_x_min/max`); kart: kimlik (görev adımı ve karakterler.json `kisiler` kaydı da yeniden adlanır), ad, `davranis`
      (dolas/bekle/otur/yol), alan, `hiz` (0–3), `durma_mesafesi`, `diyalog` (dosya seçimi), `selamlasma`, `selamlar`, `savas_tavri`,
      `tepkiler` (carpma/itilme/vurulma), `unreal_govde`, Godot görünüm özeti; çoğalt/sil/ekle; **Kalabalık** kartı (`kalabalik` +
      `diyalog`); uyarılar (`npcUyarilari`). Ayrıca eşyada `aciklama`, ortamda `gunes_hareketi`/`gunes_en_alcak`, **Sesler** kartı
      (`sesler.*`, `darbe`), oyuncu animasyonlarında oturma/itme/darbe_alma/yere_dusme/yerden_kalkma, dövüşte `vurus_ani`.
      Giriş kutuları `girisler.tsx`'e, kroki `Kroki.tsx`'e ayrıldı. 2 birim testi + 20 arayüz kontrolü.
- [x] 2026-11-16 (gece) — **Oyun içeriği düzenleyicisi (v0.4):** atolye.py'de oyun klasörü seçme/hatırlama, `icerik/`
      okuma/yazma (yol güvenliği, kayıttan önce yedek, girinti ve son satır sonu korunur). Yeni "Oyun içeriği" ekranı
      (`src/oyun/`): karakterler.json (oyuncunun bütün ayarları şemadan, `kamera_gore_kontrol`, `serbest_donus_*`;
      şemada olmayan alanlar da "yeni" rozetiyle düzenlenebilir), `kisiler` (MetaHuman bedenleri, haritadan öneri),
      harita ayarları (`unreal_model_aci`, `ortam.unreal_zemin_klasoru/karo`, `yol.unreal_klasor/karo`, yol, ışık,
      başlangıç/bitiş), `esyalar` (kartlar, puanlar, elde duruşu, sürüklenebilir kroki), uyarılar, ayrı geri al/yinele,
      kaydetmeden çıkış onayı. Diyaloglar ve diğer dosyalar salt okunur. 10 birim testi + 27 arayüz kontrolü eklendi.
- [x] 2026-11-15 (gece) — **Sahne düzenleyici tamamlandı:** köşe tutamaçlarıyla boyutlandırma (karşı köşe
      sabit, Shift oranı korur), üst tutamaçla döndürme (araç seçmeden, Shift 15°), Shift+tık ve kutu
      seçimi, Ctrl+A / Esc, toplu taşı/sil/çoğalt, ok tuşlarıyla 1/10 px, Düzen → Hizala (6 hizalama +
      2 eşit dağıtma, Alt kısayolları, sağ panelde Hizala kartı). `depo/hizalama.ts` + 5 birim testi.
- [x] 2026-11-15 (gece) — **Geri al / yinele:** `degistir()` üzerinden 200 adımlık geçmiş; sürükleme,
      aynı yazı kutusuna yazma ve art arda ok tuşları tek adım; sürüm geri yükleme de geri alınabilir;
      araç çubuğunda düğmeler. "Aşama 1" rozetleri kaldırıldı.
- [x] 2026-11-15 (gece) — **Aşama 1 değerlendirmesi:** GUNLUK'ta haftalık inceleme ve ekran görüntüsü
      serisi, OZELLIKLER.md güncellendi. Arayüz testi 47 kontrol.
- [x] 2026-11-14 (gece) — **Motor çekirdeği:** `src/motor/` altında editörden bağımsız `Dunya` (sabit
      1/120 sn fizik adımı), fizik (yerçekimi, hız, en yüksek hız, sürtünme), daire/kutu çarpışma,
      katı nesnelerden itme ("yerde" bilgisi), çarpışma listesi (Aşama 2 "çarpıştı" koşulu için).
      Sahne.tsx'teki basit önizleme kaldırıldı; oynatma motoru kullanıyor. 20 birim testi.
- [x] 2026-11-14 (gece) — **Hazır davranışlar (kayıt sistemiyle):** tek dosyalık kalıp
      (`motor/davranislar/`), Tuşla zıpla/uç (11 tuş seçeneği + fare), Sabit hızla kay (4 yön),
      Ekrandan çıkınca yok ol (kenar payı). Özellik paneli ayarları tanımdan otomatik çiziyor.
      Görünüm > "Çarpışma alanlarını göster" (Ctrl+Shift+C). Oynarken W/E/R/H/V araç kısayolları kapalı.
- [x] 2026-11-14 — **Arayüz iskeleti (v0.2):** React + TypeScript + Vite (`arayuz/` → `app/`); v0.1
      `eski_v01/`'e taşındı. Menü çubuğu, araç çubuğu, boyutlandırılabilir/gizlenebilir paneller,
      sekmeler (Sahne/Olaylar/Arayüz; Varlıklar/Değişkenler/Konsol/Sürümler), durum çubuğu,
      başlangıç ekranı, komut paleti, ayarlar, proje ayarları, kısayollar, hakkında, bildirimler.
- [x] 2026-11-14 — **Proje formatı v2:** tipler (`src/depo/proje.ts`), v0.1 projelerini dönüştürme,
      yeni/aç/otomatik kaydet/sürümler; birim testleri.
- [x] 2026-11-14 — **Sahne görünümü:** ızgara, yakınlaştırma (tekerlek, düğmeler), kaydırma
      (el aracı, Boşluk+sürükle, orta tuş), sığdır, sahne çerçevesi, katman sırası/görünürlük/kilit.
- [x] 2026-11-14 — **Nesne yerleştirme (temel):** listeden sürükle-bırak / çift tık ile ekleme,
      tıklayarak seçme, taşı/döndür/ölçekle araçları, mıknatıs, sil, çoğalt.
- [x] 2026-11-14 — **Özellik paneli:** sahne, örnek (dönüşüm, katman) ve nesne türü (etiketler,
      Görünüm, Fizik, Çarpışma, Işık, Davranışlar) kartları; bileşen ekle/kaldır.
- [x] 2026-11-14 — v0.1: yarasa türüne özel ayar panelli ilk deneme (`eski_v01/`)
