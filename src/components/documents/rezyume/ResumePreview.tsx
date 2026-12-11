"use client";

import React from "react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { RESUME_LABELS } from "@/lib/samples/resumeSamples";

export function ResumePreview() {
  const { profile, resume } = useDocumentStore();
  const L = RESUME_LABELS[resume.docLang] ?? RESUME_LABELS["uz-Latn"];
  const accent = resume.accentColor || "#4f46e5";
  const vis = resume.visibleSections;

  const contacts = [profile.phone, profile.email, resume.telegram, resume.website, profile.address].filter(
    Boolean
  );

  // TEMPLATE 1: MODERN (2-column with colored sidebar)
  if (resume.template === "modern") {
    return (
      <div
        data-testid="resume-page"
        data-template="modern"
        className="a4-paper flex overflow-hidden text-[13px] leading-[1.45]"
      >
        {/* Left Sidebar */}
        <aside
          className="w-[32%] shrink-0 p-7 text-white"
          style={{ backgroundColor: accent }}
        >
          {vis.photo && profile.photo && (
            <div className="mb-5 h-36 w-28 overflow-hidden rounded-xl border-2 border-white/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt="Photo" className="h-full w-full object-cover" />
            </div>
          )}

          {contacts.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-2 border-b border-white/30 pb-1 text-[11px] font-bold tracking-wider uppercase">
                {L.contacts}
              </h3>
              <ul className="space-y-1.5 text-[11.5px] text-white/90">
                {contacts.map((c, idx) => (
                  <li key={idx} className="break-words">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {vis.skills && resume.skills.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-2 border-b border-white/30 pb-1 text-[11px] font-bold tracking-wider uppercase">
                {L.skills}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {resume.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {vis.languages && resume.languages.length > 0 && (
            <div>
              <h3 className="mb-2 border-b border-white/30 pb-1 text-[11px] font-bold tracking-wider uppercase">
                {L.languages}
              </h3>
              <ul className="space-y-1 text-[11.5px] text-white/90">
                {resume.languages.map((l) => (
                  <li key={l.id}>
                    <span className="font-semibold">{l.name}</span>
                    {l.level && <span className="text-white/75"> — {l.level}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Right Main Content */}
        <div className="flex-1 p-8">
          <h1 className="text-[26px] font-extrabold leading-tight text-slate-900">
            {profile.fullName || "F.I.Sh."}
          </h1>
          {resume.jobTitle && (
            <div className="mt-1 text-[15px] font-semibold" style={{ color: accent }}>
              {resume.jobTitle}
            </div>
          )}

          {vis.summary && resume.summary && (
            <section className="mt-6" data-testid="cv-section-summary">
              <h2
                className="mb-2 border-b pb-1 text-[12px] font-bold tracking-wider uppercase"
                style={{ color: accent, borderColor: `${accent}33` }}
              >
                {L.summary}
              </h2>
              <p className="text-slate-700">{resume.summary}</p>
            </section>
          )}

          {vis.experience && resume.experiences.length > 0 && (
            <section className="mt-6">
              <h2
                className="mb-2.5 border-b pb-1 text-[12px] font-bold tracking-wider uppercase"
                style={{ color: accent, borderColor: `${accent}33` }}
              >
                {L.experience}
              </h2>
              <div className="space-y-4">
                {resume.experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-bold text-slate-900">{exp.role}</span>
                      <span className="text-[11.5px] text-slate-500">{exp.period}</span>
                    </div>
                    <div className="text-[12px] font-semibold" style={{ color: accent }}>
                      {exp.company}
                    </div>
                    {exp.description && (
                      <p className="mt-1 text-[12.5px] text-slate-700">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {vis.education && resume.educations.length > 0 && (
            <section className="mt-6">
              <h2
                className="mb-2 border-b pb-1 text-[12px] font-bold tracking-wider uppercase"
                style={{ color: accent, borderColor: `${accent}33` }}
              >
                {L.education}
              </h2>
              <div className="space-y-2.5">
                {resume.educations.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-bold text-slate-900">{edu.institution}</span>
                      <span className="text-[11.5px] text-slate-500">{edu.period}</span>
                    </div>
                    <div className="text-[12.5px] text-slate-700">{edu.degree}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {vis.certifications && resume.certifications.length > 0 && (
            <section className="mt-6">
              <h2
                className="mb-2 border-b pb-1 text-[12px] font-bold tracking-wider uppercase"
                style={{ color: accent, borderColor: `${accent}33` }}
              >
                {L.certifications}
              </h2>
              <ul className="list-disc space-y-1 pl-4 text-[12.5px] text-slate-700">
                {resume.certifications.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    );
  }

  // TEMPLATE 2 & 3: CLASSIC (ATS) and MINIMAL
  const isMinimal = resume.template === "minimal";
  return (
    <div
      data-testid="resume-page"
      data-template={resume.template}
      className="a4-paper p-12 text-[13px] leading-[1.48]"
    >
      <header
        className={`flex items-start justify-between gap-6 pb-5 ${
          isMinimal ? "" : "border-b-2"
        }`}
        style={!isMinimal ? { borderColor: accent } : undefined}
      >
        <div>
          <h1
            className={`${isMinimal ? "text-[30px] font-light tracking-tight" : "text-[26px] font-bold"} text-slate-900`}
            style={!isMinimal ? { color: accent } : undefined}
          >
            {profile.fullName || "F.I.Sh."}
          </h1>
          {resume.jobTitle && (
            <div className="mt-1 text-[15px] font-medium text-slate-600">{resume.jobTitle}</div>
          )}
          {contacts.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-slate-500">
              {contacts.map((c, idx) => (
                <span key={idx}>{c}</span>
              ))}
            </div>
          )}
        </div>

        {vis.photo && profile.photo && (
          <div className="h-28 w-22 shrink-0 overflow-hidden rounded-lg border border-slate-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt="Photo" className="h-full w-full object-cover" />
          </div>
        )}
      </header>

      {vis.summary && resume.summary && (
        <section className="mt-5" data-testid="cv-section-summary">
          <h2
            className="mb-1.5 text-[12px] font-bold tracking-wider uppercase"
            style={{ color: accent }}
          >
            {L.summary}
          </h2>
          <p className="text-slate-700">{resume.summary}</p>
        </section>
      )}

      {vis.experience && resume.experiences.length > 0 && (
        <section className="mt-5">
          <h2
            className="mb-2 text-[12px] font-bold tracking-wider uppercase"
            style={{ color: accent }}
          >
            {L.experience}
          </h2>
          <div className="space-y-3.5">
            {resume.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-slate-900">
                    {exp.role}
                    {exp.company && <span className="font-medium text-slate-600"> — {exp.company}</span>}
                  </span>
                  <span className="text-[11.5px] text-slate-500">{exp.period}</span>
                </div>
                {exp.description && <p className="mt-1 text-slate-700">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {vis.education && resume.educations.length > 0 && (
        <section className="mt-5">
          <h2
            className="mb-2 text-[12px] font-bold tracking-wider uppercase"
            style={{ color: accent }}
          >
            {L.education}
          </h2>
          <div className="space-y-2">
            {resume.educations.map((edu) => (
              <div key={edu.id} className="flex items-baseline justify-between gap-2">
                <div>
                  <span className="font-bold text-slate-900">{edu.institution}</span>
                  {edu.degree && <span className="text-slate-700"> — {edu.degree}</span>}
                </div>
                <span className="text-[11.5px] text-slate-500">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-5 grid grid-cols-2 gap-6">
        {vis.skills && resume.skills.length > 0 && (
          <section>
            <h2
              className="mb-1.5 text-[12px] font-bold tracking-wider uppercase"
              style={{ color: accent }}
            >
              {L.skills}
            </h2>
            <p className="text-slate-700">{resume.skills.join(" • ")}</p>
          </section>
        )}

        {vis.languages && resume.languages.length > 0 && (
          <section>
            <h2
              className="mb-1.5 text-[12px] font-bold tracking-wider uppercase"
              style={{ color: accent }}
            >
              {L.languages}
            </h2>
            <ul className="space-y-0.5 text-slate-700">
              {resume.languages.map((l) => (
                <li key={l.id}>
                  <span className="font-semibold">{l.name}</span>
                  {l.level && ` — ${l.level}`}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {vis.certifications && resume.certifications.length > 0 && (
        <section className="mt-5">
          <h2
            className="mb-1.5 text-[12px] font-bold tracking-wider uppercase"
            style={{ color: accent }}
          >
            {L.certifications}
          </h2>
          <ul className="list-disc space-y-0.5 pl-4 text-slate-700">
            {resume.certifications.map((c, idx) => (
              <li key={idx}>{c}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
