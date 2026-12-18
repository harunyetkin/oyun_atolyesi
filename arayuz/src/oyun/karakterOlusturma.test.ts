import { describe, expect, it } from "vitest";
import { kaydiriciSiniri, kategorileriAl, koUyarilari, parcaOnerileri, sorulariAl, yeniAyar, yeniKimlik } from "./karakterOlusturma";
import { ORNEK_ICERIK, ORNEK_INSAN_PARCALARI } from "./ornekIcerik";

const kopya = () => JSON.parse(JSON.stringify(ORNEK_ICERIK["karakter_olusturma.json"]));

describe("karakter oluşturma", () => {
  it("oyundaki dosyada uyarı yok; sorular ve sekmeler okunur", () => {
    const d = kopya();
    expect(koUyarilari(d)).toEqual([]);
    expect(sorulariAl(d).length).toBeGreaterThan(0);
    expect(kategorileriAl(d).map(k => k.id)).toContain("kimlik");
  });

  it("uyarılar: boş soru, tek cevap, puansız cevap, aynı kimlik; hedefsiz, aynı alan, ters sınır, sınır dışı varsayılan, seçeneksiz, geçersiz renk, aynı değer", () => {
    const d = kopya();
    d.adimlar.push({ id: "bos", soru: "", secenekler: [{ id: "a", ad: "A", puanlar: {} }] });
    const k = d.kategoriler[0];
    k.ayarlar.push({ id: "x", ad: "X", tur: "kaydirici", hedef: "", gosterim: "yil", min: 80, max: 18 });
    k.ayarlar.push({ id: "y", ad: "Y", tur: "kaydirici", hedef: "yas_yil", gosterim: "yil", min: 18, max: 80, varsayilan: 99 });
    k.ayarlar.push({ id: "z", ad: "Z", tur: "secim", hedef: "z", secenekler: [] });
    k.ayarlar.push({ id: "r", ad: "R", tur: "renk", hedef: "r", secenekler: ["kirmizi"] });
    k.ayarlar.push({ id: "s", ad: "S", tur: "secim", hedef: "s", secenekler: [{ deger: "a" }, { deger: "a" }] });
    k.ayarlar.push({ id: "s", ad: "S2", tur: "secim", hedef: "s2", secenekler: [{ deger: "b" }] });
    const m = koUyarilari(d).map(u => u.metin).join("\n");
    for (const p of ["soru yazısı boş", "en az iki cevap", "hiç puanı yok", "hedef) boş", "en az, en çoktan küçük", "varsayılan değer sınırların dışında",
      "alanını", "hiç seçeneği yok", "renk geçersiz", "seçeneği iki kez", "kimliği bu sekmede iki kez"]) expect(m).toContain(p);
  });

  it("yeni ayar türüne göre kurulur; kaydırıcı sınırları; benzersiz kimlik", () => {
    expect(yeniAyar("secim", [])).toMatchObject({ id: "yeni_ayar_1", tur: "secim", secenekler: [{ deger: "", ad: "Yok" }] });
    expect(yeniAyar("renk", ["yeni_ayar_1"])).toMatchObject({ id: "yeni_ayar_2", tur: "renk" });
    expect(yeniAyar("kaydirici", [])).toMatchObject({ tur: "kaydirici", hedef: "ayarlar.yeni_ayar_1", gosterim: "yuzde" });
    expect(kaydiriciSiniri({ id: "a", ad: "", tur: "kaydirici", hedef: "", gosterim: "yuzde" })).toEqual([-1, 1]);
    expect(kaydiriciSiniri({ id: "a", ad: "", tur: "kaydirici", hedef: "", gosterim: "cm", min: 145, max: 205 })).toEqual([145, 205]);
    expect(yeniKimlik("soru", ["soru", "soru_2"])).toBe("soru_3");
  });

  it("parça önerileri bedenin parça listesinden; oyundaki seçeneklerin hepsi listede; olmayan parça uyarılır", () => {
    const P = ORNEK_INSAN_PARCALARI;
    expect(parcaOnerileri(P, "sac")!.length).toBeGreaterThan(10);
    expect(parcaOnerileri(P, "sac")).toContain("short02");
    expect(parcaOnerileri(P, "sakal", "kadin")).toEqual([]);
    expect(parcaOnerileri(P, "ten")).toBeUndefined();
    expect(parcaOnerileri(null, "sac")).toBeUndefined();
    const d = kopya();
    expect(koUyarilari(d, P)).toEqual([]);
    const sac = d.kategoriler.flatMap((k: any) => k.ayarlar).find((a: any) => a.id === "sac");
    sac.secenekler.push({ deger: "yok_boyle_sac", ad: "X" });
    sac.secenekler.push({ deger: "short02", ad: "Kısa", cinsiyet: "kadin" });
    const m = koUyarilari(d, P).map(u => u.metin).join("\n");
    expect(m).toContain("\"yok_boyle_sac\" parçası erkek bedeninde yok");
    expect(m).toContain("\"yok_boyle_sac\" parçası kadın bedeninde yok");
  });
});
