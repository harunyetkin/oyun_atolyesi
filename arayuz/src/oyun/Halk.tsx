// Yerleşim → Halk dosyası: iki sekme — "Günlük programlar" (saat şeridi) ve "Bütün alanlar" (genel form).
// Her program bir satır: 24 saatlik şeritte her adım, bir sonraki adıma kadar süren renkli bir dilim (renk: gidilen yer).
// Dilime tıklayınca altta düzenlenir (saat, iş, yer, dolaşma yarıçapı); "Böl" dilimi ortadan ikiye ayırır.
// Yardımcılar halk.ts; biçim hikaye_oyun/icerik/BICIM.md "yerlesim/halk.json". Programların içeriği Harun'undur.
import { useState } from "react";
import { Clock, Plus, Scissors, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { GenelSayfa } from "./GenelForm";
import { KimlikGiris, SayiAlani, SecimAlani } from "./girisler";
import { kimlikGecerli } from "./icerik";
import {
  adimBol, dilimler, ISLER, programAdiDegistir, programKullananlar, programlariAl, programUyarilari, saatYaz, sirala, YER_RENGI, YERLER,
  yeniProgramAdi, type Adim,
} from "./halk";

export function HalkSayfasi({ dosya }: { dosya: string }) {
  const [sekme, setSekme] = useState<"program" | "form">("program");
  return (
    <div>
      <div className="sekmeler" style={{ margin: "0 0 4px" }}>
        <button className={"sekme" + (sekme === "program" ? " aktif" : "")} data-testid="halk-sekme-program" onClick={() => setSekme("program")}>Günlük programlar</button>
        <button className={"sekme" + (sekme === "form" ? " aktif" : "")} data-testid="halk-sekme-form" onClick={() => setSekme("form")}>Bütün alanlar</button>
      </div>
      {sekme === "program" ? <ProgramSeridi dosya={dosya} /> : <GenelSayfa key={dosya} dosya={dosya} />}
    </div>
  );
}

/** Seçeneklere dosyada geçen bilinmeyen değeri de ekler (kaybolmasın). */
const secenekler = (liste: [string, string][], deger: string): [string, string][] =>
  !deger || liste.some(x => x[0] === deger) ? liste : [...liste, [deger, deger]];
const ad = (liste: [string, string][], d: string) => liste.find(x => x[0] === d)?.[1] || d;
/** Dilimin üstündeki kısa yazı: çalışırken nerede çalıştığı (İş yeri, Kuyu, Tarla…), değilse işin adı (Evde, Dolaşır…). */
const KISA_YER: Record<string, string> = { ev: "Ev", ev_onu: "Evin önü", is: "İş yeri", meydan: "Meydan", kuyu: "Kuyu", tarla: "Tarla" };
const dilimYazisi = (a: Adim) => (a.is === "calis" ? KISA_YER[a.yer] || a.yer : ad(ISLER, a.is));

function ProgramSeridi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const degistir = useOyun.getState().degistir;
  const [secili, setSecili] = useState<{ program: string; i: number } | null>(null);
  if (!veri) return <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>;
  const programlar = programlariAl(veri);
  const uyarilar = programUyarilari(veri);
  const yaz = (fn: (d: any) => void, anahtar?: string) => degistir(dosya, d => { if (!d.programlar || typeof d.programlar !== "object") d.programlar = {}; fn(d); }, anahtar && `halk:${anahtar}`);
  const adimYaz = (program: string, i: number, fn: (a: Adim) => void, anahtar?: string) =>
    yaz(d => { const a = d.programlar[program]?.[i]; if (a) fn(a); }, anahtar && `${program}:${i}:${anahtar}`);
  const sAdim = secili ? programlar[secili.program]?.[secili.i] : undefined;
  return (
    <div className="icerik-sayfa" data-testid="halk-programlar">
      <p className="sayfa-aciklama">Yerleşimdeki insanların gün içinde nerede olduğu. Her satır bir program; her renkli dilim bir adımdır ve bir sonraki adımın
        saatine kadar sürer (son adım gece yarısına kadar). Roller programlarını <b>Bütün alanlar → roller</b>'den seçer. Herkesin programı
        ±{veri.zaman_kaymasi ?? 0} saat kayar (hepsi aynı anda yola çıkmasın). Bir dilime tıkla, altta düzenle.</p>
      {uyarilar.length > 0 && (
        <div className="uyari-kutusu" data-testid="halk-uyarilari">
          <b>Dikkat ({uyarilar.length})</b>
          {uyarilar.slice(0, 10).map((u, k) => <div key={k}>{u.metin}</div>)}
        </div>
      )}
      <div className="halk-renkler" data-testid="halk-renkler">
        {YERLER.map(([y, a]) => <span key={y}><i style={{ background: YER_RENGI[y] }} />{a}</span>)}
      </div>
      <div className="halk-tablo">
        <div className="halk-satir halk-cetvel">
          <span />
          <div className="halk-serit">{[0, 3, 6, 9, 12, 15, 18, 21].map(h => <span key={h} style={{ left: `${(h / 24) * 100}%` }}>{String(h).padStart(2, "0")}</span>)}</div>
        </div>
        {Object.entries(programlar).map(([pAd, adimlar]) => {
          const kullanan = programKullananlar(veri, pAd);
          return (
            <div key={pAd} className="halk-satir" data-testid={"halk-program-" + pAd}>
              <div className="halk-ad">
                <KimlikGiris deger={pAd} testId={"halk-ad-" + pAd} dene={yeni => {
                  if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
                  if (yeni !== pAd && yeni in programlar) return "Bu ad zaten var";
                  yaz(d => programAdiDegistir(d, pAd, yeni));
                  if (secili?.program === pAd) setSecili({ program: yeni, i: secili.i });
                  return "";
                }} />
                <span className="soluk" title={kullanan.join(", ")}>{kullanan.length ? `${kullanan.length} rol` : "kullanılmıyor"}</span>
                <button className="ikon-dugme" disabled={kullanan.length > 0} data-testid={"halk-sil-" + pAd}
                  title={kullanan.length ? "Önce bu programı kullanan rolleri başka programa geçir: " + kullanan.join(", ") : "Programı sil"}
                  onClick={() => { yaz(d => { delete d.programlar[pAd]; }); if (secili?.program === pAd) setSecili(null); }}><Trash2 size={13} /></button>
              </div>
              <div className="halk-serit">
                {Array.isArray(adimlar) && dilimler(adimlar).map(dl => (
                  <button key={dl.i} data-testid={`halk-dilim-${pAd}-${dl.i}`}
                    className={"halk-dilim" + (secili?.program === pAd && secili.i === dl.i ? " secili" : "")}
                    style={{ left: `${(dl.bas / 24) * 100}%`, width: `${((dl.son - dl.bas) / 24) * 100}%`, background: YER_RENGI[dl.adim.yer] || "var(--z4)" }}
                    title={`${saatYaz(dl.bas)}–${saatYaz(dl.son)} · ${ad(ISLER, dl.adim.is)} · ${ad(YERLER, dl.adim.yer)}`}
                    onClick={() => setSecili(secili?.program === pAd && secili.i === dl.i ? null : { program: pAd, i: dl.i })}>
                    <span>{dilimYazisi(dl.adim)}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <button className="dugme hayalet" style={{ marginTop: 8 }} data-testid="halk-program-ekle" onClick={() => {
        const yeni = yeniProgramAdi(programlar);
        yaz(d => { d.programlar[yeni] = [{ saat: 0, is: "ev", yer: "ev" }, { saat: 8, is: "calis", yer: "is" }, { saat: 20, is: "ev", yer: "ev" }]; });
      }}><Plus size={13} /> Program ekle</button>

      {secili && sAdim && (() => {
        const adimlar = programlar[secili.program];
        const dl = dilimler(adimlar).find(x => x.i === secili.i)!;
        return (
          <div className="liste-karti" style={{ marginTop: 12 }} data-testid="halk-adim">
            <div className="liste-karti-baslik"><Clock size={15} /><b>{secili.program}: {saatYaz(dl.bas)}–{saatYaz(dl.son)}</b>
              <span className="soluk">{ad(ISLER, sAdim.is)} · {ad(YERLER, sAdim.yer)}</span>
              <span style={{ marginLeft: "auto" }} />
              <button className="dugme hayalet" data-testid="halk-bol" title="Bu dilimi ortadan ikiye böl (aynı iş ve yerle yeni bir adım)"
                onClick={() => { let k = -1; yaz(d => { k = adimBol(d.programlar[secili.program], secili.i); }); if (k >= 0) setSecili({ program: secili.program, i: k }); }}>
                <Scissors size={13} /> Böl</button>
              <button className="ikon-dugme" title="Adımı sil (önceki adım bu saatleri de kaplar)" data-testid="halk-adim-sil" disabled={adimlar.length <= 1}
                onClick={() => { yaz(d => { d.programlar[secili.program].splice(secili.i, 1); }); setSecili(null); }}><Trash2 size={14} /></button>
            </div>
            <div className="kart-icerik">
              <label title="Adımın başladığı saat (0–24; 7,5 = 07:30)">Başlangıç saati</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", birim: "saat", min: 0, max: 23.75, adim: 0.25 }} deger={sAdim.saat} testId="halk-saat" ipucu="0"
                degisti={v => {
                  if (v === undefined) return;
                  let k = secili.i;
                  yaz(d => { const l: Adim[] = d.programlar[secili.program]; const a = l[secili.i]; a.saat = Math.max(0, Math.min(23.75, v)); sirala(l); k = l.indexOf(a); });
                  setSecili({ program: secili.program, i: k });
                }} />
              <label>İş</label>
              <SecimAlani deger={sAdim.is} secenekler={secenekler(ISLER, sAdim.is)} testId="halk-is"
                degisti={v => v && adimYaz(secili.program, secili.i, a => { a.is = v; if (v !== "dolas") delete a.yaricap; })} />
              <label>Yer</label>
              <SecimAlani deger={sAdim.yer} secenekler={secenekler(YERLER, sAdim.yer)} testId="halk-yer"
                degisti={v => v && adimYaz(secili.program, secili.i, a => { a.yer = v; })} />
              {sAdim.is === "dolas" && <>
                <label title="Dolaşırken yerin çevresinde ne kadar uzağa gittiği">Dolaşma yarıçapı</label>
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "m", min: 0, adim: 1 }} deger={sAdim.yaricap} testId="halk-yaricap"
                  degisti={v => adimYaz(secili.program, secili.i, a => { if (v === undefined) delete a.yaricap; else a.yaricap = v; }, "yaricap")} />
              </>}
              {sAdim.calisma !== undefined && <p className="cok-soluk" style={{ gridColumn: "1 / -1", margin: 0 }} data-testid="halk-calisma-notu">
                Bu adımın ek çalışma ayarları var (orada yapılan işler, baktığı yön). Onları <b>Bütün alanlar → programlar</b>'dan düzenleyebilirsin.</p>}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
