"use client";

import { useUiStore } from "@/store/useUiStore";
import { translations } from "./translations";
import type { Locale, TranslationSchema } from "./types";

export function useTranslation(): {
  t: TranslationSchema;
  locale: Locale;
  setLocale: (locale: Locale) => void;
} {
  const locale = useUiStore((s) => s.locale);
  const setLocale = useUiStore((s) => s.setLocale);
  return {
    t: translations[locale] ?? translations["uz-Latn"],
    locale,
    setLocale,
  };
}
