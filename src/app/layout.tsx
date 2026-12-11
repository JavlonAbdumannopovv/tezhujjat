import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Tez Hujjat — Obyektivka, Rezyume, Ariza va Tarjimai hol yaratish",
    template: "%s | Tez Hujjat",
  },
  description:
    "Obyektivka (Ma'lumotnoma), zamonaviy Rezyume (CV), Ariza va Tarjimai holni ro'yxatdan o'tishsiz, 100% bepul va maxfiy onlayn yarating. PDF va Word (DOCX) yuklab olish.",
  keywords: [
    "obyektivka",
    "ma'lumotnoma",
    "rezyume yaratish",
    "ariza namunasi",
    "tarjimai hol",
    "tez hujjat",
    "cv builder uzbekistan",
  ],
  openGraph: {
    title: "Tez Hujjat — Rasmiy va shaxsiy hujjatlarni 2 daqiqada yarating",
    description:
      "Obyektivka, Rezyume, Ariza va Tarjimai hol — 100% bepul, brauzerda lokal, PDF va DOCX eksport.",
    type: "website",
    locale: "uz_UZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" data-scroll-behavior="smooth" suppressHydrationWarning className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
