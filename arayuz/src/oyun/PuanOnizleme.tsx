// Genel (ölçekler) — oyun.json: iki sekme — "Puan önizleme" (bütün seçimlerin ölçeklere verdiği puanlar tek tabloda) ve "Bütün alanlar".
// Puanlar konuşma cevaplarında, karakter oluşturma sorularında ve görünüm seçeneklerinde, haritadaki kapı/eşya/sandık seçimlerinde durur;
// burada yalnız toplanıp gösterilir (düzenlemek için satıra tıkla: o dosya açılır). Yardımcılar puan.ts. Ölçekler ve puanlar Harun'undur.
import { useMemo, useState } from "react";
import { BarChart3, Search } from "lucide-react";
import { useOyun } from "./durum";
import { GenelSayfa } from "./GenelForm";
import { SecimAlani } from "./girisler";
import { kaynakTuru, olcekOzetleri, puanKaynaklari, puanUyarilari, type Olcek } from "./puan";

let sonSekme: "puan" | "form" = "puan";

export function OlceklerSayfasi({ dosya }: { dosya: string }) {
  const [sekme, setSekme] = useState(sonSekme);
  const sec = (s: typeof sekme) => { sonSekme = s; setSekme(s); };
  return (
    <div>
      <div className="sekmeler" style={{ margin: "0 0 4px" }}>
        <button className={"sekme" + (sekme === "puan" ? " aktif" : "")} data-testid="olcek-sekme-puan" onClick={() => sec("puan")}>Puan önizleme</button>
        <button className={"sekme" + (sekme === "form" ? " aktif" : "")} data-testid="olcek-sekme-form" onClick={() => sec("form")}>Bütün alanlar</button>
      </div>
      {sekme === "puan" ? <PuanOnizleme /> : <GenelSayfa key={dosya} dosya={dosya} />}
    </div>
  );
}

const TURLER: [string, string][] = [["konusma", "Konuşmalar"], ["karakter", "Karakter oluşturma ve bedenler"], ["harita", "Haritalar (kapılar, eşyalar, sandıklar)"], ["diger", "Diğer"]];
const dosyaKisa = (d: string) => d.replace(/^diyaloglar\//, "konuşma: ").replace(/^haritalar\//, "harita: ").replace(/\.json$/, "");
const sayi = (v: number) => (v > 0 ? "+" : "") + String(Math.round(v * 100) / 100).replace(".", ",");

function PuanOnizleme() {
  const tum = useOyun(o => o.veri);
  const olcekler: Olcek[] = tum["oyun.json"]?.olcekler || [];
  const kaynaklar = useMemo(() => puanKaynaklari(tum), [tum]);
  const ozet = olcekOzetleri(kaynaklar, olcekler);
  const uyarilar = puanUyarilari(ozet);
  const [tur, setTur] = useState("");
  const [olcek, setOlcek] = useState("");
  const [arama, setArama] = useState("");
  const [bosGoster, setBosGoster] = useState(false);
  const a = arama.trim().toLocaleLowerCase("tr");
  const satirlar = kaynaklar.filter(k => (bosGoster || Object.keys(k.puanlar).length > 0)
    && (!tur || kaynakTuru(k.dosya) === tur) && (!olcek || olcek in k.puanlar)
    && (!a || (k.baslik + " " + k.dosya).toLocaleLowerCase("tr").includes(a)));
  const bos = kaynaklar.filter(k => !Object.keys(k.puanlar).length).length;
  const toplam = (id: string) => satirlar.reduce((t, k) => t + (k.puanlar[id] || 0), 0);
  return (
    <div className="icerik-sayfa" data-testid="puan-onizleme">
      <p className="sayfa-aciklama">Oyundaki bütün seçimlerin (konuşma cevapları, karakter oluşturma soruları ve görünüm seçenekleri, haritadaki kapılar, eşyalar,
        sandıklar) hangi <b>ölçeğe</b> ne kadar puan verdiği. Puanları düzenlemek için satıra tıkla: o dosya açılır. Ölçeklerin kendisi (ad, açıklama)
        <b> Bütün alanlar</b>'da. {kaynaklar.length} seçimin {kaynaklar.length - bos}'i puan veriyor{bos ? `, ${bos}'i puansız` : ""}.</p>
      {uyarilar.length > 0 && <div className="uyari-kutusu" data-testid="puan-uyarilari"><b>Dikkat ({uyarilar.length})</b>{uyarilar.map((u, i) => <div key={i}>{u}</div>)}</div>}
      <div className="puan-ozet" data-testid="puan-ozet">
        {ozet.map(z => (
          <button key={z.id} className={"puan-ozet-kart" + (olcek === z.id ? " secili" : "") + (!z.tanimli ? " tanimsiz" : "")} data-testid={"puan-olcek-" + z.id}
            title="Yalnız bu ölçeğe puan veren seçimleri göster" onClick={() => setOlcek(olcek === z.id ? "" : z.id)}>
            <b><BarChart3 size={13} /> {z.ad}</b>
            <span className="soluk">{z.id}{!z.tanimli ? " · tanımsız" : ""}</span>
            <span>{z.kaynak} seçim · <span className="arti">{sayi(z.arti)}</span>{z.eksi ? <> / <span className="eksi">{sayi(z.eksi)}</span></> : null}</span>
          </button>
        ))}
      </div>
      <div className="genel-arac" style={{ flexWrap: "wrap" }}>
        <div style={{ width: 260 }}><SecimAlani deger={tur} varsayilan="Bütün dosyalar" secenekler={TURLER} testId="puan-tur" degisti={v => setTur(v || "")} /></div>
        <div className="sayi-giris" style={{ flex: 1, maxWidth: 320 }}><Search size={13} style={{ margin: "0 6px" }} />
          <input value={arama} placeholder="Ara (cevap, soru, dosya…)" onChange={e => setArama(e.target.value)} data-testid="puan-arama" /></div>
        <label className="anahtar-kap"><input type="checkbox" checked={bosGoster} onChange={e => setBosGoster(e.target.checked)} data-testid="puan-bos" /> Puansız seçimleri de göster</label>
      </div>
      <div className="puan-tablo-kap">
        <table className="puan-tablo" data-testid="puan-tablo">
          <thead><tr><th>Dosya</th><th>Seçim</th>{ozet.map(z => <th key={z.id} title={z.id} className="sayi">{z.ad}</th>)}</tr></thead>
          <tbody>
            {satirlar.map((k, i) => (
              <tr key={i} className="tiklanir" onClick={() => useOyun.getState().dosyaAc(k.dosya)} title={k.yol}>
                <td className="soluk">{dosyaKisa(k.dosya)}</td><td>{k.baslik}</td>
                {ozet.map(z => { const v = k.puanlar[z.id]; return <td key={z.id} className={"sayi" + (v > 0 ? " arti" : v < 0 ? " eksi" : "")}>{v ? sayi(v) : ""}</td>; })}
              </tr>
            ))}
            {!satirlar.length && <tr><td colSpan={2 + ozet.length} className="soluk">Bu süzgeçle hiçbir seçim yok.</td></tr>}
          </tbody>
          {satirlar.length > 0 && <tfoot><tr><td /><td><b>Toplam ({satirlar.length} seçim)</b></td>
            {ozet.map(z => { const t = toplam(z.id); return <td key={z.id} className={"sayi" + (t > 0 ? " arti" : t < 0 ? " eksi" : "")}><b>{t ? sayi(t) : ""}</b></td>; })}</tr></tfoot>}
        </table>
      </div>
    </div>
  );
}
