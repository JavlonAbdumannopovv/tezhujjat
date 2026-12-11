"use client";

import React from "react";
import { SplitScreenLayout } from "@/components/editor/SplitScreenLayout";
import { ResumeForm } from "@/components/documents/rezyume/ResumeForm";
import { ResumePreview } from "@/components/documents/rezyume/ResumePreview";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { getResumeSample } from "@/lib/samples/resumeSamples";
import { exportResumeDocx, exportResumePdf } from "@/lib/export/resumeExport";

export default function RezyumePage() {
  const { t } = useTranslation();
  const { profile, resume, updateProfile, updateResume } = useDocumentStore();

  const handleFillSample = () => {
    const sample = getResumeSample(resume.docLang);
    updateProfile(sample.profile);
    updateResume(sample.resume);
  };

  return (
    <SplitScreenLayout
      title={t.nav.rezyume}
      accentClass="from-emerald-600 to-teal-600"
      docLang={resume.docLang}
      onDocLangChange={(docLang) => updateResume({ docLang })}
      onFillSample={handleFillSample}
      onExportPdf={() => exportResumePdf(profile, resume)}
      onExportDocx={() => exportResumeDocx(profile, resume)}
      form={<ResumeForm />}
      preview={<ResumePreview />}
    />
  );
}
