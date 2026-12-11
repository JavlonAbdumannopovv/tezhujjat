"use client";

import React from "react";
import { SplitScreenLayout } from "@/components/editor/SplitScreenLayout";
import { TarjimaiHolForm } from "@/components/documents/tarjimai-hol/TarjimaiHolForm";
import { TarjimaiHolPreview } from "@/components/documents/tarjimai-hol/TarjimaiHolPreview";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { getTarjimaiHolSample } from "@/lib/samples/tarjimaiHolSamples";
import {
  exportTarjimaiHolDocx,
  exportTarjimaiHolPdf,
} from "@/lib/export/tarjimaiHolExport";

export default function TarjimaiHolPage() {
  const { t } = useTranslation();
  const { profile, tarjimaiHol, updateProfile, updateTarjimaiHol } = useDocumentStore();

  const handleFillSample = () => {
    const sample = getTarjimaiHolSample(tarjimaiHol.docLang);
    updateProfile(sample.profile);
    updateTarjimaiHol(sample.tarjimaiHol);
  };

  return (
    <SplitScreenLayout
      title={t.nav.tarjimaiHol}
      accentClass="from-amber-500 to-orange-600"
      docLang={tarjimaiHol.docLang}
      onDocLangChange={(docLang) => updateTarjimaiHol({ docLang })}
      onFillSample={handleFillSample}
      onExportPdf={() => exportTarjimaiHolPdf(profile, tarjimaiHol)}
      onExportDocx={() => exportTarjimaiHolDocx(profile, tarjimaiHol)}
      form={<TarjimaiHolForm />}
      preview={<TarjimaiHolPreview />}
    />
  );
}
