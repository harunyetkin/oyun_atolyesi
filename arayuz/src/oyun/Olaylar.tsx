// Strateji → Olaylar (strateji/olaylar.json): oyuncunun başına gelen olaylar, koşulları, seçenekleri ve sonuçları.
// Solda olay listesi, sağda seçili olayın düzenleyicisi. Kimlik kutuları açılır listedir (özellik, afet, meslek, karşılaşma).
// Biçim: hikaye_oyun/icerik/BICIM.md; yardımcılar olaylar.ts. Olayların içeriği Harun'undur.
import { Fragment, useState } from "react";
import { ArrowDown, ArrowUp, Copy, Plus, Sparkles, Trash2, X } from "lucide-react";
import { useOyun } from "./durum";
import { Anahtar, KimlikGiris, SayiAlani, SecimAlani, YaziAlani } from "./girisler";
import { kimlikGecerli } from "./icerik";
import {
  afetKatalogu, BILINEN_KOSULLAR, hedefKatalogu, meslekKatalogu, NITELIKLER, olayOzeti, olayUyarilari, ozellikKatalogu, ROLLER, SONUC_TURLERI,
  YER_TUTUCULAR, yeniOlay, type Olay, type OlaySonucu,
} from "./olaylar";

const SONUC_SECENEKLERI: [string, string][] = Object.entries(SONUC_TURLERI).map(([k, v]) => [k, v.ad]);

/** Liste alanı için çoklu seçim: seçilenler küçük etiket, yanında "ekle" açılır listesi. Katalog boşsa yazarak eklenir. */
export function CokluSecim({ secili, secenekler, degisti, testId, bosYazi = "ekle" }: {
  secili: string[] | undefined; secenekler: [string, string][]; degisti: (l: string[] | undefined) => void; testId: string; bosYazi?: string;
}) {
  const l = Array.isArray(secili) ? secili : [];
  const [yeni, setYeni] = useState("");
  const ad = (v: string) => secenekler.find(s => s[0] === v)?.[1] || v;
  const kalan = secenekler.filter(s => !l.includes(s[0]));
  const ekle = (v: string) => { if (v && !l.includes(v)) degisti([...l, v]); };
  return (
    <div className="etiketler" data-testid={testId}>
      {l.map(v => (
        <span key={v} className={"etiket" + (secenekler.length && !secenekler.some(s => s[0] === v) ? " uyarili" : "")} title={v}>
          {ad(v)}
          <button title="Kaldır" data-testid={`${testId}-sil-${v}`} onClick={() => { const y = l.filter(x => x !== v); degisti(y.length ? y : undefined); }}><X size={11} /></button>
        </span>
      ))}
      {secenekler.length
        ? kalan.length > 0 && <select className="giris etiket-ekle" value="" data-testid={`${testId}-ekle`} onChange={e => ekle(e.target.value)}>
            <option value="">+ {bosYazi}</option>
            {kalan.map(([v, a]) => <option key={v} value={v}>{a}</option>)}
          </select>
        : <input className="giris etiket-ekle" value={yeni} placeholder={`+ ${bosYazi} (kimlik yaz, Enter)`} data-testid={`${testId}-ekle`}
            onChange={e => setYeni(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { ekle(yeni.trim()); setYeni(""); } }} />}
    </div>
  );
}

/** Evet / hayır / fark etmez (koşulda yazılmazsa fark etmez). */
function UcDurum({ deger, degisti, testId }: { deger: unknown; degisti: (v: boolean | undefined) => void; testId: string }) {
  return <SecimAlani deger={deger === true ? "evet" : deger === false ? "hayir" : ""} secenekler={[["evet", "Evet"], ["hayir", "Hayır"]]} varsayilan="Fark etmez"
    testId={testId} degisti={v => degisti(v === "evet" ? true : v === "hayir" ? false : undefined)} />;
}

export function OlaylarSayfasi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const tum = useOyun(o => o.veri);
  const degistir = useOyun.getState().degistir;
  const olaylar: Olay[] = Array.isArray(veri?.olaylar) ? veri.olaylar : [];
  const [seciliId, setSecili] = useState<string>(olaylar[0]?.id ?? "");
  const secili = olaylar.find(o => o.id === seciliId) ?? olaylar[0];
  const uyarilar = olayUyarilari(veri, tum);
  const kokYaz = (fn: (d: any) => void, anahtar?: string) => degistir(dosya, d => { d.olaylar ||= []; fn(d); }, anahtar);
  const oDegistir = (fn: (o: Olay) => void, anahtar?: string) =>
    kokYaz(d => { const o = d.olaylar.find((x: Olay) => x.id === secili?.id); if (o) fn(o); }, anahtar && `olay:${secili?.id}:${anahtar}`);
  /** Koşul alanı: boş değer silinir (koşul yok). */
  const kosul = (alan: string, v: unknown) => oDegistir(o => {
    o.kosullar ||= {};
    if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) delete o.kosullar[alan]; else o.kosullar[alan] = v;
  }, "k:" + alan);
  const yeniKimlik = (on: string) => { const v = new Set(olaylar.map(o => o.id)); let i = 1, id = on; while (v.has(id)) id = `${on}_${++i}`; return id; };

  if (veri === undefined) return <div className="icerik-sayfa"><div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div></div>;
  return (
    <div className="icerik-sayfa" data-testid="olaylar-sayfa">
      <p className="sayfa-aciklama">Oyuncunun başına gelen olaylar. Oyun her ay, <b>koşulları tutan</b> olaylar arasından olasılığa göre birini seçer ve
        oyuncuya seçenekleri sunar; seçilen seçeneğin <b>sonuçları</b> uygulanır. <b>İlk seçenek varsayılandır:</b> oyuncu süre içinde seçmezse o olur,
        bu yüzden en güvenli seçenek başta olmalı.</p>
      {typeof veri?.not === "string" && <div className="grup-aciklama genel-not">{veri.not}</div>}
      <div className="olay-ust">
        <label>Cevap süresi</label>
        <SayiAlani alan={{ tur: "sayi", ad: "", birim: "ay", min: 0, adim: 1 }} deger={veri?.cevap_suresi_ay} testId="olay-cevap-suresi"
          degisti={v => kokYaz(d => { if (v === undefined) delete d.cevap_suresi_ay; else d.cevap_suresi_ay = v; }, "olay:cevap")} />
        <span className="cok-soluk">Oyuncu bu süre içinde seçmezse ilk seçenek uygulanır.</span>
      </div>
      {uyarilar.length > 0 && (
        <div className="uyari-kutusu" data-testid="olay-uyarilari">
          <b>Dikkat ({uyarilar.length})</b>
          {uyarilar.slice(0, 12).map((u, i) => <div key={i} className={u.olay ? "tiklanir" : ""} onClick={() => u.olay && setSecili(u.olay)}>{u.metin}</div>)}
          {uyarilar.length > 12 && <div className="soluk">… ve {uyarilar.length - 12} uyarı daha</div>}
        </div>
      )}
      <div className="olay-duzen">
        {/* sol: olay listesi */}
        <div className="olay-listesi" data-testid="olay-listesi">
          {olaylar.map((o, i) => (
            <button key={o.id + i} className={"olay-satiri" + (o === secili ? " secili" : "") + (uyarilar.some(u => u.olay === o.id) ? " uyarili" : "")}
              data-testid={"olay-" + o.id} onClick={() => setSecili(o.id)}>
              <b>{o.baslik || o.id}</b>
              <span className="soluk">{olayOzeti(o)}</span>
            </button>
          ))}
          <button className="dugme birincil" data-testid="olay-ekle" onClick={() => {
            const id = yeniKimlik("yeni_olay");
            kokYaz(d => { d.olaylar.push(yeniOlay(id)); });
            setSecili(id);
          }}><Plus size={14} /> Olay ekle</button>
        </div>
        {/* sağ: seçili olay */}
        {!secili ? <div className="bos-durum" style={{ padding: 16 }}>Bu dosyada olay yok. “Olay ekle” ile başla.</div> : (
          <div key={secili.id} className="liste-karti olay-karti" data-testid="olay-duzenleyici">
            <div className="liste-karti-baslik">
              <Sparkles size={15} /><b>{secili.baslik || secili.id}</b><span className="soluk">{secili.id}</span>
              <span style={{ marginLeft: "auto" }} />
              <button className="ikon-dugme" title="Yukarı" disabled={olaylar.indexOf(secili) === 0} data-testid="olay-yukari"
                onClick={() => kokYaz(d => { const i = d.olaylar.findIndex((x: Olay) => x.id === secili.id); [d.olaylar[i - 1], d.olaylar[i]] = [d.olaylar[i], d.olaylar[i - 1]]; })}><ArrowUp size={14} /></button>
              <button className="ikon-dugme" title="Aşağı" disabled={olaylar.indexOf(secili) === olaylar.length - 1}
                onClick={() => kokYaz(d => { const i = d.olaylar.findIndex((x: Olay) => x.id === secili.id); [d.olaylar[i + 1], d.olaylar[i]] = [d.olaylar[i], d.olaylar[i + 1]]; })}><ArrowDown size={14} /></button>
              <button className="ikon-dugme" title="Çoğalt" data-testid="olay-cogalt" onClick={() => {
                const id = yeniKimlik(secili.id + "_kopya");
                kokYaz(d => { const i = d.olaylar.findIndex((x: Olay) => x.id === secili.id); const k = structuredClone(d.olaylar[i]); k.id = id; k.baslik += " (kopya)"; d.olaylar.splice(i + 1, 0, k); });
                setSecili(id);
              }}><Copy size={14} /></button>
              <button className="ikon-dugme" title="Sil" data-testid="olay-sil" onClick={() => {
                const i = olaylar.indexOf(secili);
                kokYaz(d => { d.olaylar = d.olaylar.filter((x: Olay) => x.id !== secili.id); });
                setSecili(olaylar[i + 1]?.id ?? olaylar[i - 1]?.id ?? "");
              }}><Trash2 size={14} /></button>
            </div>
            <div className="kart-icerik">
              <label>Kimlik</label>
              <KimlikGiris deger={secili.id} testId="olay-kimlik" dene={yeni => {
                if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
                if (yeni !== secili.id && olaylar.some(x => x.id === yeni)) return "Bu kimlik zaten var";
                oDegistir(o => { o.id = yeni; }); setSecili(yeni); return "";
              }} />
              <label>Başlık</label>
              <YaziAlani deger={secili.baslik} testId="olay-baslik" degisti={v => oDegistir(o => { o.baslik = v; })} />
              <label>Metin</label>
              <div>
                <YaziAlani deger={secili.metin} cokSatir testId="olay-metin" degisti={v => oDegistir(o => { o.metin = v; })} />
                <div className="alan-aciklama">Yer tutucular: {YER_TUTUCULAR.map(([y, a]) => <span key={y} title={a}><code>{y}</code> {a}; </span>)}</div>
              </div>
              <label title="Koşullar tutuyorsa her ay bu olasılıkla gelir. Yol olaylarında 0 (yolculukta ayrıca seçilir).">Aylık olasılık</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", min: 0, max: 1, adim: 0.005, aciklama: "" }} deger={secili.aylik_olasilik} ipucu="0" testId="olay-olasilik"
                degisti={v => oDegistir(o => { if (v === undefined) delete o.aylik_olasilik; else o.aylik_olasilik = v; }, "olasilik")} />
              <label title="Olay geldikten sonra bu kadar yıl yeniden gelmez">Bekleme</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", birim: "yıl", min: 0, adim: 1 }} deger={secili.bekleme_yil} testId="olay-bekleme"
                degisti={v => oDegistir(o => { if (v === undefined) delete o.bekleme_yil; else o.bekleme_yil = v; }, "bekleme")} />
              <label>Bir kez</label>
              <Anahtar alan={{ tur: "anahtar", ad: "", acik: "Oyun boyunca yalnız bir kez gelir", kapali: "Bekleme dolunca yine gelebilir", mantik: true }}
                deger={secili.tek_sefer} testId="olay-tek-sefer" degisti={v => oDegistir(o => { if (v) o.tek_sefer = true; else delete o.tek_sefer; })} />
            </div>

            <h4 className="olay-baslik">Koşullar <span className="cok-soluk">(hepsi isteğe bağlı; boş = fark etmez)</span></h4>
            <div className="kart-icerik" data-testid="olay-kosullar">
              <label title="En az biri tutmalı">Roller</label>
              <CokluSecim secili={secili.kosullar?.roller as string[]} secenekler={ROLLER} bosYazi="rol" testId="olay-k-roller" degisti={v => kosul("roller", v)} />
              <label>Yaş</label>
              <div className="olay-yan-yana">
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "en az", min: 0, adim: 1 }} deger={secili.kosullar?.yas_en_az} ipucu="—" testId="olay-k-yas-en-az" degisti={v => kosul("yas_en_az", v)} />
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "en çok", min: 0, adim: 1 }} deger={secili.kosullar?.yas_en_cok} ipucu="—" testId="olay-k-yas-en-cok" degisti={v => kosul("yas_en_cok", v)} />
              </div>
              <label title="Bu özelliklerden en az biri olmalı">Özelliği olsun</label>
              <CokluSecim secili={secili.kosullar?.ozellik as string[]} secenekler={ozellikKatalogu(tum)} bosYazi="özellik" testId="olay-k-ozellik" degisti={v => kosul("ozellik", v)} />
              <label title="Bu özelliklerden hiçbiri olmamalı">Özelliği olmasın</label>
              <CokluSecim secili={secili.kosullar?.ozellik_yok as string[]} secenekler={ozellikKatalogu(tum)} bosYazi="özellik" testId="olay-k-ozellik-yok" degisti={v => kosul("ozellik_yok", v)} />
              <label>Nitelik en az</label>
              <div className="olay-yan-yana">
                {NITELIKLER.map(([n, ad]) => (
                  <SayiAlani key={n} alan={{ tur: "sayi", ad: "", birim: ad, min: 0, adim: 1 }} deger={(secili.kosullar?.nitelik_en_az as any)?.[n]} ipucu="—"
                    testId={"olay-k-nitelik-" + n} degisti={v => {
                      const y = { ...((secili.kosullar?.nitelik_en_az as Record<string, number>) || {}) };
                      if (v === undefined) delete y[n]; else y[n] = v;
                      kosul("nitelik_en_az", Object.keys(y).length ? y : undefined);
                    }} />
                ))}
              </div>
              <label>Altın en az</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", birim: "altın", adim: 10 }} deger={secili.kosullar?.altin_en_az} ipucu="—" testId="olay-k-altin" degisti={v => kosul("altin_en_az", v)} />
              <label title="Yalnız oyuncu vasalken: efendisine sadakati en çok bu kadar">Sadakat en çok</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", adim: 5 }} deger={secili.kosullar?.sadakat_en_cok} ipucu="—" testId="olay-k-sadakat" degisti={v => kosul("sadakat_en_cok", v)} />
              <label>Savaşta</label>
              <UcDurum deger={secili.kosullar?.savasta} testId="olay-k-savasta" degisti={v => kosul("savasta", v)} />
              <label>Evli</label>
              <UcDurum deger={secili.kosullar?.evli} testId="olay-k-evli" degisti={v => kosul("evli", v)} />
              <label title="Evet: yalnız yolculuk sırasında gelen yol olayı (aylık olasılığı 0 olmalı)">Yolda</label>
              <UcDurum deger={secili.kosullar?.yolda} testId="olay-k-yolda" degisti={v => kosul("yolda", v)} />
              <label title="Oyuncunun mesleği bunlardan biri olmalı">Meslek</label>
              <CokluSecim secili={secili.kosullar?.meslek as string[]} secenekler={meslekKatalogu(tum)} bosYazi="meslek" testId="olay-k-meslek" degisti={v => kosul("meslek", v)} />
              <label title="Oyuncunun bölgesinde bu afetlerden biri sürüyor olmalı">Afet</label>
              <CokluSecim secili={secili.kosullar?.afet as string[]} secenekler={afetKatalogu(tum)} bosYazi="afet" testId="olay-k-afet" degisti={v => kosul("afet", v)} />
              {Object.keys(secili.kosullar || {}).filter(k => !BILINEN_KOSULLAR.includes(k)).map(k => <Fragment key={k}>
                <label className="soluk">{k}</label>
                <code className="cok-soluk">{JSON.stringify(secili.kosullar![k])} (bu düzenleyici bu koşulu tanımıyor; olduğu gibi kalır)</code>
              </Fragment>)}
            </div>

            <h4 className="olay-baslik">Seçenekler</h4>
            <div className="olay-secenekler" data-testid="olay-secenekler">
              {(secili.secenekler || []).map((s, i) => (
                <div key={i} className="olay-secenek" data-testid={`olay-secenek-${i}`}>
                  <div className="olay-secenek-ust">
                    <span className="adim-no">{i + 1}</span>
                    {i === 0 && <span className="rozet" title="Oyuncu süre içinde seçmezse bu uygulanır">varsayılan</span>}
                    <div style={{ flex: 1 }}><YaziAlani deger={s.metin} ipucu="Oyuncunun gördüğü seçenek yazısı" testId={`olay-secenek-metin-${i}`}
                      degisti={v => oDegistir(o => { o.secenekler[i].metin = v; })} /></div>
                    <button className="ikon-dugme" title="Yukarı (ilk seçenek varsayılandır)" disabled={i === 0} data-testid={`olay-secenek-yukari-${i}`}
                      onClick={() => oDegistir(o => { [o.secenekler[i - 1], o.secenekler[i]] = [o.secenekler[i], o.secenekler[i - 1]]; })}><ArrowUp size={13} /></button>
                    <button className="ikon-dugme" title="Aşağı" disabled={i === secili.secenekler.length - 1}
                      onClick={() => oDegistir(o => { [o.secenekler[i + 1], o.secenekler[i]] = [o.secenekler[i], o.secenekler[i + 1]]; })}><ArrowDown size={13} /></button>
                    <button className="ikon-dugme" title="Seçeneği sil" data-testid={`olay-secenek-sil-${i}`}
                      onClick={() => oDegistir(o => { o.secenekler.splice(i, 1); })}><Trash2 size={13} /></button>
                  </div>
                  {(s.sonuclar || []).map((r, j) => <SonucSatiri key={j} r={r} tum={tum} testId={`olay-sonuc-${i}-${j}`}
                    degisti={fn => oDegistir(o => { fn(o.secenekler[i].sonuclar[j]); })}
                    sil={() => oDegistir(o => { o.secenekler[i].sonuclar.splice(j, 1); })} />)}
                  <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid={`olay-sonuc-ekle-${i}`}
                    onClick={() => oDegistir(o => { (o.secenekler[i].sonuclar ||= []).push({ tur: "altin", deger: 0 }); })}><Plus size={13} /> Sonuç ekle</button>
                </div>
              ))}
              <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid="olay-secenek-ekle"
                onClick={() => oDegistir(o => { (o.secenekler ||= []).push({ metin: "", sonuclar: [] }); })}><Plus size={13} /> Seçenek ekle</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Bir sonuç satırı: tür, (gerekiyorsa) hedef, (gerekiyorsa) değer, olasılık. */
function SonucSatiri({ r, tum, degisti, sil, testId }: {
  r: OlaySonucu; tum: Record<string, any>; degisti: (fn: (r: OlaySonucu) => void) => void; sil: () => void; testId: string;
}) {
  const t = SONUC_TURLERI[r.tur];
  const hedefler = hedefKatalogu(t?.hedef, tum);
  return (
    <div className="olay-sonuc" title={t?.aciklama || "Bu sonuç türü bu düzenleyicide tanımlı değil"}>
      <div style={{ flex: 1.3, minWidth: 150 }}>
        <SecimAlani deger={r.tur} secenekler={SONUC_SECENEKLERI} testId={testId + "-tur"} degisti={v => degisti(x => {
          x.tur = v || "altin";
          const yt = SONUC_TURLERI[x.tur];
          if (!yt.hedef) delete x.hedef; else x.hedef = hedefKatalogu(yt.hedef, tum)[0]?.[0] ?? "";
          if (!yt.deger) delete x.deger; else if (typeof x.deger !== "number") x.deger = x.tur === "yara" ? 1 : 0;
        })} />
      </div>
      {t?.hedef && <div style={{ flex: 1.3, minWidth: 150 }}>
        {hedefler.length
          ? <SecimAlani deger={r.hedef} secenekler={hedefler} varsayilan="(seç)" testId={testId + "-hedef"} degisti={v => degisti(x => { x.hedef = v ?? ""; })} />
          : <YaziAlani deger={r.hedef} ipucu="kimlik" testId={testId + "-hedef"} degisti={v => degisti(x => { x.hedef = v; })} />}
      </div>}
      {t?.deger && <div style={{ flex: "none" }}>
        <SayiAlani alan={{ tur: "sayi", ad: "", birim: r.tur === "afet_kisalt" ? "ay" : "", adim: 1 }} deger={r.deger} ipucu="değer" testId={testId + "-deger"}
          degisti={v => degisti(x => { if (v === undefined) delete x.deger; else x.deger = v; })} />
      </div>}
      <div style={{ flex: "none" }} title="Bu sonucun gerçekleşme olasılığı (boş = her zaman)">
        <SayiAlani alan={{ tur: "sayi", ad: "", birim: "olasılık", min: 0, adim: 0.05 }} deger={r.olasilik} ipucu="her zaman" testId={testId + "-olasilik"}
          degisti={v => degisti(x => { if (v === undefined || v === 1) delete x.olasilik; else x.olasilik = v; })} />
      </div>
      <button className="ikon-dugme" title="Sonucu sil" data-testid={testId + "-sil"} onClick={sil}><Trash2 size={13} /></button>
    </div>
  );
}
