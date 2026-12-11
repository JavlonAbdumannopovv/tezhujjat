"use client";

import React, { useRef } from "react";
import { ImagePlus, Plus, Trash2, X } from "lucide-react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { compressImageFile } from "@/lib/imageCompress";
import { InputField, SectionCard } from "@/components/editor/FormField";

const QUICK_RELATIONS = {
  "uz-Latn": ["Otasi", "Onasi", "Turmush o‘rtog‘i", "Akasi", "Ukasi", "Opasi", "Singlisi", "Farzandi"],
  "uz-Cyrl": ["Отаси", "Онаси", "Турмуш ўртоғи", "Акаси", "Укаси", "Опаси", "Синглиси", "Фарзанди"],
  ru: ["Отец", "Мать", "Супруг(а)", "Брат", "Сестра", "Сын", "Дочь"],
};

export function ObyektivkaForm() {
  const { t, locale } = useTranslation();
  const { profile, obyektivka, updateProfile, updateObyektivka } = useDocumentStore();
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file);
    updateProfile({ photo: compressed });
    e.target.value = "";
  };

  const addWork = () => {
    updateObyektivka({
      workHistory: [
        ...obyektivka.workHistory,
        { id: `w-${Date.now()}`, period: "", position: "" },
      ],
    });
  };

  const updateWork = (id: string, field: "period" | "position", value: string) => {
    updateObyektivka({
      workHistory: obyektivka.workHistory.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const removeWork = (id: string) => {
    updateObyektivka({
      workHistory: obyektivka.workHistory.filter((item) => item.id !== id),
    });
  };

  const addRelative = (relation = "") => {
    updateObyektivka({
      relatives: [
        ...obyektivka.relatives,
        {
          id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          relation,
          fullName: "",
          birthInfo: "",
          workplace: "",
          address: profile.address || "",
        },
      ],
    });
  };

  const updateRelative = (
    id: string,
    field: "relation" | "fullName" | "birthInfo" | "workplace" | "address",
    value: string
  ) => {
    updateObyektivka({
      relatives: obyektivka.relatives.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const removeRelative = (id: string) => {
    updateObyektivka({
      relatives: obyektivka.relatives.filter((item) => item.id !== id),
    });
  };

  const isRu = locale === "ru";
  const isCyrl = locale === "uz-Cyrl";
  const l = (lat: string, cyrl: string, ru: string) => (isRu ? ru : isCyrl ? cyrl : lat);
  const relPresets = QUICK_RELATIONS[obyektivka.docLang] ?? QUICK_RELATIONS["uz-Latn"];

  return (
    <div>
      {/* 1. Personal Info + 3x4 Photo */}
      <SectionCard title={l("1. Shaxsiy ma’lumotlar", "1. Шахсий маълумотлар", "1. Личные данные")}>
        <div className="mb-4 flex flex-wrap items-center gap-4">
          {profile.photo ? (
            <div className="relative h-24 w-[72px] overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt="3x4" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => updateProfile({ photo: "" })}
                aria-label={t.editor.removePhoto}
                className="absolute top-1 right-1 rounded-full bg-slate-900/75 p-0.5 text-white hover:bg-rose-600"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="flex h-24 w-[72px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-[11px] font-medium text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400"
            >
              <ImagePlus className="h-5 w-5" />
              <span>3×4</span>
            </button>
          )}
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              {t.editor.uploadPhoto}
            </button>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.editor.photoHint}</p>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <InputField
              label={l("F.I.Sh. (to‘liq)", "Ф.И.Ш. (тўлиқ)", "Ф.И.О. (полностью)")}
              data-testid="input-fullname"
              placeholder="Abdullayev Sardor Baxtiyorovich"
              value={profile.fullName}
              onChange={(e) => updateProfile({ fullName: e.target.value })}
            />
          </div>
          <InputField
            label={l("Lavozimga kirish sanasi", "Лавозимга кириш санаси", "С какого времени на должности")}
            placeholder="2023-yil 10-yanvardan:"
            value={obyektivka.currentPositionSince}
            onChange={(e) => updateObyektivka({ currentPositionSince: e.target.value })}
          />
          <InputField
            label={l("Hozirgi ish joyi va lavozimi", "Ҳозирги иш жойи ва лавозими", "Текущее место работы и должность")}
            placeholder="MChJ yetakchi mutaxassisi"
            value={profile.currentJob}
            onChange={(e) => updateProfile({ currentJob: e.target.value })}
          />
          <InputField
            label={l("Tug‘ilgan yili / sanasi", "Туғилган йили / санаси", "Дата рождения")}
            placeholder="15.04.1996"
            value={profile.birthDate}
            onChange={(e) => updateProfile({ birthDate: e.target.value })}
          />
          <InputField
            label={l("Tug‘ilgan joyi", "Туғилган жойи", "Место рождения")}
            placeholder="Toshkent shahri"
            value={profile.birthPlace}
            onChange={(e) => updateProfile({ birthPlace: e.target.value })}
          />
          <InputField
            label={l("Millati", "Миллати", "Национальность")}
            placeholder="o‘zbek"
            value={profile.nationality}
            onChange={(e) => updateProfile({ nationality: e.target.value })}
          />
          <InputField
            label={l("Partiyaviyligi", "Партиявийлиги", "Партийность")}
            placeholder="yo‘q"
            value={obyektivka.partyMembership}
            onChange={(e) => updateObyektivka({ partyMembership: e.target.value })}
          />
        </div>
      </SectionCard>

      {/* 2. Education & Additional */}
      <SectionCard
        title={l("2. Ta’lim va qo‘shimcha ma’lumotlar", "2. Таълим ва қўшимча маълумотлар", "2. Образование и доп. сведения")}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <InputField
            label={l("Ma’lumoti", "Маълумоти", "Образование")}
            placeholder="oliy"
            value={obyektivka.educationLevel}
            onChange={(e) => updateObyektivka({ educationLevel: e.target.value })}
          />
          <InputField
            label={l("Mutaxassisligi", "Мутахассислиги", "Специальность")}
            placeholder="dasturiy injiniring"
            value={obyektivka.specialty}
            onChange={(e) => updateObyektivka({ specialty: e.target.value })}
          />
          <div className="sm:col-span-2">
            <InputField
              label={l("Tamomlagan muassasasi", "Тамомлаган муассасаси", "Окончил(а)")}
              placeholder="2019-y. TATU (kunduzgi)"
              value={obyektivka.graduatedFrom}
              onChange={(e) => updateObyektivka({ graduatedFrom: e.target.value })}
            />
          </div>
          <InputField
            label={l("Ilmiy darajasi", "Илмий даражаси", "Учёная степень")}
            placeholder="yo‘q"
            value={obyektivka.academicDegree}
            onChange={(e) => updateObyektivka({ academicDegree: e.target.value })}
          />
          <InputField
            label={l("Ilmiy unvoni", "Илмий унвони", "Учёное звание")}
            placeholder="yo‘q"
            value={obyektivka.academicTitle}
            onChange={(e) => updateObyektivka({ academicTitle: e.target.value })}
          />
          <InputField
            label={l("Chet tillari", "Чет тиллари", "Иностранные языки")}
            placeholder="rus, ingliz tillari"
            value={obyektivka.foreignLanguages}
            onChange={(e) => updateObyektivka({ foreignLanguages: e.target.value })}
          />
          <InputField
            label={l("Davlat mukofotlari", "Давлат мукофотлари", "Государственные награды")}
            placeholder="yo‘q"
            value={obyektivka.stateAwards}
            onChange={(e) => updateObyektivka({ stateAwards: e.target.value })}
          />
          <div className="sm:col-span-2">
            <InputField
              label={l("Deputatligi / saylanadigan organlar", "Депутатлиги / сайланадиган органлар", "Депутатство / выборные органы")}
              placeholder="yo‘q"
              value={obyektivka.deputyStatus}
              onChange={(e) => updateObyektivka({ deputyStatus: e.target.value })}
            />
          </div>
        </div>
      </SectionCard>

      {/* 3. Work History */}
      <SectionCard
        title={l("3. Mehnat faoliyati", "3. Меҳнат фаолияти", "3. Трудовая деятельность")}
        badge={String(obyektivka.workHistory.length)}
      >
        <div className="space-y-3">
          {obyektivka.workHistory.map((item, idx) => (
            <div
              key={item.id}
              data-testid={`work-item-${idx}`}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">#{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeWork(item.id)}
                  aria-label={t.editor.remove}
                  className="rounded-md p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <InputField
                  label={l("Yillar", "Йиллар", "Период")}
                  placeholder="2020-2023 yy."
                  value={item.period}
                  onChange={(e) => updateWork(item.id, "period", e.target.value)}
                />
                <div className="sm:col-span-2">
                  <InputField
                    label={l("Lavozim va tashkilot", "Лавозим ва ташкилот", "Должность и организация")}
                    placeholder="Tashkilot nomi, lavozim"
                    value={item.position}
                    onChange={(e) => updateWork(item.id, "position", e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            data-testid="btn-add-work"
            onClick={addWork}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300"
          >
            <Plus className="h-4 w-4" />
            <span>{t.editor.addItem}</span>
          </button>
        </div>
      </SectionCard>

      {/* 4. Relatives (Page 2 — responsive cards) */}
      <SectionCard
        title={l("4. Yaqin qarindoshlari (2-bet)", "4. Яқин қариндошлари (2-бет)", "4. Близкие родственники (стр. 2)")}
        badge={String(obyektivka.relatives.length)}
      >
        <div className="mb-3 flex flex-wrap gap-1.5">
          {relPresets.map((rel) => (
            <button
              key={rel}
              type="button"
              onClick={() => addRelative(rel)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
            >
              + {rel}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {obyektivka.relatives.map((rel, idx) => (
            <div
              key={rel.id}
              data-testid={`relative-item-${idx}`}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {rel.relation || `#${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => removeRelative(rel.id)}
                  aria-label={t.editor.remove}
                  className="rounded-md p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <InputField
                  label={l("Qarindoshligi", "Қариндошлиги", "Степень родства")}
                  value={rel.relation}
                  onChange={(e) => updateRelative(rel.id, "relation", e.target.value)}
                />
                <InputField
                  label={l("F.I.Sh.", "Ф.И.Ш.", "Ф.И.О.")}
                  value={rel.fullName}
                  onChange={(e) => updateRelative(rel.id, "fullName", e.target.value)}
                />
                <InputField
                  label={l("Tug‘ilgan yili va joyi", "Туғилган йили ва жойи", "Год и место рождения")}
                  value={rel.birthInfo}
                  onChange={(e) => updateRelative(rel.id, "birthInfo", e.target.value)}
                />
                <InputField
                  label={l("Ish joyi va lavozimi", "Иш жойи ва лавозими", "Место работы и должность")}
                  value={rel.workplace}
                  onChange={(e) => updateRelative(rel.id, "workplace", e.target.value)}
                />
                <div className="sm:col-span-2">
                  <InputField
                    label={l("Turar joyi", "Турар жойи", "Место жительства")}
                    value={rel.address}
                    onChange={(e) => updateRelative(rel.id, "address", e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            data-testid="btn-add-relative"
            onClick={() => addRelative("")}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300"
          >
            <Plus className="h-4 w-4" />
            <span>{t.editor.addItem}</span>
          </button>
        </div>
      </SectionCard>
    </div>
  );
}
