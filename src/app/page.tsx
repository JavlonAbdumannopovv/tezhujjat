"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Briefcase,
  ChevronDown,
  FileBadge,
  FileCheck2,
  FileText,
  Languages,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";

export default function HomePage() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toolCards = [
    {
      href: "/obyektivka",
      testId: "tool-card-obyektivka",
      icon: FileBadge,
      gradient: "from-indigo-600 to-blue-600",
      badgeClass:
        "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
      borderHover: "hover:border-indigo-300 dark:hover:border-indigo-500/50",
      ...t.tools.obyektivka,
    },
    {
      href: "/rezyume",
      testId: "tool-card-rezyume",
      icon: Briefcase,
      gradient: "from-emerald-600 to-teal-600",
      badgeClass:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
      borderHover: "hover:border-emerald-300 dark:hover:border-emerald-500/50",
      ...t.tools.rezyume,
    },
    {
      href: "/ariza",
      testId: "tool-card-ariza",
      icon: FileText,
      gradient: "from-violet-600 to-purple-600",
      badgeClass:
        "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
      borderHover: "hover:border-violet-300 dark:hover:border-violet-500/50",
      ...t.tools.ariza,
    },
    {
      href: "/tarjimai-hol",
      testId: "tool-card-tarjimai-hol",
      icon: BookOpenText,
      gradient: "from-amber-500 to-orange-600",
      badgeClass:
        "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
      borderHover: "hover:border-amber-300 dark:hover:border-amber-500/50",
      ...t.tools.tarjimaiHol,
    },
  ];

  const featureIcons = [Zap, Lock, FileCheck2, Languages];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/60 via-white to-slate-50 dark:border-slate-800/80 dark:from-indigo-950/30 dark:via-slate-950 dark:to-slate-950">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.hero.badge}</span>
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {t.hero.title}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/obyektivka"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:scale-[1.01] hover:opacity-95"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{t.brand.privacyBadge}</span>
            </div>
          </div>

          {/* Tool Grid (iLovePDF-inspired instant entry) */}
          <div id="tools" className="mt-14 scroll-mt-20">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t.tools.sectionTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {t.tools.sectionSubtitle}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {toolCards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    data-testid={card.testId}
                    className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${card.borderHover}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-sm`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${card.badgeClass}`}
                        >
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {card.desc}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-transform group-hover:translate-x-1 dark:text-indigo-400">
                      <span>{t.tools.startBtn}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {t.features.sectionTitle}
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, idx) => {
            const Icon = featureIcons[idx] ?? Sparkles;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.faq.sectionTitle}
          </h2>

          <div className="mt-8 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    data-testid={`faq-item-${idx}`}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 sm:text-base dark:text-white dark:hover:bg-slate-800/60"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      data-testid={`faq-answer-${idx}`}
                      className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300"
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
