"use client"

import { useTheme } from "@/lib/theme"
import { Button } from "@/shared/ui/button"

export function Settings() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleTheme}
        className="min-w-[40px]"
        title="Toggle theme"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </Button>
    </div>
  )
}
