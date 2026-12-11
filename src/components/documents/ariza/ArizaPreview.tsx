"use client";

import React from "react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { generateArizaBody, getArizaTitle } from "@/lib/samples/arizaSamples";

export function ArizaPreview() {
  const { profile, ariza } = useDocumentStore();
  const title = getArizaTitle(ariza.arizaType, ariza.docLang);
  const body = generateArizaBody(profile, ariza);

  const fromPrefix = ariza.docLang === "ru" ? "от " : "";
  const fromSuffix = ariza.docLang === "uz-Cyrl" ? "дан" : ariza.docLang === "uz-Latn" ? "dan" : "";
  const signLabel =
    ariza.docLang === "ru"
      ? "Подпись: ____________"
      : ariza.docLang === "uz-Cyrl"
        ? "Имзо: ____________"
        : "Imzo: ____________";

  return (
    <div
      data-testid="ariza-page"
      className="a4-paper a4-paper-official p-[72px] text-[15px] leading-[1.6]"
    >
      {/* Top-right official header */}
      <div className="ml-auto w-[54%] space-y-0.5 text-left">
        <div>{ariza.recipientOrg || "__________________________"}</div>
        <div className="pb-2">{ariza.recipientName || "__________________________"}</div>
        {ariza.senderPosition && <div>{ariza.senderPosition}</div>}
        <div>
          {fromPrefix}
          {profile.fullName || "________________________"}
          {fromSuffix}
        </div>
        {profile.address && <div className="text-[13px]">{profile.address}</div>}
      </div>

      {/* Centered Title */}
      <div className="mt-16 mb-8 text-center text-[17px] font-bold tracking-wider">{title}</div>

      {/* Justified indented body */}
      <p className="text-justify indent-10 whitespace-pre-wrap">{body}</p>

      {/* Signature & Date */}
      <div className="mt-16 flex items-center justify-between">
        <span>{signLabel}</span>
        <span>{ariza.date || "___.___.202_"}</span>
      </div>
    </div>
  );
}
