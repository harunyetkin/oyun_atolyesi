"""Yankı otomatik oynanış testi: derlenmiş oyunu (yanki/oyun) telefon öykünmesiyle Chrome'da açar,
dokunur, basılı tutar, çarpar, yeniden başlar; çevrimdışı açılışı dener; ekran görüntüleri alır.

Kullanım: python3 yanki/araclar/oyun_testi.py [cikti_klasoru]
"""
import functools, http.server, os, sys, threading, time
from playwright.sync_api import sync_playwright

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "oyun")
CIKTI = sys.argv[1] if len(sys.argv) > 1 else "/tmp/yanki_test"
os.makedirs(CIKTI, exist_ok=True)

sonuclar, hatalar = [], []
def kontrol(ad, kosul, ayrinti=""):
    sonuclar.append((ad, bool(kosul)))
    print(("  ✓ " if kosul else "  !! ") + ad + (f"  ({ayrinti})" if ayrinti and not kosul else ""))

class Sessiz(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sunucu = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Sessiz, directory=KOK))
threading.Thread(target=sunucu.serve_forever, daemon=True).start()
ADRES = f"http://127.0.0.1:{sunucu.server_port}/"

PILOT = """() => { const o = window.__yanki; clearInterval(window.__pilot);
  window.__pilot = setInterval(() => {
    if (o.durum !== 'oyun' || o.duraklatildi) return;   // duraklatılmışken pilot dokunup oyunu sürdürmesin
    let u = -1e9, a = 1e9;
    for (let dx = 0; dx <= 160; dx += 20) { const [uu, aa] = o.serbestAralik(o.yarasaX + dx); u = Math.max(u, uu); a = Math.min(a, aa); }
    if (o.y > (u + a) / 2 + 10 && o.vy > -100) { o.dokun(); o.birak(); }
  }, 16); }"""

def oyun(s, ifade):
    return s.evaluate(f"(() => {{ const o = window.__yanki; return {ifade}; }})()")

with sync_playwright() as p:
    tarayici = p.chromium.launch()
    for cihaz in ["Pixel 7", "iPhone 14"]:
        print(f"\n== {cihaz} ==")
        ayar = {k: v for k, v in p.devices[cihaz].items() if k != "default_browser_type"}
        ctx = tarayici.new_context(**ayar)
        s = ctx.new_page()
        konsol = []
        s.on("console", lambda m: m.type == "error" and konsol.append(m.text))
        s.on("pageerror", lambda e: konsol.append(str(e)))
        on = cihaz.split()[0].lower()
        s.goto(ADRES + "?test=1&tohum=7")
        s.wait_for_function("!!window.__yanki")
        time.sleep(0.8)
        g = s.viewport_size
        kontrol("oyun açıldı, menüde", oyun(s, "o.durum") == "menu")
        kontrol("dikey ekran: dünya genişliği ekrana göre", abs(oyun(s, "o.W") - max(420, 1000 * g["width"] / g["height"])) < 1, str(oyun(s, "o.W")))
        kontrol("tuval ekranı kaplıyor", s.evaluate("(() => { const c = document.getElementById('oyun'); return c.clientWidth === innerWidth && c.clientHeight === innerHeight; })()"))
        s.screenshot(path=f"{CIKTI}/{on}_1_menu.png")
        # dokun: oyun başlar, yarasa yükselir, yankı çıkar
        y0 = oyun(s, "o.y")
        kontrol("menüde yalnız sonsuz mağara var (bölüm modu kapalı; bölümler dosyada duruyor)", s.is_visible("#sonsuz") and s.locator("#bolum-listesi button").count() == 0
                and s.evaluate("window.__bolumler().length") == 3)
        # menü düğmelerinin dışında (altta) ekrana dokununca sonsuz mağara başlar
        s.touchscreen.tap(g["width"] / 2, g["height"] * 0.86)
        time.sleep(0.12)
        kontrol("menü paneli oyun başlayınca gizlendi", not s.is_visible("#menu-paneli"))
        kontrol("dokununca oyun başladı", oyun(s, "o.durum") == "oyun")
        kontrol("dokununca yarasa yükseldi", oyun(s, "o.y") < y0 - 30, f"{y0} -> {oyun(s, 'o.y')}")
        kontrol("ilk dokunuşta mağara müziği başladı", s.evaluate("!!window.__muzik()"))
        kontrol("ilk oyunda öğretici başladı (1. adım: dokun)", s.evaluate("window.__durum.ogretici && window.__durum.ogretici.adim") == 0)
        time.sleep(0.25)
        kontrol("yankı duvarları aydınlattı", oyun(s, "[...o.isik.values()].filter(v => v[0] > 0.3 || v[1] > 0.3).length") > 10)
        # basılı tut: büyük yankı
        kontrol("sonik dalga boş başladı", oyun(s, "o.enerji") == 0)
        oyun(s, "o.enerji = 1")   # denemek için doldur
        s.mouse.move(g["width"] / 2, g["height"] / 2)
        s.mouse.down(); time.sleep(0.45)
        kontrol("basılı tutunca sonik dalga çıktı", oyun(s, "o.dalgalar.some(d => d.buyuk)") and oyun(s, "o.enerji") < 0.5)
        ys = oyun(s, "o.y"); time.sleep(0.3); ys2 = oyun(s, "o.y")
        kontrol("sonik dalga kullanılırken yarasa düşmüyor (süzülüyor)", abs(ys2 - ys) < 15, f"{ys:.0f} -> {ys2:.0f}")
        s.mouse.up()
        kontrol("sonik dalga zamanla dolmuyor (yalnız ateş böceğiyle)", oyun(s, "o.enerji") < 0.15)
        # bırakınca düşer ve çarpar
        time.sleep(3)
        kontrol("dokunmayınca yarasa düştü, oyun bitti", oyun(s, "o.durum") == "bitti" and oyun(s, "o.carpmaNedeni") != "")
        kontrol("rekor ve uçuş ilerleme kaydına yazıldı", s.evaluate("JSON.parse(localStorage.getItem('yanki.ilerleme') || '{}').rekor") == oyun(s, "o.rekor") and s.evaluate("JSON.parse(localStorage.getItem('yanki.ilerleme') || '{}').toplam.ucus") >= 1
                and s.evaluate("JSON.parse(localStorage.getItem('yanki.ilerleme') || '{}').toplam.buyukYanki") >= 1 and s.evaluate("JSON.parse(localStorage.getItem('yanki.ilerleme') || '{}').toplam.carpma") >= 1)
        s.screenshot(path=f"{CIKTI}/{on}_3_bitti.png")
        s.touchscreen.tap(g["width"] / 2, g["height"] / 2)
        time.sleep(0.1)
        kontrol("yeniden dokununca yeni oyun başladı", oyun(s, "o.durum") == "oyun" and oyun(s, "o.kam") < 200)
        # otomatik pilotla uzun uçuş: mağara geçilebilir, skor ve böcekler
        s.evaluate(PILOT)
        time.sleep(7)
        kontrol("7 sn uçuş: hâlâ oyunda, skor arttı", oyun(s, "o.durum") == "oyun" and oyun(s, "o.skor") > 15, f"{oyun(s, 'o.durum')} skor {oyun(s, 'o.skor')}")
        kontrol("ateş böcekleri var", oyun(s, "o.bocekler.length") > 0)
        # ateş böceği sonik dalgayı 1/10 doldurur; 10. böcekte "Sonik dalga hazır!"
        e0 = oyun(s, "(o.enerji = 0.85, o.bocekler.push({ x: o.yarasaX + 4, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 0 }), o.enerji)")
        time.sleep(0.15)
        kontrol("ateş böceği sonik dalgayı 1/10 doldurdu", abs(oyun(s, "o.enerji") - (e0 + 0.1)) < 1e-6, str(oyun(s, "o.enerji")))
        oyun(s, "o.bocekler.push({ x: o.yarasaX + 4, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 0 })")
        time.sleep(0.15)
        kontrol("10. böcekte sonik dalga hazır (yazı çıktı)", oyun(s, "o.enerji") == 1 and oyun(s, "o.yazilar.some(y => y.metin === 'Sonik dalga hazır!')"))
        s.screenshot(path=f"{CIKTI}/{on}_3b_sonik_hazir.png")
        # yarasa sürüsü: önüne bir sürü koy; yankıyla görünür, içine girince oyun bitmez ama "Sürüye daldın!" ve etki başlar
        oyun(s, "(o.suruler.push({ x: o.yarasaX + 230, y: o.y, isik: 0, dagildi: false, dagilmaT: 0, carpti: false, duyuldu: false, tohum: 7 }), o.sonar(false))")
        time.sleep(0.25)
        kontrol("yarasa sürüsü yankıyla göründü", oyun(s, "o.suruler[o.suruler.length - 1].isik") > 0.3)
        s.screenshot(path=f"{CIKTI}/{on}_3c_suru.png")
        oyun(s, "(() => { const x = o.suruler[o.suruler.length - 1]; x.x = o.yarasaX + 5; x.y = o.y; })()")
        time.sleep(0.15)
        kontrol("sürüye girince oyun bitmedi, etki başladı", oyun(s, "o.durum") == "oyun" and oyun(s, "o.etkiler.suru") > 1
                and oyun(s, "o.yazilar.some(y => y.metin === 'Sürüye daldın!')"))
        oyun(s, "(o.suruler.push({ x: o.yarasaX + 200, y: o.y, isik: 0, dagildi: false, dagilmaT: 0, carpti: false, duyuldu: true, tohum: 9 }), o.enerji = 1, o.sonar(true))")
        time.sleep(0.4)
        kontrol("sonik dalga sürüyü dağıttı", oyun(s, "o.suruler.some(x => x.tohum === 9 && x.dagildi)"))
        oyun(s, "(o.suruler = [], o.etkiler.suru = 0)")
        # element portalı: önüne Buz portalı koy, yankıyla gör, içinden geç → Buz mağarası (yavaş, puan ×0,5, kalkan)
        oyun(s, "(o.portallar.push({ x: o.yarasaX + 260, y: o.y, hedef: 'buz', isik: 0, gecildi: false, duyuldu: false }), o.sonar(false))")
        time.sleep(0.3)
        kontrol("Buz portalı yankıyla göründü", oyun(s, "o.portallar.length > 0 && o.portallar[o.portallar.length - 1].isik > 0.3"))
        if cihaz == "Pixel 7": s.screenshot(path=f"{CIKTI}/{on}_3d_portal.png")
        oyun(s, "(() => { const p = o.portallar[o.portallar.length - 1]; p.x = o.yarasaX + 5; p.y = o.y; })()")
        time.sleep(0.2)
        kontrol("portaldan geçince Buz mağarası, ateş böceği yok, sonik dalga kendiliğinden doluyor", oyun(s, "o.harita") == "buz"
                and oyun(s, "(() => { const e = o.enerji; return new Promise(r => setTimeout(() => r(o.enerji > e), 400)); })()"))
        oyun(s, "(o.enerji = 1, o.sonar(true))"); time.sleep(0.3)
        kontrol("Buz'da sonik dalga kalkan açtı", oyun(s, "o.kalkan") > 1)
        if cihaz == "Pixel 7": s.screenshot(path=f"{CIKTI}/{on}_3e_buz.png")
        # diğer element haritaları: her birine geç, kendi engeli üretiliyor/çalışıyor mu (kalkan açık: test sırasında ölmesin)
        oyun(s, "(o.haritayaGec('ates'), o.kalkan = 60)"); time.sleep(1.6)
        kontrol("Ateş mağarası: püskürmeler var, puan ×2", oyun(s, "o.puskurmeler.length") > 0 and oyun(s, "o.harita") == "ates")
        oyun(s, "(() => { const p = o.puskurmeler.find(x => x.x > o.kam && x.x < o.kam + o.W) || o.puskurmeler[0]; p.x = o.yarasaX + 120; p.t = 1.2; })()"); time.sleep(0.15)
        if cihaz == "Pixel 7": s.screenshot(path=f"{CIKTI}/{on}_3f_ates.png")
        oyun(s, "(o.haritayaGec('ruzgar'), o.kalkan = 0, o.ruzgar = { yon: 1, guc: 1, uyari: 0, kalan: 3 })"); k0 = oyun(s, "o.kam"); time.sleep(0.5)
        kontrol("Rüzgâr mağarası: arkadan rüzgâr esiyor", oyun(s, "o.ruzgar !== null") and oyun(s, "o.kam") > k0)
        if cihaz == "Pixel 7": s.screenshot(path=f"{CIKTI}/{on}_3g_ruzgar.png")
        oyun(s, "(o.haritayaGec('simsek'), o.simsekler.push({ x: o.yarasaX + 100, uyari: 0.2, cakma: 0.2, vurdu: false }))"); time.sleep(0.3)
        kontrol("Şimşek mağarası: çakma her şeyi bir an aydınlattı", oyun(s, "o.flas") > 0 or oyun(s, "[...o.isik.values()].filter(v => v[0] > 0.5).length") > 20)
        if cihaz == "Pixel 7": s.screenshot(path=f"{CIKTI}/{on}_3h_simsek.png")
        oyun(s, "(o.haritayaGec('toprak'), o.hortumlar.push({ x: o.yarasaX + 240, y: o.y, faz: 0, isik: 0, yakaladi: false, duyuldu: false }), o.sonar(false))"); time.sleep(0.3)
        kontrol("Toprak mağarası: kum hortumu yankıyla göründü", oyun(s, "o.hortumlar.some(h => h.isik > 0.3)"))
        if cihaz == "Pixel 7": s.screenshot(path=f"{CIKTI}/{on}_3i_toprak.png")
        kontrol("element haritalarında oyun sürüyor", oyun(s, "o.durum") == "oyun")
        oyun(s, "o.haritayaGec('standart')")
        kontrol("öğretici çırpışlarla ilerledi", (s.evaluate("window.__durum.ogretici ? window.__durum.ogretici.adim : 3") or 0) >= 1)
        if cihaz == "Pixel 7":
            s.screenshot(path=f"{CIKTI}/{on}_7_ogretici.png")
        s.evaluate("window.__durum.ogretici = null; window.__yanki.yazilar = []")   # karanlık denetimini kutu ve uçan yazılar etkilemesin
        # önü kör: yankı olmadan ekranın ön tarafında hiçbir şey (duvar, böcek, sivri, tehlike) görünmemeli
        parlak = s.evaluate("""() => new Promise(r => {
            const o = window.__yanki, eski = o.sonar;
            o.sonar = () => true; o.dalgalar = []; o.isik.clear();
            for (const b of o.bocekler) b.isik = 0; for (const t of o.tehlikeler) t.isik = 0;
            requestAnimationFrame(() => requestAnimationFrame(() => {
              const c = document.getElementById('oyun'), g = c.getContext('2d'), w = c.width, h = c.height;
              const d = g.getImageData(Math.round(w * 0.55), Math.round(h * 0.15), Math.round(w * 0.43), Math.round(h * 0.6)).data;
              let en = 0; for (let i = 0; i < d.length; i += 4) en = Math.max(en, d[i], d[i + 1], d[i + 2]);
              o.sonar = eski; r(en);
            }));
          })""")
        kontrol("önü karanlık: yankı yokken ön tarafta hiçbir şey görünmüyor", parlak < 40, f"en parlak piksel {parlak}")
        kontrol("sarkıt/dikit üretildi", oyun(s, "o.sivriler.length > 0 || o.sonrakiSivri > 1300"), str(oyun(s, "o.kam")))
        # duraklat: düğme görünür, basınca zaman durur, "yeniden başla" çıkar; dokununca devam
        kontrol("duraklat düğmesi oyun sırasında görünüyor", s.is_visible("#duraklat"))
        s.click("#duraklat")
        k1 = oyun(s, "o.kam"); time.sleep(0.4)
        kontrol("duraklatınca oyun durdu", oyun(s, "o.duraklatildi") and oyun(s, "o.kam") == k1 and s.is_visible("#yeniden") and not s.is_visible("#duraklat"), str([oyun(s, "o.duraklatildi"), k1, oyun(s, "o.kam"), oyun(s, "o.durum"), oyun(s, "o.harita"), s.is_visible("#yeniden")]))
        s.screenshot(path=f"{CIKTI}/{on}_4_duraklat.png")
        s.touchscreen.tap(g["width"] / 2, g["height"] / 3)
        time.sleep(0.15)
        kontrol("dokununca devam etti", not oyun(s, "o.duraklatildi") and oyun(s, "o.kam") > k1)
        s.click("#duraklat"); s.click("#yeniden"); time.sleep(0.1)
        kontrol("'yeniden başla' yeni oyun başlattı", oyun(s, "o.durum") == "oyun" and oyun(s, "o.kam") < 200 and not oyun(s, "o.duraklatildi"))
        time.sleep(4)
        # bir sivriyi yarasanın önüne koyup büyük yankıyla aydınlat (ekran görüntüsü için)
        oyun(s, "(o.sivriler.push({ x: o.yarasaX + 260, ust: true, boy: 150, taban: 64 }), o.sivriler.push({ x: o.yarasaX + 520, ust: false, boy: 140, taban: 60 }))")
        # ölümcül olmayan tehlikeler: yarasanın üstüne bir ağ koy → etki ve yazı; önüne bir ağ ve bir damla (ekran görüntüsü için)
        oyun(s, "o.tehlikeler.push({ tur: 'ag', x: o.yarasaX + 2, y: o.y, vy: 0, dustu: false, alindi: false, isik: 1 })")
        time.sleep(0.15)
        kontrol("ağa takılınca kanat zayıfladı ve yazı çıktı, oyun sürüyor", oyun(s, "o.etkiler.ag") > 1 and oyun(s, "o.durum") == "oyun"
                and "Ağa takıldın!" in oyun(s, "o.yazilar.map(y => y.metin).join()"))
        oyun(s, "(o.tehlikeler.push({ tur: 'ag', x: o.yarasaX + 170, y: (o.serbestAralik(o.yarasaX + 170)[0] + o.serbestAralik(o.yarasaX + 170)[1]) / 2 - 90, vy: 0, dustu: false, alindi: false, isik: 1 }), "
                   "o.tehlikeler.push({ tur: 'damla', x: o.yarasaX + 380, y: o.sinir(o.yarasaX + 380)[0] + 8, vy: 0, dustu: false, alindi: false, isik: 1 }))")
        oyun(s, "(o.enerji = 1, o.sonar(true))")
        time.sleep(0.55)
        s.screenshot(path=f"{CIKTI}/{on}_2_ucus.png")
        s.evaluate("clearInterval(window.__pilot)")
        fps = s.evaluate("""new Promise(r => { let n = 0; const t0 = performance.now();
            const f = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); })""")
        print(f"     (çizim hızı bu sanal makinede ~{fps} kare/sn; ekran kartı yok)")
        if cihaz == "Pixel 7":
            # el yapımı bölüm: menüden seç, otomatik pilotla sonuna kadar uç, "Bölüm bitti", en iyi süre saklanır
            s.evaluate("window.__yanki.menuyeDon()")
            time.sleep(0.2)
            # bölüm modu menüde kapalı (Harun 05.12); bölüm Atölye'nin ?bolum= yoluyla/kod ile yine açılır
            s.evaluate("window.__yanki.bolumBaslat(window.__bolumler().find(b => b.id === 'ilk_ucus'))")
            time.sleep(0.1)
            kontrol("bölüm seçilince başladı", oyun(s, "o.durum") == "oyun" and oyun(s, "o.bolum.id") == "ilk_ucus")
            kontrol("bölümde rastgele sivri yok, listedekiler var", oyun(s, "o.sivriler.length") == 3)
            s.evaluate(PILOT)
            time.sleep(4)
            oyun(s, "(o.enerji = 1, o.sonar(true))")
            time.sleep(0.5)
            s.screenshot(path=f"{CIKTI}/{on}_4_bolum.png")
            s.wait_for_function("window.__yanki.durum !== 'oyun'", timeout=40000)
            kontrol("pilot bölümü bitirdi", oyun(s, "o.durum") == "tamam", oyun(s, "o.carpmaNedeni"))
            time.sleep(1.0)
            kontrol("bölüm sonu düğmeleri göründü", s.is_visible("#tekrar") and s.is_visible("#son-menu"))
            kontrol("en iyi süre kaydedildi", float(s.evaluate("(JSON.parse(localStorage.getItem('yanki.ilerleme') || '{}').bolumler || {}).ilk_ucus?.enIyi || 0") or 0) > 5)
            s.screenshot(path=f"{CIKTI}/{on}_5_bolum_bitti.png")
            s.evaluate("clearInterval(window.__pilot)")
            s.click("#son-menu")
            time.sleep(0.2)
            kontrol("menüye dönüldü (bölüm listesi gizli)", oyun(s, "o.durum") == "menu" and s.locator("#bolum-listesi button").count() == 0)
            s.screenshot(path=f"{CIKTI}/{on}_6_menu_bolumler.png")
            # ilerleme ekranı (★): rekor, bitirilen bölüm, toplamlar, bölüm satırları; sıfırlama iki dokunuşla
            kontrol("menüde ilerleme düğmesi görünüyor", s.is_visible("#ilerleme-dugmesi"))
            s.click("#ilerleme-dugmesi")
            kontrol("ilerleme ekranı açıldı", s.is_visible("#ilerleme-paneli") and not s.is_visible("#ayarlar-dugmesi"))
            kontrol("ilerleme: uçuşlar sayıldı, bölüm kutucuğu ve listesi yok (yalnız sonsuz mağara)", s.locator("[data-ad=bitirilen]").count() == 0
                    and s.locator(".bolum-satiri").count() == 0 and int(s.inner_text("[data-ad=ucus] b")) >= 3
                    and s.inner_text("[data-ad=buyukYanki] span") == "Sonik dalga", s.inner_text("#ilerleme-ozet").replace("\n", " "))
            kontrol("ilerleme kutusu ekrana sığıyor", s.evaluate("(() => { const k = document.querySelector('#ilerleme-paneli .kutu').getBoundingClientRect(); return k.left >= 0 && k.right <= innerWidth; })()"))
            s.screenshot(path=f"{CIKTI}/{on}_7_ilerleme.png")
            s.click("#ilerleme-sifirla")
            kontrol("sıfırla ilk dokunuşta yalnız soruyor", "Emin" in s.inner_text("#ilerleme-sifirla") and s.evaluate("window.__ilerleme().toplam.ucus") >= 3)
            s.click("#ilerleme-sifirla")
            kontrol("ikinci dokunuşta ilerleme sıfırlandı (saklanan da)", s.evaluate("window.__ilerleme().toplam.ucus") == 0 and oyun(s, "o.rekor") == 0
                    and s.evaluate("JSON.parse(localStorage.getItem('yanki.ilerleme')).toplam.ucus") == 0
                    and s.evaluate("Object.keys(window.__ilerleme().bolumler).length") == 0)
            s.click("#ilerleme-kapat"); time.sleep(0.15)
            kontrol("ilerleme ekranı kapandı", not s.is_visible("#ilerleme-paneli") and s.is_visible("#ayarlar-dugmesi"))
        if cihaz == "Pixel 7":
            # yankıyı yutan yosun: önüne tavanda yosun koy, büyük yankıyla aydınlat; yosunlu tavan soluk kalmalı
            oyun(s, "(window.__durum.ogretici = null, o.durum !== 'oyun' && o.sonsuzBaslat())")
            s.evaluate(PILOT)
            time.sleep(1.5)
            oyun(s, "(o.yosunlar.push({ x: o.yarasaX + 120, uzunluk: 320, kenar: 'ust' }), o.isik.clear(), o.enerji = 1, o.sonar(true))")
            time.sleep(0.6)
            s.screenshot(path=f"{CIKTI}/{on}_9_yosun.png")
            olcum = oyun(s, """(() => { const y = o.yosunlar[o.yosunlar.length - 1]; let ust = 0, alt = 0;
                for (let x = y.x + 20; x < y.x + y.uzunluk - 20; x += 10) { const v = o.isik.get(Math.round(x / 10)); if (v) { ust = Math.max(ust, v[0]); alt = Math.max(alt, v[1]); } }
                return [ust, alt]; })()""")
            kontrol("yosunlu tavan yankıyı yuttu (taban parlak, tavan soluk)", olcum[1] > 0.3 and olcum[0] < olcum[1] * 0.3, str(olcum))
            s.evaluate("clearInterval(window.__pilot)")
            oyun(s, "o.menuyeDon()"); time.sleep(0.2)
        if cihaz == "Pixel 7":
            # ayarlar ekranı: menüdeki ⚙; ses düzeyi, titreşim, basılı tutma, el yerleşimi; saklanır
            kontrol("menüde ayarlar düğmesi görünüyor", s.is_visible("#ayarlar-dugmesi"))
            s.click("#ayarlar-dugmesi")
            kontrol("ayarlar ekranı açıldı", s.is_visible("#ayarlar-paneli"))
            s.evaluate("(() => { const k = document.getElementById('ses-duzeyi'); k.value = '35'; k.dispatchEvent(new Event('input')); })()")
            kontrol("müzik çalıyor: akor ve damlalar zamanlandı", s.evaluate("(() => { const m = window.__muzik(); return m && m.sayac.akor >= 1 && m.sayac.damla >= 1; })()"))
            kontrol("menüde müzik kısık ama açık", 0 < s.evaluate("window.__muzik().kazanc") < 0.3)
            s.evaluate("(() => { const k = document.getElementById('muzik-duzeyi'); k.value = '0'; k.dispatchEvent(new Event('input')); })()")
            kontrol("müzik düzeyi 0 → müzik sessiz, efekt sesi açık", s.evaluate("[window.__tercih.muzik, window.__muzik().kazanc, window.__tercih.ses]") == [0, 0, 0.35])
            s.evaluate("(() => { const k = document.getElementById('muzik-duzeyi'); k.value = '60'; k.dispatchEvent(new Event('input')); })()")
            s.click("#titresim")
            s.click("#hassasiyet button[data-deger=uzun]")
            s.click("#el button[data-deger=sol]")
            s.screenshot(path=f"{CIKTI}/{on}_8_ayarlar.png")
            kontrol("ayarlar uygulandı: ses %35, titreşim kapalı, basılı tutma uzun, sol el",
                    s.evaluate("[window.__tercih.ses, window.__tercih.titresim, window.__yanki.esikCarpani, document.body.classList.contains('sol-el')]") == [0.35, False, 1.6, True])
            s.click("#ayarlar-kapat")
            kontrol("ayarlar kapandı", not s.is_visible("#ayarlar-paneli"))
            s.reload(); s.wait_for_function("!!window.__yanki"); time.sleep(0.4)
            kontrol("ayarlar yeniden açılışta korunuyor", s.evaluate("[window.__tercih.ses, window.__yanki.esikCarpani, document.body.classList.contains('sol-el'), window.__tercih.muzik]") == [0.35, 1.6, True, 0.6])
            sb, db = s.locator("#ses").bounding_box(), s.locator("#ayarlar-dugmesi").bounding_box()
            kontrol("sol el: ses solda, ayarlar sağda", sb["x"] < 100 and db["x"] > g["width"] - 100, f"{sb['x']} {db['x']}")
            s.click("#ayarlar-dugmesi"); s.click("#ogretici-tekrar")
            kontrol("'öğreticiyi yeniden göster' sonraki oyunda öğreticiyi açar", s.evaluate("window.__tercih.ogreticiGoruldu") is False)
            s.click("#sonsuz"); time.sleep(0.1)
            kontrol("öğretici yeniden başladı", s.evaluate("window.__durum.ogretici && window.__durum.ogretici.adim") == 0)
            s.click("#duraklat"); time.sleep(0.15)
            kontrol("duraklatınca ayarlar düğmesi de var", s.is_visible("#duraklat-ayarlar"))
            s.click("#duraklat-ayarlar")
            kontrol("oyun sırasında ayarlar açıldı (oyun duraklı)", s.is_visible("#ayarlar-paneli") and oyun(s, "o.duraklatildi"))
            s.click("#ayarlar-kapat")
            s.evaluate("window.__yanki.menuyeDon()")
        kontrol("sesi kapat düğmesi çalışıyor", (s.click("#ses"), s.evaluate("localStorage.getItem('yanki.sessiz')"))[1] == "1")
        kontrol("konsol hatası yok", not konsol, "; ".join(konsol[:3]))
        ctx.close()

    # bilgisayar ve farklı ekran oranları: oyun alanı ekrana sığar, her karede bütün tuval temizlenir (iz kalmaz)
    for gen, yuk in [(1916, 939), (2560, 1080), (1024, 768), (360, 900)]:
        print(f"\n== {gen}×{yuk} ==")
        ctx = tarayici.new_context(viewport={"width": gen, "height": yuk})
        s = ctx.new_page()
        konsol = []
        s.on("pageerror", lambda e: konsol.append(str(e)))
        s.goto(ADRES + "?test=1&tohum=7")
        s.wait_for_function("!!window.__yanki")
        time.sleep(0.4)
        z = s.evaluate("window.__cizim()")
        sigar = z["W"] * z["olcek"] <= z["tw"] + 1 and 1000 * z["olcek"] <= z["th"] + 1
        dolar = abs(z["W"] * z["olcek"] - z["tw"]) < 2 or abs(1000 * z["olcek"] - z["th"]) < 2
        kontrol("oyun alanı ekrana sığıyor ve bir yönde tam dolduruyor", sigar and dolar, str(z))
        if (gen, yuk) == (1916, 939):
            kontrol("Harun'un geniş ekranında boşluk kalmıyor", abs(z["W"] * z["olcek"] - z["tw"]) < 2 and abs(1000 * z["olcek"] - z["th"]) < 2, str(z))
        s.keyboard.down("Space"); s.keyboard.up("Space")
        s.evaluate(PILOT)
        time.sleep(2.5)
        # tuvali baştan sona eflatuna boya; bir sonraki karede hiçbir köşede eflatun kalmamalı
        kalan = s.evaluate("""() => new Promise(r => {
            const c = document.getElementById('oyun'), g = c.getContext('2d');
            g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#ff00ff'; g.fillRect(0, 0, c.width, c.height);
            requestAnimationFrame(() => requestAnimationFrame(() => {
              const w = c.width, h = c.height, n = [];
              for (const [x, y] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1], [w - 2, h >> 1], [w >> 1, 1]]) {
                const d = g.getImageData(x, y, 1, 1).data; if (d[0] > 200 && d[2] > 200 && d[1] < 80) n.push([x, y]);
              }
              r(n);
            }));
          })""")
        kontrol("her karede bütün ekran yeniden çiziliyor (kenarlarda iz yok)", not kalan, str(kalan))
        kontrol("oyun sürüyor, hata yok", oyun(s, "o.durum") == "oyun" and not konsol, "; ".join(konsol[:2]))
        oyun(s, "(o.enerji = 1, o.sonar(true))")
        time.sleep(0.6)
        s.screenshot(path=f"{CIKTI}/ekran_{gen}x{yuk}.png")
        s.evaluate("clearInterval(window.__pilot)")
        ctx.close()

    # giriş tanıtımı: ilk açılışta (testte ?tanitim=1) sayfalar; İleri / Geri / Atla; görüldüğü saklanır, Ayarlar'dan yeniden açılır
    print("\n== Başlangıç geri sayımı ==")
    ctx = tarayici.new_context(**{k: v for k, v in p.devices["Pixel 7"].items() if k != "default_browser_type"})
    s = ctx.new_page()
    konsol = []
    s.on("pageerror", lambda e: konsol.append(str(e)))
    s.goto(ADRES + "?test=1&tohum=7&geriSayim=1")
    s.wait_for_function("!!window.__yanki")
    time.sleep(0.4)
    g = s.viewport_size
    s.touchscreen.tap(g["width"] / 2, g["height"] * 0.86)
    time.sleep(0.5)
    k0 = oyun(s, "o.kam")
    kontrol("dokununca geri sayım başladı (oyun hemen başlamadı)", oyun(s, "o.durum") == "oyun" and 2.0 < oyun(s, "o.geriSayim") <= 3)
    s.screenshot(path=f"{CIKTI}/geri_sayim.png")
    s.touchscreen.tap(g["width"] / 2, g["height"] / 2)
    time.sleep(1.0)
    kontrol("geri sayımda mağara durdu, yarasa düşmedi", oyun(s, "o.kam") == k0 and abs(oyun(s, "o.y") - 500) < 20)
    time.sleep(2.0)
    kontrol("3 sn sonra uçuş başladı", oyun(s, "o.geriSayim") == 0 and oyun(s, "o.kam") > k0)
    kontrol("geri sayımda konsol hatası yok", not konsol, str(konsol))
    ctx.close()

    print("\n== Yarasa nişanı ve canlanma ==")
    ctx = tarayici.new_context(**{k: v for k, v in p.devices["Pixel 7"].items() if k != "default_browser_type"})
    s = ctx.new_page()
    konsol = []
    s.on("pageerror", lambda e: konsol.append(str(e)))
    s.goto(ADRES + "?test=1&tohum=7")
    s.wait_for_function("!!window.__yanki")
    time.sleep(0.4)
    g = s.viewport_size
    kayit = lambda yol: s.evaluate(f"JSON.parse(localStorage.getItem('yanki.ilerleme') || '{{}}').{yol}")
    s.touchscreen.tap(g["width"] / 2, g["height"] * 0.86)
    time.sleep(0.2)
    oyun(s, "o.nisanlar.push({ x: o.yarasaX + 4, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 1 })")
    time.sleep(0.15)
    kontrol("nişan toplandı: sayı arttı, yazı çıktı, kayda yazıldı", oyun(s, "o.nisan") == 1 and oyun(s, "o.yazilar.some(y => y.metin.includes('nişan'))") and kayit("nisan") == 1)
    oyun(s, "o.nisanlar.push({ x: o.yarasaX + 260, y0: o.y, y: o.y, faz: 0, alindi: false, isik: 1 })")
    time.sleep(0.05)
    s.screenshot(path=f"{CIKTI}/nisan.png")
    oyun(s, "o.nisanlar = []")
    ucus0 = kayit("toplam.ucus") or 0
    oyun(s, "o.nisan = 3")
    s.wait_for_function("window.__yanki.durum === 'bitti'", timeout=8000)
    time.sleep(1.0)
    kontrol("çarpınca 'Canlan · 1 nişan' düğmesi çıktı", s.is_visible("#canlan") and "1 nişan" in s.inner_text("#canlan"), s.inner_text("#canlan"))
    kontrol("canlanılabilirken uçuş henüz kaydedilmedi", (kayit("toplam.ucus") or 0) == ucus0)
    s.screenshot(path=f"{CIKTI}/canlan.png")
    s.touchscreen.tap(g["width"] / 2, g["height"] * 0.4)
    time.sleep(0.15)
    kontrol("ekrana dokunmak yeniden başlatmadı (nişan kaybolmasın)", oyun(s, "o.durum") == "bitti")
    kam = oyun(s, "o.kam")
    s.tap("#canlan")
    time.sleep(0.1)
    kontrol("Canlan: kaldığı yerden devam, 1 nişan harcandı, kayda yazıldı", oyun(s, "o.durum") == "oyun" and oyun(s, "o.kam") >= kam and oyun(s, "o.kam") < kam + 200
            and oyun(s, "o.nisan") == 2 and kayit("nisan") == 2 and oyun(s, "o.kalkan") > 0)
    s.wait_for_function("window.__yanki.durum === 'bitti'", timeout=8000)
    time.sleep(1.0)
    kontrol("ikinci canlanma 3 nişan: yetmeyince düğme yok, uçuş kaydedildi", not s.is_visible("#canlan") and oyun(s, "o.canlanmaBedeli") == 3 and kayit("toplam.ucus") == ucus0 + 1,
            f"{s.is_visible('#canlan')} {oyun(s, 'o.canlanmaBedeli')} {oyun(s, 'o.nisan')} {kayit('toplam.ucus')} {ucus0} {oyun(s, 'o.durum')}")
    s.tap("#tekrar")
    time.sleep(0.1)
    kontrol("yeni uçuşta nişan korunuyor, bedel baştan (1)", oyun(s, "o.nisan") == 2 and oyun(s, "o.canlanmaBedeli") == 1 and oyun(s, "o.durum") == "oyun")
    kontrol("nişan bölümünde konsol hatası yok", not konsol, str(konsol))
    ctx.close()

    print("\n== Giriş tanıtımı ==")
    for cihaz in ["Pixel 7", "iPhone 14"]:
        ctx = tarayici.new_context(**{k: v for k, v in p.devices[cihaz].items() if k != "default_browser_type"})
        s = ctx.new_page()
        konsol = []
        s.on("pageerror", lambda e: konsol.append(str(e)))
        s.goto(ADRES + "?test=1&tanitim=1")
        s.wait_for_function("!!window.__yanki")
        time.sleep(0.4)
        kontrol(f"{cihaz}: ilk açılışta tanıtım açıldı (1. sayfa, Geri kapalı)", s.is_visible("#tanitim-paneli") and s.get_attribute("#tanitim-paneli", "data-sayfa") == "0"
                and s.is_disabled("#tanitim-geri") and not s.is_visible("#ayarlar-dugmesi"))
        kutu = s.evaluate("(() => { const k = document.querySelector('#tanitim-paneli .kutu').getBoundingClientRect(); return [k.left, k.right, k.top, k.bottom, innerWidth, innerHeight]; })()")
        kontrol(f"{cihaz}: tanıtım kutusu ekrana sığıyor", kutu[0] >= 0 and kutu[1] <= kutu[4] and kutu[2] >= 0 and kutu[3] <= kutu[5], str(kutu))
        s.tap("#tanitim-ileri"); s.tap("#tanitim-ileri")
        kontrol(f"{cihaz}: İleri ile sayfalar ilerliyor, ekrana dokunmak oyunu başlatmıyor", s.get_attribute("#tanitim-paneli", "data-sayfa") == "2"
                and "Ateş böceği" in s.inner_text("#tanitim-baslik") and s.evaluate("window.__yanki.durum") == "menu")
        cizildi = s.evaluate("(() => { const c = document.getElementById('tanitim-cizim'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 16) if (d[i] + d[i + 1] + d[i + 2] > 180) n++; return n; })()")
        kontrol(f"{cihaz}: sayfanın canlı çizimi var", cizildi > 20, str(cizildi))
        if cihaz == "Pixel 7":
            for _ in range(6): s.tap("#tanitim-ileri")
            time.sleep(0.3)
            s.screenshot(path=f"{CIKTI}/tanitim_suru.png")
            s.tap("#tanitim-geri")
            kontrol("Geri bir önceki sayfaya döndü", s.get_attribute("#tanitim-paneli", "data-sayfa") == "7")
            for _ in range(12):
                if s.inner_text("#tanitim-ileri") == "Başla": break
                s.tap("#tanitim-ileri")
            kontrol("son sayfada düğme 'Başla' (portal ve Buz sayfaları dahil)", s.inner_text("#tanitim-ileri") == "Başla" and s.get_attribute("#tanitim-paneli", "data-sayfa") == "15")
            s.tap("#tanitim-ileri")
        else:
            s.tap("#tanitim-atla")
        time.sleep(0.2)
        kontrol(f"{cihaz}: tanıtım kapandı, görüldü olarak saklandı, menü açık", not s.is_visible("#tanitim-paneli") and s.is_visible("#sonsuz")
                and s.evaluate("JSON.parse(localStorage.getItem('yanki.tercihler')).tanitimGoruldu") is True)
        s.reload(); s.wait_for_function("!!window.__yanki"); time.sleep(0.3)
        kontrol(f"{cihaz}: ikinci açılışta tanıtım çıkmıyor", not s.is_visible("#tanitim-paneli"))
        s.click("#ayarlar-dugmesi"); s.click("#tanitim-tekrar")
        kontrol(f"{cihaz}: Ayarlar'dan tanıtım yeniden açıldı", s.is_visible("#tanitim-paneli") and s.get_attribute("#tanitim-paneli", "data-sayfa") == "0" and not s.is_visible("#ayarlar-paneli"))
        kontrol(f"{cihaz}: tanıtımda konsol hatası yok", not konsol, "; ".join(konsol[:2]))
        ctx.close()

    # tek dosyalık paket (Yanki.html): içerik gömülü, dosya olarak açılınca da bölümler gelir
    print("\n== Yanki.html ==")
    ctx = tarayici.new_context(**{k: v for k, v in p.devices["Pixel 7"].items() if k != "default_browser_type"})
    s = ctx.new_page()
    konsol = []
    s.on("pageerror", lambda e: konsol.append(str(e)))
    s.goto("file://" + os.path.abspath(os.path.join(KOK, "..", "Yanki.html")) + "?test=1")
    s.wait_for_function("!!window.__yanki")
    time.sleep(0.5)
    # eski kayıt biçiminden taşıma: önceki sürümün rekoru ve bölüm süresi kaybolmamalı
    s.evaluate("localStorage.clear(); localStorage.setItem('yanki.rekor', '77'); localStorage.setItem('yanki.bolum.dar_gecit', '33.5')")
    s.reload(); s.wait_for_function("!!window.__yanki"); time.sleep(0.4)
    kontrol("eski rekor ve bölüm süresi yeni ilerleme kaydına taşındı", s.evaluate("[window.__ilerleme().rekor, window.__ilerleme().bolumler.dar_gecit.enIyi, window.__yanki.rekor]") == [77, 33.5, 77]
)
    s.goto("file://" + os.path.abspath(os.path.join(KOK, "..", "Yanki.html")) + "?test=1&bolum=dar_gecit")
    s.wait_for_function("!!window.__yanki")
    time.sleep(0.4)
    kontrol("?bolum=dar_gecit o bölümü doğrudan açtı", s.evaluate("window.__yanki.durum === 'oyun' && window.__yanki.bolum && window.__yanki.bolum.id") == "dar_gecit")
    s.goto("file://" + os.path.abspath(os.path.join(KOK, "..", "Yanki.html")) + "?test=1")
    s.wait_for_function("!!window.__yanki")
    time.sleep(0.4)
    kontrol("Yanki.html gömülü içerikle açıldı (3 bölüm dosyada, menüde gizli)", s.evaluate("window.__bolumler().length") == 3 and s.locator("#bolum-listesi button").count() == 0 and not konsol, "; ".join(konsol[:2]))
    ctx.close()

    # çevrimdışı: test kipi olmadan açılınca çevrimdışı çalışma kurulur; internet kesilince de açılır
    print("\n== çevrimdışı ==")
    ctx = tarayici.new_context(**{k: v for k, v in p.devices["Pixel 7"].items() if k != "default_browser_type"})
    s = ctx.new_page()
    s.goto(ADRES)
    hazir = s.evaluate("navigator.serviceWorker.ready.then(() => true)")
    s.wait_for_timeout(1500)
    kontrol("çevrimdışı çalışma kuruldu", hazir)
    ctx.set_offline(True)
    try:
        s.reload(); s.wait_for_function("!!window.__yanki", timeout=5000)
        kontrol("internet yokken de açıldı", s.evaluate("window.__yanki.durum") == "menu")
    except Exception as e:
        kontrol("internet yokken de açıldı", False, str(e)[:120])
    man = s.evaluate("fetch('manifest.webmanifest').then(r => r.json())")
    kontrol("uygulama bilgisi (manifest): ad, simgeler, dikey", man["name"] == "Yankı" and len(man["icons"]) >= 2 and man["orientation"] == "portrait")
    ctx.close()
    tarayici.close()

sunucu.shutdown()
basarisiz = [a for a, k in sonuclar if not k]
print(f"\n{len(sonuclar) - len(basarisiz)}/{len(sonuclar)} kontrol geçti")
sys.exit(1 if basarisiz else 0)
