import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import type { ObyektivkaData, SharedProfile } from "@/types/documents";
import { OBYEKTIVKA_LABELS } from "@/lib/samples/obyektivkaSamples";
import { dataUrlToUint8Array, detectImageType, downloadDocxDocument } from "./docxHelper";

const FONT = "Times New Roman";

const NO_BORDERS = {
  top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
};

function labelValParagraph(label: string, value: string): Paragraph {
  return new Paragraph({
    spacing: { after: 80 },
    children: [
      new TextRun({ text: `${label} `, bold: true, font: FONT, size: 22 }),
      new TextRun({ text: value, font: FONT, size: 22 }),
    ],
  });
}

export function buildObyektivkaDocx(profile: SharedProfile, data: ObyektivkaData): Document {
  const L = OBYEKTIVKA_LABELS[data.docLang] ?? OBYEKTIVKA_LABELS["uz-Latn"];
  const val = (s?: string) => (s && s.trim().length > 0 ? s.trim() : L.emptyDash);

  const imgBytes = dataUrlToUint8Array(profile.photo);
  const photoCellChildren: Paragraph[] = imgBytes
    ? [
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [
            new ImageRun({
              data: imgBytes,
              type: detectImageType(profile.photo),
              transformation: { width: 105, height: 140 },
            }),
          ],
        }),
      ]
    : [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: L.photoPlaceholder, font: FONT, size: 18, color: "888888" })],
        }),
      ];

  const topTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 78, type: WidthType.PERCENTAGE },
            children: [
              ...(data.currentPositionSince
                ? [
                    new Paragraph({
                      children: [
                        new TextRun({ text: data.currentPositionSince, bold: true, font: FONT, size: 22 }),
                      ],
                    }),
                  ]
                : []),
              ...(profile.currentJob
                ? [
                    new Paragraph({
                      spacing: { after: 120 },
                      children: [new TextRun({ text: profile.currentJob, font: FONT, size: 22 })],
                    }),
                  ]
                : []),
              labelValParagraph(L.birthDate, val(profile.birthDate)),
              labelValParagraph(L.birthPlace, val(profile.birthPlace)),
              labelValParagraph(L.nationality, val(profile.nationality)),
              labelValParagraph(L.party, val(data.partyMembership)),
              labelValParagraph(L.education, val(data.educationLevel)),
              labelValParagraph(L.graduated, val(data.graduatedFrom)),
            ],
          }),
          new TableCell({
            width: { size: 22, type: WidthType.PERCENTAGE },
            children: photoCellChildren,
          }),
        ],
      }),
    ],
  });

  const workTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    rows:
      data.workHistory.length > 0
        ? data.workHistory.map(
            (w) =>
              new TableRow({
                cantSplit: true,
                children: [
                  new TableCell({
                    width: { size: 24, type: WidthType.PERCENTAGE },
                    children: [
                      new Paragraph({
                        spacing: { after: 60 },
                        children: [new TextRun({ text: w.period, font: FONT, size: 22 })],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 76, type: WidthType.PERCENTAGE },
                    children: [
                      new Paragraph({
                        spacing: { after: 60 },
                        children: [new TextRun({ text: w.position, font: FONT, size: 22 })],
                      }),
                    ],
                  }),
                ],
              })
          )
        : [
            new TableRow({
              children: [
                new TableCell({
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: L.emptyDash, font: FONT, size: 22 })],
                    }),
                  ],
                }),
              ],
            }),
          ],
  });

  const relativesTitle =
    data.docLang === "ru"
      ? `${L.relativesTitlePrefix}${profile.fullName || "..."}`
      : `${profile.fullName || "..."}${L.relativesTitleSuffix}`;

  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: [L.colRelation, L.colFullName, L.colBirth, L.colWork, L.colAddress].map(
      (col) =>
        new TableCell({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: col, bold: true, font: FONT, size: 20 })],
            }),
          ],
        })
    ),
  });

  const relRows =
    data.relatives.length > 0
      ? data.relatives.map(
          (r) =>
            new TableRow({
              cantSplit: true,
              children: [r.relation, r.fullName, r.birthInfo, r.workplace, r.address].map(
                (cellText, idx) =>
                  new TableCell({
                    children: [
                      new Paragraph({
                        alignment: idx === 0 ? AlignmentType.CENTER : AlignmentType.LEFT,
                        children: [new TextRun({ text: cellText || "", font: FONT, size: 20 })],
                      }),
                    ],
                  })
              ),
            })
        )
      : [
          new TableRow({
            children: [
              new TableCell({
                columnSpan: 5,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new TextRun({ text: L.emptyDash, font: FONT, size: 20 })],
                  }),
                ],
              }),
            ],
          }),
        ];

  const relativesTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...relRows],
  });

  return new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, right: 720, bottom: 720, left: 1134 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [new TextRun({ text: L.docTitle, bold: true, font: FONT, size: 26 })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: profile.fullName || "________________________________",
                bold: true,
                font: FONT,
                size: 24,
              }),
            ],
          }),
          topTable,
          labelValParagraph(L.specialty, val(data.specialty)),
          labelValParagraph(L.academicDegree, val(data.academicDegree)),
          labelValParagraph(L.academicTitle, val(data.academicTitle)),
          labelValParagraph(L.languages, val(data.foreignLanguages)),
          labelValParagraph(L.awards, val(data.stateAwards)),
          labelValParagraph(L.deputy, val(data.deputyStatus)),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 120 },
            children: [new TextRun({ text: L.workHistoryTitle, bold: true, font: FONT, size: 22 })],
          }),
          workTable,
          // Page 2
          new Paragraph({
            alignment: AlignmentType.CENTER,
            pageBreakBefore: true,
            spacing: { after: 180 },
            children: [new TextRun({ text: relativesTitle, bold: true, font: FONT, size: 23 })],
          }),
          relativesTable,
        ],
      },
    ],
  });
}

export async function exportObyektivkaDocx(
  profile: SharedProfile,
  data: ObyektivkaData
): Promise<void> {
  const doc = buildObyektivkaDocx(profile, data);
  const slug = (profile.fullName || "obyektivka").trim().replace(/\s+/g, "_");
  await downloadDocxDocument(doc, `Obyektivka_${slug}.docx`);
}
