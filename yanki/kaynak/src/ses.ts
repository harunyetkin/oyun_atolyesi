// Kodla üretilen kısa sesler (Web Audio). Dosya gerekmez; tarayıcılar sesi ancak ilk dokunuştan sonra açar.
import type { Olay } from "./oyun/dunya";
import { Muzik } from "./muzik";

let ctx: AudioContext | null = null;
let ana: GainNode | null = null;   // bütün seslerin geçtiği ses düzeyi düğümü
let sessiz = false;
let duzey = 0.8;
let muzikDuzeyi = 0.5;
let muzik: Muzik | null = null;

/** Mağara müziği (ilk dokunuşta başlar; testler için dışarı açık). */
export const muzikNesnesi = () => muzik;
/** Müziğin düzeyi (0–1; ayarlar ekranı). */
export function muzikDuzeyiAyarla(v: number): void { muzikDuzeyi = Math.max(0, Math.min(1, v)); muzik?.duzeyAyarla(muzikDuzeyi); }
/** Oyunun durumu müziğe söylenir: oyunda daha canlı, menüde ve duraklatınca kısık. */
export function muzikDurumu(d: "menu" | "oyun" | "durakli"): void { muzik?.durumAyarla(d); }
/** Haritaya göre müzik (element haritaları). */
let sonHarita = "";
export function muzikHarita(h: string): void { if (!muzik || h === sonHarita) return; sonHarita = h; muzik.haritaAyarla(h); }

/** Ses efektlerinin düzeyi (0–1; ayarlar ekranı). */
export function sesDuzeyi(v: number): void {
  duzey = Math.max(0, Math.min(1, v));
  if (ana && ctx) ana.gain.setValueAtTime(duzey, ctx.currentTime);
}

export function sesiAc(): void {
  if (sessiz) return;
  try {
    if (!ctx) {
      ctx = new AudioContext(); ana = ctx.createGain(); ana.gain.value = duzey; ana.connect(ctx.destination);
      try { muzik = new Muzik(ctx); muzik.duzeyAyarla(muzikDuzeyi); } catch { muzik = null; }   // müzik kurulamasa da efektler çalışır
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch { ctx = null; }
}

export function sessizMi(): boolean { return sessiz; }
/** Uygulama arka plana geçince bütün sesi durdur (müzik telefonda çalmaya devam etmesin); dönünce sürdür. */
export function arkaPlan(gizli: boolean): void {
  if (!ctx) return;
  if (gizli) void ctx.suspend(); else if (!sessiz) void ctx.resume();
}

export function sessizYap(v: boolean): void {
  sessiz = v;
  if (v && ctx) void ctx.suspend();
  if (!v) sesiAc();
}

/** Frekansı f1'den f2'ye kayan kısa ton. */
function ton(f1: number, f2: number, sure: number, ses: number, tur: OscillatorType = "sine", gecikme = 0) {
  if (!ctx || !ana || sessiz || duzey <= 0) return;
  const t = ctx.currentTime + gecikme;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tur;
  o.frequency.setValueAtTime(f1, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + sure);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(ses, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  o.connect(g).connect(ana);
  o.start(t);
  o.stop(t + sure + 0.02);
}

export function olayiCal(olay: Olay): void {
  switch (olay) {
    case "cirp": ton(2100, 1500, 0.07, 0.05); ton(2100, 1500, 0.06, 0.018, "sine", 0.12); break;  // yankı ve tekrarı
    case "buyuk_sonar": ton(900, 2600, 0.35, 0.08, "triangle"); ton(900, 2600, 0.3, 0.03, "triangle", 0.3); break;
    case "bocek": ton(1320, 1320, 0.08, 0.06, "triangle"); ton(1760, 1760, 0.12, 0.05, "triangle", 0.07); break;
    case "carpma": ton(180, 60, 0.35, 0.18, "sawtooth"); break;
    case "ag": ton(320, 240, 0.25, 0.07, "square"); ton(300, 220, 0.2, 0.04, "square", 0.08); break;   // yapışkan vızıltı
    case "damla": ton(1900, 900, 0.09, 0.08); ton(1500, 700, 0.08, 0.04, "sine", 0.1); break;        // "plink"
    case "tamam": [660, 880, 1100, 1320].forEach((f, i) => ton(f, f, 0.16, 0.06, "triangle", i * 0.11)); break;   // küçük zafer melodisi
    case "sonik_hazir": [990, 1480].forEach((f, i) => ton(f, f * 1.5, 0.14, 0.05, "sine", 0.18 + i * 0.09)); break;   // dalga doldu: yükselen iki nota
    case "suru_yakin": for (let k = 0; k < 7; k++) ton(260 + k * 13, 180, 0.05, 0.035, "square", k * 0.07); break;   // uzaktan pır pır kanat sesi
    case "suru": for (let k = 0; k < 10; k++) ton(420 - k * 9, 220, 0.045, 0.06, "square", k * 0.04); ton(140, 90, 0.3, 0.08, "sawtooth"); break;   // kanat kargaşası
    case "suru_dagildi": for (let k = 0; k < 8; k++) ton(500 + k * 120, 1400 + k * 80, 0.08, 0.04, "triangle", k * 0.03); break;   // dağılan kanatlar
    case "portal_yakin": [520, 660, 780].forEach((f, i) => ton(f, f * 1.02, 0.5, 0.025, "sine", i * 0.12)); break;   // uzaktan çınlayan portal
    case "portal": ton(300, 1500, 0.6, 0.07, "sine"); ton(450, 2200, 0.5, 0.04, "triangle", 0.08); break;   // portaldan geçiş: yükselen süzülme
    case "kalkan": ton(700, 1100, 0.35, 0.05, "triangle"); ton(1100, 1400, 0.4, 0.03, "sine", 0.1); break;
    case "ates": ton(160, 90, 0.5, 0.09, "sawtooth"); ton(320, 180, 0.4, 0.05, "square", 0.05); break;   // alevin gürlemesi
    case "ruzgar": ton(220, 180, 1.2, 0.05, "sawtooth"); ton(330, 260, 1.1, 0.03, "triangle", 0.15); break;   // uğuldayan rüzgâr
    case "simsek_uyari": for (let k = 0; k < 4; k++) ton(2400 + k * 300, 2600, 0.04, 0.025, "square", k * 0.12); break;   // çıtırtı
    case "simsek": ton(120, 40, 0.8, 0.16, "sawtooth"); ton(900, 60, 0.3, 0.1, "square"); break;   // gök gürültüsü
    case "simsek_carpti": for (let k = 0; k < 6; k++) ton(1800 - k * 200, 600, 0.05, 0.06, "square", k * 0.05); break;
    case "hortum_yakin": ton(140, 220, 1.0, 0.05, "sawtooth"); break;   // yaklaşan uğultu
    case "hortum": ton(260, 90, 0.7, 0.1, "sawtooth"); ton(500, 120, 0.5, 0.05, "triangle", 0.1); break;
    case "nisan": [880, 1175, 1568].forEach((f, i) => ton(f, f, 0.18, 0.06, "triangle", i * 0.07)); break;   // nişan: parlak üç nota
    case "canlan": ton(400, 1600, 0.7, 0.07, "sine"); [1047, 1319, 1568].forEach((f, i) => ton(f, f, 0.25, 0.04, "triangle", 0.2 + i * 0.08)); break;
    case "canlandi": ton(990, 990, 0.2, 0.07, "triangle"); break;
    case "geri_sayim": case "sayac": ton(660, 660, 0.12, 0.06, "triangle"); break;   // geri sayım bipi
    case "basla": ton(990, 990, 0.2, 0.07, "triangle"); break;   // "başla!": daha tiz son bip
  }
}
