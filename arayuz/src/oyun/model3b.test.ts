import { describe, expect, it } from "vitest";
import { base64Coz, boyutYaz, disAdresler, disDosyalariGom, goreliCoz, mimeTuru, modelGruplari } from "./model3b";
import { ORNEK_MODELLER } from "./ornekModeller";

describe("3B model önizleme yardımcıları", () => {
  it("göreli adres, MIME, boyut, gruplama", () => {
    expect(goreliCoz("varliklar/modeller/a/a.gltf", "a.bin")).toBe("varliklar/modeller/a/a.bin");
    expect(goreliCoz("varliklar/modeller/a/a.gltf", "../doku/t%C3%BC.png")).toBe("varliklar/modeller/doku/tü.png");
    expect(mimeTuru("x.JPG")).toBe("image/jpeg");
    expect(boyutYaz(2.5 * 1024 * 1024)).toBe("2,5 MB");
    expect(boyutYaz(830 * 1024)).toBe("830 KB");
    expect(modelGruplari([{ yol: "varliklar/modeller/sandik/sandik.gltf", boyut: 1 }, { yol: "varliklar/insanlar_mh/erkek/parca/sac_x.glb", boyut: 2 }]).map(([g, l]) => [g, l[0].ad]))
      .toEqual([["modeller", "sandik"], ["insanlar_mh/erkek", "sac_x"]]);
  });

  it("dış .bin dosyası data: adresine gömülür; eksik dosya bildirilir", async () => {
    const yol = "varliklar/modeller/ornek_sandik/ornek_sandik.gltf";
    const g = JSON.parse(new TextDecoder().decode(base64Coz(ORNEK_MODELLER[yol])));
    expect(disAdresler(g)).toEqual(["ornek_sandik.bin"]);
    const eksik = await disDosyalariGom(g, yol, async y => { if (!(y in ORNEK_MODELLER)) throw new Error("yok"); return ORNEK_MODELLER[y]; });
    expect(eksik).toEqual([]);
    expect(g.buffers[0].uri.startsWith("data:application/octet-stream;base64,")).toBe(true);
    const g2 = { buffers: [{ uri: "yok.bin" }], images: [{ uri: "data:image/png;base64,AA" }] };
    expect(await disDosyalariGom(g2, yol, async () => { throw new Error("yok"); })).toEqual(["varliklar/modeller/ornek_sandik/yok.bin"]);
  });
});
