"use client"

import { Header } from "@/widgets/header"
import { Footer } from "@/widgets/footer"
import { UploadZone } from "@/features/upload"
import { LivePreview } from "@/features/preview"
import { Result } from "@/features/result"
import { Button } from "@/shared/ui/button"
import { usePixelConverter } from "@/features/pixel-converter"
import { useSaveToGallery } from "@/features/gallery"

export default function ConvertPage() {
  const {
    state: { selectedFile, preview, pixelSize, isDragging, converting, result, livePreview },
    actions: {
      handleFileSelect,
      handleDragOver,
      handleDragLeave,
      handleDrop,
      convertToPixelArt,
      handleDownload,
      resetConversion,
      setPixelSize,
    },
    refs: { canvasRef, previewCanvasRef },
  } = usePixelConverter()

  const { saved, saving, saveToGallery } = useSaveToGallery()

  if (result) {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
        <canvas ref={canvasRef} className="hidden" />
        <canvas ref={previewCanvasRef} className="hidden" />
        <Header />
        <main className="flex-1 max-w-6xl mx-auto px-8 py-16 w-full">
          <Result
            result={result}
            preview={preview}
            pixelSize={pixelSize}
            onDownload={handleDownload}
            onReset={resetConversion}
            onSaveToGallery={() => saveToGallery(preview, result, pixelSize)}
            saving={saving}
            saved={saved}
          />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
      <canvas ref={canvasRef} className="hidden" />
      <canvas ref={previewCanvasRef} className="hidden" />
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-8 py-16 w-full">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4 animate-float">✨</div>
          <h1 className="text-3xl font-bold text-glow mb-3">
            CONVERT TO PIXEL ART
          </h1>
          <p className="text-[rgb(var(--muted-foreground))] text-base">
            TRANSFORM YOUR IMAGES
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="pixel-card flex flex-col min-h-[420px]">
            <div className="text-center mb-6 pb-6 border-b-2 border-[rgb(var(--border))]">
              <div className="text-4xl mb-3 animate-float">📤</div>
              <h2 className="text-xl font-bold mb-1">UPLOAD IMAGE</h2>
              <p className="text-[rgb(var(--muted-foreground))] text-sm">
                TRANSFORM TO PIXEL ART
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <UploadZone
                selectedFile={selectedFile}
                isDragging={isDragging}
                onFileSelect={handleFileSelect}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              />
            </div>
          </div>

          <div className="pixel-card flex flex-col min-h-[420px]">
            <div className="text-center mb-6 pb-6 border-b-2 border-[rgb(var(--border))]">
              <div className="text-4xl mb-3 animate-float">⚙️</div>
              <h2 className="text-xl font-bold mb-1">LIVE PREVIEW</h2>
              <p className="text-[rgb(var(--muted-foreground))] text-sm">
                ADJUST & PREVIEW
              </p>
            </div>
            <LivePreview
              preview={preview}
              livePreview={livePreview}
              pixelSize={pixelSize}
              onPixelSizeChange={setPixelSize}
            />
          </div>
        </div>

        <div className="flex justify-center mt-16 mb-8">
          <Button
            variant="primary"
            size="lg"
            disabled={!preview}
            onClick={convertToPixelArt}
            className="text-lg px-20 py-6 min-w-[320px]"
          >
            {converting ? "⏳ CONVERTING..." : "🎨 CONVERT TO PIXEL ART"}
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
