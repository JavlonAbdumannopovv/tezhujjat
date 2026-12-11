import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ariza namunasi va generatori — Ishga kirish, ta’til, bo‘shash",
  description:
    "Ishga kirish, mehnat ta’tili, o‘z hisobidan ta’til, ishdan bo‘shash va tushuntirish xati arizalarini 1 daqiqada to‘g‘ri A4 formatda tayyorlang.",
};

export default function ArizaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
