import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarjimai hol (Avtobiografiya) yaratish — Aqlli yig‘uvchi",
  description:
    "Oddiy savollarga javob berib, rasmiy va adabiy Tarjimai hol (Avtobiografiya) hujjatini PDF va Word formatida bepul yuklab oling.",
};

export default function TarjimaiHolLayout({ children }: { children: React.ReactNode }) {
  return children;
}
