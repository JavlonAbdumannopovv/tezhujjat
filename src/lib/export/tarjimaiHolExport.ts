import type { TDocumentDefinitions } from "pdfmake/interfaces";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import type { SharedProfile, TarjimaiHolData } from "@/types/documents";
import {
  generateTarjimaiHolParagraphs,
  getTarjimaiHolTitle,
} from "@/lib/samples/tarjimaiHolSamples";
import { downloadVectorPdf } from "./pdfHelper";
import { downloadDocxDocument } from "./docxHelper";

const FONT = "Times New Roman";

export function buildTarjimaiHolPdfDefinition(
  profile: SharedProfile,
  data: TarjimaiHolData
): TDocumentDefinitions {
  const title = getTarjimaiHolTitle(data.docLang);
  const paragraphs = generateTarjimaiHolParagraphs(profile, data);
  const signLabel =
    data.docLang === "ru"
      ? "Подпись: ____________"
      : data.docLang === "uz-Cyrl"
        ? "Имзо: ____________"
        : "Imzo: ____________";

  return {
    pageSize: "A4",
    pageMargins: [70, 56, 48, 56],
    defaultStyle: {
      fontSize: 12,
      lineHeight: 1.45,
    },
    content: [
      {
        text: title,
        bold: true,
        fontSize: 14,
        alignment: "center",
        margin: [0, 0, 0, 22],
      },
      ...paragraphs.map((p) => ({
        text: `        ${p}`,
        alignment: "justify" as const,
        margin: [0, 0, 0, 10] as [number, number, number, number],
      })),
      {
        columns: [
          { width: "50%", text: signLabel, alignment: "left" },
          { width: "50%", text: data.date || "___.___.202_", alignment: "right" },
        ],
        margin: [0, 32, 0, 0],
      },
    ],
  };
}

export async function exportTarjimaiHolPdf(
  profile: SharedProfile,
  data: TarjimaiHolData
): Promise<void> {
  const def = buildTarjimaiHolPdfDefinition(profile, data);
  const slug = (profile.fullName || "tarjimai_hol").trim().replace(/\s+/g, "_");
  await downloadVectorPdf(def, `Tarjimai_hol_${slug}.pdf`);
}

export function buildTarjimaiHolDocx(profile: SharedProfile, data: TarjimaiHolData): Document {
  const title = getTarjimaiHolTitle(data.docLang);
  const paragraphs = generateTarjimaiHolParagraphs(profile, data);
  const signLabel =
    data.docLang === "ru"
      ? "Подпись: ____________"
      : data.docLang === "uz-Cyrl"
        ? "Имзо: ____________"
        : "Imzo: ____________";

  const noBorders = {
    top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  };

  const footerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [new TextRun({ text: signLabel, font: FONT, size: 24 })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [new TextRun({ text: data.date || "___.___.202_", font: FONT, size: 24 })],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  return new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1134, right: 850, bottom: 1134, left: 1701 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 360 },
            children: [new TextRun({ text: title, bold: true, font: FONT, size: 28 })],
          }),
          ...paragraphs.map(
            (p) =>
              new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                indent: { firstLine: 720 },
                spacing: { after: 180, line: 340 },
                children: [new TextRun({ text: p, font: FONT, size: 24 })],
              })
          ),
          new Paragraph({ spacing: { before: 480 } }),
          footerTable,
        ],
      },
    ],
  });
}

export async function exportTarjimaiHolDocx(
  profile: SharedProfile,
  data: TarjimaiHolData
): Promise<void> {
  const doc = buildTarjimaiHolDocx(profile, data);
  const slug = (profile.fullName || "tarjimai_hol").trim().replace(/\s+/g, "_");
  await downloadDocxDocument(doc, `Tarjimai_hol_${slug}.docx`);
}
