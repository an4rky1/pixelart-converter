"use client"

import { useState, useEffect } from "react"
import { Button } from "@/shared/ui/button"

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = localStorage.getItem("theme") === "dark"
    setIsDark(isDarkMode)
    document.documentElement.classList.toggle("dark", isDarkMode)
  }, [])

  const toggle = () => {
    const newDark = !isDark
    setIsDark(newDark)
    localStorage.setItem("theme", newDark ? "dark" : "light")
    document.documentElement.classList.toggle("dark", newDark)
  }

  return (
    <Button onClick={toggle} variant="outline" size="sm">
      {isDark ? "☀️ LIGHT" : "🌙 DARK"}
    </Button>
  )
}
