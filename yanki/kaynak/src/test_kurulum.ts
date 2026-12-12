// Birim testleri için ortak kurulum: geri sayım kapalı (testler dokununca oyunun hemen başlamasını bekler).
// Geri sayımın kendisini sınayan test AYAR.geriSayim'i kendisi açar.
import { beforeEach } from "vitest";
import { AYAR } from "./oyun/dunya";

beforeEach(() => { AYAR.geriSayim = 0; });
