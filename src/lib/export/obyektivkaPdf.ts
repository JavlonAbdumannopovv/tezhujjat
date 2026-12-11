import type { Content, TableCell, TDocumentDefinitions } from "pdfmake/interfaces";
import type { ObyektivkaData, SharedProfile } from "@/types/documents";
import { OBYEKTIVKA_LABELS } from "@/lib/samples/obyektivkaSamples";
import { downloadVectorPdf } from "./pdfHelper";

export function buildObyektivkaPdfDefinition(
  profile: SharedProfile,
  data: ObyektivkaData
): TDocumentDefinitions {
  const L = OBYEKTIVKA_LABELS[data.docLang] ?? OBYEKTIVKA_LABELS["uz-Latn"];
  const val = (s?: string) => (s && s.trim().length > 0 ? s.trim() : L.emptyDash);

  const infoColumn: Content = {
    stack: [
      ...(data.currentPositionSince || profile.currentJob
        ? [
            {
              text: data.currentPositionSince || "",
              bold: true,
              margin: [0, 0, 0, 2] as [number, number, number, number],
            },
            {
              text: profile.currentJob || "",
              margin: [0, 0, 0, 8] as [number, number, number, number],
            },
          ]
        : []),
      {
        columns: [
          {
            width: "50%",
            stack: [
              { text: L.birthDate, bold: true },
              { text: val(profile.birthDate), margin: [0, 0, 0, 6] },
              { text: L.nationality, bold: true },
              { text: val(profile.nationality), margin: [0, 0, 0, 6] },
              { text: L.education, bold: true },
              { text: val(data.educationLevel), margin: [0, 0, 0, 6] },
            ],
          },
          {
            width: "50%",
            stack: [
              { text: L.birthPlace, bold: true },
              { text: val(profile.birthPlace), margin: [0, 0, 0, 6] },
              { text: L.party, bold: true },
              { text: val(data.partyMembership), margin: [0, 0, 0, 6] },
              { text: L.graduated, bold: true },
              { text: val(data.graduatedFrom), margin: [0, 0, 0, 6] },
            ],
          },
        ],
        columnGap: 10,
      },
    ],
  };

  const topBlock: Content = profile.photo
    ? {
        columns: [
          { width: "*", stack: [infoColumn] },
          {
            width: 85,
            image: profile.photo,
            fit: [85, 113],
            alignment: "right",
          },
        ],
        columnGap: 12,
      }
    : infoColumn;

  const workRows = data.workHistory.map((w) => [
    { text: w.period, bold: false, width: 95 },
    { text: w.position },
  ]);

  const relativesTitle =
    data.docLang === "ru"
      ? `${L.relativesTitlePrefix}${profile.fullName || "..."}`
      : `${profile.fullName || "..."}${L.relativesTitleSuffix}`;

  const relativesTableBody: TableCell[][] = [
    [
      { text: L.colRelation, bold: true, alignment: "center" as const },
      { text: L.colFullName, bold: true, alignment: "center" as const },
      { text: L.colBirth, bold: true, alignment: "center" as const },
      { text: L.colWork, bold: true, alignment: "center" as const },
      { text: L.colAddress, bold: true, alignment: "center" as const },
    ],
    ...(data.relatives.length > 0
      ? data.relatives.map((r): TableCell[] => [
          { text: r.relation, alignment: "center" as const },
          { text: r.fullName },
          { text: r.birthInfo },
          { text: r.workplace },
          { text: r.address },
        ])
      : [[{ text: L.emptyDash, colSpan: 5, alignment: "center" as const }, "", "", "", ""]]),
  ];

  return {
    pageSize: "A4",
    pageMargins: [48, 36, 36, 36],
    defaultStyle: {
      fontSize: 10.5,
      lineHeight: 1.2,
    },
    content: [
      { text: L.docTitle, bold: true, fontSize: 13, alignment: "center", margin: [0, 0, 0, 4] },
      {
        text: profile.fullName || "________________________________",
        bold: true,
        fontSize: 12,
        alignment: "center",
        margin: [0, 0, 0, 12],
      },
      topBlock,
      {
        text: [{ text: `${L.specialty} `, bold: true }, val(data.specialty)],
        margin: [0, 4, 0, 4],
      },
      {
        columns: [
          {
            width: "50%",
            stack: [
              { text: L.academicDegree, bold: true },
              { text: val(data.academicDegree), margin: [0, 0, 0, 4] },
              { text: L.languages, bold: true },
              { text: val(data.foreignLanguages), margin: [0, 0, 0, 4] },
            ],
          },
          {
            width: "50%",
            stack: [
              { text: L.academicTitle, bold: true },
              { text: val(data.academicTitle), margin: [0, 0, 0, 4] },
            ],
          },
        ],
        columnGap: 10,
      },
      {
        text: [{ text: `${L.awards} `, bold: true }, val(data.stateAwards)],
        margin: [0, 2, 0, 4],
      },
      {
        text: [{ text: `${L.deputy} `, bold: true }, val(data.deputyStatus)],
        margin: [0, 2, 0, 10],
      },
      {
        text: L.workHistoryTitle,
        bold: true,
        fontSize: 11,
        alignment: "center",
        margin: [0, 6, 0, 6],
      },
      ...(workRows.length > 0
        ? [
            {
              table: {
                widths: [95, "*"],
                dontBreakRows: true,
                body: workRows,
              },
              layout: "noBorders",
            } as Content,
          ]
        : [{ text: L.emptyDash, alignment: "center" as const }]),
      // Page 2: Relatives table (always starts on new page)
      {
        text: relativesTitle,
        bold: true,
        fontSize: 11.5,
        alignment: "center",
        pageBreak: "before",
        margin: [0, 0, 0, 10],
      },
      {
        table: {
          headerRows: 1,
          dontBreakRows: true,
          widths: ["13%", "22%", "18%", "24%", "23%"],
          body: relativesTableBody,
        },
        fontSize: 9.5,
      },
    ],
  };
}

export async function exportObyektivkaPdf(
  profile: SharedProfile,
  data: ObyektivkaData
): Promise<void> {
  const def = buildObyektivkaPdfDefinition(profile, data);
  const slug = (profile.fullName || "obyektivka").trim().replace(/\s+/g, "_");
  await downloadVectorPdf(def, `Obyektivka_${slug}.pdf`);
}
