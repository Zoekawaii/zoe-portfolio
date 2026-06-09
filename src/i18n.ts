import { createI18n } from "vue-i18n";
import en from "@/locales/en";
import zhTW from "@/locales/zh-TW";

export const SUPPORTED_LOCALES = ["en", "zh-TW"] as const;
export const LOCALE_STORAGE_KEY = "locale";

function getInitialLocale(): string {
  const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (saved && SUPPORTED_LOCALES.includes(saved as (typeof SUPPORTED_LOCALES)[number])) {
    return saved;
  }
  return "en";
}

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: "en",
  messages: {
    en,
    "zh-TW": zhTW,
  },
});
