import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Obyektivka (Ma’lumotnoma) yaratish — PDF va Word",
  description:
    "O‘zbekiston davlat standarti bo‘yicha 2 betli rasmiy Obyektivka (Ma’lumotnoma) ni 3x4 rasm va qarindoshlar jadvali bilan bepul onlayn tayyorlang.",
};

export default function ObyektivkaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
