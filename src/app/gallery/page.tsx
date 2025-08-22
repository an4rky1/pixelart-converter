"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/shared/ui/button"
import { Card, CardContent } from "@/shared/ui/card"

interface Image {
  id: number
  originalUrl: string
  pixelatedUrl: string | null
  pixelSize: number
  createdAt: string
}

export default function GalleryPage() {
  const [images, setImages] = useState<Image[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/images")
      .then(res => {
        if (!res.ok) throw new Error("Please login to view gallery")
        return res.json()
      })
      .then(data => {
        if (data?.images) setImages(data.images)
        setLoading(false)
      })
      .catch((err: any) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this image?")) return
    
    try {
      const res = await fetch(`/api/images/${id}`, { method: "DELETE" })
      if (res.ok) {
        setImages(images.filter(img => img.id !== id))
      }
    } catch (error) {
      console.error("Delete failed:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--background))] scanlines crt-flicker">
        <div className="text-center">
          <div className="text-4xl mb-4 pixel-spinner">⏳</div>
          <p className="text-[rgb(var(--muted-foreground))] text-[10px]">LOADING GALLERY...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--background))] scanlines crt-flicker">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <div className="text-4xl mb-4">⚠️</div>
            <p className="text-[rgb(var(--error))] mb-4">{error}</p>
            <Link href="/login">
              <Button variant="primary">LOGIN</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] scanlines crt-flicker py-12">
      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--card))] mb-12">
        <div className="container-pixel py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <span className="text-2xl">🎨</span>
              <span className="font-bold text-[rgb(var(--primary))]">PIXEL CONVERTER</span>
            </Link>
            <nav className="flex gap-3">
              <Link href="/convert">
                <Button variant="outline" size="sm">➕ NEW</Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="sm">🏠 HOME</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container-pixel">
        <div className="text-center mb-12">
          <div className="text-5xl mb-4 animate-float">🖼️</div>
          <h1 className="text-2xl font-bold text-glow mb-2">MY GALLERY</h1>
          <p className="text-[rgb(var(--muted-foreground))] text-[10px]">
            {images.length} {images.length === 1 ? 'IMAGE' : 'IMAGES'} CONVERTED
          </p>
        </div>
        
        {images.length === 0 ? (
          <Card className="max-w-md mx-auto">
            <CardContent className="text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-[rgb(var(--muted-foreground))] mb-6 text-[10px] leading-loose">
                NO IMAGES YET
                <br />
                CONVERT YOUR FIRST IMAGE!
              </p>
              <Link href="/convert">
                <Button variant="primary" size="lg">🎨 START CONVERTING</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img) => (
              <Card key={img.id} className="overflow-hidden">
                <div className="pixel-border-sm overflow-hidden">
                  <img 
                    src={img.pixelatedUrl || img.originalUrl} 
                    alt="Pixel art"
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <CardContent className="p-3">
                  <div className="text-[8px] text-[rgb(var(--muted-foreground))] mb-2">
                    {img.pixelSize}px • {new Date(img.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-2">
                    <a href={img.pixelatedUrl || img.originalUrl} download>
                      <Button variant="primary" size="sm" className="w-full text-[8px]">
                        💾 SAVE
                      </Button>
                    </a>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full text-[8px]"
                      onClick={() => handleDelete(img.id)}
                    >
                      🗑️
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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
