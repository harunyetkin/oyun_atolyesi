// Oyun içeriği düzenleyicisi: Harun'un 3D oyununun (hikaye_oyun) icerik/*.json dosyalarını
// kod yazmadan düzenleme ekranı. Şimdilik: karakterler.json (oyuncu ayarları ve kişilerin bedenleri)
// ve haritalar (kişiler ve kalabalık, yerdeki eşyalar, sandıklar, görevler, mekânlar, Unreal ayarları, yol, ışık). Diğer dosyalar salt okunur gösterilir.
// Giriş kutuları girisler.tsx'te, kroki Kroki.tsx'te, kişiler sayfası Kisiler.tsx'tedir.
import { useEffect, useRef, useState, type ReactNode, lazy, Suspense } from "react";
import {
  Undo2, Redo2, Save, FolderOpen, Home, Users, Map as HaritaIkon, MessageSquare, FileJson, Settings2, UserRound, Package,
  Plus, Trash2, Copy, Box, Flag, DoorOpen, AlertTriangle, RotateCcw, Hand, Palette,
} from "lucide-react";
import { useDurum } from "../depo/durum";
import { useOyun } from "./durum";
import { HARITA_GRUPLARI, KISI_NITELIK_GRUBU, OYUNCU_GRUPLARI, tanimliYollar, type Alan, type Grup } from "./sema";
import {
  anahtarDegistir, benzersizKimlik, dosyaTuru, esyaCogalt, esyaEkle, esyaUyarilari, haritaKisileri, kimlikGecerli, kisiUyarilari,
  gorevHedefiniYenile, yolOku, yolYaz, type Esya, type Uyari,
} from "./icerik";
import { Kart, RenkGiris } from "../editor/Ortak";
import { AlanGirisi, AlanSatiri, KimlikGiris, PuanDuzenleyici, SayiAlani, Uyarilar, VektorAlani, YaziAlani } from "./girisler";
import { Kroki } from "./Kroki";
import { GrupKarti } from "./GrupKarti";
import { ArayuzSayfasi } from "./Arayuz";
import { YankiSayfasi } from "./Yanki";
import { GenelSayfa } from "./GenelForm";
import { OlaylarSayfasi } from "./Olaylar";
import { OLAY_DOSYASI } from "./olaylar";
import { SenaryoSayfasi } from "./Senaryo";
import { KurallarSayfasi } from "./Yenilikler";
import { KURALLAR_DOSYASI } from "./yenilikler";
import { HalkSayfasi } from "./Halk";
import { DiyalogSayfasi } from "./Diyalog";
import { KarakterOlusturmaSayfasi } from "./KarakterOlusturma";
import { OlceklerSayfasi } from "./PuanOnizleme";
import { MODELLER_SAYFASI } from "./model3b";
// 3B önizleme (three.js) büyük: yalnız açılınca yüklenir
const ModelOnizlemeSayfasi = lazy(() => import("./ModelOnizleme").then(m => ({ default: m.ModelOnizlemeSayfasi })));
import { HALK_DOSYASI } from "./halk";
import { Harita3dSayfasi } from "./Kale";
import { HARITA3D_DOSYASI } from "./kale";
import { senaryoMu } from "./senaryo";
import { yankiAc } from "./ac";
import { KisilerListesi as HaritaKisileri } from "./Kisiler";
import { GorevlerListesi, SandiklarListesi } from "./SandiklarGorevler";
import { MekanlarListesi } from "./Mekanlar";
import { MenuCubugu } from "../editor/Cerceve";
import { komut, kullanilabilir } from "../editor/komutlar";




function SayfaSekmeleri<T extends string>({ sekmeler, aktif, sec }: { sekmeler: { id: T; ad: string; ikon: ReactNode; sayi?: number }[]; aktif: T; sec: (t: T) => void }) {
  return (
    <div className="sekmeler" style={{ position: "sticky", top: 0, zIndex: 2 }}>
      {sekmeler.map(s => <button key={s.id} className={"sekme" + (s.id === aktif ? " aktif" : "")} onClick={() => sec(s.id)} data-testid={"oyun-sekme-" + s.id}>
        {s.ikon}{s.ad}{s.sayi !== undefined && <span className="rozet">{s.sayi}</span>}</button>)}
    </div>
  );
}

// ================================================================== karakterler.json
function KarakterlerSayfasi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const tum = useOyun(o => o.veri);
  const [sekme, setSekme] = useState<"oyuncu" | "kisiler">("oyuncu");
  const npcler = haritaKisileri(tum);
  const kisiler: Record<string, any> = veri?.kisiler || {};
  const uyarilar = kisiUyarilari(veri, npcler.map(n => n.id));
  const tanimli = tanimliYollar(OYUNCU_GRUPLARI);
  return (
    <>
      <SayfaSekmeleri aktif={sekme} sec={setSekme} sekmeler={[
        { id: "oyuncu", ad: "Oyuncu", ikon: <UserRound size={14} /> },
        { id: "kisiler", ad: "Kişiler (beden ve can)", ikon: <Users size={14} />, sayi: Object.keys(kisiler).length }]} />
      <div className="icerik-sayfa">
        {sekme === "oyuncu" ? <>
          <p className="sayfa-aciklama">Oyuncunun Unreal'deki bedeni, hareketleri ve “his” ayarları. Bir kutuyu boş bırakırsan oyun kendi varsayılanını kullanır.
            Değişiklikler derleme gerektirmez: kaydet, oyunu yeniden başlat.</p>
          <div className="kartlar">
            {OYUNCU_GRUPLARI.map(g => <GrupKarti key={g.baslik} grup={g} dosya={dosya} onEk="oyuncu" kok={veri?.oyuncu || {}} tanimli={tanimli} />)}
          </div>
        </> : <KisilerListesi dosya={dosya} kok={veri} kisiler={kisiler} npcler={npcler} uyarilar={uyarilar} />}
      </div>
    </>
  );
}

function KisilerListesi({ dosya, kok, kisiler, npcler, uyarilar }: { dosya: string; kok: any; kisiler: Record<string, any>; npcler: { id: string; ad: string; harita: string }[]; uyarilar: Uyari[] }) {
  const degistir = useOyun.getState().degistir;
  const eksik = npcler.filter(n => !(n.id in kisiler));
  const ekle = (id: string) => degistir(dosya, d => { d.kisiler = { ...(d.kisiler || {}), [id]: { unreal_govde: "" } }; });
  return <>
    <p className="sayfa-aciklama">Haritalardaki her kişinin (npc) Unreal'deki bedeni. Kimlik, haritadaki kişinin kimliğiyle aynı olmalı.
      Bedeni seçilmeyen kişi oyuncunun bedenini kullanır. Üstteki kartta bütün kişilerin ortak can ayarları var.</p>
    <div className="kartlar" style={{ marginBottom: 12 }}>
      <GrupKarti grup={KISI_NITELIK_GRUBU} dosya={dosya} onEk="kisi_nitelikler" kok={kok?.kisi_nitelikler || {}} tanimli={tanimliYollar([KISI_NITELIK_GRUBU])} />
    </div>
    <Uyarilar liste={uyarilar} />
    <div className="kartlar">
      {Object.entries(kisiler).map(([id, k]) => {
        const npc = npcler.find(n => n.id === id);
        return (
          <div className="liste-karti" key={id} data-testid={"kisi-" + id}>
            <div className="liste-karti-baslik">
              <UserRound size={15} /><b>{npc?.ad || id}</b><span className="soluk">{npc ? npc.harita : "haritada yok"}</span>
              <span style={{ marginLeft: "auto" }} />
              <button className="ikon-dugme" title="Kişiyi sil" data-testid={"kisi-sil-" + id}
                onClick={() => degistir(dosya, d => { delete d.kisiler[id]; })}><Trash2 size={14} /></button>
            </div>
            <div className="kart-icerik">
              <label>Kimlik</label>
              <KimlikGiris deger={id} testId={"kisi-kimlik-" + id} dene={yeni => {
                if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
                if (yeni !== id && yeni in kisiler) return "Bu kimlik zaten var";
                if (yeni !== id) degistir(dosya, d => { d.kisiler = anahtarDegistir(d.kisiler, id, yeni); });
                return "";
              }} liste={npcler.map(n => n.id)} />
              <label>Beden (MetaHuman)</label>
              <AlanGirisi alan={{ tur: "unreal", ad: "", ipucu: "/Game/MetaHumans/Ad/BP_Ad" }} deger={k?.unreal_govde} testId={"kisi-govde-" + id}
                degisti={v => degistir(dosya, d => { d.kisiler[id].unreal_govde = v; })} />
              <label>Animasyon Blueprint'i</label>
              <AlanGirisi alan={{ tur: "unreal", ad: "", ipucu: "boş = oyuncununki" }} deger={k?.unreal_anim_sinifi}
                degisti={v => degistir(dosya, d => { if (v) d.kisiler[id].unreal_anim_sinifi = v; else delete d.kisiler[id].unreal_anim_sinifi; })} />
            </div>
          </div>
        );
      })}
    </div>
    <div className="ekle-satiri">
      {eksik.map(n => <button key={n.id} className="dugme" onClick={() => ekle(n.id)} data-testid={"kisi-ekle-" + n.id}><Plus size={14} /> {n.ad} <span className="soluk">({n.harita})</span></button>)}
      <button className="dugme hayalet" data-testid="kisi-ekle-bos"
        onClick={() => ekle(benzersizKimlik("yeni_kisi", Object.keys(kisiler)))}><Plus size={14} /> Boş kişi</button>
    </div>
  </>;
}


// ================================================================== haritalar
function HaritaSayfasi({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const oyun = useOyun(o => o.veri["oyun.json"]);
  const [sekme, setSekme] = useState<"kisiler" | "esyalar" | "sandiklar" | "gorevler" | "mekanlar" | "ayarlar">("kisiler");
  const olcekler: { id: string; ad: string }[] = oyun?.olcekler || [];
  const tanimli = tanimliYollar(HARITA_GRUPLARI);
  return (
    <>
      <SayfaSekmeleri aktif={sekme} sec={t => { setSekme(t); useOyun.getState().sec(null); }} sekmeler={[
        { id: "kisiler", ad: "Kişiler", ikon: <Users size={14} />, sayi: (veri?.npcler || []).length },
        { id: "esyalar", ad: "Eşyalar", ikon: <Package size={14} />, sayi: (veri?.esyalar || []).length },
        { id: "sandiklar", ad: "Sandıklar", ikon: <Box size={14} />, sayi: (veri?.sandiklar || []).length },
        { id: "gorevler", ad: "Görevler", ikon: <Flag size={14} />, sayi: (veri?.gorevler || []).length },
        { id: "mekanlar", ad: "Mekânlar", ikon: <DoorOpen size={14} />, sayi: (veri?.gecisler || []).length + (veri?.ic_mekanlar || []).length + (veri?.mesaleler || []).length },
        { id: "ayarlar", ad: "Harita ayarları", ikon: <Settings2 size={14} /> }]} />
      <div className="icerik-sayfa">
        {sekme === "ayarlar"
          ? <div className="kartlar">{HARITA_GRUPLARI.map(g => <GrupKarti key={g.baslik} grup={g} dosya={dosya} onEk="" kok={veri} tanimli={tanimli} />)}</div>
          : sekme === "kisiler" ? <HaritaKisileri dosya={dosya} harita={veri} />
          : sekme === "sandiklar" ? <SandiklarListesi dosya={dosya} harita={veri} olcekler={olcekler} />
          : sekme === "gorevler" ? <GorevlerListesi dosya={dosya} harita={veri} />
          : sekme === "mekanlar" ? <MekanlarListesi dosya={dosya} harita={veri} />
          : <EsyalarListesi dosya={dosya} harita={veri} olcekler={olcekler} />}
      </div>
    </>
  );
}

function EsyalarListesi({ dosya, harita, olcekler }: { dosya: string; harita: any; olcekler: { id: string; ad: string }[] }) {
  const { degistir, sec } = useOyun.getState();
  const secili = useOyun(o => o.secili);
  const esyalar: Esya[] = harita?.esyalar || [];
  const uyarilar = esyaUyarilari(harita, olcekler.map(o => o.id));
  const kartlar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (secili) kartlar.current?.querySelector(`[data-esya="${CSS.escape(secili)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [secili]);
  const esyaDegistir = (id: string, fn: (e: Esya) => void, anahtar?: string) =>
    degistir(dosya, d => { const e = (d.esyalar || []).find((x: Esya) => x.id === id); if (e) fn(e); }, anahtar);
  return <>
    <p className="sayfa-aciklama">Yerdeki alınabilir eşyalar. Oyuncu yaklaşınca “[F] Al: ad” yazar; alınca mesaj görünür ve puanlar karar olarak kaydedilir.
      Krokide bir eşyayı sürükleyerek yerini değiştirebilirsin.</p>
    <Kroki dosya={dosya} harita={harita} />
    <Uyarilar liste={uyarilar} />
    <div className="kartlar" ref={kartlar}>
      {esyalar.map(e => (
        <div key={e.id} data-esya={e.id} className={"liste-karti" + (secili === e.id ? " secili" : "")} data-testid={"esya-" + e.id} onPointerDown={() => secili !== e.id && sec(e.id)}>
          <div className="liste-karti-baslik">
            <span className="renk-nokta" style={{ background: e.renk }} /><b>{e.ad || e.id}</b><span className="soluk">{e.id}</span>
            <span style={{ marginLeft: "auto" }} />
            <button className="ikon-dugme" title="Çoğalt" onClick={() => { let yeni: string | null = null; degistir(dosya, d => { yeni = esyaCogalt(d, e.id); }); sec(yeni); }}><Copy size={14} /></button>
            <button className="ikon-dugme" title="Sil" data-testid={"esya-sil-" + e.id}
              onClick={() => degistir(dosya, d => { d.esyalar = d.esyalar.filter((x: Esya) => x.id !== e.id); })}><Trash2 size={14} /></button>
          </div>
          <div className="kart-icerik">
            <label>Kimlik</label>
            <KimlikGiris deger={e.id} testId={"esya-kimlik-" + e.id} dene={yeni => {
              if (!kimlikGecerli(yeni)) return "Yalnız küçük harf, rakam ve _";
              if (yeni !== e.id && esyalar.some(x => x.id === yeni)) return "Bu kimlik zaten var";
              degistir(dosya, d => {
                const x = (d.esyalar || []).find((q: Esya) => q.id === e.id); if (x) x.id = yeni;
                gorevHedefiniYenile(d, "esya", e.id, yeni);   // görev adımları da yeni kimliği izler
              });
              if (secili === e.id) sec(yeni);
              return "";
            }} />
            <label>Ad</label>
            <YaziAlani deger={e.ad} degisti={v => esyaDegistir(e.id, x => { x.ad = v; })} testId={"esya-ad-" + e.id} />
            <label title="Metre; X sağ-sol, Y yukarı, Z yol boyunca (ileri = eksi)">Konum</label>
            <VektorAlani alan={{ tur: "vektor", ad: "", birim: "m" }} deger={e.konum} degisti={v => esyaDegistir(e.id, x => { x.konum = v as Esya["konum"]; })} />
            <label>Açı</label>
            <SayiAlani alan={{ tur: "sayi", ad: "", birim: "°" }} deger={e.aci} degisti={v => esyaDegistir(e.id, x => { x.aci = v ?? 0; }, "aci:" + e.id)} />
            <label>Renk</label>
            <RenkGiris deger={e.renk || "#808080"} degisti={v => esyaDegistir(e.id, x => { x.renk = v; }, "renk:" + e.id)} />
            <label>Mesaj</label>
            <YaziAlani deger={e.mesaj} cokSatir ipucu="Alınca ekranda görünen yazı" degisti={v => esyaDegistir(e.id, x => { x.mesaj = v; })} />
            <label title="Çantada eşyanın altında görünen açıklama">Açıklama</label>
            <YaziAlani deger={e.aciklama} cokSatir ipucu="Çantada görünen açıklama (isteğe bağlı)" testId={"esya-aciklama-" + e.id}
              degisti={v => esyaDegistir(e.id, x => { if (v) x.aciklama = v; else delete x.aciklama; })} />
            <label>Puanlar</label>
            <PuanDuzenleyici puanlar={e.puanlar || {}} olcekler={olcekler} testId={"esya-puan-" + e.id}
              degisti={p => esyaDegistir(e.id, x => { x.puanlar = p; }, "puan:" + e.id)} />
            <label title="Eşyanın sağ eldeki duruşu (cm ve derece). İsteğe bağlı.">Elde duruşu</label>
            {e.eldeki_konum || e.eldeki_aci ? <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <VektorAlani alan={{ tur: "vektor", ad: "", birim: "cm" }} deger={e.eldeki_konum} degisti={v => esyaDegistir(e.id, x => { x.eldeki_konum = v as Esya["konum"]; })} />
              <VektorAlani alan={{ tur: "vektor", ad: "", birim: "°", eksenler: ["Pitch", "Yaw", "Roll"] }} deger={e.eldeki_aci} degisti={v => esyaDegistir(e.id, x => { x.eldeki_aci = v as Esya["konum"]; })} />
              <button className="dugme hayalet" style={{ alignSelf: "flex-start" }} onClick={() => esyaDegistir(e.id, x => { delete x.eldeki_konum; delete x.eldeki_aci; })}>
                <RotateCcw size={13} /> Varsayılana dön</button>
            </div> : <button className="dugme hayalet" style={{ justifySelf: "start" }}
              onClick={() => esyaDegistir(e.id, x => { x.eldeki_konum = [0, 0, 0]; x.eldeki_aci = [0, 0, 0]; })}><Hand size={13} /> Elde duruşunu ayarla</button>}
          </div>
        </div>
      ))}
    </div>
    <div className="ekle-satiri">
      <button className="dugme birincil" data-testid="esya-ekle" onClick={() => { let id = ""; degistir(dosya, d => { id = esyaEkle(d); }); sec(id); }}>
        <Plus size={14} /> Eşya ekle</button>
    </div>
  </>;
}


// ================================================================== diğer dosyalar
function HamGorunum({ dosya }: { dosya: string }) {
  const veri = useOyun(o => o.veri[dosya]);
  const tur = dosyaTuru(dosya);
  const asama = tur === "diyalog" ? "Konuşma ağacı düzenleyici" : tur === "karakter_olusturma" ? "Karakter oluşturma düzenleyicisi" : tur === "oyun" ? "Ölçek düzenleyici" : "Düzenleyici";
  return (
    <div className="icerik-sayfa">
      <p className="sayfa-aciklama">{asama} henüz yok <span className="rozet yakinda">Aşama 4</span>. Şimdilik dosyanın içeriği yalnızca okunabilir.</p>
      {veri === undefined ? <div className="uyari-kutusu"><b><AlertTriangle size={14} /> Bu dosya okunamadı (JSON bozuk olabilir).</b></div>
        : <pre className="ham-json" data-testid="ham-json">{JSON.stringify(veri, null, 2)}</pre>}
    </div>
  );
}

// ================================================================== ekran
const dosyaIkonu = (yol: string) => {
  const t = dosyaTuru(yol);
  return t === "karakterler" ? <Users size={14} /> : t === "yanki" ? <Bat /> : t === "arayuz" ? <Palette size={14} /> : t === "harita" ? <HaritaIkon size={14} /> : t === "diyalog" ? <MessageSquare size={14} /> : <FileJson size={14} />;
};
const dosyaAdi = (yol: string, veri: any) => {
  const t = dosyaTuru(yol);
  if (t === "karakterler") return "Karakterler";
  if (t === "oyun") return "Genel (ölçekler)";
  if (t === "karakter_olusturma") return "Karakter oluşturma";
  if (t === "arayuz") return "Arayüz (menü ve ekran)";
  if (t === "yanki") return "Yankı: ayarlar ve bölümler";
  if (yol === "esyalar.json") return "Eşya kataloğu";
  if (yol.startsWith("strateji/haritalar/")) return "Harita: " + yol.split("/")[2];
  if (yol === "strateji/harita3d.json") return "3B harita (kaleler)";
  if (yol.startsWith("strateji/") || yol.startsWith("yerlesim/")) { const a = yol.split("/").pop()!.replace(/\.json$/, "").replace(/_/g, " "); return a.charAt(0).toLocaleUpperCase("tr") + a.slice(1); }
  return veri?.ad || veri?.id || yol.split("/").pop()!.replace(/\.json$/, "");
};

function DosyaListesi() {
  const dosyalar = useOyun(o => o.dosyalar);
  const veri = useOyun(o => o.veri);
  const acik = useOyun(o => o.acik);
  const degisen = new Set(useOyun(o => o.degisenler().join("\n")).split("\n"));  // metin: her çizimde yeni dizi dönmesin
  const gizlenen = useOyun(o => o.gizlenen.length);
  const kip = useOyun(o => o.kip);
  const ozel = (d: string) => ["karakterler", "harita", "diyalog", "yanki", "arayuz"].includes(dosyaTuru(d));
  const gruplar: [string, string[]][] = [
    ["Yankı", dosyalar.filter(d => dosyaTuru(d) === "yanki")],
    ["Karakterler", dosyalar.filter(d => dosyaTuru(d) === "karakterler")],
    ["Haritalar", dosyalar.filter(d => dosyaTuru(d) === "harita")],
    ["Diyaloglar", dosyalar.filter(d => dosyaTuru(d) === "diyalog")],
    ["Genel", dosyalar.filter(d => dosyaTuru(d) === "arayuz")],
    ["Strateji", dosyalar.filter(d => d.startsWith("strateji/"))],
    ["Yerleşim", dosyalar.filter(d => d.startsWith("yerlesim/"))],
    ["Diğer", dosyalar.filter(d => !ozel(d) && !d.startsWith("strateji/") && !d.startsWith("yerlesim/"))],
  ];
  return (
    <div data-testid="oyun-dosyalari">
      {gruplar.filter(([, l]) => l.length).map(([baslik, liste]) => <div key={baslik}>
        <div className="liste-baslik">{baslik}</div>
        {liste.map(d => {
          const duzenlenir = true;
          return (
            <div key={d} className={"satir" + (d === acik ? " secili" : "")} onClick={() => useOyun.getState().dosyaAc(d)} data-testid={"dosya-" + d} title={d}>
              {dosyaIkonu(d)}<span className="ad" style={duzenlenir ? undefined : { color: "var(--yazi3)" }}>{dosyaAdi(d, veri[d])}</span>
              {degisen.has(d) && <span className="nokta" style={{ background: "var(--sari)" }} title="Kaydedilmedi" />}
            </div>
          );
        })}
      </div>)}
      {kip === "oyun" && <div>
        <div className="liste-baslik">Varlıklar</div>
        <div className={"satir" + (acik === MODELLER_SAYFASI ? " secili" : "")} onClick={() => useOyun.getState().dosyaAc(MODELLER_SAYFASI)} data-testid="dosya-modeller"
          title="varliklar/ altındaki 3B modeller (yalnız görüntüleme)"><Box size={14} /><span className="ad">3B modeller</span></div>
      </div>}
      {gizlenen > 0 && <div className="cok-soluk" style={{ fontSize: 11, padding: "8px 10px" }} data-testid="gizlenen-dosyalar"
        title="Harita ızgaraları ve ölçülmüş ekipman verisi: araçlarla üretilir, elle düzenlenmez">{gizlenen} üretilmiş veri dosyası gizlendi</div>}
    </div>
  );
}

function OyunAracCubugu() {
  const geri = useOyun(o => o.geri.length), ileri = useOyun(o => o.ileri.length);
  const degisen = useOyun(o => o.degisenler().length);
  const kip = useOyun(o => o.kip);
  const [cikisOnayi, setCikisOnayi] = useState(false);
  useEffect(() => { if (!cikisOnayi) return; const t = setTimeout(() => setCikisOnayi(false), 4000); return () => clearTimeout(t); }, [cikisOnayi]);
  const dugme = (id: string, ikon: ReactNode, yazi?: string, sinif = "") => {
    const k = komut(id);
    return <button className={yazi ? "dugme " + sinif : "ikon-dugme"} title={k.ad + (k.kisayol ? ` (${k.kisayol})` : "")} disabled={!kullanilabilir(k)}
      onClick={() => k.calistir()} data-testid={"oyun-" + id}>{ikon}{yazi}</button>;
  };
  void geri; void ileri;  // yalnız düğmelerin etkinliği yenilensin diye abone olundu
  return (
    <div className="arac-cubugu">
      {dugme("geri", <Undo2 size={16} />)}
      {dugme("yinele", <Redo2 size={16} />)}
      <span className="ayirici" />
      {dugme("kaydet", <Save size={15} />, degisen ? ` Kaydet (${degisen})` : " Kaydet", degisen ? "birincil" : "")}
      <button className="dugme hayalet" disabled={!degisen} onClick={() => useOyun.getState().degisiklikleriAt()} data-testid="oyun-at">
        <RotateCcw size={14} /> Değişiklikleri at</button>
      <span style={{ marginLeft: "auto" }} />
      {kip === "yanki"
        ? <button className="dugme hayalet" onClick={() => { if (degisen) { useDurum.getState().bildir("Önce değişiklikleri kaydet (Ctrl+S) ya da at.", "hata"); return; } void yankiAc(true); }}>
          <FolderOpen size={15} /> Klasörü değiştir</button>
        : dugme("oyunKlasoru", <FolderOpen size={15} />, " Klasörü değiştir", "hayalet")}
      <button className={"dugme " + (cikisOnayi ? "tehlike" : "hayalet")} data-testid="oyun-cik" onClick={() => {
        if (degisen && !cikisOnayi) { setCikisOnayi(true); return; }
        useDurum.getState().baslangicaDon();
      }}><Home size={15} /> {cikisOnayi ? "Kaydetmeden çık?" : "Başlangıç"}</button>
    </div>
  );
}

export function OyunIcerigiEkrani() {
  const acik = useOyun(o => o.acik);
  const klasor = useOyun(o => o.klasor);
  const degisen = useOyun(o => o.degisenler().length);
  const kaydediliyor = useOyun(o => o.kaydediliyor);
  const solGenislik = useDurum(d => d.duzen.solGenislik);
  const tur = acik ? dosyaTuru(acik) : null;
  return (
    <div className="uygulama" data-testid="oyun-icerigi">
      <MenuCubugu sag={<>
        <span className="soluk">{useOyun.getState().kip === "yanki" ? "Yankı" : "Oyun içeriği"}</span>
        <span className="soluk" style={{ display: "flex", alignItems: "center", gap: 4 }} data-testid="oyun-kayit-durumu">
          <Save size={13} />{kaydediliyor ? "Kaydediliyor…" : degisen ? `${degisen} dosya kaydedilmedi` : "Kaydedildi"}
        </span>
      </>} />
      <OyunAracCubugu />
      <div className="calisma">
        <div className="dock sol" style={{ width: Math.max(220, solGenislik) }}>
          <div className="sekmeler"><span className="sekme aktif"><FileJson size={14} />İçerik dosyaları</span></div>
          <div className="dock-icerik"><DosyaListesi /></div>
        </div>
        <div className="merkez" style={{ overflow: "auto" }}>
          {!acik ? <div className="bos-durum">Soldan bir dosya seç.</div>
            : acik === MODELLER_SAYFASI ? <Suspense fallback={<div className="bos-durum">3B görüntüleyici yükleniyor…</div>}><ModelOnizlemeSayfasi /></Suspense>
            : tur === "karakterler" ? <KarakterlerSayfasi dosya={acik} />
            : tur === "harita" ? <HaritaSayfasi key={acik} dosya={acik} />
            : tur === "arayuz" ? <ArayuzSayfasi dosya={acik} />
            : tur === "yanki" ? <YankiSayfasi dosya={acik} />
            : tur === "diyalog" ? <DiyalogSayfasi key={acik} dosya={acik} />
            : tur === "karakter_olusturma" ? <KarakterOlusturmaSayfasi key={acik} dosya={acik} />
            : tur === "oyun" ? <OlceklerSayfasi key={acik} dosya={acik} />
            : acik === OLAY_DOSYASI ? <OlaylarSayfasi key={acik} dosya={acik} />
            : senaryoMu(acik) ? <SenaryoSayfasi key={acik} dosya={acik} />
            : acik === KURALLAR_DOSYASI ? <KurallarSayfasi key={acik} dosya={acik} />
            : acik === HALK_DOSYASI ? <HalkSayfasi key={acik} dosya={acik} />
            : acik === HARITA3D_DOSYASI ? <Harita3dSayfasi key={acik} dosya={acik} />
            : <GenelSayfa key={acik} dosya={acik} />}
        </div>
      </div>
      <div className="durum-cubugu">
        <span><FolderOpen size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{klasor}</span>
        <span>{acik}</span>
        <div className="sag"><span>Kayıtta eski hâl yedeklenir: Belgeler/OyunAtolyesi/icerik_yedekleri</span></div>
      </div>
    </div>
  );
}

/** Yarasa simgesi (Yankı dosyası için; lucide'de yarasa yok). */
function Bat() {
  return <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round">
    <path d="M2 9c2 0 3 2 4 3 1-2 3-2 4-1l2-3 2 3c1-1 3-1 4 1 1-1 2-3 4-3-1 4-4 7-7 8l-3-2-3 2C6 16 3 13 2 9z" /></svg>;
}
