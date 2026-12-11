"use client";

import React from "react";
import { SplitScreenLayout } from "@/components/editor/SplitScreenLayout";
import { ArizaForm } from "@/components/documents/ariza/ArizaForm";
import { ArizaPreview } from "@/components/documents/ariza/ArizaPreview";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { getArizaSample } from "@/lib/samples/arizaSamples";
import { exportArizaDocx, exportArizaPdf } from "@/lib/export/arizaExport";

export default function ArizaPage() {
  const { t } = useTranslation();
  const { profile, ariza, updateProfile, updateAriza } = useDocumentStore();

  const handleFillSample = () => {
    const sample = getArizaSample(ariza.docLang);
    updateProfile(sample.profile);
    updateAriza(sample.ariza);
  };

  return (
    <SplitScreenLayout
      title={t.nav.ariza}
      accentClass="from-violet-600 to-purple-600"
      docLang={ariza.docLang}
      onDocLangChange={(docLang) => updateAriza({ docLang })}
      onFillSample={handleFillSample}
      onExportPdf={() => exportArizaPdf(profile, ariza)}
      onExportDocx={() => exportArizaDocx(profile, ariza)}
      form={<ArizaForm />}
      preview={<ArizaPreview />}
    />
  );
}
