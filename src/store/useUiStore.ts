import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "@/lib/i18n/types";

interface UiState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      locale: "uz-Latn",
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: "tezhujjat-ui",
    }
  )
);
