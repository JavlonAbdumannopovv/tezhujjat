import { describe, it, expect } from "vitest";
import { translations } from "@/lib/i18n/translations";
import type { Locale } from "@/lib/i18n/types";

const locales: Locale[] = ["uz-Latn", "uz-Cyrl", "ru"];

describe("i18n translations", () => {
  it("contains all 3 required locales", () => {
    for (const locale of locales) {
      expect(translations[locale]).toBeDefined();
      expect(translations[locale].brand.name.length).toBeGreaterThan(0);
      expect(translations[locale].features.items).toHaveLength(4);
      expect(translations[locale].faq.items).toHaveLength(4);
    }
  });

  it("has identical top-level keys across all locales", () => {
    const baseKeys = Object.keys(translations["uz-Latn"]).sort();
    for (const locale of locales) {
      expect(Object.keys(translations[locale]).sort()).toEqual(baseKeys);
    }
  });
});
