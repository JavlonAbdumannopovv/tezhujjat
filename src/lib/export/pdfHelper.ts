import type { TDocumentDefinitions } from "pdfmake/interfaces";

/**
 * Dynamically loads pdfmake + Roboto vfs_fonts (supports full Uzbek Latin & Cyrillic)
 * in the browser and triggers a real vector PDF download.
 */
export async function downloadVectorPdf(
  docDefinition: TDocumentDefinitions,
  filename: string
): Promise<void> {
  const pdfMakeModule = await import("pdfmake/build/pdfmake");
  const pdfFontsModule = await import("pdfmake/build/vfs_fonts");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfMake: any = pdfMakeModule.default ?? pdfMakeModule;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fonts: any = pdfFontsModule.default ?? pdfFontsModule;

  if (typeof pdfMake.addVirtualFileSystem === "function") {
    pdfMake.addVirtualFileSystem(fonts);
  } else if (fonts?.pdfMake?.vfs) {
    pdfMake.vfs = fonts.pdfMake.vfs;
  } else if (fonts?.vfs) {
    pdfMake.vfs = fonts.vfs;
  } else {
    pdfMake.vfs = fonts;
  }

  const safeName = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
  const pdfDoc = pdfMake.createPdf(docDefinition);
  if (typeof pdfDoc.download === "function") {
    const maybePromise = pdfDoc.download(safeName);
    if (maybePromise && typeof maybePromise.then === "function") {
      await maybePromise;
    }
  }
}
