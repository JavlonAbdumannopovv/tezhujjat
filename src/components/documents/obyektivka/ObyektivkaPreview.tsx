"use client";

import React from "react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { OBYEKTIVKA_LABELS } from "@/lib/samples/obyektivkaSamples";

export function ObyektivkaPreview() {
  const { profile, obyektivka } = useDocumentStore();
  const L = OBYEKTIVKA_LABELS[obyektivka.docLang] ?? OBYEKTIVKA_LABELS["uz-Latn"];
  const val = (s?: string) => (s && s.trim().length > 0 ? s.trim() : L.emptyDash);

  const relativesTitle =
    obyektivka.docLang === "ru"
      ? `${L.relativesTitlePrefix}${profile.fullName || "..."}`
      : `${profile.fullName || "..."}${L.relativesTitleSuffix}`;

  return (
    <>
      {/* PAGE 1 */}
      <div
        data-testid="obyektivka-page-1"
        className="a4-paper a4-paper-official p-[52px] text-[13.5px] leading-[1.35]"
      >
        <div className="text-center">
          <div className="text-[16px] font-bold tracking-wide">{L.docTitle}</div>
          <div className="mt-1 text-[15px] font-bold">
            {profile.fullName || "________________________________"}
          </div>
        </div>

        {/* Top section with 3x4 photo */}
        <div className="mt-5 flex items-start justify-between gap-6">
          <div className="flex-1 space-y-2">
            {(obyektivka.currentPositionSince || profile.currentJob) && (
              <div className="mb-3">
                {obyektivka.currentPositionSince && (
                  <div className="font-bold">{obyektivka.currentPositionSince}</div>
                )}
                <div>{profile.currentJob}</div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              <div>
                <div className="font-bold">{L.birthDate}</div>
                <div>{val(profile.birthDate)}</div>
              </div>
              <div>
                <div className="font-bold">{L.birthPlace}</div>
                <div>{val(profile.birthPlace)}</div>
              </div>
              <div>
                <div className="font-bold">{L.nationality}</div>
                <div>{val(profile.nationality)}</div>
              </div>
              <div>
                <div className="font-bold">{L.party}</div>
                <div>{val(obyektivka.partyMembership)}</div>
              </div>
              <div>
                <div className="font-bold">{L.education}</div>
                <div>{val(obyektivka.educationLevel)}</div>
              </div>
              <div>
                <div className="font-bold">{L.graduated}</div>
                <div>{val(obyektivka.graduatedFrom)}</div>
              </div>
            </div>
          </div>

          {/* 3x4 Photo box */}
          <div className="flex h-[142px] w-[108px] shrink-0 items-center justify-center overflow-hidden border border-slate-400 bg-slate-50 text-center text-[11px] text-slate-500">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt="3x4" className="h-full w-full object-cover" />
            ) : (
              <span>{L.photoPlaceholder}</span>
            )}
          </div>
        </div>

        {/* Middle fields */}
        <div className="mt-3 space-y-2">
          <div>
            <span className="font-bold">{L.specialty} </span>
            <span>{val(obyektivka.specialty)}</span>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-2">
            <div>
              <div className="font-bold">{L.academicDegree}</div>
              <div>{val(obyektivka.academicDegree)}</div>
            </div>
            <div>
              <div className="font-bold">{L.academicTitle}</div>
              <div>{val(obyektivka.academicTitle)}</div>
            </div>
          </div>

          <div>
            <span className="font-bold">{L.languages} </span>
            <span>{val(obyektivka.foreignLanguages)}</span>
          </div>

          <div>
            <span className="font-bold">{L.awards} </span>
            <span>{val(obyektivka.stateAwards)}</span>
          </div>

          <div>
            <span className="font-bold">{L.deputy} </span>
            <span>{val(obyektivka.deputyStatus)}</span>
          </div>
        </div>

        {/* Work History */}
        <div className="mt-6">
          <div className="mb-3 text-center text-[14px] font-bold tracking-wide">
            {L.workHistoryTitle}
          </div>
          {obyektivka.workHistory.length > 0 ? (
            <div className="space-y-1.5">
              {obyektivka.workHistory.map((item) => (
                <div key={item.id} className="grid grid-cols-[130px_1fr] gap-3">
                  <div>{item.period}</div>
                  <div>{item.position}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-500">{L.emptyDash}</div>
          )}
        </div>
      </div>

      {/* PAGE 2 — Relatives Table */}
      <div
        data-testid="obyektivka-page-2"
        className="a4-paper a4-paper-official p-[52px] text-[12.5px] leading-[1.35]"
      >
        <div className="mb-4 text-center text-[14.5px] font-bold">{relativesTitle}</div>

        <table className="w-full border-collapse border border-black text-[12px]">
          <thead>
            <tr>
              <th className="w-[14%] border border-black p-1.5 text-center font-bold">
                {L.colRelation}
              </th>
              <th className="w-[22%] border border-black p-1.5 text-center font-bold">
                {L.colFullName}
              </th>
              <th className="w-[18%] border border-black p-1.5 text-center font-bold">
                {L.colBirth}
              </th>
              <th className="w-[23%] border border-black p-1.5 text-center font-bold">
                {L.colWork}
              </th>
              <th className="w-[23%] border border-black p-1.5 text-center font-bold">
                {L.colAddress}
              </th>
            </tr>
          </thead>
          <tbody>
            {obyektivka.relatives.length > 0 ? (
              obyektivka.relatives.map((r) => (
                <tr key={r.id}>
                  <td className="border border-black p-1.5 text-center align-top">{r.relation}</td>
                  <td className="border border-black p-1.5 align-top">{r.fullName}</td>
                  <td className="border border-black p-1.5 align-top">{r.birthInfo}</td>
                  <td className="border border-black p-1.5 align-top">{r.workplace}</td>
                  <td className="border border-black p-1.5 align-top">{r.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="border border-black p-3 text-center text-slate-500">
                  {L.emptyDash}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
