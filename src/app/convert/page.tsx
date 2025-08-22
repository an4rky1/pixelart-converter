"use client"

import { useState } from "react"
import { Button } from "@/shared/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/shared/ui/card"

export default function ConvertPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [pixelSize, setPixelSize] = useState(8)
  const [converting, setConverting] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleConvert = async () => {
    if (!selectedFile) return
    
    setConverting(true)
    const formData = new FormData()
    formData.append("image", selectedFile)
    formData.append("pixelSize", pixelSize.toString())
    
    try {
      const res = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (data.image) {
        setResult(data.image.pixelatedUrl || data.image.originalUrl)
      }
    } catch (error) {
      console.error("Conversion failed:", error)
    } finally {
      setConverting(false)
    }
  }

  const handleDownload = () => {
    if (!result) return
    const link = document.createElement('a')
    link.href = result
    link.download = 'pixel-art.png'
    link.click()
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] scanlines crt-flicker py-12">
      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--card))] mb-12">
        <div className="container-pixel py-4">
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center gap-3">
              <span className="text-2xl">🎨</span>
              <span className="font-bold text-[rgb(var(--primary))]">PIXEL CONVERTER</span>
            </a>
            <nav className="flex gap-3">
              <a href="/gallery">
                <Button variant="outline" size="sm">🖼️ GALLERY</Button>
              </a>
              <a href="/">
                <Button variant="ghost" size="sm">🏠 HOME</Button>
              </a>
            </nav>
          </div>
        </div>
      </header>

      <div className="container-pixel">
        <div className="text-center mb-12">
          <div className="text-5xl mb-4 animate-float">✨</div>
          <h1 className="text-2xl font-bold text-glow mb-2">CONVERT TO PIXEL ART</h1>
          <p className="text-[rgb(var(--muted-foreground))] text-[10px]">TRANSFORM YOUR IMAGES INSTANTLY</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>📤 1. UPLOAD IMAGE</CardTitle>
            </CardHeader>
            <CardContent>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="mb-4 text-[10px]"
              />
              {preview && (
                <div className="pixel-border-sm overflow-hidden">
                  <img src={preview} alt="Preview" className="w-full" />
                </div>
              )}
              {!preview && (
                <div className="text-center py-12 text-[rgb(var(--muted-foreground))] text-[10px]">
                  <div className="text-4xl mb-2">📷</div>
                  <p>NO IMAGE SELECTED</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Settings Section */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ 2. SETTINGS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <label className="block mb-3 font-bold text-[10px]">PIXEL SIZE: {pixelSize}px</label>
                <input
                  type="range"
                  min="4"
                  max="32"
                  step="2"
                  value={pixelSize}
                  onChange={(e) => setPixelSize(parseInt(e.target.value))}
                  className="mb-2"
                />
                <div className="flex justify-between text-[8px] text-[rgb(var(--muted-foreground))]">
                  <span>4px (FINE)</span>
                  <span>32px (BLOCKY)</span>
                </div>
              </div>
              
              <div className="mb-4 p-4 bg-[rgb(var(--muted))] pixel-border-sm">
                <p className="text-[10px] text-[rgb(var(--muted-foreground))] leading-loose">
                  💡 TIP: Smaller pixel sizes preserve more detail.
                  <br />
                  Larger sizes create more retro look.
                </p>
              </div>
              
              <Button 
                onClick={handleConvert} 
                disabled={!selectedFile || converting}
                className="w-full"
                isLoading={converting}
              >
                {converting ? "CONVERTING..." : "🎨 CONVERT TO PIXEL ART"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Result Section */}
        {result && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>✨ RESULT</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="pixel-border-lg overflow-hidden mb-4">
                <img src={result} alt="Pixel art result" className="w-full" />
              </div>
              <div className="flex gap-4">
                <Button onClick={handleDownload} variant="secondary" className="flex-1">
                  💾 DOWNLOAD
                </Button>
                <Button onClick={() => { setResult(null); setSelectedFile(null); setPreview(null); }} variant="outline" className="flex-1">
                  🔄 CONVERT ANOTHER
                </Button>
              </div>
            </CardFooter>
          </Card>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] py-8 mt-24">
        <div className="container-pixel text-center text-[10px] text-[rgb(var(--muted-foreground))]">
          <p>© 2025 PIXEL CONVERTER • MADE WITH ❤️ FOR RETRO GAMERS</p>
        </div>
      </footer>
    </div>
  )
}
