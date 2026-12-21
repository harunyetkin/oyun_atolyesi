// 3B modeller: oyun klasörünün varliklar/ altındaki glTF/GLB modelleri listeler ve seçileni döndürülebilir bir sahnede gösterir.
// Yalnız okur (modellere dokunmaz). Sahne: three.js; fareyle sürükle = döndür, tekerlek = yaklaş, sağ tuş = kaydır.
// Bilgi: boyutlar (metre; bir glTF birimi = 1 m), üçgen ve malzeme sayısı, dosya boyutu, okunamayan dış dosyalar.
import { useEffect, useMemo, useRef, useState } from "react";
import { Box, RotateCcw, Search } from "lucide-react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useOyun } from "./durum";
import { base64Coz, boyutYaz, disDosyalariGom, modelGruplari } from "./model3b";


interface Bilgi { boyut: [number, number, number]; ucgen: number; malzeme: number; eksik: string[] }

export function ModelOnizlemeSayfasi() {
  const depo = useOyun(o => o.depo);
  const [liste, setListe] = useState<{ yol: string; boyut: number }[] | null>(null);
  const [hata, setHata] = useState("");
  const [secili, setSecili] = useState("");
  const [arama, setArama] = useState("");
  useEffect(() => {
    if (!depo?.model_listesi) { setHata("Bu Atölye sürümünün masaüstü kısmı modelleri okuyamıyor; exe_yap.bat ile yeniden paketle."); return; }
    depo.model_listesi().then(l => { setListe(l); if (l.length && !secili) setSecili(l[0].yol); }).catch(e => setHata(String(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depo]);
  const a = arama.trim().toLocaleLowerCase("tr");
  const gruplar = useMemo(() => modelGruplari((liste || []).filter(x => !a || x.yol.toLocaleLowerCase("tr").includes(a))), [liste, a]);
  const sec = liste?.find(x => x.yol === secili);
  return (
    <div className="icerik-sayfa" data-testid="model-onizleme">
      <p className="sayfa-aciklama">Oyun klasöründeki <code>varliklar/</code> altında bulunan 3B modeller (glTF / GLB). Bir modele tıkla: sağda döndürerek bakabilirsin
        (sürükle = döndür, tekerlek = yaklaş, sağ tuş = kaydır). Atölye modelleri yalnız gösterir; değiştirmez. Izgaranın her karesi 1 metre.</p>
      {hata && <div className="uyari-kutusu"><b>{hata}</b></div>}
      <div className="model-duzen">
        <div className="model-liste" data-testid="model-liste">
          <div className="sayi-giris" style={{ marginBottom: 6 }}><Search size={13} style={{ margin: "0 6px" }} />
            <input value={arama} placeholder="Model ara" onChange={e => setArama(e.target.value)} data-testid="model-arama" /></div>
          {liste === null && !hata && <div className="soluk">Modeller okunuyor…</div>}
          {liste && !liste.length && <div className="soluk">varliklar/ altında model yok.</div>}
          {gruplar.map(([g, l]) => <div key={g}>
            <div className="liste-baslik">{g} <span className="soluk">({l.length})</span></div>
            {l.map(x => <button key={x.yol} className={"model-satir" + (x.yol === secili ? " secili" : "")} data-testid={"model-" + x.ad} title={x.yol} onClick={() => setSecili(x.yol)}>
              <Box size={12} /><span>{x.ad}</span><span className="soluk">{boyutYaz(x.boyut)}</span></button>)}
          </div>)}
        </div>
        <div>{sec ? <ModelSahnesi key={sec.yol} yol={sec.yol} dosyaBoyutu={sec.boyut} /> : <div className="bos-durum">Soldan bir model seç.</div>}</div>
      </div>
    </div>
  );
}

function ModelSahnesi({ yol, dosyaBoyutu }: { yol: string; dosyaBoyutu: number }) {
  const depo = useOyun(o => o.depo);
  const kap = useRef<HTMLDivElement>(null);
  const [durum, setDurum] = useState<"yukleniyor" | "tamam" | "hata">("yukleniyor");
  const [hata, setHata] = useState("");
  const [bilgi, setBilgi] = useState<Bilgi | null>(null);
  const sifirla = useRef<() => void>(() => {});
  useEffect(() => {
    const el = kap.current!;
    let iptal = false;
    const W = el.clientWidth || 640, Hh = 460;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); }
    catch { setDurum("hata"); setHata("Bu bilgisayarda 3B çizim (WebGL) açılamadı."); return; }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(W, Hh);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    const sahne = new THREE.Scene();
    sahne.background = new THREE.Color(0x1b1e26);
    sahne.add(new THREE.HemisphereLight(0xdfe8ff, 0x3a3328, 1.6));
    const gunes = new THREE.DirectionalLight(0xffffff, 2.2); gunes.position.set(3, 6, 4); sahne.add(gunes);
    const izgara = new THREE.GridHelper(20, 20, 0x4f5b70, 0x2c3340); sahne.add(izgara);
    const kamera = new THREE.PerspectiveCamera(45, W / Hh, 0.01, 2000);
    kamera.position.set(3, 2, 4);
    const kontrol = new OrbitControls(kamera, renderer.domElement);
    kontrol.enableDamping = true;
    let calis = true;
    const dongu = () => { if (!calis) return; kontrol.update(); renderer.render(sahne, kamera); requestAnimationFrame(dongu); };
    dongu();
    const boyutla = () => { const w = el.clientWidth || W; renderer.setSize(w, Hh); kamera.aspect = w / Hh; kamera.updateProjectionMatrix(); };
    window.addEventListener("resize", boyutla);

    (async () => {
      try {
        const b64 = await depo!.varlik_oku!(yol);
        let veri: ArrayBuffer | string = base64Coz(b64);
        let eksik: string[] = [];
        if (yol.toLowerCase().endsWith(".gltf")) {
          const g = JSON.parse(new TextDecoder().decode(veri));
          eksik = await disDosyalariGom(g, yol, y => depo!.varlik_oku!(y));
          veri = JSON.stringify(g);
        }
        const gltf = await new GLTFLoader().parseAsync(veri, "");
        if (iptal) return;
        const kok = gltf.scene;
        sahne.add(kok);
        const kutu = new THREE.Box3().setFromObject(kok);
        const boy = kutu.getSize(new THREE.Vector3()), orta = kutu.getCenter(new THREE.Vector3());
        let ucgen = 0; const malz = new Set<string>();
        kok.traverse(o => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          const g = m.geometry; ucgen += (g.index ? g.index.count : g.attributes.position.count) / 3;
          for (const x of Array.isArray(m.material) ? m.material : [m.material]) malz.add(x.uuid);
        });
        setBilgi({ boyut: [boy.x, boy.y, boy.z], ucgen: Math.round(ucgen), malzeme: malz.size, eksik });
        const r = Math.max(boy.x, boy.y, boy.z, 0.1);
        const yerlestir = () => {
          kontrol.target.copy(orta);
          kamera.position.set(orta.x + r * 1.4, orta.y + r * 0.9, orta.z + r * 1.8);
          kamera.near = r / 100; kamera.far = r * 100; kamera.updateProjectionMatrix();
        };
        yerlestir();
        sifirla.current = yerlestir;
        izgara.scale.setScalar(Math.max(1, Math.ceil(r / 10)));
        setDurum("tamam");
        (window as any).__modelYuklendi = yol;
      } catch (e) {
        if (!iptal) { setDurum("hata"); setHata("Model açılamadı: " + String((e as Error)?.message || e)); }
      }
    })();
    return () => {
      iptal = true; calis = false;
      window.removeEventListener("resize", boyutla);
      kontrol.dispose(); renderer.dispose();
      sahne.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); for (const x of Array.isArray(m.material) ? m.material : [m.material]) x.dispose(); } });
      el.removeChild(renderer.domElement);
    };
  }, [yol, depo]);
  const m = (v: number) => (Math.round(v * 100) / 100).toString().replace(".", ",");
  return (
    <div className="liste-karti" data-testid="model-sahnesi">
      <div className="liste-karti-baslik"><Box size={15} /><b>{yol.split("/").pop()}</b><span className="soluk">{yol}</span>
        <span style={{ marginLeft: "auto" }} />
        <button className="dugme hayalet" title="Kamerayı modele yeniden yerleştir" data-testid="model-sifirla" onClick={() => sifirla.current()}><RotateCcw size={13} /> Ortala</button>
      </div>
      <div ref={kap} className="model-sahne" data-testid="model-tuval" data-durum={durum} />
      {durum === "yukleniyor" && <div className="soluk" style={{ padding: "6px 12px" }}>Yükleniyor…</div>}
      {durum === "hata" && <div className="uyari-kutusu" style={{ margin: 10 }} data-testid="model-hata"><b>{hata}</b></div>}
      {bilgi && <div className="model-bilgi" data-testid="model-bilgi">
        <span><b>Boyut</b> {m(bilgi.boyut[0])} × {m(bilgi.boyut[1])} × {m(bilgi.boyut[2])} m <span className="soluk">(en × boy × derinlik)</span></span>
        <span><b>Üçgen</b> {bilgi.ucgen.toLocaleString("tr")}</span>
        <span><b>Malzeme</b> {bilgi.malzeme}</span>
        <span><b>Dosya</b> {boyutYaz(dosyaBoyutu)}</span>
        {bilgi.eksik.length > 0 && <span className="eksi">Okunamayan dosyalar: {bilgi.eksik.join(", ")}</span>}
      </div>}
    </div>
  );
}
