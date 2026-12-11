import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import {
  BorderStyle,
  Document,
  ImageRun,
  Paragraph,
  TextRun,
} from "docx";
import type { ResumeData, SharedProfile } from "@/types/documents";
import { RESUME_LABELS } from "@/lib/samples/resumeSamples";
import { downloadVectorPdf } from "./pdfHelper";
import { dataUrlToUint8Array, detectImageType, downloadDocxDocument } from "./docxHelper";

export function buildResumePdfDefinition(
  profile: SharedProfile,
  data: ResumeData
): TDocumentDefinitions {
  const L = RESUME_LABELS[data.docLang] ?? RESUME_LABELS["uz-Latn"];
  const accent = data.accentColor || "#4f46e5";
  const vis = data.visibleSections;

  const contacts = [profile.phone, profile.email, data.telegram, data.website, profile.address].filter(
    Boolean
  );

  const sectionHeader = (title: string): Content => ({
    text: title,
    bold: true,
    fontSize: 10.5,
    color: accent,
    margin: [0, 12, 0, 4],
  });

  const mainBlocks: Content[] = [];

  if (vis.summary && data.summary) {
    mainBlocks.push(sectionHeader(L.summary));
    mainBlocks.push({ text: data.summary, fontSize: 10, lineHeight: 1.35, color: "#334155" });
  }

  if (vis.experience && data.experiences.length > 0) {
    mainBlocks.push(sectionHeader(L.experience));
    for (const exp of data.experiences) {
      mainBlocks.push({
        columns: [
          { text: exp.role || "", bold: true, fontSize: 10.5, color: "#0f172a" },
          { text: exp.period || "", fontSize: 9.5, color: "#64748b", alignment: "right", width: "auto" },
        ],
        margin: [0, 4, 0, 1],
      });
      if (exp.company) {
        mainBlocks.push({ text: exp.company, fontSize: 9.5, color: accent, bold: true });
      }
      if (exp.description) {
        mainBlocks.push({
          text: exp.description,
          fontSize: 9.5,
          color: "#334155",
          margin: [0, 2, 0, 4],
        });
      }
    }
  }

  if (vis.education && data.educations.length > 0) {
    mainBlocks.push(sectionHeader(L.education));
    for (const edu of data.educations) {
      mainBlocks.push({
        columns: [
          { text: edu.institution || "", bold: true, fontSize: 10, color: "#0f172a" },
          { text: edu.period || "", fontSize: 9.5, color: "#64748b", alignment: "right", width: "auto" },
        ],
        margin: [0, 4, 0, 1],
      });
      if (edu.degree) {
        mainBlocks.push({ text: edu.degree, fontSize: 9.5, color: "#334155", margin: [0, 0, 0, 4] });
      }
    }
  }

  if (vis.certifications && data.certifications.length > 0) {
    mainBlocks.push(sectionHeader(L.certifications));
    mainBlocks.push({
      ul: data.certifications.filter(Boolean),
      fontSize: 9.5,
      color: "#334155",
    });
  }

  const sideBlocks: Content[] = [];
  if (vis.photo && profile.photo) {
    sideBlocks.push({
      image: profile.photo,
      fit: [96, 128],
      margin: [0, 0, 0, 10],
    });
  }
  if (contacts.length > 0) {
    sideBlocks.push(sectionHeader(L.contacts));
    sideBlocks.push({
      stack: contacts.map((c) => ({ text: c, fontSize: 9, color: "#334155", margin: [0, 1, 0, 1] })),
    });
  }
  if (vis.skills && data.skills.length > 0) {
    sideBlocks.push(sectionHeader(L.skills));
    sideBlocks.push({ text: data.skills.join(" • "), fontSize: 9.5, color: "#334155" });
  }
  if (vis.languages && data.languages.length > 0) {
    sideBlocks.push(sectionHeader(L.languages));
    sideBlocks.push({
      stack: data.languages.map((lng) => ({
        text: `${lng.name}${lng.level ? ` — ${lng.level}` : ""}`,
        fontSize: 9.5,
        color: "#334155",
        margin: [0, 1, 0, 1],
      })),
    });
  }

  if (data.template === "modern") {
    return {
      pageSize: "A4",
      pageMargins: [32, 32, 32, 32],
      defaultStyle: { fontSize: 10, lineHeight: 1.3 },
      content: [
        {
          columns: [
            { width: "32%", stack: sideBlocks },
            {
              width: "68%",
              stack: [
                {
                  text: profile.fullName || "F.I.Sh.",
                  bold: true,
                  fontSize: 20,
                  color: "#0f172a",
                },
                ...(data.jobTitle
                  ? [
                      {
                        text: data.jobTitle,
                        fontSize: 12,
                        color: accent,
                        bold: true,
                        margin: [0, 2, 0, 8] as [number, number, number, number],
                      },
                    ]
                  : []),
                ...mainBlocks,
              ],
            },
          ],
          columnGap: 20,
        },
      ],
    };
  }

  // Classic & Minimal single-column ATS-friendly PDF
  return {
    pageSize: "A4",
    pageMargins: [44, 38, 44, 38],
    defaultStyle: { fontSize: 10, lineHeight: 1.3 },
    content: [
      {
        columns: [
          {
            width: "*",
            stack: [
              {
                text: profile.fullName || "F.I.Sh.",
                bold: true,
                fontSize: data.template === "minimal" ? 22 : 19,
                color: data.template === "classic" ? accent : "#0f172a",
              },
              ...(data.jobTitle
                ? [
                    {
                      text: data.jobTitle,
                      fontSize: 11.5,
                      color: "#475569",
                      margin: [0, 2, 0, 4] as [number, number, number, number],
                    },
                  ]
                : []),
              ...(contacts.length > 0
                ? [{ text: contacts.join("  |  "), fontSize: 9, color: "#64748b" }]
                : []),
            ],
          },
          ...(vis.photo && profile.photo
            ? [{ width: 72, image: profile.photo, fit: [72, 96] as [number, number], alignment: "right" as const }]
            : []),
        ],
        margin: [0, 0, 0, 6],
      },
      ...mainBlocks,
      ...(vis.skills && data.skills.length > 0
        ? [sectionHeader(L.skills), { text: data.skills.join(" • "), fontSize: 9.5, color: "#334155" }]
        : []),
      ...(vis.languages && data.languages.length > 0
        ? [
            sectionHeader(L.languages),
            {
              text: data.languages.map((l) => `${l.name} (${l.level})`).join(" • "),
              fontSize: 9.5,
              color: "#334155",
            },
          ]
        : []),
    ],
  };
}

export async function exportResumePdf(profile: SharedProfile, data: ResumeData): Promise<void> {
  const def = buildResumePdfDefinition(profile, data);
  const slug = (profile.fullName || "rezyume").trim().replace(/\s+/g, "_");
  await downloadVectorPdf(def, `Rezyume_${slug}.pdf`);
}

export function buildResumeDocx(profile: SharedProfile, data: ResumeData): Document {
  const L = RESUME_LABELS[data.docLang] ?? RESUME_LABELS["uz-Latn"];
  const accentHex = (data.accentColor || "#4f46e5").replace("#", "");
  const vis = data.visibleSections;
  const FONT = "Calibri";

  const contacts = [profile.phone, profile.email, data.telegram, data.website, profile.address].filter(
    Boolean
  );

  const heading = (text: string) =>
    new Paragraph({
      spacing: { before: 220, after: 80 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: accentHex },
      },
      children: [new TextRun({ text, bold: true, font: FONT, size: 22, color: accentHex })],
    });

  const children: Paragraph[] = [];

  const imgBytes = vis.photo ? dataUrlToUint8Array(profile.photo) : null;
  if (imgBytes) {
    children.push(
      new Paragraph({
        children: [
          new ImageRun({
            data: imgBytes,
            type: detectImageType(profile.photo),
            transformation: { width: 84, height: 112 },
          }),
        ],
      })
    );
  }

  children.push(
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: profile.fullName || "F.I.Sh.",
          bold: true,
          font: FONT,
          size: 36,
          color: "0F172A",
        }),
      ],
    })
  );

  if (data.jobTitle) {
    children.push(
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({ text: data.jobTitle, bold: true, font: FONT, size: 24, color: accentHex }),
        ],
      })
    );
  }

  if (contacts.length > 0) {
    children.push(
      new Paragraph({
        spacing: { after: 120 },
        children: [
          new TextRun({ text: contacts.join("  |  "), font: FONT, size: 19, color: "475569" }),
        ],
      })
    );
  }

  if (vis.summary && data.summary) {
    children.push(heading(L.summary));
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: data.summary, font: FONT, size: 21 })],
      })
    );
  }

  if (vis.experience && data.experiences.length > 0) {
    children.push(heading(L.experience));
    for (const exp of data.experiences) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 20 },
          children: [
            new TextRun({ text: exp.role || "", bold: true, font: FONT, size: 22 }),
            new TextRun({ text: exp.company ? ` — ${exp.company}` : "", font: FONT, size: 21, color: accentHex }),
            new TextRun({ text: exp.period ? ` (${exp.period})` : "", font: FONT, size: 19, color: "64748B" }),
          ],
        })
      );
      if (exp.description) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [new TextRun({ text: exp.description, font: FONT, size: 20 })],
          })
        );
      }
    }
  }

  if (vis.education && data.educations.length > 0) {
    children.push(heading(L.education));
    for (const edu of data.educations) {
      children.push(
        new Paragraph({
          spacing: { before: 60, after: 40 },
          children: [
            new TextRun({ text: edu.institution || "", bold: true, font: FONT, size: 21 }),
            new TextRun({ text: edu.degree ? ` — ${edu.degree}` : "", font: FONT, size: 20 }),
            new TextRun({ text: edu.period ? ` (${edu.period})` : "", font: FONT, size: 19, color: "64748B" }),
          ],
        })
      );
    }
  }

  if (vis.skills && data.skills.length > 0) {
    children.push(heading(L.skills));
    children.push(
      new Paragraph({
        children: [new TextRun({ text: data.skills.join(" • "), font: FONT, size: 20 })],
      })
    );
  }

  if (vis.languages && data.languages.length > 0) {
    children.push(heading(L.languages));
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: data.languages.map((l) => `${l.name} (${l.level})`).join(" • "),
            font: FONT,
            size: 20,
          }),
        ],
      })
    );
  }

  if (vis.certifications && data.certifications.length > 0) {
    children.push(heading(L.certifications));
    for (const cert of data.certifications.filter(Boolean)) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          children: [new TextRun({ text: cert, font: FONT, size: 20 })],
        })
      );
    }
  }

  return new Document({
    sections: [
      {
        properties: {
          page: { margin: { top: 720, right: 720, bottom: 720, left: 720 } },
        },
        children,
      },
    ],
  });
}

export async function exportResumeDocx(profile: SharedProfile, data: ResumeData): Promise<void> {
  const doc = buildResumeDocx(profile, data);
  const slug = (profile.fullName || "rezyume").trim().replace(/\s+/g, "_");
  await downloadDocxDocument(doc, `Rezyume_${slug}.docx`);
}
