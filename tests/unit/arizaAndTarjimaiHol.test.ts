import { describe, it, expect } from "vitest";
import { Packer } from "docx";
import {
  ARIZA_TYPES,
  generateArizaBody,
  getArizaSample,
  getArizaTitle,
} from "@/lib/samples/arizaSamples";
import { buildArizaDocx, buildArizaPdfDefinition } from "@/lib/export/arizaExport";
import {
  generateTarjimaiHolParagraphs,
  getTarjimaiHolSample,
} from "@/lib/samples/tarjimaiHolSamples";
import {
  buildTarjimaiHolDocx,
  buildTarjimaiHolPdfDefinition,
} from "@/lib/export/tarjimaiHolExport";
import { initialAriza, initialProfile, initialTarjimaiHol } from "@/store/useDocumentStore";

describe("Ariza (5 templates) & Tarjimai hol (Smart Builder)", () => {
  it("generates non-empty official text for all 5 Ariza templates across all 3 languages", () => {
    for (const lang of ["uz-Latn", "uz-Cyrl", "ru"] as const) {
      const sample = getArizaSample(lang);
      const profile = { ...initialProfile, ...sample.profile };
      for (const type of ARIZA_TYPES) {
        const data = { ...initialAriza, ...sample.ariza, arizaType: type.id, docLang: lang };
        const body = generateArizaBody(profile, data);
        expect(body.length).toBeGreaterThan(30);
        expect(getArizaTitle(type.id, lang).length).toBeGreaterThan(4);
      }
    }
  });

  it("builds valid PDF definition and DOCX buffer for Ariza", async () => {
    const sample = getArizaSample("uz-Latn");
    const profile = { ...initialProfile, ...sample.profile };
    const data = { ...initialAriza, ...sample.ariza };

    const def = buildArizaPdfDefinition(profile, data);
    expect(def.pageSize).toBe("A4");
    expect(JSON.stringify(def.content)).toContain("ARIZA");

    const doc = buildArizaDocx(profile, data);
    const buf = await Packer.toBuffer(doc);
    expect(buf.byteLength).toBeGreaterThan(2000);
  });

  it("assembles structured Tarjimai hol paragraphs across all 3 languages and exports DOCX/PDF", async () => {
    for (const lang of ["uz-Latn", "uz-Cyrl", "ru"] as const) {
      const sample = getTarjimaiHolSample(lang);
      const profile = { ...initialProfile, ...sample.profile };
      const data = { ...initialTarjimaiHol, ...sample.tarjimaiHol, docLang: lang };
      const paragraphs = generateTarjimaiHolParagraphs(profile, data);
      expect(paragraphs.length).toBeGreaterThanOrEqual(6);
      expect(paragraphs[0]).toContain(profile.fullName);
    }

    const sample = getTarjimaiHolSample("ru");
    const profile = { ...initialProfile, ...sample.profile };
    const data = { ...initialTarjimaiHol, ...sample.tarjimaiHol };
    const pdf = buildTarjimaiHolPdfDefinition(profile, data);
    expect(JSON.stringify(pdf.content)).toContain("АВТОБИОГРАФИЯ");

    const docx = buildTarjimaiHolDocx(profile, data);
    const buf = await Packer.toBuffer(docx);
    expect(buf.byteLength).toBeGreaterThan(2000);
  });
});
