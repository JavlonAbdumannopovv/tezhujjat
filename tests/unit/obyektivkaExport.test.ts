import { describe, it, expect } from "vitest";
import { Packer } from "docx";
import { getObyektivkaSample } from "@/lib/samples/obyektivkaSamples";
import { buildObyektivkaPdfDefinition } from "@/lib/export/obyektivkaPdf";
import { buildObyektivkaDocx } from "@/lib/export/obyektivkaDocx";
import { initialProfile } from "@/store/useDocumentStore";

describe("Obyektivka samples & PDF/DOCX exporters", () => {
  it("provides valid sample data for all 3 languages", () => {
    for (const lang of ["uz-Latn", "uz-Cyrl", "ru"] as const) {
      const sample = getObyektivkaSample(lang);
      expect(sample.profile.fullName).toBeTruthy();
      expect(sample.obyektivka.workHistory.length).toBeGreaterThanOrEqual(2);
      expect(sample.obyektivka.relatives.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("builds a valid 2-page PDF definition with forced page break for relatives", () => {
    const sample = getObyektivkaSample("uz-Latn");
    const profile = { ...initialProfile, ...sample.profile };
    const def = buildObyektivkaPdfDefinition(profile, sample.obyektivka);

    expect(def.pageSize).toBe("A4");
    expect(Array.isArray(def.content)).toBe(true);
    const serialized = JSON.stringify(def.content);
    expect(serialized).toContain("MA’LUMOTNOMA");
    expect(serialized).toContain(profile.fullName);
    expect(serialized).toContain('"pageBreak":"before"');
  });

  it("generates a real non-empty DOCX buffer", async () => {
    const sample = getObyektivkaSample("uz-Cyrl");
    const profile = { ...initialProfile, ...sample.profile };
    const doc = buildObyektivkaDocx(profile, sample.obyektivka);
    const buffer = await Packer.toBuffer(doc);
    expect(buffer.byteLength).toBeGreaterThan(2000);
  });
});
