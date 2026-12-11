"use client";

import React from "react";
import { SplitScreenLayout } from "@/components/editor/SplitScreenLayout";
import { ObyektivkaForm } from "@/components/documents/obyektivka/ObyektivkaForm";
import { ObyektivkaPreview } from "@/components/documents/obyektivka/ObyektivkaPreview";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { getObyektivkaSample } from "@/lib/samples/obyektivkaSamples";
import { exportObyektivkaPdf } from "@/lib/export/obyektivkaPdf";
import { exportObyektivkaDocx } from "@/lib/export/obyektivkaDocx";

export default function ObyektivkaPage() {
  const { t } = useTranslation();
  const { profile, obyektivka, updateProfile, updateObyektivka } = useDocumentStore();

  const handleFillSample = () => {
    const sample = getObyektivkaSample(obyektivka.docLang);
    updateProfile(sample.profile);
    updateObyektivka(sample.obyektivka);
  };

  return (
    <SplitScreenLayout
      title={t.nav.obyektivka}
      accentClass="from-indigo-600 to-blue-600"
      docLang={obyektivka.docLang}
      onDocLangChange={(docLang) => updateObyektivka({ docLang })}
      onFillSample={handleFillSample}
      onExportPdf={() => exportObyektivkaPdf(profile, obyektivka)}
      onExportDocx={() => exportObyektivkaDocx(profile, obyektivka)}
      form={<ObyektivkaForm />}
      preview={<ObyektivkaPreview />}
    />
  );
}
