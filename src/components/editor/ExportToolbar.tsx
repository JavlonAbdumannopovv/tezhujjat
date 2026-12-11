"use client";

import React, { useRef, useState } from "react";
import {
  Download,
  FileDown,
  FileText,
  Languages,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useDocumentStore } from "@/store/useDocumentStore";
import type { Locale } from "@/lib/i18n/types";

interface ExportToolbarProps {
  title: string;
  accentClass?: string;
  docLang: Locale;
  onDocLangChange: (lang: Locale) => void;
  onFillSample: () => void;
  onExportPdf: () => Promise<void> | void;
  onExportDocx: () => Promise<void> | void;
}

export function ExportToolbar({
  title,
  accentClass = "from-indigo-600 to-violet-600",
  docLang,
  onDocLangChange,
  onFillSample,
  onExportPdf,
  onExportDocx,
}: ExportToolbarProps) {
  const { t } = useTranslation();
  const {
    undoSnapshot,
    transliterateAll,
    undoTransliteration,
    exportBackupJson,
    importBackupJson,
    clearAll,
  } = useDocumentStore();

  const [exporting, setExporting] = useState<"pdf" | "docx" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handlePdf = async () => {
    try {
      setExporting("pdf");
      await onExportPdf();
    } finally {
      setExporting(null);
    }
  };

  const handleDocx = async () => {
    try {
      setExporting("docx");
      await onExportDocx();
    } finally {
      setExporting(null);
    }
  };

  const handleJsonBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tez-hujjat-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleJsonRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importBackupJson(String(reader.result ?? ""));
      showToast(ok ? t.editor.jsonRestored : t.editor.jsonError);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleClear = () => {
    if (typeof window === "undefined" || window.confirm(t.editor.clearConfirm)) {
      clearAll();
    }
  };

  const nextTranslitDir = docLang === "uz-Cyrl" ? "toLatn" : "toCyrl";
  const nextTranslitLabel =
    docLang === "uz-Cyrl" ? t.editor.translitToLatn : t.editor.translitToCyrl;

  return (
    <div className="no-print border-b border-slate-200 bg-white px-3 py-2.5 sm:px-5 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2">
        {/* Left: Title + Utility buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="mr-1 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            {title}
          </h1>

          {/* Doc Language */}
          <select
            aria-label={t.editor.docLang}
            data-testid="doc-lang-select"
            value={docLang}
            onChange={(e) => onDocLangChange(e.target.value as Locale)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="uz-Latn">O‘zbek (Lotin)</option>
            <option value="uz-Cyrl">Ўзбек (Кирилл)</option>
            <option value="ru">Русский</option>
          </select>

          {/* Fill Sample */}
          <button
            type="button"
            data-testid="btn-fill-sample"
            onClick={onFillSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.editor.fillSample}</span>
          </button>

          {/* 1-click Transliteration */}
          <button
            type="button"
            data-testid="btn-translit"
            onClick={() => transliterateAll(nextTranslitDir)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{nextTranslitLabel}</span>
          </button>

          {/* Undo Transliteration */}
          {undoSnapshot && (
            <button
              type="button"
              data-testid="btn-undo-translit"
              onClick={undoTransliteration}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.editor.undo}</span>
            </button>
          )}

          {/* JSON Backup & Restore */}
          <button
            type="button"
            data-testid="btn-json-backup"
            onClick={handleJsonBackup}
            title={t.editor.backupJson}
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{t.editor.backupJson}</span>
          </button>

          <button
            type="button"
            data-testid="btn-json-restore"
            onClick={() => fileInputRef.current?.click()}
            title={t.editor.restoreJson}
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{t.editor.restoreJson}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            data-testid="input-json-restore"
            onChange={handleJsonRestore}
            className="hidden"
          />

          {/* Clear All */}
          <button
            type="button"
            data-testid="btn-clear-all"
            onClick={handleClear}
            title={t.editor.clearAll}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-rose-500/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{t.editor.clearAll}</span>
          </button>
        </div>

        {/* Right: Primary Export Buttons (Desktop) */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => window.print()}
            title={t.editor.print}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{t.editor.print}</span>
          </button>

          <button
            type="button"
            data-testid="btn-download-docx"
            disabled={exporting !== null}
            onClick={handleDocx}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-opacity hover:bg-blue-700 disabled:opacity-60"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{exporting === "docx" ? t.editor.exporting : t.editor.downloadDocx}</span>
          </button>

          <button
            type="button"
            data-testid="btn-download-pdf"
            disabled={exporting !== null}
            onClick={handlePdf}
            className={`inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r ${accentClass} px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60`}
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{exporting === "pdf" ? t.editor.exporting : t.editor.downloadPdf}</span>
          </button>
        </div>
      </div>

      {toast && (
        <div
          data-testid="editor-toast"
          className="mt-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-center text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
