// Diyalog (konuşma ağacı) düzenleyicisi: diyaloglar/*.json. Solda düğümler (kişinin sözleri), sağda seçili düğüm: söz, söz çeşitleri ve
// oyuncunun cevapları (yazı, gideceği düğüm, puanlar, koşul, ek alanlar: görev başlat, eşya ver/al, altın, ticaret…).
// Üstte başlangıç düğümü ve koşullu başlangıçlar. Yardımcılar diyalog.ts; biçim hikaye_oyun/icerik/BICIM.md "diyaloglar".
// Konuşmaların metinleri ve puanları Harun'undur.
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, CornerDownRight, GitBranch, List, MessageSquare, Plus, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { Anahtar, KimlikGiris, MetinListesi, PuanDuzenleyici, SayiAlani, SecimAlani, YaziAlani } from "./girisler";
import { kimlikGecerli } from "./icerik";
import {
  baslangiclariAl, diyalogUyarilari, dugumAdiDegistir, dugumEkle, dugumleriAl, dugumSil, gelenler, gorevKimlikleri, KOSUL_TURLERI, kosulCoz, kosulYap,
  agacYerlesimi, ortakDugumler, SECENEK_EKLERI, ulasilanlar, type Dugum, type Secenek,
} from "./diyalog";

const kisalt = (s: string, n = 70) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
/** Liste mi ağaç mı (dosyalar arasında hatırlanır). */
let sonGorunum: "liste" | "agac" = "liste";

export function DiyalogSayfasi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const tum = useOyun(o => o.veri);
  const degistir = useOyun.getState().degistir;
  const [secili, setSecili] = useState<string>(() => (veri?.baslangic && dugumleriAl(veri)[veri.baslangic] ? veri.baslangic : Object.keys(dugumleriAl(veri))[0] || ""));
  const [gorunum, setGorunum] = useState(sonGorunum);
  if (!veri) return <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>;
  const dg = dugumleriAl(veri), adlar = Object.keys(dg);
  const ortak = ortakDugumler(tum, dosya);
  const uyarilar = diyalogUyarilari(veri, ortak.adlar);
  const ulasilan = ulasilanlar(veri);
  const olcekler: { id: string; ad: string }[] = tum["oyun.json"]?.olcekler || [];
  const gorevler = gorevKimlikleri(tum);
  const esyalar = Object.keys(tum["esyalar.json"]?.esyalar || {});
  const yaz = (fn: (d: any) => void, anahtar?: string) => degistir(dosya, d => { d.dugumler ||= {}; fn(d); }, anahtar && `diyalog:${anahtar}`);
  const n: Dugum | undefined = dg[secili];
  const dYaz = (fn: (x: Dugum) => void, anahtar?: string) => yaz(d => { const x = d.dugumler[secili]; if (x) fn(x); }, anahtar && `${secili}:${anahtar}`);
  const sYaz = (i: number, fn: (s: Secenek) => void, anahtar?: string) => dYaz(x => { const s = x.secenekler?.[i]; if (s) fn(s); }, anahtar && `${i}:${anahtar}`);
  const hedefler: [string, string][] = [["", "— konuşma biter —"], ...adlar.map(a => [a, a] as [string, string]), ...ortak.adlar.filter(a => !(a in dg)).map(a => [a, `${a} (ortak)`] as [string, string])];

  return (
    <div className="icerik-sayfa" data-testid="diyalog-sayfasi">
      <p className="sayfa-aciklama">Kişinin konuşması bir ağaçtır: her <b>düğüm</b> kişinin bir sözü ve oyuncunun cevaplarıdır; her cevap başka bir düğüme
        götürür ya da konuşmayı bitirir. Soldan bir düğüm seç, sağda düzenle. Metinde <code>{"{ad}"}</code> gibi yazılar oyunda kişinin
        bilgisiyle dolar (il, ülke, yer tarifleri…). {veri.not && <span className="cok-soluk">{String(veri.not)}</span>}</p>
      {uyarilar.length > 0 && (
        <div className="uyari-kutusu" data-testid="diyalog-uyarilari">
          <b>Dikkat ({uyarilar.length})</b>
          {uyarilar.slice(0, 10).map((u, i) => <div key={i} className={u.dugum ? "tiklanir" : ""} onClick={() => u.dugum && setSecili(u.dugum)}>{u.metin}</div>)}
        </div>
      )}

      <div className="liste-karti" data-testid="diyalog-genel">
        <div className="kart-icerik">
          <label title="Görevlerde ve kişilerde bu kimlikle anılır">Kimlik</label><span className="soluk" style={{ alignSelf: "center" }}>{String(veri.id ?? "")}</span>
          <label title="Konuşma bu düğümden başlar (koşullu başlangıçlardan hiçbiri tutmazsa)">Başlangıç</label>
          <SecimAlani deger={veri.baslangic} secenekler={adlar.map(a => [a, a])} testId="diyalog-baslangic" varsayilan="— seç —"
            degisti={v => yaz(d => { d.baslangic = v || ""; })} />
          <label title="Koşulu tutan ilk satırın düğümünden başlar (ör. görev sürerken başka bir selam)">Koşullu başlangıçlar</label>
          <div className="puanlar" data-testid="diyalog-baslangiclar">
            {baslangiclariAl(veri).map((b, i) => {
              const k = kosulCoz(b.kosul);
              const bYaz = (fn: (x: any) => void) => yaz(d => { const x = d.baslangiclar?.[i]; if (x) fn(x); }, `bas:${i}`);
              return <div key={i} className="puan-satiri diyalog-kosul-satiri">
                <SecimAlani deger={k?.tur || "gorev_aktif"} secenekler={KOSUL_TURLERI} degisti={t => t && bYaz(x => { x.kosul = kosulYap(t, k?.deger || "", k?.adet); })} />
                <YaziAlani deger={k?.deger || ""} liste={k?.tur === "esya" ? esyalar : gorevler} ipucu={k?.tur === "esya" ? "eşya" : "görev"}
                  degisti={v => bYaz(x => { x.kosul = kosulYap(k?.tur || "gorev_aktif", v, k?.adet); })} />
                <ArrowRight size={13} className="soluk" />
                <SecimAlani deger={b.dugum} secenekler={adlar.map(a => [a, a])} degisti={v => v && bYaz(x => { x.dugum = v; })} />
                <button className="ikon-dugme" title="Kaldır" onClick={() => yaz(d => { d.baslangiclar.splice(i, 1); if (!d.baslangiclar.length) delete d.baslangiclar; })}><Trash2 size={13} /></button>
              </div>;
            })}
            <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} data-testid="diyalog-baslangic-ekle"
              onClick={() => yaz(d => { (d.baslangiclar ||= []).push({ kosul: { gorev_aktif: gorevler[0] || "" }, dugum: d.baslangic || adlar[0] || "" }); })}>
              <Plus size={13} /> Koşullu başlangıç</button>
          </div>
        </div>
      </div>

      <div className="alt-sekmeler" style={{ marginTop: 12 }} data-testid="diyalog-gorunum">
        <button className={"alt-sekme" + (gorunum === "liste" ? " aktif" : "")} data-testid="diyalog-gorunum-liste"
          onClick={() => { sonGorunum = "liste"; setGorunum("liste"); }}><List size={13} /> Liste</button>
        <button className={"alt-sekme" + (gorunum === "agac" ? " aktif" : "")} data-testid="diyalog-gorunum-agac"
          onClick={() => { sonGorunum = "agac"; setGorunum("agac"); }}><GitBranch size={13} /> Ağaç</button>
      </div>
      {gorunum === "agac" && <DiyalogAgaci veri={veri} secili={secili} sec={setSecili} uyarili={new Set(uyarilar.map(u => u.dugum).filter((x): x is string => !!x))}
        ekle={() => { let a = ""; yaz(d => { a = dugumEkle(d); }); setSecili(a); }} />}

      <div className={"diyalog-duzen" + (gorunum === "agac" ? " tek" : "")}>
        {gorunum === "liste" && <div className="diyalog-liste" data-testid="diyalog-dugumler">
          {adlar.map(a => {
            const x = dg[a], ss = x.secenekler || [];
            const uyarili = uyarilar.some(u => u.dugum === a);
            return <button key={a} data-testid={"diyalog-dugum-" + a} onClick={() => setSecili(a)}
              className={"diyalog-dugum" + (a === secili ? " secili" : "") + (uyarili ? " uyarili" : "") + (!ulasilan.has(a) ? " ulasilmaz" : "")}>
              <b><MessageSquare size={12} /> {a}{a === veri.baslangic && <span className="rozet">başlangıç</span>}</b>
              <span className="soluk">{kisalt(String(x.metin ?? "")) || "(söz yok)"}</span>
              <span className="diyalog-oklar">{ss.map((s, i) => <span key={i} className={s.sonraki ? "" : "bitis"}>{s.sonraki ? "→ " + s.sonraki : "■ biter"}</span>)}</span>
            </button>;
          })}
          <button className="dugme hayalet" data-testid="diyalog-dugum-ekle" onClick={() => { let a = ""; yaz(d => { a = dugumEkle(d); }); setSecili(a); }}>
            <Plus size={13} /> Düğüm ekle</button>
        </div>}

        {n ? (
          <div className="liste-karti" data-testid="diyalog-dugum-karti">
            <div className="liste-karti-baslik"><MessageSquare size={15} /><b>{secili}</b>
              <span className="soluk">{gelenler(veri, secili).length ? `${gelenler(veri, secili).length} cevap buraya getiriyor` : secili === veri.baslangic ? "başlangıç" : ""}</span>
              <span style={{ marginLeft: "auto" }} />
              <button className="ikon-dugme" title="Düğümü sil (buraya getiren cevaplar konuşmayı bitirir)" data-testid="diyalog-dugum-sil"
                onClick={() => { yaz(d => dugumSil(d, secili)); setSecili(adlar.find(a => a !== secili) || ""); }}><Trash2 size={14} /></button>
            </div>
            <div className="kart-icerik">
              <label>Ad</label>
              <KimlikGiris deger={secili} testId="diyalog-dugum-ad" dene={yeni => {
                if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
                if (yeni !== secili && yeni in dg) return "Bu ad zaten var";
                yaz(d => dugumAdiDegistir(d, secili, yeni)); setSecili(yeni); return "";
              }} />
              <label>Kişinin sözü</label>
              <YaziAlani deger={n.metin} cokSatir testId="diyalog-metin" degisti={v => dYaz(x => {
                x.metin = v;
                if (Array.isArray(x.metinler) && x.metinler.length) x.metinler[0] = v;   // ilk çeşit sözün kendisidir
              })} />
              <label title="Biri rastgele söylenir; ilki yukarıdaki sözdür">Söz çeşitleri</label>
              <MetinListesi liste={n.metinler} ekleYazisi="Çeşit ekle" testId="diyalog-metinler"
                degisti={l => dYaz(x => {
                  if (!l.length) { delete x.metinler; return; }
                  if (x.metinler === undefined) l = [x.metin, ...l];   // ilk çeşit eklenirken söz de listeye girer
                  x.metinler = l; x.metin = l[0] ?? x.metin;
                })} />
            </div>
            <div className="diyalog-cevaplar" data-testid="diyalog-cevaplar">
              <div className="liste-baslik">Oyuncunun cevapları</div>
              {(n.secenekler || []).map((s, i) => {
                const k = kosulCoz(s.kosul);
                const ss = n.secenekler!;
                return <div key={i} className="diyalog-cevap" data-testid={"diyalog-cevap-" + i}>
                  <div className="diyalog-cevap-ust">
                    <span className="rozet">{i + 1}</span>
                    <div style={{ flex: 1 }}><YaziAlani deger={s.metin} testId={`diyalog-cevap-${i}-metin`} degisti={v => sYaz(i, x => { x.metin = v; })} /></div>
                    <button className="ikon-dugme" title="Yukarı" disabled={i === 0} onClick={() => dYaz(x => { const l = x.secenekler!; [l[i - 1], l[i]] = [l[i], l[i - 1]]; })}><ArrowUp size={12} /></button>
                    <button className="ikon-dugme" title="Aşağı" disabled={i === ss.length - 1} onClick={() => dYaz(x => { const l = x.secenekler!; [l[i + 1], l[i]] = [l[i], l[i + 1]]; })}><ArrowDown size={12} /></button>
                    <button className="ikon-dugme" title="Cevabı sil" data-testid={`diyalog-cevap-${i}-sil`} onClick={() => dYaz(x => { x.secenekler!.splice(i, 1); })}><Trash2 size={12} /></button>
                  </div>
                  <div className="kart-icerik">
                    <label>Sonra</label>
                    <div style={{ display: "flex", gap: 6 }}>
                      <div style={{ flex: 1 }}><SecimAlani deger={s.sonraki ?? ""} secenekler={hedefler} testId={`diyalog-cevap-${i}-sonraki`} degisti={v => sYaz(i, x => { x.sonraki = v || ""; })} /></div>
                      {s.sonraki && s.sonraki in dg
                        ? <button className="dugme hayalet" title="O düğüme git" data-testid={`diyalog-cevap-${i}-git`} onClick={() => setSecili(s.sonraki!)}><CornerDownRight size={13} /> Git</button>
                        : <button className="dugme hayalet" title="Yeni bir düğüm aç ve bu cevabı ona bağla" data-testid={`diyalog-cevap-${i}-yeni`}
                          onClick={() => { let a = ""; yaz(d => { a = dugumEkle(d, secili, i); }); setSecili(a); }}><Plus size={13} /> Yeni düğüm</button>}
                    </div>
                    <label title="Bu cevap seçilince ölçeklere eklenen puanlar">Puanlar</label>
                    <PuanDuzenleyici puanlar={s.puanlar || {}} olcekler={olcekler} testId={`diyalog-cevap-${i}-puan`} degisti={p => sYaz(i, x => { x.puanlar = p; })} />
                    <label title="Tutmazsa bu cevap görünmez">Koşul</label>
                    <div className="puan-satiri diyalog-kosul-satiri">
                      <SecimAlani deger={k?.tur || ""} varsayilan="— koşulsuz —" secenekler={KOSUL_TURLERI} testId={`diyalog-cevap-${i}-kosul`}
                        degisti={t => sYaz(i, x => { if (!t) delete x.kosul; else x.kosul = kosulYap(t, k?.deger || (t === "esya" ? esyalar[0] || "" : gorevler[0] || ""), k?.adet); })} />
                      {k && <YaziAlani deger={k.deger} liste={k.tur === "esya" ? esyalar : gorevler} ipucu={k.tur === "esya" ? "eşya" : "görev"}
                        degisti={v => sYaz(i, x => { x.kosul = kosulYap(k.tur, v, k.adet); })} />}
                      {k?.tur === "esya" && <div style={{ width: 90 }}><SayiAlani alan={{ tur: "sayi", ad: "", birim: "adet", min: 1, adim: 1 }} deger={k.adet} ipucu="1"
                        degisti={v => sYaz(i, x => { x.kosul = kosulYap("esya", k.deger, v ?? 1); })} /></div>}
                    </div>
                    {SECENEK_EKLERI.filter(([a]) => a in s).map(([a, ad, tur, aciklama]) => <EkAlan key={a} a={a} ad={ad} tur={tur} aciklama={aciklama} deger={s[a]}
                      liste={a === "gorev_baslat" ? gorevler : a.startsWith("esya") ? esyalar : undefined}
                      degisti={v => sYaz(i, x => { x[a] = v; }, a)} sil={() => sYaz(i, x => { delete x[a]; })} testId={`diyalog-cevap-${i}-${a}`} />)}
                    <label />
                    <div style={{ maxWidth: 260 }}>
                      <SecimAlani deger="" varsayilan="+ ek alan" testId={`diyalog-cevap-${i}-ek`}
                        secenekler={SECENEK_EKLERI.filter(([a]) => !(a in s)).map(([a, ad, , ac]) => [a, `${ad} — ${ac}`])}
                        degisti={a => { if (!a) return; const t = SECENEK_EKLERI.find(e => e[0] === a)![2]; sYaz(i, x => { x[a] = t === "sayi" ? 1 : t === "mantik" ? true : ""; }); }} />
                    </div>
                  </div>
                </div>;
              })}
              <button className="dugme hayalet" data-testid="diyalog-cevap-ekle" onClick={() => dYaz(x => { (x.secenekler ||= []).push({ metin: "", puanlar: {}, sonraki: "" }); })}>
                <Plus size={13} /> Cevap ekle</button>
            </div>
          </div>
        ) : <div className="bos-durum">Soldan bir düğüm seç ya da ekle.</div>}
      </div>
    </div>
  );
}

function EkAlan({ a, ad, tur, aciklama, deger, liste, degisti, sil, testId }: {
  a: string; ad: string; tur: "yazi" | "sayi" | "mantik"; aciklama: string; deger: unknown; liste?: string[];
  degisti: (v: unknown) => void; sil: () => void; testId: string;
}) {
  return <>
    <label title={aciklama}>{ad}</label>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <div style={{ flex: 1 }}>
        {tur === "sayi" ? <SayiAlani alan={{ tur: "sayi", ad: "", adim: 1 }} deger={deger} testId={testId} ipucu="0" degisti={v => degisti(v ?? 0)} />
          : tur === "mantik" ? <Anahtar alan={{ tur: "anahtar", ad: "", mantik: true, acik: "Evet", kapali: "Hayır" }} deger={deger} testId={testId} degisti={v => degisti(!!v)} />
          : <YaziAlani deger={deger} liste={liste} testId={testId}
            uyari={liste && liste.length && typeof deger === "string" && deger && !liste.includes(deger) ? `"${deger}" bilinmiyor` : undefined}
            degisti={degisti} />}
      </div>
      <button className="ikon-dugme" title={`${ad} alanını kaldır`} data-testid={testId + "-sil"} onClick={sil}><Trash2 size={12} /></button>
    </div>
  </>;
}

// ================================================================== ağaç (kutu-ok) görünümü
const KUTU_G = 210, KUTU_Y = 70, ARA_X = 90, ARA_Y = 26, KENAR = 16;

/** Konuşmanın şekli: her düğüm bir kutu, her cevap bir ok. Soldan sağa başlangıçtan uzaklaştıkça; hiçbir yerden gelinmeyenler en sağda.
 *  Kutuya tıklayınca altta düzenlenir; seçili düğümün okları vurgulanır. Geri dönen (döngü yapan) oklar kavisli çizilir. */
function DiyalogAgaci({ veri, secili, sec, uyarili, ekle }: { veri: any; secili: string; sec: (a: string) => void; uyarili: Set<string>; ekle: () => void }) {
  const dg = dugumleriAl(veri);
  const { yer, sutunSayisi, enCokSatir } = agacYerlesimi(veri);
  const xy = (a: string) => ({ x: KENAR + yer[a].sutun * (KUTU_G + ARA_X), y: KENAR + yer[a].satir * (KUTU_Y + ARA_Y) });
  const W = KENAR * 2 + Math.max(1, sutunSayisi) * (KUTU_G + ARA_X) - ARA_X, H = KENAR * 2 + Math.max(1, enCokSatir) * (KUTU_Y + ARA_Y) - ARA_Y + 30;
  const oklar: { k: string; d: string; vurgu: boolean; no: number; lx: number; ly: number }[] = [];
  for (const [a, n] of Object.entries(dg)) (n.secenekler || []).forEach((s, i) => {
    if (!s.sonraki || !(s.sonraki in dg)) return;
    const p = xy(a), q = xy(s.sonraki);
    const say = (n.secenekler || []).length, oy = p.y + KUTU_Y * ((i + 1) / (say + 1));
    let d: string, lx: number, ly: number;
    if (yer[s.sonraki].sutun > yer[a].sutun) {
      const x1 = p.x + KUTU_G, x2 = q.x, y2 = q.y + KUTU_Y / 2;
      d = `M${x1},${oy} C${x1 + ARA_X / 2},${oy} ${x2 - ARA_X / 2},${y2} ${x2 - 6},${y2}`; lx = x1 + 8; ly = oy - 4;
    } else {
      // aynı ya da geri sütuna giden ok: kutuların altından kavis
      const x1 = p.x + KUTU_G / 2 + (i - say / 2) * 10, y1 = p.y + KUTU_Y, x2 = q.x + KUTU_G / 2, y2 = q.y + KUTU_Y;
      const alt = Math.max(y1, y2) + ARA_Y * 0.9 + 6;
      d = `M${x1},${y1} C${x1},${alt} ${x2},${alt} ${x2},${y2 + 6}`; lx = x1 + 3; ly = y1 + 12;
    }
    oklar.push({ k: `${a}:${i}`, d, vurgu: a === secili || s.sonraki === secili, no: i + 1, lx, ly });
  });
  return (
    <div className="diyalog-agac-kap" data-testid="diyalog-agac">
      <svg width={W} height={H} className="diyalog-agac">
        <defs><marker id="dy-ok" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" /></marker></defs>
        {oklar.filter(o => !o.vurgu).map(o => <path key={o.k} d={o.d} className="dy-ok" markerEnd="url(#dy-ok)" />)}
        {oklar.filter(o => o.vurgu).map(o => <path key={o.k} d={o.d} className="dy-ok vurgu" markerEnd="url(#dy-ok)" />)}
        {oklar.filter(o => o.vurgu).map(o => <text key={o.k + "n"} x={o.lx} y={o.ly} className="dy-ok-no">{o.no}</text>)}
        {Object.entries(dg).map(([a, n]) => {
          const { x, y } = xy(a), ss = n.secenekler || [];
          const biter = ss.filter(s => !s.sonraki).length;
          return <g key={a} transform={`translate(${x} ${y})`} data-testid={"diyalog-kutu-" + a} onClick={() => sec(a)} className="dy-kutu-g">
            <rect width={KUTU_G} height={KUTU_Y} rx={7} className={"dy-kutu" + (a === secili ? " dy-secili" : "") + (uyarili.has(a) ? " dy-uyarili" : "") + (a === veri.baslangic ? " dy-baslangic" : "")} />
            <text x={10} y={19} className="dy-ad">{a}{a === veri.baslangic ? "  ▶ başlangıç" : ""}</text>
            <text x={10} y={38} className="dy-soz">{kisalt(String(n.metin ?? ""), 30) || "(söz yok)"}</text>
            <text x={10} y={58} className="dy-alt">{ss.length} cevap{biter ? ` · ${biter} biter` : ""}</text>
          </g>;
        })}
      </svg>
      <button className="dugme hayalet" style={{ marginTop: 6 }} data-testid="diyalog-agac-ekle" onClick={ekle}><Plus size={13} /> Düğüm ekle</button>
    </div>
  );
}
