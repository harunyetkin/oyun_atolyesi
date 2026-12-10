// Strateji → Kurallar dosyası: iki sekme — "Yenilik ağacı" (devlet.yenilikler, çağ sütunları) ve "Bütün alanlar" (genel form).
// Yenilik ağacında bir karta tıklayınca seçilir: öncülleri ve ardılları vurgulanır, altta düzenleme kartı açılır.
// Yardımcılar yenilikler.ts; biçim hikaye_oyun/icerik/BICIM.md "devlet". Yeniliklerin içeriği Harun'undur.
import { Fragment, useState } from "react";
import { Lightbulb, Plus, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { GenelSayfa } from "./GenelForm";
import { KimlikGiris, SayiAlani, SecimAlani, YaziAlani } from "./girisler";
import { kimlikGecerli } from "./icerik";
import { CokluSecim } from "./Olaylar";
import {
  ardillar, cagAdlari, cagSayisi, etkiOzeti, oncullar, YENILIK_ETKILERI, yenilikKimligiDegistir, yenilikleriAl, yenilikSil, yenilikUyarilari,
  yeniYenilikKimligi, type Yenilik,
} from "./yenilikler";

export function KurallarSayfasi({ dosya }: { dosya: string }) {
  const [sekme, setSekme] = useState<"agac" | "form">("agac");
  return (
    <div>
      <div className="sekmeler kurallar-sekmeleri" style={{ margin: "0 0 4px" }}>
        <button className={"sekme" + (sekme === "agac" ? " aktif" : "")} data-testid="kurallar-sekme-agac" onClick={() => setSekme("agac")}>Yenilik ağacı</button>
        <button className={"sekme" + (sekme === "form" ? " aktif" : "")} data-testid="kurallar-sekme-form" onClick={() => setSekme("form")}>Bütün alanlar</button>
      </div>
      {sekme === "agac" ? <YenilikAgaci dosya={dosya} /> : <GenelSayfa key={dosya} dosya={dosya} />}
    </div>
  );
}

function YenilikAgaci({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const degistir = useOyun.getState().degistir;
  const [secili, setSecili] = useState("");
  const liste = yenilikleriAl(veri);
  const adlar = cagAdlari(veri);
  const n = cagSayisi(veri);
  const uyarilar = yenilikUyarilari(veri);
  const y = liste.find(x => x.id === secili);
  const onc = y ? oncullar(liste, y.id) : new Set<string>(), ard = y ? ardillar(liste, y.id) : new Set<string>();
  const yaz = (fn: (d: any) => void, anahtar?: string) => degistir(dosya, d => { d.devlet ||= {}; d.devlet.yenilikler ||= []; fn(d); }, anahtar && `yenilik:${anahtar}`);
  const yDegistir = (fn: (x: Yenilik) => void, anahtar?: string) => yaz(d => { const x = d.devlet.yenilikler.find((k: Yenilik) => k.id === secili); if (x) fn(x); }, anahtar && `${secili}:${anahtar}`);
  const ekle = (cag: number) => {
    const id = yeniYenilikKimligi(liste);
    yaz(d => { d.devlet.yenilikler.push({ id, ad: "Yeni yenilik", cag, maliyet: 100 + cag * 80, aciklama: "", etkiler: {} }); });
    setSecili(id);
  };
  if (!veri) return <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>;
  return (
    <div className="icerik-sayfa" data-testid="yenilik-agaci">
      <p className="sayfa-aciklama">Ülkelerin araştırdığı yenilikler, çağlara göre sütunlarda. Bir yenilik, <b>gerekli</b> yenilikleri bilinmeden araştırılamaz;
        bir çağın yeniliklerinin %{Math.round((veri?.devlet?.cag_gecis_orani ?? 0.6) * 100)}'ı bilinince sonraki çağ açılır. Bir karta tıkla: gerektirdikleri
        <span className="yenilik-ornek onc"> mavi</span>, onu gerektirenler <span className="yenilik-ornek ard"> sarı</span> görünür; altta düzenle.</p>
      {uyarilar.length > 0 && (
        <div className="uyari-kutusu" data-testid="yenilik-uyarilari">
          <b>Dikkat ({uyarilar.length})</b>
          {uyarilar.slice(0, 10).map((u, i) => <div key={i} className={u.id ? "tiklanir" : ""} onClick={() => u.id && setSecili(u.id)}>{u.metin}</div>)}
        </div>
      )}
      <div className="yenilik-sutunlar" style={{ gridTemplateColumns: `repeat(${n}, minmax(200px, 1fr))` }}>
        {Array.from({ length: n }, (_, i) => i + 1).map(cag => (
          <div key={cag} className="yenilik-sutun" data-testid={"yenilik-cag-" + cag}>
            <div className="yenilik-cag-baslik">
              <YaziAlani deger={adlar[cag - 1] ?? ""} ipucu={`${cag}. çağın adı`} testId={"yenilik-cag-adi-" + cag}
                degisti={v => yaz(d => { const a = [...cagAdlari(d)]; while (a.length < cag) a.push(""); a[cag - 1] = v; d.devlet.cag_adlari = a; })} />
            </div>
            {liste.filter(x => x.cag === cag).map(x => (
              <button key={x.id} data-testid={"yenilik-" + x.id}
                className={"yenilik-kart" + (x.id === secili ? " secili" : onc.has(x.id) ? " onc" : ard.has(x.id) ? " ard" : "") + (uyarilar.some(u => u.id === x.id) ? " uyarili" : "")}
                onClick={() => setSecili(x.id === secili ? "" : x.id)}>
                <b><Lightbulb size={12} /> {x.ad || x.id}</b>
                <span className="soluk">{x.maliyet ?? "—"} puan{x.gerekli?.length ? ` · ${x.gerekli.length} gerekli` : ""}</span>
                {x.etkiler && Object.keys(x.etkiler).length > 0 && <span className="yenilik-etki">{etkiOzeti(x.etkiler)}</span>}
              </button>
            ))}
            <button className="dugme hayalet" data-testid={"yenilik-ekle-" + cag} onClick={() => ekle(cag)}><Plus size={13} /> Yenilik ekle</button>
          </div>
        ))}
      </div>
      <button className="dugme hayalet" style={{ marginTop: 6 }} data-testid="yenilik-cag-ekle" onClick={() => yaz(d => { const a = [...cagAdlari(d)]; while (a.length < n) a.push(`${a.length + 1}. çağ`); a.push(`${n + 1}. çağ`); d.devlet.cag_adlari = a; })}>
        <Plus size={13} /> Çağ ekle</button>

      {y && (
        <div className="liste-karti" style={{ marginTop: 12 }} data-testid="yenilik-duzenleyici">
          <div className="liste-karti-baslik"><Lightbulb size={15} /><b>{y.ad || y.id}</b><span className="soluk">{y.id}</span>
            <span style={{ marginLeft: "auto" }} />
            <button className="ikon-dugme" title="Sil (onu gerektirenlerden de çıkar)" data-testid="yenilik-sil" onClick={() => { yaz(d => yenilikSil(d, y.id)); setSecili(""); }}><Trash2 size={14} /></button>
          </div>
          <div className="kart-icerik">
            <label>Kimlik</label>
            <KimlikGiris deger={y.id} testId="yenilik-kimlik" dene={yeni => {
              if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
              if (yeni !== y.id && liste.some(x => x.id === yeni)) return "Bu kimlik zaten var";
              yaz(d => yenilikKimligiDegistir(d, y.id, yeni)); setSecili(yeni); return "";
            }} />
            <label>Ad</label><YaziAlani deger={y.ad} testId="yenilik-ad" degisti={v => yDegistir(x => { x.ad = v; })} />
            <label>Açıklama</label><YaziAlani deger={y.aciklama} cokSatir degisti={v => yDegistir(x => { x.aciklama = v; })} />
            <label>Çağ</label>
            <SecimAlani deger={String(y.cag)} secenekler={Array.from({ length: n }, (_, i) => [String(i + 1), adlar[i] ? `${i + 1}. ${adlar[i]}` : `${i + 1}. çağ`])} testId="yenilik-cag"
              degisti={v => v && yDegistir(x => { x.cag = Number(v); })} />
            <label title="Araştırma puanı">Maliyet</label>
            <SayiAlani alan={{ tur: "sayi", ad: "", birim: "puan", min: 0, adim: 10 }} deger={y.maliyet} testId="yenilik-maliyet"
              degisti={v => yDegistir(x => { if (v === undefined) delete x.maliyet; else x.maliyet = v; }, "maliyet")} />
            <label title="Bunların hepsi bilinmeden araştırılamaz (aynı ya da önceki çağlardan)">Gerekli</label>
            <CokluSecim secili={y.gerekli} bosYazi="gerekli yenilik" testId="yenilik-gerekli"
              secenekler={liste.filter(x => x.id !== y.id && x.cag <= y.cag && !ard.has(x.id)).map(x => [x.id, `${x.ad || x.id} (${x.cag}. çağ)`])}
              degisti={v => yDegistir(x => { if (v) x.gerekli = v; else delete x.gerekli; })} />
            <label>Etkiler</label>
            <div className="yenilik-etkiler" data-testid="yenilik-etkiler">
              {Object.entries(y.etkiler || {}).map(([k, v]) => {
                const t = YENILIK_ETKILERI.find(e => e[0] === k);
                return <Fragment key={k}>
                  <span>{t?.[1] || k}</span>
                  <SayiAlani alan={{ tur: "sayi", ad: "", birim: t?.[2] || "", adim: t?.[2].startsWith("oran") ? 0.01 : 1 }} deger={v} testId={"yenilik-etki-" + k}
                    degisti={d => yDegistir(x => { x.etkiler ||= {}; if (d === undefined) delete x.etkiler[k]; else x.etkiler[k] = d; }, "etki:" + k)} />
                  <button className="ikon-dugme" title="Etkiyi kaldır" data-testid={"yenilik-etki-sil-" + k} onClick={() => yDegistir(x => { delete x.etkiler![k]; })}><Trash2 size={13} /></button>
                </Fragment>;
              })}
              <div style={{ gridColumn: "1 / -1", maxWidth: 260 }}>
                <SecimAlani deger="" varsayilan="+ etki ekle" testId="yenilik-etki-ekle"
                  secenekler={YENILIK_ETKILERI.filter(e => !(e[0] in (y.etkiler || {}))).map(e => [e[0], `${e[1]} (${e[2]})`])}
                  degisti={k => k && yDegistir(x => { (x.etkiler ||= {})[k] = YENILIK_ETKILERI.find(e => e[0] === k)![2].startsWith("oran") ? 0.05 : 1; })} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
