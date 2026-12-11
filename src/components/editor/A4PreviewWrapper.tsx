"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";

interface A4PreviewWrapperProps {
  children: React.ReactNode;
}

const A4_WIDTH_PX = 794;

export function A4PreviewWrapper({ children }: A4PreviewWrapperProps) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [autoScale, setAutoScale] = useState(0.75);
  const [manualZoom, setManualZoom] = useState<number | null>(null);
  const [contentHeight, setContentHeight] = useState(1123);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = Math.max(el.clientWidth - 24, 280);
      const next = Math.min(availableWidth / A4_WIDTH_PX, 1);
      setAutoScale(Number(next.toFixed(3)));
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const inner = contentRef.current;
    if (!inner) return;
    const updateH = () => setContentHeight(inner.scrollHeight || 1123);
    updateH();
    const ro = new ResizeObserver(updateH);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [children]);

  const scale = manualZoom ?? autoScale;

  return (
    <div className="flex h-full flex-col">
      {/* Zoom Bar */}
      <div className="no-print flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/90">
        <span className="font-medium text-slate-500 dark:text-slate-400">
          A4 Preview • {Math.round(scale * 100)}%
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setManualZoom(Math.max(0.35, Number((scale - 0.1).toFixed(2))))}
            title={t.editor.zoomOut}
            aria-label={t.editor.zoomOut}
            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setManualZoom(null)}
            title={t.editor.zoomFit}
            aria-label={t.editor.zoomFit}
            className="rounded-md px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setManualZoom(Math.min(1.25, Number((scale + 0.1).toFixed(2))))}
            title={t.editor.zoomIn}
            aria-label={t.editor.zoomIn}
            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Workspace */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto bg-slate-200/70 p-3 sm:p-6 dark:bg-slate-900"
      >
        <div
          className="mx-auto"
          style={{
            width: `${A4_WIDTH_PX * scale}px`,
            height: `${contentHeight * scale}px`,
          }}
        >
          <div
            ref={contentRef}
            data-testid="a4-preview-root"
            style={{
              width: `${A4_WIDTH_PX}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className="space-y-6"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
