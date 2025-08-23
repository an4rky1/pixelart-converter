"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { Lang } from "./i18n"

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  t: any
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("lang") as Lang
    if (saved === "en" || saved === "ru") {
      setLangState(saved)
    }
  }, [])

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang)
    localStorage.setItem("lang", newLang)
  }, [])

  if (!mounted) return null

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: null }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
