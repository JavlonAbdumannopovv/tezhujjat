"use client";

import React from "react";
import { useDocumentStore } from "@/store/useDocumentStore";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { generateTarjimaiHolParagraphs } from "@/lib/samples/tarjimaiHolSamples";
import { InputField, SectionCard, TextAreaField } from "@/components/editor/FormField";

export function TarjimaiHolForm() {
  const { locale } = useTranslation();
  const { profile, tarjimaiHol, updateProfile, updateTarjimaiHol } = useDocumentStore();

  const isRu = locale === "ru";
  const isCyrl = locale === "uz-Cyrl";
  const l = (lat: string, cyrl: string, ru: string) => (isRu ? ru : isCyrl ? cyrl : lat);

  return (
    <div>
      <SectionCard title={l("1. Asosiy shaxsiy ma’lumotlar", "1. Асосий шахсий маълумотлар", "1. Основные данные")}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <InputField
              label={l("F.I.Sh. (to‘liq)", "Ф.И.Ш. (тўлиқ)", "Ф.И.О. (полностью)")}
              data-testid="tarjimai-input-fullname"
              value={profile.fullName}
              onChange={(e) => updateProfile({ fullName: e.target.value })}
            />
          </div>
          <InputField
            label={l("Tug‘ilgan sana", "Туғилган сана", "Дата рождения")}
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
            label={l("Sana", "Сана", "Дата")}
            type="date"
            value={tarjimaiHol.date}
            onChange={(e) => updateTarjimaiHol({ date: e.target.value })}
          />
          <div className="sm:col-span-2">
            <InputField
              label={l("Hozirgi yashash manzili", "Ҳозирги яшаш манзили", "Адрес проживания")}
              value={profile.address}
              onChange={(e) => updateProfile({ address: e.target.value })}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title={l("2. Oila, ta’lim va mehnat yo‘li", "2. Оила, таълим ва меҳнат йўли", "2. Семья, учёба и работа")}>
        <div className="space-y-3">
          <InputField
            label={l("Otasi haqida", "Отаси ҳақида", "Об отце")}
            placeholder="F.I.Sh., tug‘ilgan yili, kasbi"
            value={tarjimaiHol.fatherInfo}
            onChange={(e) => updateTarjimaiHol({ fatherInfo: e.target.value })}
          />
          <InputField
            label={l("Onasi haqida", "Онаси ҳақида", "О матери")}
            placeholder="F.I.Sh., tug‘ilgan yili, kasbi"
            value={tarjimaiHol.motherInfo}
            onChange={(e) => updateTarjimaiHol({ motherInfo: e.target.value })}
          />
          <TextAreaField
            label={l("Maktab ta’limi", "Мактаб таълими", "Школьное образование")}
            rows={2}
            value={tarjimaiHol.schoolInfo}
            onChange={(e) => updateTarjimaiHol({ schoolInfo: e.target.value })}
          />
          <TextAreaField
            label={l("Kollej / OTM ta’limi", "Коллеж / ОТМ таълими", "Колледж / ВУЗ")}
            rows={2}
            value={tarjimaiHol.universityInfo}
            onChange={(e) => updateTarjimaiHol({ universityInfo: e.target.value })}
          />
          <InputField
            label={l("Harbiy xizmat (ixtiyoriy)", "Ҳарбий хизмат (ихтиёрий)", "Военная служба (необяз.)")}
            value={tarjimaiHol.militaryInfo}
            onChange={(e) => updateTarjimaiHol({ militaryInfo: e.target.value })}
          />
          <TextAreaField
            label={l("Mehnat faoliyati", "Меҳнат фаолияти", "Трудовая деятельность")}
            rows={3}
            value={tarjimaiHol.workSummary}
            onChange={(e) => updateTarjimaiHol({ workSummary: e.target.value })}
          />
          <InputField
            label={l("Oilaviy ahvoli", "Оилавий аҳволи", "Семейное положение")}
            placeholder="oilaliman, bir nafar farzandim bor"
            value={tarjimaiHol.maritalStatus}
            onChange={(e) => updateTarjimaiHol({ maritalStatus: e.target.value })}
          />
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
          <label className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={tarjimaiHol.useCustomText}
              onChange={(e) => {
                const checked = e.target.checked;
                updateTarjimaiHol({
                  useCustomText: checked,
                  customText:
                    checked && !tarjimaiHol.customText
                      ? generateTarjimaiHolParagraphs(profile, tarjimaiHol).join("\n\n")
                      : tarjimaiHol.customText,
                });
              }}
              className="rounded border-slate-300 text-amber-600 focus:ring-amber-500"
            />
            <span>{l("Yig‘ilgan matnni qo‘lda tahrirlash", "Йиғилган матнни қўлда таҳрирлаш", "Редактировать собранный текст вручную")}</span>
          </label>
          {tarjimaiHol.useCustomText && (
            <TextAreaField
              label={l("To‘liq matn", "Тўлиқ матн", "Полный текст")}
              rows={8}
              value={tarjimaiHol.customText}
              onChange={(e) => updateTarjimaiHol({ customText: e.target.value })}
            />
          )}
        </div>
      </SectionCard>
    </div>
  );
}
