// Karakter oluşturma (karakter_olusturma.json): üç sekme —
//   "Sorular": oyuncunun karakter oluştururken cevapladığı kişilik soruları (adimlar): soru, cevaplar, her cevabın ölçek puanları.
//   "Görünüm seçenekleri": ekrandaki sekmeler (kategoriler) ve ayarları: kaydırıcı (sınırlar, gösterim, uç yazıları), seçim (seçenekler,
//     cinsiyet), renk (renk listesi). "Bütün alanlar": genel form (temel_erkek / temel_kadin görünümleri dahil).
// Yardımcılar karakterOlusturma.ts; biçim hikaye_oyun/icerik/BICIM.md. Sorular ve puanlar Harun'undur (psikolojiye dayalı; ÖRNEK yer tutucular).
import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, HelpCircle, Plus, SlidersHorizontal, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { GenelSayfa } from "./GenelForm";
import { Anahtar, KimlikGiris, PuanDuzenleyici, RenkAlani, SayiAlani, SecimAlani, YaziAlani } from "./girisler";
import { kimlikGecerli } from "./icerik";
import {
  AYAR_TURLERI, CINSIYETLER, GOSTERIMLER, KAMERALAR, kategorileriAl, koUyarilari, parcaOnerileri, sorulariAl, yeniAyar, yeniKimlik,
  type Ayar, type GorunumSecenegi, type Kategori, type Soru,
} from "./karakterOlusturma";

let sonSekme: "sorular" | "gorunum" | "form" = "sorular";

export function KarakterOlusturmaSayfasi({ dosya }: { dosya: string }) {
  const [sekme, setSekme] = useState(sonSekme);
  const sec = (s: typeof sekme) => { sonSekme = s; setSekme(s); };
  return (
    <div>
      <div className="sekmeler" style={{ margin: "0 0 4px" }}>
        <button className={"sekme" + (sekme === "sorular" ? " aktif" : "")} data-testid="ko-sekme-sorular" onClick={() => sec("sorular")}>Sorular</button>
        <button className={"sekme" + (sekme === "gorunum" ? " aktif" : "")} data-testid="ko-sekme-gorunum" onClick={() => sec("gorunum")}>Görünüm seçenekleri</button>
        <button className={"sekme" + (sekme === "form" ? " aktif" : "")} data-testid="ko-sekme-form" onClick={() => sec("form")}>Bütün alanlar</button>
      </div>
      {sekme === "sorular" ? <Sorular dosya={dosya} /> : sekme === "gorunum" ? <Gorunum dosya={dosya} /> : <GenelSayfa key={dosya} dosya={dosya} />}
    </div>
  );
}

/** Dosyaya yazar (değişiklik geçmişine tek adım; aynı anahtarla art arda yazılanlar birleşir). */
function useYaz(dosya: string) {
  const degistir = useOyun.getState().degistir;
  return (fn: (d: any) => void, anahtar?: string) => degistir(dosya, fn, anahtar && `ko:${anahtar}`);
}
const tasi = <T,>(l: T[], i: number, y: -1 | 1) => { [l[i], l[i + y]] = [l[i + y], l[i]]; };

// ================================================================== sorular
function Sorular({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const olcekler: { id: string; ad: string }[] = useOyun(o => o.veri["oyun.json"]?.olcekler) || [];
  const yaz = useYaz(dosya);
  if (!veri) return <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>;
  const sorular = sorulariAl(veri);
  const uyarilar = koUyarilari(veri).filter(u => u.yer === "soru");
  const sYaz = (i: number, fn: (s: Soru) => void, a?: string) => yaz(d => { const s = d.adimlar?.[i]; if (s) fn(s); }, a && `soru:${i}:${a}`);
  return (
    <div className="icerik-sayfa" data-testid="ko-sorular">
      <p className="sayfa-aciklama">Oyuncunun karakterini oluştururken cevapladığı sorular. Her cevap bir karar olarak kaydedilir ve seçtiği cevabın
        <b> puanları</b> ölçeklere eklenir. Sorular ve puanlar psikolojiye dayalı olmalı; şimdiki içerik <b>ÖRNEK</b> yer tutucudur.
        {veri.not && <span className="cok-soluk"> {String(veri.not)}</span>}</p>
      {uyarilar.length > 0 && <div className="uyari-kutusu" data-testid="ko-soru-uyarilari"><b>Dikkat ({uyarilar.length})</b>
        {uyarilar.slice(0, 10).map((u, i) => <div key={i}>{u.metin}</div>)}</div>}
      {sorular.map((s, i) => (
        <div key={i} className="liste-karti" style={{ marginBottom: 10 }} data-testid={"ko-soru-" + i}>
          <div className="liste-karti-baslik"><HelpCircle size={15} /><b>{i + 1}. soru</b><span className="soluk">{s.id}</span>
            <span style={{ marginLeft: "auto" }} />
            <button className="ikon-dugme" title="Yukarı" disabled={i === 0} onClick={() => yaz(d => tasi(d.adimlar, i, -1))}><ArrowUp size={13} /></button>
            <button className="ikon-dugme" title="Aşağı" disabled={i === sorular.length - 1} onClick={() => yaz(d => tasi(d.adimlar, i, 1))}><ArrowDown size={13} /></button>
            <button className="ikon-dugme" title="Soruyu sil" data-testid={`ko-soru-${i}-sil`} onClick={() => yaz(d => { d.adimlar.splice(i, 1); })}><Trash2 size={14} /></button>
          </div>
          <div className="kart-icerik">
            <label>Kimlik</label>
            <KimlikGiris deger={s.id} testId={`ko-soru-${i}-kimlik`} dene={yeni => {
              if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
              if (yeni !== s.id && sorular.some(x => x.id === yeni)) return "Bu kimlik zaten var";
              sYaz(i, x => { x.id = yeni; }); return "";
            }} />
            <label>Soru</label>
            <YaziAlani deger={s.soru} cokSatir testId={`ko-soru-${i}-metin`} degisti={v => sYaz(i, x => { x.soru = v; })} />
          </div>
          <div className="diyalog-cevaplar">
            <div className="liste-baslik">Cevaplar</div>
            {(s.secenekler || []).map((c, j) => {
              const cYaz = (fn: (x: any) => void, a?: string) => sYaz(i, x => { const y = x.secenekler?.[j]; if (y) fn(y); }, a && `${j}:${a}`);
              const n = s.secenekler!.length;
              return <div key={j} className="diyalog-cevap" data-testid={`ko-soru-${i}-cevap-${j}`}>
                <div className="diyalog-cevap-ust">
                  <span className="rozet">{j + 1}</span>
                  <div style={{ flex: 1 }}><YaziAlani deger={c.ad} testId={`ko-soru-${i}-cevap-${j}-ad`} degisti={v => cYaz(x => { x.ad = v; })} /></div>
                  <button className="ikon-dugme" title="Yukarı" disabled={j === 0} onClick={() => sYaz(i, x => tasi(x.secenekler!, j, -1))}><ArrowUp size={12} /></button>
                  <button className="ikon-dugme" title="Aşağı" disabled={j === n - 1} onClick={() => sYaz(i, x => tasi(x.secenekler!, j, 1))}><ArrowDown size={12} /></button>
                  <button className="ikon-dugme" title="Cevabı sil" data-testid={`ko-soru-${i}-cevap-${j}-sil`} onClick={() => sYaz(i, x => { x.secenekler!.splice(j, 1); })}><Trash2 size={12} /></button>
                </div>
                <div className="kart-icerik">
                  <label title="Kararlar listesinde bu kimlikle kaydedilir">Kimlik</label>
                  <KimlikGiris deger={c.id} testId={`ko-soru-${i}-cevap-${j}-kimlik`} dene={yeni => {
                    if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
                    if (yeni !== c.id && s.secenekler!.some(x => x.id === yeni)) return "Bu kimlik bu soruda var";
                    cYaz(x => { x.id = yeni; }); return "";
                  }} />
                  <label title="Bu cevap seçilince ölçeklere eklenen puanlar">Puanlar</label>
                  <PuanDuzenleyici puanlar={c.puanlar || {}} olcekler={olcekler} testId={`ko-soru-${i}-cevap-${j}-puan`} degisti={p => cYaz(x => { x.puanlar = p; })} />
                </div>
              </div>;
            })}
            <button className="dugme hayalet" data-testid={`ko-soru-${i}-cevap-ekle`}
              onClick={() => sYaz(i, x => { const l = (x.secenekler ||= []); l.push({ id: yeniKimlik("cevap", l.map(y => y.id)), ad: "", puanlar: {} }); })}>
              <Plus size={13} /> Cevap ekle</button>
          </div>
        </div>
      ))}
      <button className="dugme hayalet" data-testid="ko-soru-ekle" onClick={() => yaz(d => {
        const l = (d.adimlar ||= []);
        l.push({ id: yeniKimlik("soru", l.map((x: Soru) => x.id)), soru: "", secenekler: [{ id: "cevap", ad: "", puanlar: {} }, { id: "cevap_2", ad: "", puanlar: {} }] });
      })}><Plus size={13} /> Soru ekle</button>
    </div>
  );
}

// ================================================================== görünüm seçenekleri
function Gorunum({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const parcalar = useOyun(o => o.insanParcalari);
  const yaz = useYaz(dosya);
  const [kat, setKat] = useState(0);
  const [acik, setAcik] = useState<string | null>(null);
  if (!veri) return <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>;
  const kategoriler = kategorileriAl(veri);
  const k: Kategori | undefined = kategoriler[Math.min(kat, kategoriler.length - 1)];
  const ki = Math.min(kat, kategoriler.length - 1);
  const uyarilar = koUyarilari(veri, parcalar).filter(u => u.yer === "gorunum");
  const kYaz = (fn: (x: Kategori) => void, a?: string) => yaz(d => { const x = d.kategoriler?.[ki]; if (x) fn(x); }, a && `kat:${ki}:${a}`);
  const ayarlar = k?.ayarlar || [];
  return (
    <div className="icerik-sayfa" data-testid="ko-gorunum">
      <p className="sayfa-aciklama">Karakter oluşturma ekranındaki sekmeler ve her sekmedeki ayarlar. Bir ayar, görünümdeki bir alanı (<b>hedef</b>) değiştirir:
        <b> kaydırıcı</b> bir sayıyı, <b>seçim</b> bir parçayı (saç, kıyafet…), <b>renk</b> bir rengi. "Yalnız erkek / kadın" olan ayar ya da seçenek yalnız o
        cinsiyette görünür. Başlangıç görünümleri (temel erkek / kadın) <b>Bütün alanlar</b>'da.
        {parcalar ? " Saç, kıyafet gibi seçeneklerin parça adı kutusu, oyunun parça listesinden açılır liste önerir."
          : " (Oyun klasöründe parça listesi — varliklar/insanlar_mh/bilgi.json — bulunamadı; parça adları elle yazılır.)"}</p>
      {uyarilar.length > 0 && <div className="uyari-kutusu" data-testid="ko-gorunum-uyarilari"><b>Dikkat ({uyarilar.length})</b>
        {uyarilar.slice(0, 10).map((u, i) => <div key={i} className="tiklanir" onClick={() => { setKat(kategoriler.findIndex(x => x.id === u.kategori)); setAcik(u.ayar || null); }}>{u.metin}</div>)}</div>}
      <div className="alt-sekmeler" data-testid="ko-kategoriler">
        {kategoriler.map((x, i) => <button key={i} className={"alt-sekme" + (i === ki ? " aktif" : "")} data-testid={"ko-kategori-" + x.id}
          onClick={() => { setKat(i); setAcik(null); }}>{x.ad || x.id}<span className="rozet">{(x.ayarlar || []).length}</span></button>)}
        <button className="alt-sekme" data-testid="ko-kategori-ekle" title="Yeni sekme" onClick={() => { yaz(d => {
          const l = (d.kategoriler ||= []); l.push({ id: yeniKimlik("yeni_sekme", l.map((x: Kategori) => x.id)), ad: "Yeni sekme", kamera: "beden", ayarlar: [] });
        }); setKat(kategoriler.length); }}><Plus size={12} /></button>
      </div>
      {k && <>
        <div className="liste-karti" data-testid="ko-kategori-karti">
          <div className="liste-karti-baslik"><SlidersHorizontal size={15} /><b>{k.ad}</b><span className="soluk">{k.id}</span>
            <span style={{ marginLeft: "auto" }} />
            <button className="ikon-dugme" title="Sola" disabled={ki === 0} onClick={() => { yaz(d => tasi(d.kategoriler, ki, -1)); setKat(ki - 1); }}><ArrowUp size={13} style={{ transform: "rotate(-90deg)" }} /></button>
            <button className="ikon-dugme" title="Sağa" disabled={ki === kategoriler.length - 1} onClick={() => { yaz(d => tasi(d.kategoriler, ki, 1)); setKat(ki + 1); }}><ArrowDown size={13} style={{ transform: "rotate(-90deg)" }} /></button>
            <button className="ikon-dugme" title="Sekmeyi sil (içindeki ayarlarla)" data-testid="ko-kategori-sil" onClick={() => { yaz(d => { d.kategoriler.splice(ki, 1); }); setKat(Math.max(0, ki - 1)); }}><Trash2 size={14} /></button>
          </div>
          <div className="kart-icerik">
            <label>Ad</label><YaziAlani deger={k.ad} testId="ko-kategori-ad" degisti={v => kYaz(x => { x.ad = v; })} />
            <label title="Bu sekmedeyken kamera nereye bakar">Kamera</label>
            <SecimAlani deger={k.kamera} secenekler={KAMERALAR} testId="ko-kategori-kamera" degisti={v => v && kYaz(x => { x.kamera = v; })} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
          {ayarlar.map((a, i) => <AyarKarti key={i} a={a} i={i} n={ayarlar.length} acik={acik === a.id} ac={() => setAcik(acik === a.id ? null : a.id)}
            uyarili={uyarilar.some(u => u.kategori === k.id && u.ayar === a.id)} kimlikler={ayarlar.map(x => x.id)} parcalar={parcalar}
            yaz={(fn, an) => kYaz(x => { const y = x.ayarlar?.[i]; if (y) fn(y); }, an && `${i}:${an}`)}
            tasi={y => kYaz(x => tasi(x.ayarlar!, i, y))} sil={() => kYaz(x => { x.ayarlar!.splice(i, 1); })} />)}
          <div style={{ maxWidth: 260 }}>
            <SecimAlani deger="" varsayilan="+ ayar ekle" secenekler={AYAR_TURLERI} testId="ko-ayar-ekle"
              degisti={t => { if (!t) return; const y = yeniAyar(t, ayarlar.map(x => x.id)); kYaz(x => { (x.ayarlar ||= []).push(y); }); setAcik(y.id); }} />
          </div>
        </div>
      </>}
    </div>
  );
}

function AyarKarti({ a, i, n, acik, ac, uyarili, kimlikler, parcalar, yaz, tasi: tasiF, sil }: {
  a: Ayar; i: number; n: number; acik: boolean; ac: () => void; uyarili: boolean; kimlikler: string[]; parcalar: Record<string, string[]> | null;
  yaz: (fn: (a: Ayar) => void, anahtar?: string) => void; tasi: (y: -1 | 1) => void; sil: () => void;
}) {
  const tur = AYAR_TURLERI.find(t => t[0] === a.tur)?.[1] || a.tur;
  const ozet = a.tur === "kaydirici" ? (a.gosterim && a.gosterim !== "yuzde" ? `${a.min ?? "?"}–${a.max ?? "?"} ${a.gosterim}` : `${a.sol || "−"} ↔ ${a.sag || "+"}`)
    : `${(a.secenekler || []).length} seçenek`;
  const id = "ko-ayar-" + a.id;
  const yuzde = !a.gosterim || a.gosterim === "yuzde";
  return (
    <div className={"kart" + (uyarili ? " uyarili-kart" : "")} data-testid={id}>
      <div className="kart-baslik" onClick={ac}>
        {acik ? <ChevronDown size={14} /> : <ChevronRight size={14} />}{a.ad || a.id}
        <span className="rozet" style={{ marginLeft: 6 }}>{tur}</span>
        <span className="soluk" style={{ fontSize: 11, marginLeft: 6 }}>{a.hedef} · {ozet}{a.cinsiyet ? ` · yalnız ${a.cinsiyet === "kadin" ? "kadın" : "erkek"}` : ""}</span>
        <span className="sag" onClick={e => e.stopPropagation()}>
          <button className="ikon-dugme" title="Yukarı" disabled={i === 0} onClick={() => tasiF(-1)}><ArrowUp size={12} /></button>
          <button className="ikon-dugme" title="Aşağı" disabled={i === n - 1} onClick={() => tasiF(1)}><ArrowDown size={12} /></button>
          <button className="ikon-dugme" title="Ayarı sil" data-testid={id + "-sil"} onClick={sil}><Trash2 size={12} /></button>
        </span>
      </div>
      {acik && <div className="kart-icerik">
        <label>Ad</label><YaziAlani deger={a.ad} testId={id + "-ad"} degisti={v => yaz(x => { x.ad = v; })} />
        <label>Kimlik</label>
        <KimlikGiris deger={a.id} testId={id + "-kimlik"} dene={yeni => {
          if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
          if (yeni !== a.id && kimlikler.includes(yeni)) return "Bu kimlik bu sekmede var";
          yaz(x => { x.id = yeni; }); return "";
        }} />
        <label title="Görünümde değiştirdiği alan (ör. sac, yas_yil, ayarlar.kas)">Hedef</label>
        <YaziAlani deger={a.hedef} testId={id + "-hedef"} degisti={v => yaz(x => { x.hedef = v; })} />
        <label>Kimde görünür</label>
        <SecimAlani deger={a.cinsiyet} varsayilan="Herkeste" secenekler={CINSIYETLER} testId={id + "-cinsiyet"}
          degisti={v => yaz(x => { if (v) x.cinsiyet = v; else delete x.cinsiyet; })} />
        {a.tur === "kaydirici" && <>
          <label>Gösterim</label>
          <SecimAlani deger={a.gosterim || "yuzde"} secenekler={GOSTERIMLER} testId={id + "-gosterim"} degisti={v => v && yaz(x => {
            x.gosterim = v;
            if (v === "yuzde") { delete x.min; delete x.max; if (typeof x.varsayilan !== "number" || Math.abs(x.varsayilan) > 1) x.varsayilan = 0; }
            else { x.min ??= 0; x.max ??= 100; }
          })} />
          {!yuzde && <>
            <label>En az</label><SayiAlani alan={{ tur: "sayi", ad: "", birim: a.gosterim, adim: 1 }} deger={a.min} testId={id + "-min"} degisti={v => yaz(x => { x.min = v; }, "min")} />
            <label>En çok</label><SayiAlani alan={{ tur: "sayi", ad: "", birim: a.gosterim, adim: 1 }} deger={a.max} testId={id + "-max"} degisti={v => yaz(x => { x.max = v; }, "max")} />
          </>}
          <label title={yuzde ? "−1 … 1 (0 = ortalama)" : "Başlangıç değeri"}>Varsayılan</label>
          <SayiAlani alan={{ tur: "sayi", ad: "", birim: yuzde ? "−1…1" : a.gosterim, adim: yuzde ? 0.05 : 1 }} deger={a.varsayilan} testId={id + "-varsayilan"}
            degisti={v => yaz(x => { if (v === undefined) delete x.varsayilan; else x.varsayilan = v; }, "vars")} />
          <label title="Kaydırıcının sol ucundaki açıklama">Sol uç</label><YaziAlani deger={a.sol} ipucu="ör. Zayıf" testId={id + "-sol"} degisti={v => yaz(x => { if (v) x.sol = v; else delete x.sol; })} />
          <label title="Kaydırıcının sağ ucundaki açıklama">Sağ uç</label><YaziAlani deger={a.sag} ipucu="ör. Kaslı" testId={id + "-sag"} degisti={v => yaz(x => { if (v) x.sag = v; else delete x.sag; })} />
        </>}
        {a.tur === "secim" && <>
          <label title="Hiçbiri seçilmeyebilir (ör. takım seçiliyken üst/alt)">Boş olabilir</label>
          <Anahtar alan={{ tur: "anahtar", ad: "", mantik: true, acik: "Evet", kapali: "Hayır" }} deger={!!a.bos_olabilir} testId={id + "-bos"}
            degisti={v => yaz(x => { if (v) x.bos_olabilir = true; else delete x.bos_olabilir; })} />
          <label>Seçenekler</label>
          <div className="puanlar" data-testid={id + "-secenekler"}>
            {(a.secenekler || []).map((s0, j) => {
              const s = (typeof s0 === "object" ? s0 : { deger: String(s0) }) as GorunumSecenegi;
              const sY = (fn: (x: GorunumSecenegi) => void) => yaz(x => { const y = x.secenekler?.[j]; if (y && typeof y === "object") fn(y); });
              return <div key={j} className="puan-satiri ko-secenek-satiri">
                <YaziAlani deger={s.deger} ipucu="parça adı (boş = yok)" testId={`${id}-deger-${j}`} degisti={v => sY(x => { x.deger = v; })}
                  liste={parcaOnerileri(parcalar, a.hedef, s.cinsiyet || a.cinsiyet)}
                  uyari={(() => { const l = parcaOnerileri(parcalar, a.hedef, s.cinsiyet || a.cinsiyet); return l && s.deger && !l.includes(s.deger) ? "bu bedende böyle bir parça yok" : undefined; })()} />
                <YaziAlani deger={s.ad} ipucu="ekrandaki ad" testId={`${id}-sad-${j}`} degisti={v => sY(x => { x.ad = v; })} />
                <SecimAlani deger={s.cinsiyet} varsayilan="Herkes" secenekler={[["erkek", "Erkek"], ["kadin", "Kadın"]]}
                  degisti={v => sY(x => { if (v) x.cinsiyet = v; else delete x.cinsiyet; })} />
                <button className="ikon-dugme" title="Yukarı" disabled={j === 0} onClick={() => yaz(x => tasi(x.secenekler!, j, -1))}><ArrowUp size={12} /></button>
                <button className="ikon-dugme" title="Kaldır" onClick={() => yaz(x => { x.secenekler!.splice(j, 1); })}><Trash2 size={12} /></button>
              </div>;
            })}
            <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid={id + "-secenek-ekle"}
              onClick={() => yaz(x => { (x.secenekler ||= []).push({ deger: "", ad: "" }); })}><Plus size={13} /> Seçenek ekle</button>
          </div>
        </>}
        {a.tur === "renk" && <>
          <label>Renkler</label>
          <div className="ko-renkler" data-testid={id + "-renkler"}>
            {(a.secenekler || []).map((r, j) => <div key={j} className="puan-satiri">
              <RenkAlani alan={{ tur: "renk", ad: "" }} deger={r} testId={`${id}-renk-${j}`} degisti={v => yaz(x => { x.secenekler![j] = v; })} />
              <button className="ikon-dugme" title="Kaldır" onClick={() => yaz(x => { x.secenekler!.splice(j, 1); })}><Trash2 size={12} /></button>
            </div>)}
            <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid={id + "-renk-ekle"}
              onClick={() => yaz(x => { const l = (x.secenekler ||= []); l.push(typeof l[l.length - 1] === "string" ? l[l.length - 1] : "#808080"); })}><Plus size={13} /> Renk ekle</button>
          </div>
        </>}
      </div>}
    </div>
  );
}
