"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Plus, Trash2, X } from "lucide-react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { compressImageFile } from "@/lib/imageCompress";
import { RESUME_ACCENT_COLORS } from "@/lib/samples/resumeSamples";
import { InputField, SectionCard, TextAreaField } from "@/components/editor/FormField";
import type { ResumeTemplate } from "@/types/documents";

export function ResumeForm() {
  const { t, locale } = useTranslation();
  const { profile, resume, updateProfile, updateResume } = useDocumentStore();
  const photoRef = useRef<HTMLInputElement>(null);
  const [skillInput, setSkillInput] = useState("");
  const [certInput, setCertInput] = useState("");

  const isRu = locale === "ru";
  const isCyrl = locale === "uz-Cyrl";
  const l = (lat: string, cyrl: string, ru: string) => (isRu ? ru : isCyrl ? cyrl : lat);

  const templates: { id: ResumeTemplate; label: string }[] = [
    { id: "modern", label: l("Zamonaviy (2 ustun)", "Замонавий (2 устун)", "Современный (2 кол.)") },
    { id: "classic", label: l("Klassik / ATS", "Классик / ATS", "Классический / ATS") },
    { id: "minimal", label: l("Minimalist", "Минималист", "Минималист") },
  ];

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file);
    updateProfile({ photo: compressed });
    e.target.value = "";
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (!s) return;
    updateResume({ skills: [...resume.skills, s] });
    setSkillInput("");
  };

  const addCert = () => {
    const c = certInput.trim();
    if (!c) return;
    updateResume({ certifications: [...resume.certifications, c] });
    setCertInput("");
  };

  const toggleSection = (key: keyof typeof resume.visibleSections) => {
    updateResume({
      visibleSections: {
        ...resume.visibleSections,
        [key]: !resume.visibleSections[key],
      },
    });
  };

  return (
    <div>
      {/* 1. Design: Template, Accent Color, Visible Sections */}
      <SectionCard title={l("1. Shablon va dizayn", "1. Шаблон ва дизайн", "1. Шаблон и дизайн")}>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                data-testid={`cv-template-${tpl.id}`}
                onClick={() => updateResume({ template: tpl.id })}
                className={`rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition-all ${
                  resume.template === tpl.id
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                {tpl.label}
              </button>
            ))}
          </div>

          {/* Accent colors */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {l("Aksent rangi:", "Аксент ранги:", "Акцентный цвет:")}
            </span>
            {RESUME_ACCENT_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                data-testid={`cv-color-${c.name.toLowerCase()}`}
                aria-label={c.name}
                onClick={() => updateResume({ accentColor: c.hex })}
                style={{ backgroundColor: c.hex }}
                className={`h-6 w-6 rounded-full transition-transform ${
                  resume.accentColor === c.hex
                    ? "scale-110 ring-2 ring-slate-900 ring-offset-2 dark:ring-white dark:ring-offset-slate-900"
                    : "opacity-80 hover:opacity-100"
                }`}
              />
            ))}
          </div>

          {/* Section visibility toggles */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["photo", l("Rasm", "Расм", "Фото")],
                ["summary", l("O‘zim haqimda", "Ўзим ҳақимда", "О себе")],
                ["experience", l("Tajriba", "Тажриба", "Опыт")],
                ["education", l("Ta’lim", "Таълим", "Образование")],
                ["skills", l("Ko‘nikmalar", "Кўникмалар", "Навыки")],
                ["languages", l("Tillar", "Тиллар", "Языки")],
                ["certifications", l("Sertifikatlar", "Сертификатлар", "Сертификаты")],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              >
                <input
                  type="checkbox"
                  data-testid={`cv-toggle-${key}`}
                  checked={resume.visibleSections[key]}
                  onChange={() => toggleSection(key)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* 2. Personal & Contacts */}
      <SectionCard title={l("2. Shaxsiy ma’lumotlar va aloqa", "2. Шахсий маълумотлар ва алоқа", "2. Личные данные и контакты")}>
        <div className="mb-3 flex items-center gap-3">
          {profile.photo ? (
            <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt="CV" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => updateProfile({ photo: "" })}
                className="absolute top-0.5 right-0.5 rounded-full bg-slate-900/75 p-0.5 text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => photoRef.current?.click()}
              className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700"
            >
              <ImagePlus className="h-5 w-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => photoRef.current?.click()}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            {t.editor.uploadPhoto}
          </button>
          <input ref={photoRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <InputField
            label={l("F.I.Sh.", "Ф.И.Ш.", "Ф.И.О.")}
            data-testid="cv-input-fullname"
            value={profile.fullName}
            onChange={(e) => updateProfile({ fullName: e.target.value })}
          />
          <InputField
            label={l("Lavozim / Mutaxassislik", "Лавозим / Мутахассислик", "Должность / Специальность")}
            placeholder="Senior Frontend Dasturchi"
            value={resume.jobTitle}
            onChange={(e) => updateResume({ jobTitle: e.target.value })}
          />
          <InputField
            label={l("Telefon", "Телефон", "Телефон")}
            placeholder="+998 90 123 45 67"
            value={profile.phone}
            onChange={(e) => updateProfile({ phone: e.target.value })}
          />
          <InputField
            label="Email"
            placeholder="name@example.com"
            value={profile.email}
            onChange={(e) => updateProfile({ email: e.target.value })}
          />
          <InputField
            label="Telegram"
            placeholder="@username"
            value={resume.telegram}
            onChange={(e) => updateResume({ telegram: e.target.value })}
          />
          <InputField
            label={l("Sayt / Portfolio", "Сайт / Портфолио", "Сайт / Портфолио")}
            placeholder="https://..."
            value={resume.website}
            onChange={(e) => updateResume({ website: e.target.value })}
          />
          <div className="sm:col-span-2">
            <InputField
              label={l("Shahar / Manzil", "Шаҳар / Манзил", "Город / Адрес")}
              value={profile.address}
              onChange={(e) => updateProfile({ address: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <TextAreaField
              label={l("O‘zim haqimda (qisqacha)", "Ўзим ҳақимда (қисқача)", "О себе (кратко)")}
              rows={3}
              value={resume.summary}
              onChange={(e) => updateResume({ summary: e.target.value })}
            />
          </div>
        </div>
      </SectionCard>

      {/* 3. Experience */}
      <SectionCard
        title={l("3. Ish tajribasi", "3. Иш тажрибаси", "3. Опыт работы")}
        badge={String(resume.experiences.length)}
      >
        <div className="space-y-3">
          {resume.experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">#{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateResume({
                      experiences: resume.experiences.filter((x) => x.id !== exp.id),
                    })
                  }
                  className="text-rose-500 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <InputField
                  label={l("Lavozim", "Лавозим", "Должность")}
                  value={exp.role}
                  onChange={(e) =>
                    updateResume({
                      experiences: resume.experiences.map((x) =>
                        x.id === exp.id ? { ...x, role: e.target.value } : x
                      ),
                    })
                  }
                />
                <InputField
                  label={l("Kompaniya", "Компания", "Компания")}
                  value={exp.company}
                  onChange={(e) =>
                    updateResume({
                      experiences: resume.experiences.map((x) =>
                        x.id === exp.id ? { ...x, company: e.target.value } : x
                      ),
                    })
                  }
                />
                <div className="sm:col-span-2">
                  <InputField
                    label={l("Davr", "Давр", "Период")}
                    placeholder="2022 — h.v."
                    value={exp.period}
                    onChange={(e) =>
                      updateResume({
                        experiences: resume.experiences.map((x) =>
                          x.id === exp.id ? { ...x, period: e.target.value } : x
                        ),
                      })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <TextAreaField
                    label={l("Vazifalar va yutuqlar", "Вазифалар ва ютуқлар", "Обязанности и достижения")}
                    rows={2}
                    value={exp.description}
                    onChange={(e) =>
                      updateResume({
                        experiences: resume.experiences.map((x) =>
                          x.id === exp.id ? { ...x, description: e.target.value } : x
                        ),
                      })
                    }
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              updateResume({
                experiences: [
                  ...resume.experiences,
                  { id: `exp-${Date.now()}`, company: "", role: "", period: "", description: "" },
                ],
              })
            }
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <Plus className="h-4 w-4" />
            <span>{t.editor.addItem}</span>
          </button>
        </div>
      </SectionCard>

      {/* 4. Education, Skills, Languages, Certifications */}
      <SectionCard
        title={l("4. Ta’lim, ko‘nikmalar va tillar", "4. Таълим, кўникмалар ва тиллар", "4. Образование, навыки и языки")}
        defaultOpen={false}
      >
        <div className="space-y-5">
          {/* Education */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {l("Ta’lim", "Таълим", "Образование")}
            </div>
            {resume.educations.map((edu) => (
              <div key={edu.id} className="grid gap-2 rounded-xl border border-slate-200 p-2.5 sm:grid-cols-2 dark:border-slate-800">
                <InputField
                  label={l("Muassasa", "Муассаса", "Учебное заведение")}
                  value={edu.institution}
                  onChange={(e) =>
                    updateResume({
                      educations: resume.educations.map((x) =>
                        x.id === edu.id ? { ...x, institution: e.target.value } : x
                      ),
                    })
                  }
                />
                <InputField
                  label={l("Yo‘nalish / Daraja", "Йўналиш / Даража", "Специальность")}
                  value={edu.degree}
                  onChange={(e) =>
                    updateResume({
                      educations: resume.educations.map((x) =>
                        x.id === edu.id ? { ...x, degree: e.target.value } : x
                      ),
                    })
                  }
                />
                <InputField
                  label={l("Yillar", "Йиллар", "Годы")}
                  value={edu.period}
                  onChange={(e) =>
                    updateResume({
                      educations: resume.educations.map((x) =>
                        x.id === edu.id ? { ...x, period: e.target.value } : x
                      ),
                    })
                  }
                />
                <div className="flex items-end justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      updateResume({ educations: resume.educations.filter((x) => x.id !== edu.id) })
                    }
                    className="rounded-lg px-2 py-1.5 text-xs text-rose-500 hover:bg-rose-50"
                  >
                    {t.editor.remove}
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                updateResume({
                  educations: [
                    ...resume.educations,
                    { id: `edu-${Date.now()}`, institution: "", degree: "", period: "" },
                  ],
                })
              }
              className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              + {t.editor.addItem}
            </button>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {l("Ko‘nikmalar", "Кўникмалар", "Навыки")}
            </div>
            <div className="flex gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="React, Excel, Figma..."
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="button"
                onClick={addSkill}
                className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                +
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {resume.skills.map((s, idx) => (
                <span
                  key={`${s}-${idx}`}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {s}
                  <button
                    type="button"
                    onClick={() =>
                      updateResume({ skills: resume.skills.filter((_, i) => i !== idx) })
                    }
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {l("Tillar", "Тиллар", "Языки")}
            </div>
            {resume.languages.map((lng) => (
              <div key={lng.id} className="flex items-center gap-2">
                <input
                  value={lng.name}
                  placeholder={l("Til", "Тил", "Язык")}
                  onChange={(e) =>
                    updateResume({
                      languages: resume.languages.map((x) =>
                        x.id === lng.id ? { ...x, name: e.target.value } : x
                      ),
                    })
                  }
                  className="w-1/2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
                <input
                  value={lng.level}
                  placeholder="B2 / C1"
                  onChange={(e) =>
                    updateResume({
                      languages: resume.languages.map((x) =>
                        x.id === lng.id ? { ...x, level: e.target.value } : x
                      ),
                    })
                  }
                  className="w-1/2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateResume({ languages: resume.languages.filter((x) => x.id !== lng.id) })
                  }
                  className="text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                updateResume({
                  languages: [...resume.languages, { id: `lng-${Date.now()}`, name: "", level: "" }],
                })
              }
              className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              + {t.editor.addItem}
            </button>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {l("Sertifikatlar", "Сертификатлар", "Сертификаты")}
            </div>
            <div className="flex gap-2">
              <input
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCert();
                  }
                }}
                placeholder="IELTS 7.0, AWS..."
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="button"
                onClick={addCert}
                className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                +
              </button>
            </div>
            <ul className="space-y-1 text-xs">
              {resume.certifications.map((c, idx) => (
                <li key={idx} className="flex items-center justify-between rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-800">
                  <span>{c}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateResume({
                        certifications: resume.certifications.filter((_, i) => i !== idx),
                      })
                    }
                  >
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
