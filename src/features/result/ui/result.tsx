"use client"

import { Button } from "@/shared/ui/button"

interface ResultProps {
  result: string
  preview: string | null
  pixelSize: number
  onDownload: () => void
  onReset: () => void
  onSaveToGallery: () => void
  saving: boolean
  saved: boolean
}

export function Result({ result, preview, pixelSize, onDownload, onReset, onSaveToGallery, saving, saved }: ResultProps) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <div className="text-6xl mb-6 animate-float">✨</div>
      <h1 className="text-3xl font-bold text-glow mb-3">YOUR PIXEL ART</h1>
      <p className="text-[rgb(var(--muted-foreground))] text-base mb-8">
        READY TO DOWNLOAD
      </p>

      <div className="pixel-card mb-8">
        <img
          src={result}
          alt="Pixel art result"
          className="max-w-full mx-auto rounded pixel-border-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
        <Button
          variant="primary"
          size="lg"
          onClick={onDownload}
          className="px-4 py-4"
        >
          💾 DOWNLOAD
        </Button>
        <Button
          variant={saved ? "primary" : "outline"}
          size="lg"
          onClick={onSaveToGallery}
          disabled={saving || saved}
          className="px-4 py-4"
        >
          {saved ? "✅ SAVED!" : saving ? "⏳..." : "💾 SAVE"}
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={onReset}
          className="px-4 py-4"
        >
          🔄 NEW
        </Button>
      </div>

      <div className="pixel-border-sm inline-block px-6 py-4 bg-[rgb(var(--muted))]">
        <p className="text-[10px] text-[rgb(var(--muted-foreground))]">
          ✨ HIGH QUALITY PNG • TRANSPARENT BACKGROUND SUPPORTED
        </p>
      </div>
    </div>
  )
}
