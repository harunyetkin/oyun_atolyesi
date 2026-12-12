# Yankı içerik dosyası — `yanki/icerik/yanki.json`

Oyunun his ayarları ve el yapımı bölümleri bu tek dosyadadır. Oyun Atölyesi'nin **Yankı düzenleyicisi** bu biçimi okur ve yazar.
Biçim değişince `surum` artırılır ve aşağıdaki "Değişiklikler"e not düşülür (Atölye eski dosyayı göçle açar).

**Oyun dosyayı nereden okur?** Sırayla: tek dosyalık `Yanki.html`'e gömülü içerik (`window.YANKI_ICERIK`) → yayındaki
`oyun/icerik.json` (derleme `yanki.json`'u oraya kopyalar) → koddaki varsayılanlar. Eksik ya da hatalı her alan varsayılana döner;
hatalı bir bölüm atlanır, oyun yine açılır. Uyarılar tarayıcı konsoluna yazılır.

**Değişiklikten sonra:** `npm run build` (oyun/icerik.json) ve `python3 yanki/araclar/tek_dosya.py` (Yanki.html). Atölye kaydederken
ikincisini kendi yapar.

## Kök

| Alan | Tür | Açıklama |
|---|---|---|
| `surum` | sayı | Biçim sürümü. Şimdi **1**. |
| `_aciklama` | yazı | Not; oyun okumaz. `_` ile başlayan her alan nottur. |
| `ayarlar` | nesne | His ayarları (aşağıda). |
| `bolumler` | liste | El yapımı bölümler (aşağıda). Menüde bu sırayla görünür (bölüm modu açıkken; 2026-12-07 itibarıyla kapalı). |

## `ayarlar`

Dünya birimi: ekran yüksekliği her zaman **1000**. Yarasa soldan sağa uçar; x yol boyunca, y aşağı doğru artar.
Aralıklar `[en az, en çok]` iki sayıdır.

| Alan | Örnek | Açıklama |
|---|---|---|
| `yercekimi` | 2400 | Yarasayı aşağı çeken güç (birim/sn²). Büyük = daha çabuk düşer. |
| `kanatGucu` | 720 | Kanat çırpınca yukarı hız. |
| `enFazlaDusus` | 1100 | En yüksek düşme hızı. |
| `yarasaYaricap` | 16 | Yarasanın çarpışma yarıçapı. |
| `yarasaKonumu` | 0.3 | Yarasanın ekrandaki yatay yeri (genişliğin oranı). |
| `hiz` | 280 | Başlangıç ilerleme hızı (birim/sn). |
| `hizArtisi` | 22 | Her 1000 birimde hız artışı. |
| `enFazlaHiz` | 520 | Hızın üst sınırı. |
| `bosluk` | 600 | Sonsuz mağarada başlangıç geçit yüksekliği. |
| `enDarBosluk` | 270 | Sonsuz mağaranın en dar hâli. |
| `daralma` | 7 | Her 1000 birimde daralma. |
| `guvenliBaslangic` | 900 | Sonsuz mağaranın ilk düz ve geniş bölümü. |
| `kucukSonar` | `{hiz, menzil, guc}` | Dokununca çıkan yankı: dalga hızı, ulaştığı mesafe, parlaklığı (0–1). |
| `buyukSonar` | `{hiz, menzil, guc}` | Basılı tutunca çıkan **sonik dalga** (büyük yankı). Örnek `{1500, 2600, 1.8}`: güç 1'den büyükse değdiği yer daha uzun tam parlak kalır. |
| `buyukSonarEsigi` | 0.3 | Sonik dalga için basılı tutma süresi (sn). |
| `sonikSuzulme` | 0.4 | Sonik dalga kullanılırken yarasa düşmez (süzülür); dalga çıktıktan sonra da bu kadar sn süzülür. |
| `enerjiDolumu` | 0 | Sonik dalga enerjisinin saniyede kendiliğinden dolan payı (1 = dolu). Harun'un kararıyla 0: yalnız ateş böceğiyle dolar. |
| `bocekBasinaEnerji` | 0.1 | Her ateş böceğinin doldurduğu sonik dalga payı (0,1 → 10 böcek = 1 dalga). Oyun **boş** başlar (Harun'un kararı 07.12). |
| `dalgaKalinligi` | 34 | Yankı halkasının duvara değme kalınlığı. |
| `sonmeSuresi` | 1.3 | Yankı değen duvarın sönme hızı (sn). Büyük = daha uzun görünür. |
| `belirmeSuresi` | 0.09 | Duvarın parlamaya geçiş süresi (sn). |
| `ornekAraligi` | 10 | Duvar ışığının hesaplandığı aralık (küçük = daha akıcı, daha ağır). |
| `bocekAraligi` | [380, 760] | Sonsuz mağarada iki ateş böceği arası. |
| `bocekPuani` | 5 | Bir ateş böceğinin puanı. |
| `bocekYaricap` | 34 | Ateş böceğini toplama yakınlığı. |
| `yenidenBaslamaBeklemesi` | 0.7 | Çarpınca ya da bölüm bitince dokunuşun kabul edilmesine kadar bekleme (sn). |
| `geriSayim` | 3 | Oyun başlarken (ve çarptıktan sonra yeniden başlarken) 3-2-1 geri sayımı (sn). Bu sürede mağara durur, yarasa yerinde süzülür, dokunuşlar sayılmaz; her saniye bir yankı önü gösterir. 0 = hemen başlar. |
| `nisanBaslangic` | 2000 | İlk yarasa nişanının çıktığı yol (birim). Nişan ödüldür: o oyun boyunca birikir, ölünce canlanmak için harcanır; her yeni oyunda sıfırlanır (saklanmaz). Bölümlerde çıkmaz. |
| `nisanAraligi` | [3000, 5000] | İki yarasa nişanı arasındaki yol (en az, en çok). Bütün haritalarda çıkar; yalnız yankıyla görünür. |
| `nisanYaricap` | 26 | Nişanın toplanma yarıçapı (birim). |
| `canlanmaBedeli` | {ilk 1, ikinci 3, ucuncu 5, sonraki 7} | Aynı uçuşta 1., 2., 3. canlanmanın nişan bedeli; 4. ve sonrakiler `sonraki`. Yeni uçuşta baştan başlar. |
| `canlanmaKoruma` | 2 | Canlanınca açılan kalkanın süresi (sn; etkiler ve alev işlemez). |
| `canlanmaTemizlik` | 450 | Canlanınca yarasanın önünde engelsiz bırakılan yol (birim). |
| `isinma` | 6000 | Sonsuz mağarada zorluğun yumuşak arttığı ilk yol. |
| `sivriBaslangic` | 1200 | Sonsuz mağarada sarkıt/dikitlerin başladığı yer. |
| `sivriAraligi` | [650, 1300] | İki sivri arası (sonsuz mağara; ilerledikçe sıklaşır). |
| `sivriBoyu` | [60, 150] | Sivri boyu (sonsuz mağara). |
| `sivriTaban` | [46, 74] | Sivri taban genişliği (sonsuz mağara). |
| `sivriGecit` | 230 | Sivrinin yanında her zaman kalan geçit (sonsuz mağara). |
| `tehlikeBaslangic` | 1800 | Sonsuz mağarada ağ/damlanın başladığı yer. |
| `tehlikeAraligi` | [950, 1800] | İki tehlike arası (sonsuz mağara). |
| `agYaricap` | 30 | Örümcek ağının büyüklüğü. |
| `agSuresi` | 2.2 | Ağa takılınca etkinin süresi (sn). |
| `agKanatCarpani` | 0.72 | Ağdayken kanat gücü bu oranla çarpılır. |
| `agHizCarpani` | 0.8 | Ağdayken ilerleme hızı bu oranla çarpılır. |
| `damlaYaricap` | 9 | Su damlasının büyüklüğü. |
| `damlaDusmeMesafesi` | 330 | Yarasa bu kadar yaklaşınca damla tavandan kopar. |
| `damlaSuresi` | 4 | Islanınca ağırlaşmanın süresi (sn). |
| `damlaYercekimiCarpani` | 1.3 | Islakken yerçekimi bu oranla çarpılır. |
| `yosunBaslangic` | 2500 | Sonsuz mağarada yankıyı yutan yosunun başladığı yer. |
| `yosunAraligi` | [2600, 5200] | İki yosun bölgesi arası (sonsuz mağara). |
| `yosunUzunlugu` | [320, 720] | Bir yosun bölgesinin uzunluğu (sonsuz mağara). |
| `yosunYutma` | 0.85 | Yosunun yankıyı yutma oranı: 0,85 → duvar normalin %15'i kadar parlar; 1 → hiç görünmez. |
| `suruBaslangic` | 2000 | Sonsuz mağarada ilk **yarasa sürüsünün** çıktığı yer. Sürü ölümcül değil ama kontrolü zorlaştırır; yalnız yankıyla görünür, sonik dalga dağıtır. |
| `suruAraligi` | [2600, 4600] | İki sürü arası. |
| `suruYaricap` | 75 | Sürünün büyüklüğü (içine girme yarıçapı). |
| `suruHizi` | 140 | Sürünün yarasaya doğru uçma hızı (birim/sn). |
| `suruSuresi` | 2.5 | Sürüden çıktıktan sonra etkinin sürdüğü süre (sn). |
| `suruKanatCarpani` | 0.6 | Sürüdeyken kanat gücü bu oranla çarpılır. |
| `suruItme` | 2600 | Sürüdeyken yarasayı düzensizce yukarı/aşağı iten ivme (birim/sn²). |
| `suruGecikme` | 0.14 | Sürüdeyken kanat çırpışı bu kadar geç gelir (sn). |
| `engelAraligi` | 900 | Ağ, damla ve yarasa sürüsü arasında en az bu kadar yol (üst üste gelmesinler). Bir etki sürerken yeni engel etkisiz geçilir. |
| `portalBaslangic` | 3500 | **Element haritaları:** ilk element portalının çıktığı yer. Portaldan geçen o haritaya girer (isteğe bağlı). |
| `portalAraligi` | [5000, 8000] | Standart mağarada iki element portalı arası. |
| `cikisAraligi` | [3500, 6000] | Element haritasında iki çıkış portalı arası (çıkmak da isteğe bağlı). |
| `portalYaricap` | 55 | Portalın büyüklüğü (içinden geçen girer). |
| `sonikKendiliginden` | 0.04 | Element haritalarında sonik dalganın saniyede kendiliğinden dolan payı (0,04 → 25 sn). Orada ateş böceği yok. |
| `kalkanSuresi` | 3 | Element haritalarında sonik dalganın açtığı ışık kalkanının süresi (sn); kalkan sürerken engellerin etkisi işlemez. |
| `buzHizCarpani` | 0.6 | **Buz mağarası:** ilerleme hızı çarpanı. |
| `buzYercekimiCarpani` | 0.6 | Buz: düşüş (yerçekimi) çarpanı. |
| `buzKanatCarpani` | 0.78 | Buz: kanat gücü çarpanı. |
| `buzDalgaCarpani` | 0.7 | Buz: yankı dalgalarının yayılma hızı çarpanı. |
| `buzPuanCarpani` | 0.5 | Buz: mesafe puanı çarpanı (ekranda "×0,5"). |
| `atesHizCarpani` | 1.1 | **Ateş mağarası:** ilerleme hızı çarpanı (zorluk). |
| `atesPuanCarpani` | 2 | Ateş: puan çarpanı. |
| `atesAraligi` | [700, 1300] | Ateş: iki püskürme yeri arası. |
| `atesUyari` | 0.9 | Ateş: alevden önce titreşen uyarı ışığı (sn). Alev ve uyarı kendi ışığıyla görünür. |
| `atesAlevSuresi` | 0.8 | Ateş: alev sütununun süresi (sn). Alevin içine giren yarasa yanar (oyun biter); kalkan korur. |
| `atesDinlenme` | 1.6 | Ateş: alev söndükten sonra yeniden uyarıya kadar (sn). |
| `atesBoy` | 0.55 | Ateş: alev sütununun boyu (geçidin oranı). |
| `atesGenislik` | 44 | Ateş: alev sütununun genişliği. |
| `atesSuruBuyukluk` | 1.4 | Ateş: alevli yaratık sürülerinin büyüklük çarpanı. |
| `ruzgarPuanCarpani` | 1.8 | **Rüzgâr mağarası:** puan çarpanı. Geri savrulunca puan düşer. |
| `ruzgarAraligi` | [2.5, 5] | Rüzgâr: iki rüzgâr arası (sn). |
| `ruzgarSuresi` | [1.5, 3] | Rüzgâr: bir rüzgârın süresi (sn). |
| `ruzgarUyari` | 1 | Rüzgâr: esmeden önce çizgilerin göründüğü süre (sn). |
| `ruzgarIleri` | 0.9 | Rüzgâr: arkadan rüzgâr hızı en çok bu oranda artırır. |
| `ruzgarGeri` | 1.6 | Rüzgâr: önden rüzgâr hızı en çok bu katı kadar azaltır (1'den büyükse geri savurur). |
| `ruzgarSavurma` | 1600 | Rüzgâr: yukarı/aşağı savurma gücü. |
| `simsekPuanCarpani` | 1.4 | **Şimşek mağarası:** puan çarpanı. |
| `simsekAraligi` | [1.6, 3.4] | Şimşek: iki çakma arası (sn). |
| `simsekUyari` | 0.7 | Şimşek: çakmadan önce tavanda/tabanda ışıltı (sn). Çakma bir an her şeyi aydınlatır. |
| `simsekGenislik` | 45 | Şimşek: çakmanın vurduğu yarı genişlik. |
| `simsekSuresi` | 2 | Şimşek: çarpılınca kontrolün zor kaldığı süre (sn; sürü gibi). |
| `toprakPuanCarpani` | 1.6 | **Toprak mağarası:** puan çarpanı. Geri savrulunca puan düşer. |
| `hortumAraligi` | [1200, 2200] | Toprak: iki kum hortumu arası. |
| `hortumYaricap` | 60 | Toprak: hortumun büyüklüğü. |
| `hortumHizi` | 70 | Toprak: hortumun yarasaya doğru ilerleme hızı. |
| `toprakGeriItme` | 900 | Toprak: yakalanınca geri savrulma hızı (zamanla azalır). |
| `toprakSavrulmaSuresi` | 1.1 | Toprak: savrulmanın süresi (sn). |

Sonsuz mağaraya özgü ayarlar (`bosluk`, `sivri*`, `tehlikeAraligi`…) el yapımı bölümleri etkilemez; fizik, yankı, hız ve tehlike etkileri
her ikisinde de geçerlidir.

## `bolumler[]`

```json
{ "id": "ilk_ucus", "ad": "İlk uçuş", "aciklama": "…", "uzunluk": 5000,
  "duvar": { "noktalar": [ { "x": 0, "ust": 200, "alt": 800 }, { "x": 1200, "ust": 220, "alt": 780 } ] },
  "sivriler": [ { "x": 2400, "ust": true, "boy": 110, "taban": 60 } ],
  "tehlikeler": [ { "tur": "ag", "x": 3650 }, { "tur": "damla", "x": 4300 } ],
  "bocekler": [ { "x": 800 }, { "x": 2650, "y": 520 } ] }
```

| Alan | Tür | Açıklama |
|---|---|---|
| `id` | yazı | Değişmeyen kimlik: küçük harf, rakam, `_`. En iyi süre bu kimlikle saklanır. Tekrar eden kimlikli bölüm atlanır. |
| `ad` | yazı | Menüde ve ekranda görünen ad. |
| `aciklama` | yazı | İsteğe bağlı kısa açıklama (menüde düğmenin ipucu). |
| `uzunluk` | sayı | Bölümün sonu (en az 500). Yarasa bu x'e varınca "Bölüm bitti". |
| `duvar.noktalar` | liste | `{x, ust, alt}`: o x'te tavanın ve tabanın yüksekliği (0 = ekranın üstü, 1000 = altı). Noktalar arası yumuşak eğriyle birleşir; ilkinden önce ve sonuncudan sonra duvar düz sürer. En az 2 nokta; `alt` en az `ust + 60`. |
| `duvar.tohum` | sayı | `noktalar` yerine: duvar sonsuz mağaranın bu tohumla üretilen hâlidir (her seferinde aynı). |
| `sivriler[]` | liste | `x`, `ust` (true = tavandan sarkıt, false = tabandan dikit), `boy` (duvardan uca), `taban` (genişlik). |
| `tehlikeler[]` | liste | `tur`: `"ag"` (örümcek ağı) ya da `"damla"` (su damlası), `x`, isteğe bağlı `y` (boşsa ağ geçidin ortasında, damla tavanda). |
| `bocekler[]` | liste | Ateş böcekleri: `x`, isteğe bağlı `y` (boşsa geçidin ortası). |
| `yosunlar[]` | liste | İsteğe bağlı. Yankıyı yutan yosun: `x` (başlangıç), `uzunluk`, `kenar`: `"ust"` (tavan), `"alt"` (taban) ya da `"ikisi"`. O duvar çok soluk görünür (kenarı yeşil, tüylü). |

Bölümde sivri, tehlike ve böcek yalnız listedekilerdir; rastgele hiçbir şey eklenmez. Çarpınca aynı bölüm baştan başlar.
Rekor (en yüksek puan) yalnız sonsuz mağaranındır; bölümlerde **en kısa süre** saklanır.

**Geçit denetimi:** her 10 birimde, sivriler dahil serbest geçit ölçülür; 150 birimden dar yer yarasanın geçemeyeceği kadar dar sayılır
(`gecitDenetimi`, `kaynak/src/oyun/icerik.ts`; testler örnek bölümlerde dar yer olmadığını denetler). Atölye bu yerleri kırmızı gösterecek.

## Değişiklikler
- 2026-12-12 — Sürüm aynı (ekleme): **yarasa nişanı ve canlanma** (`nisanBaslangic`, `nisanAraligi`, `nisanYaricap`, `canlanmaBedeli` {ilk, ikinci, ucuncu, sonraki}, `canlanmaKoruma`, `canlanmaTemizlik`; Harun'un isteği). Atölye'nin Yankı ayarları şemasına eklenecek.
- 2026-12-12 — Sürüm aynı (ekleme): ayarlarda `geriSayim` (başlangıç geri sayımı, varsayılan 3 sn; Harun'un isteği). Eksik alan varsayılana döner. Atölye'nin Yankı ayarları şemasına eklenecek.
- 2026-12-12 (gündüz, Harun'un isteğiyle) — Sürüm aynı (eklemeler): **Ateş, Rüzgâr, Şimşek, Toprak** mağaraları (`ates*`, `ruzgar*`, `simsek*`,
  `hortum*`, `toprak*`); portallar artık beş haritaya açılır. Atölye'ye eklenecek: bu dört haritanın ayar kartları.
- 2026-12-12 — Sürüm aynı (eklemeler): **element haritaları** altyapısı ve **Buz mağarası** (`portal*`, `cikisAraligi`, `sonikKendiliginden`,
  `kalkanSuresi`, `buz*`). Puan artık harita çarpanıyla birikir. Atölye'ye eklenecek: "Element haritaları" ve "Buz mağarası" ayar kartları.
- 2026-12-10 — Sürüm aynı: yeni ayarlar `sonikSuzulme`, `engelAraligi`; `buyukSonar` örnek değerleri büyüdü (menzil 2600, güç 1,8).
  Atölye'ye eklenecek: bu iki ayar.
- 2026-12-09 — Sürüm aynı (eklemeler): **yarasa sürüsü** ayarları `suru*` (yalnız sonsuz mağarada; bölümlerde henüz yok). Sonik dalga oyun
  başında boş. Atölye'ye eklenecek: "Yarasa sürüsü" ayar kartı (8 alan).
- 2026-12-07 — Sürüm aynı (Harun'un 05.12 kararları): büyük yankının adı **sonik dalga** (alan adları aynı: `buyukSonar*`);
  yeni ayar `bocekBasinaEnerji` (ateş böceği başına sonik dalga enerjisi), `enerjiDolumu` 0; zorluklar erken: `sivriBaslangic` 1200,
  `tehlikeBaslangic` 1800, `yosunBaslangic` 2500. Oyunda şimdilik yalnız sonsuz mağara (bölümler dosyada saklanır, menüde görünmez;
  `?bolum=` yine açar). Atölye'ye eklenecek: `bocekBasinaEnerji` (Yankı ayarları şeması).
- 2026-12-03 — Sürüm aynı (eklemeler): ayarlarda `yosunBaslangic`, `yosunAraligi`, `yosunUzunlugu`, `yosunYutma`; bölümde `yosunlar[]`.
  Eski dosyalar aynen açılır (eksik alan varsayılana döner). Atölye'nin Yankı düzenleyicisine eklenecek.
- 2026-11-27 — Sürüm 1: ilk biçim (ayarlar + bölümler). Örnek bölümler: İlk uçuş, Dar geçit, Uzun mağara (ÖRNEK; Harun'un değiştirmesi için).
