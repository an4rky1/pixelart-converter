"use client"

interface LivePreviewProps {
  preview: string | null
  livePreview: string | null
  pixelSize: number
  onPixelSizeChange: (size: number) => void
}

export function LivePreview({
  preview,
  livePreview,
  pixelSize,
  onPixelSizeChange,
}: LivePreviewProps) {
  if (!preview) {
    return (
      <div className="flex-1 flex flex-col p-6">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-[rgb(var(--muted-foreground))]">
            <div className="text-4xl mb-3">🖼️</div>
            <p className="text-sm">
              Upload an image
              <br />
              to see preview
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col p-6">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold">PIXEL SIZE</span>
          <span className="text-lg font-bold text-[rgb(var(--primary))]">
            {pixelSize}px
          </span>
        </div>
        <input
          type="range"
          min="4"
          max="32"
          step="2"
          value={pixelSize}
          onChange={(e) => onPixelSizeChange(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-[rgb(var(--muted-foreground))] mt-1">
          <span>🔍 4px</span>
          <span>🧱 32px</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center pixel-border-sm overflow-hidden bg-[rgb(var(--background))]">
        {livePreview ? (
          <img
            src={livePreview}
            alt="Live preview"
            className="max-w-full max-h-[280px] object-contain"
          />
        ) : (
          <img
            src={preview}
            alt="Preview"
            className="max-w-full max-h-[280px] object-contain"
          />
        )}
      </div>

      <p className="text-[8px] text-[rgb(var(--muted-foreground))] mt-3 text-center">
        Drag slider to see pixelation in real-time
      </p>
    </div>
  )
}
