// Strateji → 3B harita (strateji/harita3d.json): iki sekme — "Kale krokisi" (başkent kalelerinin parçaları, kuşbakışı) ve "Bütün alanlar".
// Krokide her parça kuşbakışı izdir: kule ve yüksekliği verilen parçalar daire, tabanı verilenler kare, kapılar dikdörtgen. Parçayı sürükleyince
// konumu (hücre; 0,05 adımla) değişir; tıklayınca altta düzenlenir. Kesik daire kalenin yarıçapıdır: kentin evleri bunun dışında başlar.
// Yardımcılar kale.ts; biçim hikaye_oyun/icerik/BICIM.md "harita3d". Görünüş ayarları Harun'undur.
import { useRef, useState } from "react";
import { Castle, Copy, Plus, Trash2 } from "lucide-react";
import { useOyun } from "./durum";
import { GenelSayfa } from "./GenelForm";
import { SayiAlani, SecimAlani, YaziAlani } from "./girisler";
import {
  HUCRE_CM, kaleAl, kalesizTemalar, kaleUyarilari, kaleYerleri, parcaEkle, parcaIzi, parcalaraCevir, temaAdi, yuvarla, type Kale, type KaleParcasi,
} from "./kale";

export function Harita3dSayfasi({ dosya }: { dosya: string }) {
  const [sekme, setSekme] = useState<"kale" | "form">("kale");
  return (
    <div>
      <div className="sekmeler" style={{ margin: "0 0 4px" }}>
        <button className={"sekme" + (sekme === "kale" ? " aktif" : "")} data-testid="h3-sekme-kale" onClick={() => setSekme("kale")}>Kale krokisi</button>
        <button className={"sekme" + (sekme === "form" ? " aktif" : "")} data-testid="h3-sekme-form" onClick={() => setSekme("form")}>Bütün alanlar</button>
      </div>
      {sekme === "kale" ? <KaleKrokisi dosya={dosya} /> : <GenelSayfa key={dosya} dosya={dosya} />}
    </div>
  );
}

const kapiMi = (p: KaleParcasi) => /kapi/i.test(p.model || "");

function KaleKrokisi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const degistir = useOyun.getState().degistir;
  const [kaleAnahtari, setKaleAnahtari] = useState("varsayilan");
  const [secili, setSecili] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const surukle = useRef<number | null>(null);
  /** Sürüklerken görünen alan sabit kalır (yoksa parça dışarı çıktıkça kroki küçülür, fare kayar). */
  const [sabitUzak, setSabitUzak] = useState<number | null>(null);
  if (!veri) return <div className="uyari-kutusu"><b>Bu dosya okunamadı (JSON bozuk olabilir).</b></div>;
  const yerler = kaleYerleri(veri);
  const yer = yerler.find(y => y.anahtar === kaleAnahtari) || yerler[0];
  const uyarilar = kaleUyarilari(veri);
  if (!yer) return <div className="icerik-sayfa"><p className="sayfa-aciklama">Bu dosyada kale yok (yerlesim.kale ya da temalar.&lt;tema&gt;.kale).</p></div>;
  const kale = kaleAl(veri, yer.yol)!;
  const parcalar = Array.isArray(kale.parcalar) ? kale.parcalar : [];
  const p = secili !== null ? parcalar[secili] : undefined;
  const yaz = (fn: (k: Kale) => void, anahtar?: string) => degistir(dosya, d => { const k = kaleAl(d, yer.yol); if (k) fn(k); }, anahtar && `kale:${yer.anahtar}:${anahtar}`);
  const pYaz = (fn: (x: KaleParcasi) => void, anahtar?: string) => yaz(k => { const x = k.parcalar?.[secili!]; if (x) fn(x); }, anahtar && `${secili}:${anahtar}`);

  // görünen alan (hücre): yarıçap ve parçaların en uzak ucu, en az ±1,6
  const r = typeof kale.yaricap_cm === "number" ? kale.yaricap_cm / HUCRE_CM : 0;
  const hesapUzak = Math.max(1.6, r + 0.3, ...parcalar.map(x => Array.isArray(x.konum) ? Math.max(Math.abs(x.konum[0]), Math.abs(x.konum[1])) + parcaIzi(x) / 2 + 0.3 : 0));
  const uzak = sabitUzak ?? hesapUzak;
  const birak = () => { surukle.current = null; setSabitUzak(null); };
  const noktaAl = (e: React.PointerEvent): [number, number] => {
    const s = svg.current!, m = s.getScreenCTM()!.inverse();
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return [q.x, q.y];
  };
  const izgara: number[] = [];
  for (let v = -Math.floor(uzak * 2) / 2; v <= uzak; v += 0.5) izgara.push(v);

  return (
    <div className="icerik-sayfa" data-testid="kale-krokisi">
      <p className="sayfa-aciklama">Başkentlerdeki kalenin parçaları, kuşbakışı. Bir kare = yarım hücre (100 cm); aşağısı <b>güney</b>, oyunda kameraya bakan yön.
        Parçayı sürükleyerek yerini değiştir, tıklayıp altta düzenle. Kesik daire kalenin yarıçapı: kentin evleri bunun dışında başlar.
        Her kültür temasının (orman, dağ, bozkır…) kendi kalesi olabilir; olmayan tema varsayılan kaleyi kullanır.</p>
      <div className="alt-sekmeler" data-testid="kale-secimi">
        {yerler.map(y => <button key={y.anahtar} className={"alt-sekme" + (y.anahtar === yer.anahtar ? " aktif" : "")} data-testid={"kale-sec-" + y.anahtar}
          onClick={() => { setKaleAnahtari(y.anahtar); setSecili(null); }}><Castle size={13} />{y.ad}</button>)}
        {kalesizTemalar(veri).length > 0 && <div style={{ width: 210 }}>
          <SecimAlani deger="" varsayilan="+ tema için kale" testId="kale-tema-ekle"
            secenekler={kalesizTemalar(veri).map(t => [t, `${temaAdi(t)} (varsayılan kalenin kopyası)`])}
            degisti={t => {
              if (!t) return;
              degistir(dosya, d => { const kaynak = kaleAl(d, ["yerlesim", "kale"]) || kaleAl(d, kaleYerleri(d)[0]?.yol || []) || { yaw: 0, parcalar: [] }; d.temalar[t].kale = structuredClone(kaynak); });
              setKaleAnahtari(t); setSecili(null);
            }} />
        </div>}
      </div>

      <div className="kale-duzen">
        <div className="kale-kroki-kap">
          <svg ref={svg} className="kale-kroki" data-testid="kale-svg" viewBox={`${-uzak} ${-uzak} ${uzak * 2} ${uzak * 2}`}
            onPointerMove={e => {
              if (surukle.current === null) return;
              const [x, y] = noktaAl(e), i = surukle.current;
              yaz(k => { const q = k.parcalar?.[i]; if (q) q.konum = [yuvarla(x), yuvarla(y)]; }, `surukle:${i}`);
            }}
            onPointerUp={birak} onPointerLeave={birak}
            onPointerDown={e => { if (e.target === svg.current) setSecili(null); }}>
            {izgara.map(v => <g key={v}>
              <line x1={v} y1={-uzak} x2={v} y2={uzak} className={v === 0 ? "eksen" : "izgara"} />
              <line x1={-uzak} y1={v} x2={uzak} y2={v} className={v === 0 ? "eksen" : "izgara"} />
            </g>)}
            {r > 0 && <circle cx={0} cy={0} r={r} className="kale-yaricap" />}
            <text x={0} y={uzak - 0.08} className="kale-yon">Güney (kamera)</text>
            <text x={0} y={-uzak + 0.16} className="kale-yon">Kuzey</text>
            {parcalar.map((x, i) => {
              if (!Array.isArray(x.konum)) return null;
              const iz = parcaIzi(x), [cx, cy] = x.konum, aci = (x.yaw || 0);
              const sinif = "kale-parca" + (i === secili ? " secili" : "") + (uyarilar.some(u => u.kale === yer.anahtar && u.parca === i) ? " uyarili" : "");
              const ortak = {
                className: sinif, "data-testid": "kale-parca-" + i,
                onPointerDown: (e: React.PointerEvent) => { e.stopPropagation(); setSecili(i); surukle.current = i; setSabitUzak(uzak); (e.target as Element).setPointerCapture?.(e.pointerId); },
              };
              return <g key={i} transform={`translate(${cx} ${cy}) rotate(${aci})`}>
                {kapiMi(x) ? <rect x={-iz * 0.18} y={-iz / 2} width={iz * 0.36} height={iz} {...ortak} />
                  : x.olcu === "taban" ? <rect x={-iz / 2} y={-iz / 2} width={iz} height={iz} {...ortak} />
                  : <circle r={iz / 2} {...ortak} />}
                <text className="kale-no" y={0.04} transform={`rotate(${-aci})`}>{i + 1}</text>
              </g>;
            })}
          </svg>
        </div>

        <div className="kale-yan">
          <div className="liste-karti">
            <div className="liste-karti-baslik"><Castle size={15} /><b>{yer.ad}</b><span className="soluk">{yer.yol.join(".")}</span></div>
            <div className="kart-icerik">
              <label title="Kalenin bütün olarak dönüşü (derece). −1: her başkentte rastgele.">Dönüş (yaw)</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", birim: "°", min: -1, max: 359, adim: 15 }} deger={kale.yaw} testId="kale-yaw" ipucu="0"
                degisti={v => yaz(k => { if (v === undefined) delete k.yaw; else k.yaw = v; }, "yaw")} />
              <label title="Kentin evleri kale merkezinden bu kadar uzakta başlar">Yarıçap</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", birim: "cm", min: 0, adim: 5 }} deger={kale.yaricap_cm} testId="kale-yaricap"
                degisti={v => yaz(k => { if (v === undefined) delete k.yaricap_cm; else k.yaricap_cm = v; }, "yaricap")} />
              <label title="Ülke bayrağının yerden yüksekliği">Bayrak yüksekliği</label>
              <SayiAlani alan={{ tur: "sayi", ad: "", birim: "cm", min: 0, adim: 5 }} deger={kale.bayrak_yukseklik_cm} testId="kale-bayrak"
                degisti={v => yaz(k => { if (v === undefined) delete k.bayrak_yukseklik_cm; else k.bayrak_yukseklik_cm = v; }, "bayrak")} />
            </div>
            <div style={{ display: "flex", gap: 6, padding: "0 12px 12px", flexWrap: "wrap" }}>
              {!Array.isArray(kale.parcalar) && kale.model
                ? <button className="dugme" data-testid="kale-parcalara-cevir" onClick={() => yaz(k => parcalaraCevir(k))}>Parçalara çevir</button>
                : <button className="dugme hayalet" data-testid="kale-parca-ekle" onClick={() => { let i = -1; yaz(k => { i = parcaEkle(k, secili ?? undefined); }); setSecili(i); }}>
                  <Plus size={13} /> Parça ekle</button>}
              <span className="soluk" style={{ alignSelf: "center", fontSize: 12 }}>{parcalar.length} parça</span>
            </div>
          </div>

          {p && (
            <div className="liste-karti" style={{ marginTop: 10 }} data-testid="kale-parca-karti">
              <div className="liste-karti-baslik"><b>{secili! + 1}. parça</b><span className="soluk">{kapiMi(p) ? "kapı" : p.olcu === "taban" ? "taban ölçülü" : "yükseklik ölçülü"}</span>
                <span style={{ marginLeft: "auto" }} />
                <button className="ikon-dugme" title="Çoğalt (yanına kopya)" data-testid="kale-parca-cogalt" onClick={() => { let i = -1; yaz(k => { i = parcaEkle(k, secili!); }); setSecili(i); }}><Copy size={13} /></button>
                <button className="ikon-dugme" title="Parçayı sil" data-testid="kale-parca-sil" onClick={() => { yaz(k => { k.parcalar!.splice(secili!, 1); }); setSecili(null); }}><Trash2 size={14} /></button>
              </div>
              <div className="kart-icerik">
                <label>Model</label>
                <YaziAlani deger={p.model} ipucu="/Game/..." testId="kale-model" uyari={p.model && !p.model.startsWith("/Game/") ? "Unreal yolu /Game/ ile başlamalı" : undefined}
                  degisti={v => pYaz(x => { x.model = v; })} />
                <label title="Boy neyin ölçüsü: taban (genişlik) ya da yükseklik">Ölçü</label>
                <SecimAlani deger={p.olcu || "yukseklik"} secenekler={[["yukseklik", "Yükseklik"], ["taban", "Taban"]]} testId="kale-olcu"
                  degisti={v => v && pDegistirOlcu(v)} />
                <label>Boy</label>
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "cm", min: 1, adim: 5 }} deger={p.boy_cm} testId="kale-boy"
                  degisti={v => v !== undefined && pYaz(x => { x.boy_cm = v; }, "boy")} />
                <label title="Doğu (+) / batı (−), hücre">Konum: doğu–batı</label>
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "hücre", adim: 0.05 }} deger={p.konum?.[0]} testId="kale-x" ipucu="0"
                  degisti={v => pYaz(x => { x.konum = [v ?? 0, x.konum?.[1] ?? 0]; }, "x")} />
                <label title="Güney (+) / kuzey (−), hücre">Konum: güney–kuzey</label>
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "hücre", adim: 0.05 }} deger={p.konum?.[1]} testId="kale-y" ipucu="0"
                  degisti={v => pYaz(x => { x.konum = [x.konum?.[0] ?? 0, v ?? 0]; }, "y")} />
                <label title="Parçanın kendi dönüşü (derece). Kapı 0'da kuzey–güney uzanır (doğu ya da batı duvarı), 90'da doğu–batı (güney ya da kuzey duvarı).">Dönüş</label>
                <SayiAlani alan={{ tur: "sayi", ad: "", birim: "°", adim: 15 }} deger={p.yaw} testId="kale-parca-yaw" ipucu="0"
                  degisti={v => pYaz(x => { if (v === undefined || v === 0) delete x.yaw; else x.yaw = v; }, "yaw")} />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* uyarılar krokinin altında: sürüklerken çıkıp kaybolunca kroki yerinden oynamasın */}
      {uyarilar.length > 0 && (
        <div className="uyari-kutusu" style={{ marginTop: 12 }} data-testid="kale-uyarilari">
          <b>Dikkat ({uyarilar.length})</b>
          {uyarilar.slice(0, 10).map((u, i) => <div key={i} className="tiklanir" onClick={() => { setKaleAnahtari(u.kale); setSecili(u.parca ?? null); }}>{u.metin}</div>)}
        </div>
      )}
    </div>
  );

  function pDegistirOlcu(v: string) { pYaz(x => { x.olcu = v; }); }
}
