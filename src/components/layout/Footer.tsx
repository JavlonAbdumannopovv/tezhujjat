"use client";

import React from "react";
import Link from "next/link";
import { FileText, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="no-print border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <FileText className="h-4 w-4" />
              </span>
              <span className="text-base">{t.brand.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.desc}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
              {t.footer.documents}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/obyektivka" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.obyektivka}
                </Link>
              </li>
              <li>
                <Link href="/rezyume" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.rezyume}
                </Link>
              </li>
              <li>
                <Link href="/ariza" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.ariza}
                </Link>
              </li>
              <li>
                <Link
                  href="/tarjimai-hol"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {t.nav.tarjimaiHol}
                </Link>
              </li>
            </ul>
          </div>

          {/* Privacy */}
          <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/5">
            <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>{t.footer.privacyTitle}</span>
            </div>
            <p className="text-xs leading-relaxed text-emerald-700/90 dark:text-emerald-300/80">
              {t.footer.privacyText}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
