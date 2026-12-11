"use client";

import React from "react";
import { useDocumentStore } from "@/store/useDocumentStore";
import {
  generateTarjimaiHolParagraphs,
  getTarjimaiHolTitle,
} from "@/lib/samples/tarjimaiHolSamples";

export function TarjimaiHolPreview() {
  const { profile, tarjimaiHol } = useDocumentStore();
  const title = getTarjimaiHolTitle(tarjimaiHol.docLang);
  const paragraphs = generateTarjimaiHolParagraphs(profile, tarjimaiHol);

  const signLabel =
    tarjimaiHol.docLang === "ru"
      ? "Подпись: ____________"
      : tarjimaiHol.docLang === "uz-Cyrl"
        ? "Имзо: ____________"
        : "Imzo: ____________";

  return (
    <div
      data-testid="tarjimai-hol-page"
      className="a4-paper a4-paper-official p-[72px] text-[15px] leading-[1.6]"
    >
      <div className="mb-8 text-center text-[17px] font-bold tracking-wider">{title}</div>

      <div className="space-y-3.5 text-justify">
        {paragraphs.map((p, idx) => (
          <p key={idx} className="indent-10">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-16 flex items-center justify-between">
        <span>{signLabel}</span>
        <span>{tarjimaiHol.date || "___.___.202_"}</span>
      </div>
    </div>
  );
}
