import { useState, useCallback } from "react"
import { logError } from "@/lib/logger"

export function useSaveToGallery() {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const saveToGallery = useCallback(async (preview: string | null, result: string | null, pixelSize: number) => {
    if (!preview || !result) return false

    setSaving(true)
    try {
      const res = await fetch("/api/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalData: preview,
          pixelatedData: result,
          pixelSize,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        alert(err.error || "Failed to save. Make sure you're logged in.")
        return false
      }

      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      return true
    } catch (error) {
      logError("Save failed", error)
      alert("Failed to save. Make sure you're logged in.")
      return false
    } finally {
      setSaving(false)
    }
  }, [])

  return {
    saving,
    saved,
    saveToGallery,
  }
}
