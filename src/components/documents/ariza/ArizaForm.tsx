"use client";

import React from "react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { ARIZA_TYPES, generateArizaBody } from "@/lib/samples/arizaSamples";
import { InputField, SectionCard, TextAreaField } from "@/components/editor/FormField";

export function ArizaForm() {
  const { locale } = useTranslation();
  const { profile, ariza, updateProfile, updateAriza } = useDocumentStore();

  const isRu = locale === "ru";
  const isCyrl = locale === "uz-Cyrl";
  const l = (lat: string, cyrl: string, ru: string) => (isRu ? ru : isCyrl ? cyrl : lat);

  const needsEndDate = ariza.arizaType === "annual_leave" || ariza.arizaType === "unpaid_leave";
  const needsReason = ariza.arizaType === "unpaid_leave" || ariza.arizaType === "explanatory";
  const needsTargetPos = ariza.arizaType === "hiring";

  return (
    <div>
      {/* 1. Ariza Template */}
      <SectionCard title={l("1. Ariza turini tanlang", "1. Ариза турини танланг", "1. Выберите тип заявления")}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ARIZA_TYPES.map((item) => {
            const active = ariza.arizaType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`ariza-type-${item.id}`}
                onClick={() => updateAriza({ arizaType: item.id, useCustomBody: false })}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                  active
                    ? "border-violet-500 bg-violet-50 text-violet-700 shadow-2xs dark:border-violet-400 dark:bg-violet-500/15 dark:text-violet-300"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                {item.label[locale] ?? item.label["uz-Latn"]}
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* 2. Recipient & Sender */}
      <SectionCard title={l("2. Kimga va Kimdan", "2. Кимга ва Кимдан", "2. Кому и От кого")}>
        <div className="grid gap-3 sm:grid-cols-2">
          <InputField
            label={l("Tashkilot va rahbar lavozimi", "Ташкилот ва раҳбар лавозими", "Организация и должность руководителя")}
            placeholder="“Digital Solutions” MChJ direktori"
            value={ariza.recipientOrg}
            onChange={(e) => updateAriza({ recipientOrg: e.target.value })}
          />
          <InputField
            label={l("Rahbar F.I.Sh. (kimga)", "Раҳбар Ф.И.Ш. (кимга)", "Ф.И.О. руководителя (кому)")}
            placeholder="K.R. Rahimovga"
            value={ariza.recipientName}
            onChange={(e) => updateAriza({ recipientName: e.target.value })}
          />
          <InputField
            label={l("Ariza beruvchi F.I.Sh.", "Ариза берувчи Ф.И.Ш.", "Ф.И.О. заявителя")}
            data-testid="ariza-input-fullname"
            placeholder="Abdullayev Sardor Baxtiyorovich"
            value={profile.fullName}
            onChange={(e) => updateProfile({ fullName: e.target.value })}
          />
          <InputField
            label={l("Lavozimingiz (ixtiyoriy)", "Лавозимингиз (ихтиёрий)", "Ваша должность (необяз.)")}
            placeholder="IT bo‘limi mutaxassisi"
            value={ariza.senderPosition}
            onChange={(e) => updateAriza({ senderPosition: e.target.value })}
          />
          <div className="sm:col-span-2">
            <InputField
              label={l("Manzilingiz (ixtiyoriy)", "Манзилингиз (ихтиёрий)", "Адрес (необяз.)")}
              placeholder="Toshkent shahri, Chilonzor tumani..."
              value={profile.address}
              onChange={(e) => updateProfile({ address: e.target.value })}
            />
          </div>
        </div>
      </SectionCard>

      {/* 3. Details & Custom Body */}
      <SectionCard title={l("3. Mazmun va sanalar", "3. Мазмун ва саналар", "3. Детали и даты")}>
        <div className="grid gap-3 sm:grid-cols-2">
          {needsTargetPos && (
            <div className="sm:col-span-2">
              <InputField
                label={l("Kirilayotgan lavozim", "Кирилаётган лавозим", "Желаемая должность")}
                placeholder="Yetakchi mutaxassis"
                value={ariza.targetPosition}
                onChange={(e) => updateAriza({ targetPosition: e.target.value })}
              />
            </div>
          )}

          <InputField
            label={l("Boshlanish / voqea sanasi", "Бошланиш / воқеа санаси", "Дата начала / события")}
            type="date"
            value={ariza.startDate}
            onChange={(e) => updateAriza({ startDate: e.target.value })}
          />

          {needsEndDate && (
            <InputField
              label={l("Tugash sanasi", "Тугаш санаси", "Дата окончания")}
              type="date"
              value={ariza.endDate}
              onChange={(e) => updateAriza({ endDate: e.target.value })}
            />
          )}

          <InputField
            label={l("Ariza yozilgan sana", "Ариза ёзилган сана", "Дата заявления")}
            type="date"
            value={ariza.date}
            onChange={(e) => updateAriza({ date: e.target.value })}
          />

          {needsReason && (
            <div className="sm:col-span-2">
              <InputField
                label={l("Sababi", "Сабаби", "Причина")}
                placeholder="oilaviy sharoit sababli"
                value={ariza.reason}
                onChange={(e) => updateAriza({ reason: e.target.value })}
              />
            </div>
          )}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
          <label className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={ariza.useCustomBody}
              onChange={(e) => {
                const checked = e.target.checked;
                updateAriza({
                  useCustomBody: checked,
                  customBody: checked && !ariza.customBody ? generateArizaBody(profile, ariza) : ariza.customBody,
                });
              }}
              className="rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
            <span>{l("Matnni qo‘lda tahrirlash", "Матнни қўлда таҳрирлаш", "Редактировать текст вручную")}</span>
          </label>

          {ariza.useCustomBody && (
            <TextAreaField
              label={l("Ariza matni", "Ариза матни", "Текст заявления")}
              rows={5}
              value={ariza.customBody}
              onChange={(e) => updateAriza({ customBody: e.target.value })}
            />
          )}
        </div>
      </SectionCard>
    </div>
  );
}
