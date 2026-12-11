"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, Eye, FileDown, FileText, PenLine, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { A4PreviewWrapper } from "./A4PreviewWrapper";
import { ExportToolbar } from "./ExportToolbar";
import type { Locale } from "@/lib/i18n/types";

interface SplitScreenLayoutProps {
  title: string;
  accentClass?: string;
  docLang: Locale;
  onDocLangChange: (lang: Locale) => void;
  onFillSample: () => void;
  onExportPdf: () => Promise<void> | void;
  onExportDocx: () => Promise<void> | void;
  form: React.ReactNode;
  preview: React.ReactNode;
}

export function SplitScreenLayout({
  title,
  accentClass = "from-indigo-600 to-violet-600",
  docLang,
  onDocLangChange,
  onFillSample,
  onExportPdf,
  onExportDocx,
  form,
  preview,
}: SplitScreenLayoutProps) {
  const { t } = useTranslation();
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [isTelegramWebView, setIsTelegramWebView] = useState(false);
  const [mobileExporting, setMobileExporting] = useState<"pdf" | "docx" | null>(null);

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setIsTelegramWebView(/Telegram/i.test(navigator.userAgent));
    }
  }, []);

  const handleMobilePdf = async () => {
    try {
      setMobileExporting("pdf");
      await onExportPdf();
    } finally {
      setMobileExporting(null);
    }
  };

  const handleMobileDocx = async () => {
    try {
      setMobileExporting("docx");
      await onExportDocx();
    } finally {
      setMobileExporting(null);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      {isTelegramWebView && (
        <div className="no-print flex items-center justify-center gap-2 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{t.editor.telegramNotice}</span>
        </div>
      )}

      <ExportToolbar
        title={title}
        accentClass={accentClass}
        docLang={docLang}
        onDocLangChange={onDocLangChange}
        onFillSample={onFillSample}
        onExportPdf={onExportPdf}
        onExportDocx={onExportDocx}
      />

      {/* Mobile Tab Bar (< 1024px) */}
      <div className="no-print flex border-b border-slate-200 bg-white lg:hidden dark:border-slate-800 dark:bg-slate-950">
        <button
          type="button"
          data-testid="mobile-tab-edit"
          onClick={() => setMobileTab("edit")}
          className={`flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-colors ${
            mobileTab === "edit"
              ? "border-b-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <PenLine className="h-4 w-4" />
          <span>{t.editor.tabEdit}</span>
        </button>
        <button
          type="button"
          data-testid="mobile-tab-preview"
          onClick={() => setMobileTab("preview")}
          className={`flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-colors ${
            mobileTab === "preview"
              ? "border-b-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <Eye className="h-4 w-4" />
          <span>{t.editor.tabPreview}</span>
        </button>
      </div>

      {/* Main Split Area */}
      <div className="flex flex-1 flex-col lg:h-[calc(100vh-8.25rem)] lg:flex-row lg:overflow-hidden">
        {/* Left: Form */}
        <div
          className={`no-print w-full flex-1 overflow-y-auto border-r border-slate-200 bg-slate-50/70 p-4 pb-24 sm:p-5 lg:block lg:w-[45%] lg:flex-none lg:pb-8 dark:border-slate-800 dark:bg-slate-950 ${
            mobileTab === "edit" ? "block" : "hidden"
          }`}
        >
          <div className="mb-3 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{t.brand.privacyBadge}</span>
          </div>
          {form}
        </div>

        {/* Right: Live A4 Preview */}
        <div
          className={`w-full flex-1 pb-20 lg:block lg:w-[55%] lg:pb-0 ${
            mobileTab === "preview" ? "block" : "hidden"
          }`}
        >
          <A4PreviewWrapper>{preview}</A4PreviewWrapper>
        </div>
      </div>

      {/* Sticky Mobile Export Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <button
          type="button"
          data-testid="mobile-btn-download-docx"
          disabled={mobileExporting !== null}
          onClick={handleMobileDocx}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white shadow-xs disabled:opacity-60"
        >
          <FileText className="h-4 w-4" />
          <span>{mobileExporting === "docx" ? t.editor.exporting : t.editor.downloadDocx}</span>
        </button>
        <button
          type="button"
          data-testid="mobile-btn-download-pdf"
          disabled={mobileExporting !== null}
          onClick={handleMobilePdf}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r ${accentClass} py-2.5 text-xs font-semibold text-white shadow-xs disabled:opacity-60`}
        >
          <FileDown className="h-4 w-4" />
          <span>{mobileExporting === "pdf" ? t.editor.exporting : t.editor.downloadPdf}</span>
        </button>
      </div>
    </div>
  );
}
