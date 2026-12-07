// Strateji → hazır haritanın senaryosu (strateji/haritalar/<kimlik>/senaryo.json): haritada illere tıklayıp ülke, kültür ve dinini
// değiştirme; il kartı (ad, ülke, kültür, din, başkent, nüfus, kaynaklar, ana ürün) ve ülkeler listesi. Diğer alanlar genel formda.
// Harita (il ızgarası) üreticinin yazdığı harita.json'dan YALNIZ OKUNUR. Yardımcılar senaryo.ts. İçerik Harun'undur.
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Crown, Paintbrush, Plus, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { Anahtar, KimlikGiris, RenkAlani, SayiAlani, SecimAlani, YaziAlani } from "./girisler";
import { kimlikGecerli } from "./icerik";
import { CokluSecim } from "./Olaylar";
import { GenelSayfa } from "./GenelForm";
import {
  haritaPikselleri, ilMerkezleri, ilRenkleri, izgaraGecerli, kaynakKatalogu, kipKatalogu, kulturKatalogu, dinKatalogu, senaryoUyarilari,
  ulkeIlSayilari, ulkeKimligiDegistir, type BoyamaKipi, type Bolge, type IlIzgarasi, type Senaryo, type Ulke,
} from "./senaryo";

const KIPLER: [BoyamaKipi, string][] = [["ulke", "Ülke"], ["kultur", "Kültür"], ["din", "Din"]];
const OLCEK = 3;   // bir hücre ekranda kaç piksel (tuval; CSS ile sığdırılır)
const ikili = (l: [string, string, string][]): [string, string][] => l.map(([id, ad]) => [id, ad === id ? id : `${ad} (${id})`]);

export function SenaryoSayfasi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]) as Senaryo | undefined;
  const tum = useOyun(o => o.veri);
  const depo = useOyun(o => o.depo);
  const degistir = useOyun.getState().degistir;
  const [iz, setIz] = useState<IlIzgarasi | null | "yok">(null);
  const [kip, setKip] = useState<BoyamaKipi>("ulke");
  const [secili, setSecili] = useState(-1);
  const [firca, setFirca] = useState("");          // boş = boyama kapalı; değilse tıklanan ilin `kip` alanı bu olur
  const [digerAcik, setDigerAcik] = useState(false);
  const tuval = useRef<HTMLCanvasElement>(null);
  const bolgeler: Bolge[] = veri?.bolgeler || [];
  const yaz = (fn: (s: any) => void, anahtar?: string) => degistir(dosya, fn, anahtar && `senaryo:${dosya}:${anahtar}`);

  // harita.json (büyük, gizli dosya) yalnız çizim için okunur
  useEffect(() => {
    let iptal = false;
    const yol = typeof veri?.harita === "string" ? veri.harita : dosya.replace(/senaryo\.json$/, "harita.json");
    setIz(null);
    depo?.icerik_oku(yol).then(h => { if (!iptal) setIz(izgaraGecerli(h) ? { genislik: h.genislik, yukseklik: h.yukseklik, iller: h.iller } : "yok"); })
      .catch(() => { if (!iptal) setIz("yok"); });
    return () => { iptal = true; };
  }, [depo, dosya, veri?.harita]);

  const izgara = iz && iz !== "yok" ? iz : null;
  const merkezler = useMemo(() => (izgara ? ilMerkezleri(izgara, bolgeler.length) : []), [izgara, bolgeler.length]);
  const renkler = ilRenkleri(veri || {}, kip, tum);
  const renkAnahtari = JSON.stringify(renkler) + secili;

  // haritayı çiz: hücre başına piksel → OLCEK kat büyüt; başkentlere taç noktası
  useEffect(() => {
    const c = tuval.current;
    if (!c || !izgara) return;
    const kucuk = document.createElement("canvas");
    kucuk.width = izgara.genislik; kucuk.height = izgara.yukseklik;
    kucuk.getContext("2d")!.putImageData(new ImageData(haritaPikselleri(izgara, renkler, secili) as any, izgara.genislik, izgara.yukseklik), 0, 0);
    c.width = izgara.genislik * OLCEK; c.height = izgara.yukseklik * OLCEK;
    const g = c.getContext("2d")!;
    g.imageSmoothingEnabled = false;
    g.drawImage(kucuk, 0, 0, c.width, c.height);
    bolgeler.forEach((b, i) => {
      const m = merkezler[i];
      if (!m || !b.baskent) return;
      g.beginPath(); g.arc(m[0] * OLCEK, m[1] * OLCEK, 4, 0, Math.PI * 2);
      g.fillStyle = "#fff3c0"; g.strokeStyle = "#2a2010"; g.lineWidth = 1.5; g.fill(); g.stroke();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [izgara, renkAnahtari, merkezler]);

  if (!veri) return <div className="icerik-sayfa"><div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div></div>;

  const uyarilar = senaryoUyarilari(veri, tum, izgara);
  const katalog = kipKatalogu(kip, veri, tum);
  const ilSayilari = ulkeIlSayilari(veri);
  const b = bolgeler[secili];

  /** Tıklanan hücrenin ili: boyama açıksa ilin alanı değişir, değilse il seçilir. */
  const tikla = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!izgara) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * izgara.genislik), y = Math.floor(((e.clientY - r.top) / r.height) * izgara.yukseklik);
    const il = izgara.iller[y * izgara.genislik + x];
    if (il === undefined || il < 0 || il >= bolgeler.length) return;
    setSecili(il);
    if (firca) yaz(s => { s.bolgeler[il][kip] = firca; });
  };
  const ilYaz = (fn: (b: Bolge) => void, anahtar?: string) => yaz(s => { fn(s.bolgeler[secili]); }, anahtar && `il${secili}:${anahtar}`);
  const kaynaklar = ikili(kaynakKatalogu(tum));

  return (
    <div className="icerik-sayfa" data-testid="senaryo-sayfa">
      <p className="sayfa-aciklama">Hazır haritanın başlangıç durumu: hangi il hangi ülkenin, kültürü ve dini ne, başkentler, kaynaklar.
        Haritada bir ile tıkla, aşağıdaki kartta değiştir. <b>Boya</b>yı açarsan tıkladığın her il seçtiğin ülkeye (ya da kültüre, dine) geçer.
        Haritanın şekli (sınırlar, arazi) üreticiyle yapılır; burada değişmez.</p>
      <div className="kart-icerik senaryo-ust">
        <label>Ad</label><YaziAlani deger={veri.ad} testId="senaryo-ad" degisti={v => yaz(s => { s.ad = v; })} />
        <label>Açıklama</label><YaziAlani deger={veri.aciklama} cokSatir degisti={v => yaz(s => { s.aciklama = v; })} />
      </div>
      {uyarilar.length > 0 && (
        <div className="uyari-kutusu" data-testid="senaryo-uyarilari">
          <b>Dikkat ({uyarilar.length})</b>
          {uyarilar.slice(0, 10).map((x, i) => <div key={i} className={x.il !== undefined ? "tiklanir" : ""} onClick={() => x.il !== undefined && setSecili(x.il)}>{x.metin}</div>)}
          {uyarilar.length > 10 && <div className="soluk">… ve {uyarilar.length - 10} uyarı daha</div>}
        </div>
      )}
      <div className="senaryo-arac">
        <div className="secenek-grubu" data-testid="senaryo-kip">
          {KIPLER.map(([k, ad]) => <button key={k} className={"dugme" + (kip === k ? " birincil" : "")} data-testid={"senaryo-kip-" + k}
            onClick={() => { setKip(k); setFirca(""); }}>{ad}</button>)}
        </div>
        <span className="soluk"><Paintbrush size={13} /> Boya:</span>
        <div style={{ minWidth: 200 }}>
          <SecimAlani deger={firca} secenekler={ikili(katalog)} varsayilan="(kapalı: tıklayınca seç)" testId="senaryo-firca" degisti={v => setFirca(v ?? "")} />
        </div>
        {b && <span className="soluk">Seçili: <b>{b.ad}</b></span>}
      </div>
      <div className="senaryo-duzen">
        <div className="senaryo-harita">
          {iz === null ? <div className="bos-durum">Harita okunuyor…</div>
            : iz === "yok" ? <div className="bos-durum">Haritanın il ızgarası (harita.json) bulunamadı; iller aşağıdaki listeden düzenlenebilir.</div>
            : <canvas ref={tuval} data-testid="senaryo-tuval" className={firca ? "boyuyor" : ""} onClick={tikla} />}
          <div className="senaryo-lejant" data-testid="senaryo-lejant">
            {katalog.map(([id, ad, r]) => {
              const n = bolgeler.filter(x => x[kip] === id).length;
              return n > 0 && <span key={id} className={"etiket tiklanir" + (firca === id ? " secili" : "")} onClick={() => setFirca(firca === id ? "" : id)}
                title="Boya olarak seç"><i style={{ background: r || "#888" }} /> {ad} · {n}</span>;
            })}
          </div>
        </div>
        <div className="liste-karti senaryo-il" data-testid="senaryo-il">
          {!b ? <div className="bos-durum" style={{ padding: 14 }}>Haritada bir il seç (ya da aşağıdan listeden).
            <div style={{ marginTop: 8 }}><SecimAlani deger="" secenekler={bolgeler.map((x, i) => [String(i), x.ad])} varsayilan="(il seç)" testId="senaryo-il-sec"
              degisti={v => v !== undefined && setSecili(Number(v))} /></div></div> : <>
            <div className="liste-karti-baslik">{b.baskent && <Crown size={14} />}<b>{b.ad}</b><span className="soluk">{secili + 1}. il</span>
              <span style={{ marginLeft: "auto" }} />
              <div style={{ width: 150 }}><SecimAlani deger={String(secili)} secenekler={bolgeler.map((x, i) => [String(i), x.ad])} testId="senaryo-il-sec"
                degisti={v => v !== undefined && setSecili(Number(v))} /></div>
            </div>
            <div className="kart-icerik">
              <label>Ad</label><YaziAlani deger={b.ad} testId="senaryo-il-ad" degisti={v => ilYaz(x => { x.ad = v; })} />
              <label>Ülke</label><SecimAlani deger={b.ulke} secenekler={ikili(kipKatalogu("ulke", veri, tum))} varsayilan="(sahipsiz)" testId="senaryo-il-ulke"
                degisti={v => ilYaz(x => { if (v) x.ulke = v; else delete x.ulke; })} />
              <label>Kültür</label><SecimAlani deger={b.kultur} secenekler={ikili(kulturKatalogu(tum))} varsayilan="(yok)" testId="senaryo-il-kultur"
                degisti={v => ilYaz(x => { if (v) x.kultur = v; else delete x.kultur; })} />
              <label>Din</label><SecimAlani deger={b.din} secenekler={ikili(dinKatalogu(tum))} varsayilan="(yok)" testId="senaryo-il-din"
                degisti={v => ilYaz(x => { if (v) x.din = v; else delete x.din; })} />
              <label title="Ülkenin merkezi; her ülkenin bir başkenti olmalı">Başkent</label>
              <Anahtar alan={{ tur: "anahtar", ad: "", acik: "Ülkesinin başkenti", kapali: "Başkent değil", mantik: true }} deger={b.baskent} testId="senaryo-il-baskent"
                degisti={v => yaz(s => {
                  const il = s.bolgeler[secili];
                  if (v) { for (const o of s.bolgeler) if (o !== il && o.ulke && o.ulke === il.ulke) delete o.baskent; il.baskent = true; }   // ülkede tek başkent
                  else delete il.baskent;
                })} />
              <label title="İlin nüfusu bu kat (1 = arazisine göre normal)">Nüfus çarpanı</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", min: 0, adim: 0.1 }} deger={b.nufus_carpani} ipucu="1" testId="senaryo-il-nufus"
                degisti={v => ilYaz(x => { if (v === undefined) delete x.nufus_carpani; else x.nufus_carpani = v; }, "nufus")} />
              <label title="İlin sabit kaynakları (boşsa oyun rastgele seçer)">Kaynaklar</label>
              <CokluSecim secili={b.kaynaklar} secenekler={kaynaklar} bosYazi="kaynak" testId="senaryo-il-kaynaklar"
                degisti={v => ilYaz(x => { if (v) x.kaynaklar = v; else delete x.kaynaklar; if (x.ana_urun && !(v || []).includes(x.ana_urun)) delete x.ana_urun; })} />
              <label title="İlin temel geçim kaynağı; boşsa en çok gelir getiren kaynak">Ana ürün</label>
              <SecimAlani deger={b.ana_urun} secenekler={kaynaklar.filter(k => (b.kaynaklar || []).includes(k[0]))} varsayilan="(en çok gelir getiren)" testId="senaryo-il-ana-urun"
                degisti={v => ilYaz(x => { if (v) x.ana_urun = v; else delete x.ana_urun; })} />
            </div>
          </>}
        </div>
      </div>

      <h4 className="olay-baslik" style={{ marginLeft: 0 }}>Ülkeler</h4>
      <div className="senaryo-ulkeler" data-testid="senaryo-ulkeler">
        {(veri.ulkeler || []).map((u: Ulke, i) => (
          <div key={i} className="senaryo-ulke" data-testid={"senaryo-ulke-" + u.id}>
            <RenkAlani alan={{ tur: "renk", ad: "" }} deger={u.renk} testId={"senaryo-ulke-renk-" + u.id} degisti={v => yaz(s => { s.ulkeler[i].renk = v; })} />
            <div style={{ flex: 2, minWidth: 150 }}><YaziAlani deger={u.ad} testId={"senaryo-ulke-ad-" + u.id} degisti={v => yaz(s => { s.ulkeler[i].ad = v; })} /></div>
            <div style={{ flex: 1, minWidth: 110 }}><KimlikGiris deger={u.id} testId={"senaryo-ulke-kimlik-" + u.id} dene={yeni => {
              if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
              if (yeni !== u.id && (veri.ulkeler || []).some(x => x.id === yeni)) return "Bu kimlik zaten var";
              yaz(s => ulkeKimligiDegistir(s, u.id, yeni)); return "";
            }} /></div>
            <div style={{ flex: 1, minWidth: 130 }}><SecimAlani deger={u.kultur} secenekler={ikili(kulturKatalogu(tum))} varsayilan="(kültür)" degisti={v => yaz(s => { if (v) s.ulkeler[i].kultur = v; else delete s.ulkeler[i].kultur; })} /></div>
            <div style={{ flex: 1, minWidth: 130 }}><SecimAlani deger={u.din} secenekler={ikili(dinKatalogu(tum))} varsayilan="(din)" degisti={v => yaz(s => { if (v) s.ulkeler[i].din = v; else delete s.ulkeler[i].din; })} /></div>
            <span className="soluk" style={{ width: 52 }}>{ilSayilari.get(u.id) || 0} il</span>
            <button className="ikon-dugme" title={ilSayilari.get(u.id) ? "İlleri olan ülke silinemez (önce illerini başka ülkeye boya)" : "Sil"}
              disabled={!!ilSayilari.get(u.id)} data-testid={"senaryo-ulke-sil-" + u.id}
              onClick={() => yaz(s => { s.ulkeler.splice(i, 1); })}><Trash2 size={13} /></button>
          </div>
        ))}
        <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid="senaryo-ulke-ekle" onClick={() => {
          const var_ = new Set((veri.ulkeler || []).map(x => x.id));
          let n = var_.size + 1, id = "ulke_" + n;
          while (var_.has(id)) id = "ulke_" + ++n;
          yaz(s => { (s.ulkeler ||= []).push({ id, ad: "Yeni ülke", renk: "#9a8a6a" }); });
          setKip("ulke"); setFirca(id);   // yeni ülke boya olarak seçili: haritada illerine tıkla
        }}><Plus size={13} /> Ülke ekle</button>
      </div>

      <button className="dugme hayalet senaryo-diger" data-testid="senaryo-diger" onClick={() => setDigerAcik(!digerAcik)}>
        {digerAcik ? <ChevronDown size={14} /> : <ChevronRight size={14} />} Bütün alanlar (ticaret yolları, tarihî olaylar, zorluk…) — genel form
      </button>
      {digerAcik && <GenelSayfa dosya={dosya} />}
    </div>
  );
}
