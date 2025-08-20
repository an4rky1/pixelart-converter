"use client"

import { useState } from "react"
import { Button } from "@/shared/ui/button"
import { Card, CardContent, CardHeader } from "@/shared/ui/card"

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
        setResult(data.image.pixelatedUrl)
      }
    } catch (error) {
      console.error("Conversion failed:", error)
    } finally {
      setConverting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-center mb-8">
          🎨 CONVERT TO PIXEL ART
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <h2 className="font-bold">1. UPLOAD IMAGE</h2>
            </CardHeader>
            <CardContent>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="mb-4"
              />
              {preview && (
                <img src={preview} alt="Preview" className="w-full rounded pixel-border" />
              )}
            </CardContent>
          </Card>

          {/* Settings Section */}
          <Card>
            <CardHeader>
              <h2 className="font-bold">2. SETTINGS</h2>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <label className="block mb-2 font-bold">PIXEL SIZE</label>
                <input
                  type="range"
                  min="4"
                  max="32"
                  value={pixelSize}
                  onChange={(e) => setPixelSize(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-center mt-2">{pixelSize}px</div>
              </div>
              
              <Button 
                onClick={handleConvert} 
                disabled={!selectedFile || converting}
                className="w-full"
              >
                {converting ? "CONVERTING..." : "CONVERT TO PIXEL ART"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Result Section */}
        {result && (
          <Card className="mt-8 max-w-2xl mx-auto">
            <CardHeader>
              <h2 className="font-bold">✨ RESULT</h2>
            </CardHeader>
            <CardContent>
              <img src={result} alt="Pixel art result" className="w-full rounded pixel-border" />
              <a href={result} download="pixel-art.png">
                <Button variant="secondary" className="mt-4">
                  DOWNLOAD
                </Button>
              </a>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
