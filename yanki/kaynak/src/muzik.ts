// Kodla üretilen sakin mağara müziği (Web Audio; dosya yok, lisans derdi yok).
//   • Uğultu: derinden gelen iki alçak ton, filtresi çok yavaş açılıp kapanır (mağaranın nefesi).
//   • Yumuşak akorlar: la minör çevresinde, her biri ~8 sn, yavaşça belirip söner.
//   • Damlalar: ara ara yüksek, kısa "tıp" sesleri; yankı (gecikme + geri besleme) mağara hissi verir.
// Oyun sırasında damlalar sıklaşır, duraklatınca ve menüde müzik biraz kısılır.
// Zamanlama kısmı (hangi notanın ne zaman çalacağı) DOM'suz ve birim testlidir; ses düğümleri yalnız tarayıcıda kurulur.

/** Nota adından frekans (A4 = 440 Hz). Örnek: "A2", "C3", "E4". */
export function frekans(nota: string): number {
  const m = /^([A-G])(#?)(\d)$/.exec(nota);
  if (!m) throw new Error("nota: " + nota);
  const sira: Record<string, number> = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
  const yarim = sira[m[1]] + (m[2] ? 1 : 0) + (Number(m[3]) - 4) * 12;
  return 440 * Math.pow(2, yarim / 12);
}

/** Akor dizisi (la minör → fa majör → do majör → sol majör → baştan): üç notalı, orta-alçak bölgede. */
export const AKORLAR: string[][] = [["A2", "C3", "E3"], ["F2", "A2", "C3"], ["C3", "E3", "G3"], ["G2", "B2", "D3"]];
export const AKOR_SURESI = 8;   // sn
/** Damlaların çalabileceği notalar (la minör pentatonik, yüksek). */
export const DAMLA_NOTALARI = ["A5", "C6", "D6", "E6", "G6", "A6"];

/** t. saniyede çalan akorun sırası. */
export const akorSirasi = (t: number) => Math.floor(Math.max(0, t) / AKOR_SURESI) % AKORLAR.length;

/** Sonraki damlaya kadar bekleme (sn): oyunda daha sık. `r` 0–1 arası rastgele sayı. */
export const damlaAraligi = (oyunda: boolean, r: number) => (oyunda ? 1.6 : 3) + r * (oyunda ? 2.4 : 4);

/** Müzik düzeyi (0–1) ve duruma göre gerçek kazanç: menüde ve duraklatınca biraz kısık. */
export function muzikKazanci(duzey: number, durum: "menu" | "oyun" | "durakli"): number {
  const d = Math.max(0, Math.min(1, duzey));
  return d * (durum === "oyun" ? 0.55 : durum === "menu" ? 0.45 : 0.25);
}

/** Haritaya göre müzik: perde (frekans çarpanı), damla sıklığı çarpanı ve akor rengi. Buz yüksek ve seyrek, Ateş pes ve sık,
 *  Rüzgâr hafif yüksek, Şimşek gergin (pes), Toprak sıcak ve pes. */
export function haritaMuzigi(h: string): { perde: number; damla: number; dalga: OscillatorType } {
  switch (h) {
    case "buz": return { perde: 1.5, damla: 0.6, dalga: "sine" };
    case "ates": return { perde: 0.75, damla: 1.8, dalga: "triangle" };
    case "ruzgar": return { perde: 1.12, damla: 1.2, dalga: "sine" };
    case "simsek": return { perde: 0.84, damla: 1.5, dalga: "triangle" };
    case "toprak": return { perde: 0.89, damla: 1.1, dalga: "triangle" };
    default: return { perde: 1, damla: 1, dalga: "sine" };
  }
}

// ------------------------------------------------------------------ çalma (yalnız tarayıcı)
export class Muzik {
  private cikis: GainNode;
  private yanki: DelayNode;
  private zamanlayici: number | undefined;
  private sonrakiAkor = 0;
  private sonrakiDamla = 0;
  private baslangic: number;
  private durum: "menu" | "oyun" | "durakli" = "menu";
  private duzey = 0.5;
  /** Şu anki haritanın müzik ayarı. */
  harita = haritaMuzigi("standart");
  /** Testler için: çalan akor sayısı ve damla sayısı. */
  sayac = { akor: 0, damla: 0 };

  constructor(private ctx: AudioContext) {
    this.cikis = ctx.createGain();
    this.cikis.gain.value = muzikKazanci(this.duzey, this.durum);
    this.cikis.connect(ctx.destination);
    // mağara yankısı: gecikme + geri besleme (damlalar ve akorlar ondan geçer)
    this.yanki = ctx.createDelay(1);
    this.yanki.delayTime.value = 0.37;
    const geri = ctx.createGain(); geri.gain.value = 0.38;
    const yumusat = ctx.createBiquadFilter(); yumusat.type = "lowpass"; yumusat.frequency.value = 2200;
    this.yanki.connect(yumusat).connect(geri).connect(this.yanki);
    yumusat.connect(this.cikis);
    this.ugultu();
    this.baslangic = ctx.currentTime;
    this.sonrakiAkor = ctx.currentTime + 0.5;
    this.sonrakiDamla = ctx.currentTime + 2;
    this.zamanlayici = window.setInterval(() => this.zamanla(), 250);
  }

  /** Müzik düzeyi (ayarlar ekranı). */
  duzeyAyarla(v: number): void { this.duzey = v; this.kazanciGuncelle(); }
  /** Oyunun durumu: oyunda daha canlı, menüde/duraklatınca kısık. */
  durumAyarla(d: "menu" | "oyun" | "durakli"): void { if (d !== this.durum) { this.durum = d; this.kazanciGuncelle(); } }
  /** Harita değişince müziğin perdesi ve damla sıklığı değişir (sonraki akordan itibaren). */
  haritaAyarla(h: string): void { this.harita = haritaMuzigi(h); }
  get kazanc(): number { return muzikKazanci(this.duzey, this.durum); }

  private kazanciGuncelle(): void {
    const t = this.ctx.currentTime;
    this.cikis.gain.cancelScheduledValues(t);
    this.cikis.gain.setTargetAtTime(this.kazanc, t, 0.4);   // ani değil, yumuşak geçiş
  }

  /** Derinden gelen uğultu: A1 + E2, filtresi çok yavaş nefes alır. Sürekli çalar. */
  private ugultu(): void {
    const c = this.ctx;
    const filtre = c.createBiquadFilter(); filtre.type = "lowpass"; filtre.frequency.value = 260; filtre.Q.value = 0.7;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.05;
    const lfoGuc = c.createGain(); lfoGuc.gain.value = 120;
    lfo.connect(lfoGuc).connect(filtre.frequency);
    const g = c.createGain(); g.gain.value = 0.22;
    for (const [nota, tur, ses] of [["A1", "triangle", 0.7], ["E2", "sine", 0.45]] as const) {
      const o = c.createOscillator(); o.type = tur; o.frequency.value = frekans(nota);
      const og = c.createGain(); og.gain.value = ses;
      o.connect(og).connect(filtre);
      o.start();
    }
    filtre.connect(g).connect(this.cikis);
    lfo.start();
  }

  /** Önümüzdeki ~1 sn içinde çalması gerekenleri zamanlar (sekme arka plandayken bile kayma olmasın diye ileriye bakar). */
  private zamanla(): void {
    const t = this.ctx.currentTime, ileri = t + 1;
    while (this.sonrakiAkor < ileri) {
      this.akor(this.sonrakiAkor, AKORLAR[akorSirasi(this.sonrakiAkor - this.baslangic)]);
      this.sonrakiAkor += AKOR_SURESI;
    }
    while (this.sonrakiDamla < ileri) {
      if (this.durum !== "durakli") this.damla(this.sonrakiDamla);
      this.sonrakiDamla += damlaAraligi(this.durum === "oyun", Math.random()) / this.harita.damla;
    }
  }

  private akor(t: number, notalar: string[]): void {
    const c = this.ctx;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 2.5);           // yavaş belirir
    g.gain.setValueAtTime(0.06, t + AKOR_SURESI - 2.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + AKOR_SURESI + 1.5);   // bir sonrakinin altında söner
    const filtre = c.createBiquadFilter(); filtre.type = "lowpass"; filtre.frequency.value = 900;
    g.connect(filtre).connect(this.cikis);
    filtre.connect(this.yanki);
    for (const n of notalar) for (const sapma of [-4, 4]) {   // iki hafif ayrık ses: koro gibi yumuşak
      const o = c.createOscillator(); o.type = this.harita.dalga; o.frequency.value = frekans(n) * this.harita.perde; o.detune.value = sapma;
      o.connect(g); o.start(t); o.stop(t + AKOR_SURESI + 1.6);
    }
    this.sayac.akor++;
  }

  private damla(t: number): void {
    const c = this.ctx;
    const f = frekans(DAMLA_NOTALARI[Math.floor(Math.random() * DAMLA_NOTALARI.length)]) * this.harita.perde;
    const o = c.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(f * 1.25, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.05);       // damlanın "tıp" düşüşü
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g); g.connect(this.cikis); g.connect(this.yanki);
    o.start(t); o.stop(t + 0.4);
    this.sayac.damla++;
  }

  durdur(): void { window.clearInterval(this.zamanlayici); this.cikis.disconnect(); }
}
