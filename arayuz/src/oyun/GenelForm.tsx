// Genel form düzenleyicisi: özel ekranı olmayan her içerik dosyasını (strateji kuralları, yerleşim, beceriler, eşya kataloğu…)
// alanların türüne bakarak form olarak çizer. Oyunun biçimi sık değiştiği için alan listesi koda yazılmaz; dosyada ne varsa görünür.
//   sayı → sayı kutusu · doğru/yanlış → anahtar · "#rrggbb" → renk · yazı → yazı kutusu · [en az, en çok] → iki kutu
//   sayı listesi → kutular · yazı listesi → satır listesi · nesne listesi → sıralanabilir kartlar · iç içe nesne → açılır kart
// `not`, `…_not` ve `_…` alanları oyunun açıklama notlarıdır: düzenlenmez, alanın üstünde soluk yazı olarak görünür.
import { createContext, useContext, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, Plus, Search, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { Anahtar, MetinListesi, RenkAlani, SayiAlani, SayiKutusu, YaziAlani } from "./girisler";
import { alanAdi, ARAMA_ESIK, aramaUyar, kimlikKaynagi, kimlikUyarisi, notMu, ogeBasligi, tur } from "./genelForm";

type Yol = (string | number)[];
/** Açık dosyanın yolu (kimlik alanlarının kaynağını bulmak için). */
const DosyaBaglami = createContext("");

export function GenelSayfa({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const [arama, setArama] = useState("");
  const [ham, setHam] = useState(false);
  const degistir = useOyun.getState().degistir;
  const yaz = (yol: Yol, v: unknown) => degistir(dosya, d => { yolDiziYaz(d, yol, v); }, "genel:" + dosya + ":" + yol.join("."));
  const ust = veri && typeof veri === "object" && !Array.isArray(veri) ? veri : null;
  const kokNotlari = ust ? Object.entries(ust).filter(([k, v]) => notMu(k) && typeof v === "string") : [];
  return (
    <div className="icerik-sayfa" data-testid="genel-sayfa">
      <p className="sayfa-aciklama">Bu dosyanın bütün alanları, türlerine göre form olarak. Bir kutuyu değiştir, <b>Kaydet</b>: oyun bir sonraki
        açılışta yeni değeri kullanır. Soluk yazılar oyunun kendi notlarıdır. Alanların anlamı oyunun <code>icerik/BICIM.md</code> dosyasında.</p>
      {kokNotlari.map(([k, v]) => <div key={k} className="grup-aciklama genel-not">{String(v)}</div>)}
      <div className="genel-arac">
        <div className="sayi-giris" style={{ flex: 1, maxWidth: 360 }}><Search size={13} style={{ margin: "0 6px" }} />
          <input value={arama} placeholder="Alan ara (ör. vergi, renk, kale)" onChange={e => setArama(e.target.value)} data-testid="genel-arama" /></div>
        <label className="anahtar-kap"><input type="checkbox" checked={ham} onChange={e => setHam(e.target.checked)} data-testid="genel-ham" /> Ham JSON</label>
      </div>
      {veri === undefined ? <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>
        : ham ? <pre className="ham-json" data-testid="ham-json">{JSON.stringify(veri, null, 2)}</pre>
        : <DosyaBaglami.Provider value={dosya}><div className="kartlar">
          <Deger deger={veri} yol={[]} ad="" yaz={yaz} derinlik={0} arama={arama.trim().toLocaleLowerCase("tr")} />
        </div></DosyaBaglami.Provider>}
    </div>
  );
}

/** Noktalı yol yerine dizi yol: liste içindeki öğelere de yazar. */
function yolDiziYaz(kok: any, yol: Yol, v: unknown) {
  if (!yol.length) return;
  let o = kok;
  for (const p of yol.slice(0, -1)) o = o[p];
  o[yol[yol.length - 1]] = v;
}

interface DegerOz { deger: unknown; yol: Yol; ad: string; yaz: (yol: Yol, v: unknown) => void; derinlik: number; arama: string }

/** Bir değeri türüne göre çizer. Kök ve iç içe nesneler kart, yapraklar etiket + giriş satırıdır. */
function Deger({ deger, yol, ad, yaz, derinlik, arama }: DegerOz): ReactNode {
  const t = tur(deger);
  if (t === "nesne") return <NesneKarti nesne={deger as Record<string, unknown>} yol={yol} ad={ad} yaz={yaz} derinlik={derinlik} arama={arama} />;
  if (t === "nesneListesi") return <NesneListesi liste={deger as Record<string, unknown>[]} yol={yol} ad={ad} yaz={yaz} derinlik={derinlik} arama={arama} />;
  return null;
}

/** Yaprak alanın girişi (etiket kartın ızgarasında, giriş sağda). */
function Yaprak({ deger, yol, yaz }: { deger: unknown; yol: Yol; yaz: (yol: Yol, v: unknown) => void }) {
  const id = "genel-" + yol.join(".");
  const t = tur(deger);
  const dosya = useContext(DosyaBaglami);
  const kaynak = kimlikKaynagi(dosya, yol);
  // yalnız kaynak listesi değişince yeniden çizilsin diye metin olarak seçilir (null = kaynak dosya yüklü değil)
  const listeMetni = useOyun(o => { if (!kaynak) return null; const l = kaynak.liste(o.veri); return l ? l.join("\n") : null; });
  const oneriler = listeMetni === null ? undefined : listeMetni ? listeMetni.split("\n") : [];
  if (kaynak && t === "yazi")
    return <YaziAlani deger={deger} testId={id} liste={oneriler} uyari={kimlikUyarisi(kaynak, oneriler, String(deger ?? ""))} degisti={v => yaz(yol, v)} />;
  if (kaynak && t === "yaziListesi")
    return <MetinListesi liste={deger as string[]} degisti={l => yaz(yol, l)} ekleYazisi="Ekle" testId={id} oneriler={oneriler}
      uyari={v => kimlikUyarisi(kaynak, oneriler, v)} />;
  switch (t) {
    case "sayi": return <SayiAlani alan={{ tur: "sayi", ad: "" }} deger={deger} testId={id} ipucu="0" degisti={v => yaz(yol, v ?? 0)} />;
    case "mantik": return <Anahtar alan={{ tur: "anahtar", ad: "", mantik: true, acik: "Evet", kapali: "Hayır" }} deger={deger} testId={id} degisti={v => yaz(yol, !!v)} />;
    case "renk": return <RenkAlani alan={{ tur: "renk", ad: "", saydam: String(deger).length === 9 }} deger={deger} testId={id} degisti={v => yaz(yol, v)} />;
    case "yazi": return <YaziAlani deger={deger} cokSatir={String(deger).length > 60} testId={id} degisti={v => yaz(yol, v)} />;
    case "aralik": {
      const l = deger as number[];
      return <div className="vektor">{["En az", "En çok"].map((e, i) => (
        <div key={i} className="sayi-giris" title={e}><span>{e}</span>
          <SayiKutusu deger={l[i]} testId={id + "." + i} degisti={v => { const y = [...l]; y[i] = v; yaz(yol, y); }} /></div>))}</div>;
    }
    case "sayiListesi": {
      const l = deger as number[];
      return <div className="vektor" style={{ flexWrap: "wrap" }}>{l.map((s, i) => (
        <div key={i} className="sayi-giris" style={{ width: 92 }} title={String(i + 1)}><span>{i + 1}</span>
          <SayiKutusu deger={s} testId={id + "." + i} degisti={v => { const y = [...l]; y[i] = v; yaz(yol, y); }} /></div>))}</div>;
    }
    case "yaziListesi": return <MetinListesi liste={deger as string[]} degisti={l => yaz(yol, l)} ekleYazisi="Ekle" testId={id} />;
    case "tablo": {
      // satırları sayı dizisi olan liste (ör. [yaş, olasılık] tablosu)
      const l = deger as number[][];
      const sutun = Math.max(...l.map(r => r.length), 1);
      return <div style={{ display: "flex", flexDirection: "column", gap: 4 }} data-testid={id}>
        {l.map((r, i) => <div key={i} className="puan-satiri">
          {r.map((s, k) => <div key={k} className="sayi-giris" style={{ width: 92 }}><SayiKutusu deger={s} degisti={v => { const y = l.map(x => [...x]); y[i][k] = v; yaz(yol, y); }} /></div>)}
          <button className="ikon-dugme" title="Satırı sil" onClick={() => yaz(yol, l.filter((_, j) => j !== i))}><Trash2 size={12} /></button>
        </div>)}
        <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} onClick={() => yaz(yol, [...l, l.length ? [...l[l.length - 1]] : new Array(sutun).fill(0)])}><Plus size={12} /> Satır</button>
      </div>;
    }
    case "bos": return <span className="soluk">(boş)</span>;
    default: return <pre className="ham-json" style={{ maxHeight: 140, margin: 0 }}>{JSON.stringify(deger, null, 1)}</pre>;
  }
}

function NesneKarti({ nesne, yol, ad, yaz, derinlik, arama, baslik, sag }: Omit<DegerOz, "deger"> & { nesne: Record<string, unknown>; baslik?: string; sag?: ReactNode }) {
  const [acik, setAcik] = useState(derinlik === 0 || (derinlik === 1 && !!arama));
  const girdiler = Object.entries(nesne);
  const notlar = girdiler.filter(([k, v]) => notMu(k) && typeof v === "string");
  const yapraklar = girdiler.filter(([k, v]) => !notMu(k) && !["nesne", "nesneListesi"].includes(tur(v)) && aramaUyar(arama, [...yol, k], v));
  const kaplar = girdiler.filter(([k, v]) => !notMu(k) && ["nesne", "nesneListesi"].includes(tur(v)) && aramaUyar(arama, [...yol, k], v));
  if (arama && !yapraklar.length && !kaplar.length && derinlik > 0) return null;
  const icerik = <>
    {derinlik > 0 && notlar.map(([k, v]) => <div key={k} className="grup-aciklama genel-not" style={{ gridColumn: "1 / -1" }}>{String(v)}</div>)}
    {yapraklar.map(([k, v]) => <AlanSatiri key={k} k={k} v={v} yol={[...yol, k]} yaz={yaz} />)}
    {kaplar.length > 0 && <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 8 }}>
      {kaplar.map(([k, v]) => <Deger key={k} deger={v} yol={[...yol, k]} ad={k} yaz={yaz} derinlik={derinlik + 1} arama={arama} />)}
    </div>}
  </>;
  if (derinlik === 0) {
    // kök: yapraklar bir "Genel" kartında, kaplar kendi kartlarında
    return <>
      {yapraklar.length > 0 && <div className="kart"><div className="kart-baslik">Genel</div><div className="kart-icerik">
        {yapraklar.map(([k, v]) => <AlanSatiri key={k} k={k} v={v} yol={[...yol, k]} yaz={yaz} />)}</div></div>}
      {kaplar.map(([k, v]) => <Deger key={k} deger={v} yol={[...yol, k]} ad={k} yaz={yaz} derinlik={1} arama={arama} />)}
    </>;
  }
  const gor = acik || (!!arama && girdiler.length < ARAMA_ESIK);
  return (
    <div className={"kart" + (derinlik > 1 ? " genel-ic" : "")} data-testid={"genel-kart-" + yol.join(".")}>
      <div className="kart-baslik" onClick={() => setAcik(!acik)}>
        {gor ? <ChevronDown size={14} /> : <ChevronRight size={14} />}{baslik ?? alanAdi(ad)}
        <span className="soluk" style={{ fontSize: 11, marginLeft: 6 }}>{ad && baslik ? alanAdi(ad) : ""}</span>
        <span className="sag" onClick={e => e.stopPropagation()}>{sag}</span>
      </div>
      {gor && <div className="kart-icerik">{icerik}</div>}
    </div>
  );
}

function AlanSatiri({ k, v, yol, yaz }: { k: string; v: unknown; yol: Yol; yaz: (yol: Yol, v: unknown) => void }) {
  return <>
    <label title={yol.join(".")}>{alanAdi(k)}</label>
    <div><Yaprak deger={v} yol={yol} yaz={yaz} /></div>
  </>;
}

function NesneListesi({ liste, yol, ad, yaz, derinlik, arama }: Omit<DegerOz, "deger"> & { liste: Record<string, unknown>[] }) {
  const [acik, setAcik] = useState(derinlik <= 1);
  const tasi = (i: number, y: -1 | 1) => { const l = [...liste]; [l[i], l[i + y]] = [l[i + y], l[i]]; yaz(yol, l); };
  const id = "genel-liste-" + yol.join(".");
  return (
    <div className={"kart" + (derinlik > 1 ? " genel-ic" : "")} data-testid={id}>
      <div className="kart-baslik" onClick={() => setAcik(!acik)}>
        {acik || arama ? <ChevronDown size={14} /> : <ChevronRight size={14} />}{alanAdi(ad)}<span className="rozet" style={{ marginLeft: 6 }}>{liste.length}</span>
      </div>
      {(acik || !!arama) && <div className="kart-icerik" style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
        {liste.map((o, i) => aramaUyar(arama, [...yol, i], o) && (
          <NesneKarti key={i} nesne={o} yol={[...yol, i]} ad="" yaz={yaz} derinlik={derinlik + 1} arama={arama} baslik={ogeBasligi(o, i)}
            sag={<>
              <button className="ikon-dugme" title="Yukarı" disabled={i === 0} onClick={() => tasi(i, -1)}><ArrowUp size={12} /></button>
              <button className="ikon-dugme" title="Aşağı" disabled={i === liste.length - 1} onClick={() => tasi(i, 1)}><ArrowDown size={12} /></button>
              <button className="ikon-dugme" title="Çoğalt" data-testid={`${id}-cogalt-${i}`} onClick={() => {
                const k = structuredClone(o); if (typeof k.id === "string") k.id = k.id + "_kopya";
                const l = [...liste]; l.splice(i + 1, 0, k); yaz(yol, l);
              }}><Copy size={12} /></button>
              <button className="ikon-dugme" title="Sil" data-testid={`${id}-sil-${i}`} onClick={() => yaz(yol, liste.filter((_, j) => j !== i))}><Trash2 size={12} /></button>
            </>} />
        ))}
        {liste.length > 0 && <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid={id + "-ekle"}
          title="Son öğenin kopyasını ekler" onClick={() => {
            const k = structuredClone(liste[liste.length - 1]); if (typeof k.id === "string") k.id = k.id + "_yeni";
            yaz(yol, [...liste, k]);
          }}><Plus size={13} /> Ekle</button>}
      </div>}
    </div>
  );
}
