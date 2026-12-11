import { describe, it, expect } from "vitest";
import { latinToCyrillic, cyrillicToLatin, translitObject } from "@/lib/translit";

describe("Uzbek Latin <-> Cyrillic transliteration engine", () => {
  it("converts core Uzbek digraphs accurately (o', g', sh, ch, yo, yu, ya)", () => {
    expect(latinToCyrillic("O'zbekiston")).toBe("Ўзбекистон");
    expect(latinToCyrillic("O‘zbekiston")).toBe("Ўзбекистон");
    expect(latinToCyrillic("G‘afur G‘ulom")).toBe("Ғафур Ғулом");
    expect(latinToCyrillic("Toshkent shahri")).toBe("Тошкент шаҳри");
    expect(latinToCyrillic("Chilonzor tumani")).toBe("Чилонзор тумани");
    expect(latinToCyrillic("Yozuvchi va yuridik yordam")).toBe("Ёзувчи ва юридик ёрдам");
    expect(latinToCyrillic("Yangi yil")).toBe("Янги йил");
  });

  it("handles special edge cases: Is'hoq, ma'lumotnoma, litsey, e/ye", () => {
    expect(latinToCyrillic("Is'hoq")).toBe("Исҳоқ");
    expect(latinToCyrillic("Ma'lumotnoma")).toBe("Маълумотнома");
    expect(latinToCyrillic("Akademik litsey")).toBe("Академик лицей");
    expect(latinToCyrillic("Erkin")).toBe("Эркин");
  });

  it("converts Cyrillic back to Latin accurately", () => {
    expect(cyrillicToLatin("Ўзбекистон")).toBe("O‘zbekiston");
    expect(cyrillicToLatin("Ғафур Ғулом")).toBe("G‘afur G‘ulom");
    expect(cyrillicToLatin("Тошкент шаҳри")).toBe("Toshkent shahri");
    expect(cyrillicToLatin("Маълумотнома")).toBe("Ma’lumotnoma");
    expect(cyrillicToLatin("Исҳоқ")).toBe("Is'hoq");
    expect(cyrillicToLatin("Еркин")).toBe("Yerkin");
    expect(cyrillicToLatin("Эркин")).toBe("Erkin");
  });

  it("protects emails, URLs, and @handles from being corrupted", () => {
    const input =
      "Aloqa: javlon.dev@gmail.com, sayt https://tezhujjat.uz/obyektivka va @tezhujjat_bot";
    const cyrl = latinToCyrillic(input);
    expect(cyrl).toContain("javlon.dev@gmail.com");
    expect(cyrl).toContain("https://tezhujjat.uz/obyektivka");
    expect(cyrl).toContain("@tezhujjat_bot");
    expect(cyrl).toContain("Алоқа:");

    const back = cyrillicToLatin(cyrl);
    expect(back).toContain("javlon.dev@gmail.com");
    expect(back).toContain("https://tezhujjat.uz/obyektivka");
    expect(back).toContain("@tezhujjat_bot");
  });

  it("translitObject skips protected keys like email, photo, id, template", () => {
    const obj = {
      id: "abc-1",
      fullName: "Abdullayev Sardor",
      email: "sardor@example.com",
      photo: "data:image/jpeg;base64,ABC",
      template: "modern",
      nested: { city: "O‘zbekiston" },
    };
    const res = translitObject(obj, "toCyrl");
    expect(res.id).toBe("abc-1");
    expect(res.email).toBe("sardor@example.com");
    expect(res.photo).toBe("data:image/jpeg;base64,ABC");
    expect(res.template).toBe("modern");
    expect(res.fullName).toBe("Абдуллаев Сардор");
    expect(res.nested.city).toBe("Ўзбекистон");
  });
});
