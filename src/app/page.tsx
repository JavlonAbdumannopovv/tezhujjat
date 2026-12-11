"use client";

import React from "react";
import { useTranslation } from "@/lib/i18n/useTranslation";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          {t.hero.badge}
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {t.hero.title}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
            {t.hero.titleAccent}
          </span>
        </h1>
        <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-300">
          {t.hero.subtitle}
        </p>
      </div>
    </section>
  );
}
