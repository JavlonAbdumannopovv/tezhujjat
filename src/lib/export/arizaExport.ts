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
import type { ArizaData, SharedProfile } from "@/types/documents";
import { generateArizaBody, getArizaTitle } from "@/lib/samples/arizaSamples";
import { downloadVectorPdf } from "./pdfHelper";
import { downloadDocxDocument } from "./docxHelper";

const FONT = "Times New Roman";

function getFromPrefix(lang: ArizaData["docLang"]): string {
  return lang === "ru" ? "от " : "";
}

function getFromSuffix(lang: ArizaData["docLang"]): string {
  return lang === "uz-Cyrl" ? "дан" : lang === "uz-Latn" ? "dan" : "";
}

export function buildArizaPdfDefinition(
  profile: SharedProfile,
  data: ArizaData
): TDocumentDefinitions {
  const title = getArizaTitle(data.arizaType, data.docLang);
  const body = generateArizaBody(profile, data);
  const signLabel =
    data.docLang === "ru" ? "Подпись: ____________" : data.docLang === "uz-Cyrl" ? "Имзо: ____________" : "Imzo: ____________";

  return {
    pageSize: "A4",
    pageMargins: [70, 56, 48, 56],
    defaultStyle: {
      fontSize: 12,
      lineHeight: 1.45,
    },
    content: [
      {
        columns: [
          { width: "45%", text: "" },
          {
            width: "55%",
            stack: [
              { text: data.recipientOrg || "__________________________" },
              { text: data.recipientName || "__________________________", margin: [0, 0, 0, 8] },
              ...(data.senderPosition ? [{ text: data.senderPosition }] : []),
              {
                text: `${getFromPrefix(data.docLang)}${profile.fullName || "________________________"}${getFromSuffix(data.docLang)}`,
              },
              ...(profile.address ? [{ text: profile.address, fontSize: 10.5 }] : []),
            ],
          },
        ],
        margin: [0, 0, 0, 48],
      },
      {
        text: title,
        bold: true,
        fontSize: 14,
        alignment: "center",
        margin: [0, 0, 0, 22],
      },
      {
        text: `        ${body}`,
        alignment: "justify",
        margin: [0, 0, 0, 48],
      },
      {
        columns: [
          { width: "50%", text: signLabel, alignment: "left" },
          { width: "50%", text: data.date || "___.___.202_", alignment: "right" },
        ],
      },
    ],
  };
}

export async function exportArizaPdf(profile: SharedProfile, data: ArizaData): Promise<void> {
  const def = buildArizaPdfDefinition(profile, data);
  const slug = (profile.fullName || data.arizaType).trim().replace(/\s+/g, "_");
  await downloadVectorPdf(def, `Ariza_${slug}.pdf`);
}

export function buildArizaDocx(profile: SharedProfile, data: ArizaData): Document {
  const title = getArizaTitle(data.arizaType, data.docLang);
  const body = generateArizaBody(profile, data);
  const signLabel =
    data.docLang === "ru" ? "Подпись: ____________" : data.docLang === "uz-Cyrl" ? "Имзо: ____________" : "Imzo: ____________";

  const noBorders = {
    top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  };

  const headerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 46, type: WidthType.PERCENTAGE },
            children: [new Paragraph("")],
          }),
          new TableCell({
            width: { size: 54, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [new TextRun({ text: data.recipientOrg || "______________________", font: FONT, size: 24 })],
              }),
              new Paragraph({
                spacing: { after: 140 },
                children: [new TextRun({ text: data.recipientName || "______________________", font: FONT, size: 24 })],
              }),
              ...(data.senderPosition
                ? [
                    new Paragraph({
                      children: [new TextRun({ text: data.senderPosition, font: FONT, size: 24 })],
                    }),
                  ]
                : []),
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${getFromPrefix(data.docLang)}${profile.fullName || "____________________"}${getFromSuffix(data.docLang)}`,
                    font: FONT,
                    size: 24,
                  }),
                ],
              }),
              ...(profile.address
                ? [
                    new Paragraph({
                      children: [new TextRun({ text: profile.address, font: FONT, size: 22 })],
                    }),
                  ]
                : []),
            ],
          }),
        ],
      }),
    ],
  });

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
          headerTable,
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 720, after: 360 },
            children: [new TextRun({ text: title, bold: true, font: FONT, size: 28 })],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { firstLine: 720 },
            spacing: { after: 720, line: 340 },
            children: [new TextRun({ text: body, font: FONT, size: 24 })],
          }),
          footerTable,
        ],
      },
    ],
  });
}

export async function exportArizaDocx(profile: SharedProfile, data: ArizaData): Promise<void> {
  const doc = buildArizaDocx(profile, data);
  const slug = (profile.fullName || data.arizaType).trim().replace(/\s+/g, "_");
  await downloadDocxDocument(doc, `Ariza_${slug}.docx`);
}
