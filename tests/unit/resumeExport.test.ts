import { describe, it, expect } from "vitest";
import { Packer } from "docx";
import { getResumeSample } from "@/lib/samples/resumeSamples";
import { buildResumeDocx, buildResumePdfDefinition } from "@/lib/export/resumeExport";
import { initialProfile, initialResume } from "@/store/useDocumentStore";

describe("Resume (CV) 3 templates & PDF/DOCX exporters", () => {
  it("builds valid PDF definitions for all 3 templates (modern, classic, minimal)", () => {
    const sample = getResumeSample("uz-Latn");
    const profile = { ...initialProfile, ...sample.profile };

    for (const template of ["modern", "classic", "minimal"] as const) {
      const data = { ...initialResume, ...sample.resume, template };
      const def = buildResumePdfDefinition(profile, data);
      expect(def.pageSize).toBe("A4");
      expect(JSON.stringify(def.content)).toContain(profile.fullName);
    }
  });

  it("generates a real non-empty DOCX buffer for Resume", async () => {
    const sample = getResumeSample("ru");
    const profile = { ...initialProfile, ...sample.profile };
    const data = { ...initialResume, ...sample.resume };

    const doc = buildResumeDocx(profile, data);
    const buf = await Packer.toBuffer(doc);
    expect(buf.byteLength).toBeGreaterThan(2000);
  });
});
