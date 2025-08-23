"use client"

import { useLanguage } from "./language"
import { translations, Lang } from "./i18n"

export function useTranslations() {
  const { lang } = useLanguage()
  return translations[lang]
}
