import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rezyume (CV) yaratish — 3 ta zamonaviy shablon",
  description:
    "Klassik (ATS), Zamonaviy va Minimalist shablonlarda professional Rezyume (CV) yarating. 100% bepul PDF va Word (DOCX) yuklab olish.",
};

export default function RezyumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
