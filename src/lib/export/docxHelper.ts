import { Document, Packer } from "docx";
import { saveAs } from "file-saver";

/**
 * Converts a base64 data URL (image/jpeg or image/png) to Uint8Array for docx ImageRun.
 */
export function dataUrlToUint8Array(dataUrl: string): Uint8Array | null {
  if (!dataUrl || !dataUrl.includes(",")) return null;
  try {
    const base64 = dataUrl.split(",")[1];
    const binary =
      typeof atob === "function"
        ? atob(base64)
        : Buffer.from(base64, "base64").toString("binary");
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export function detectImageType(dataUrl: string): "jpg" | "png" {
  if (dataUrl.startsWith("data:image/png")) return "png";
  return "jpg";
}

export async function downloadDocxDocument(doc: Document, filename: string): Promise<void> {
  const blob = await Packer.toBlob(doc);
  const safeName = filename.endsWith(".docx") ? filename : `${filename}.docx`;
  saveAs(blob, safeName);
}
