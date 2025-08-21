"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"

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

  useEffect(() => {
    fetch("/api/images")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.images) setImages(data.images)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">LOADING...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-center mb-8">
          🖼️ MY GALLERY
        </h1>
        
        {images.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-[rgb(var(--muted-foreground))]">
              No images yet. Convert your first image!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img) => (
              <Card key={img.id}>
                <CardContent className="p-2">
                  <img 
                    src={img.pixelatedUrl || img.originalUrl} 
                    alt="Pixel art"
                    className="w-full aspect-square object-cover pixel-border"
                  />
                  <div className="mt-2 text-xs text-[rgb(var(--muted-foreground))]">
                    {img.pixelSize}px • {new Date(img.createdAt).toLocaleDateString()}
                  </div>
                  <a href={img.pixelatedUrl || img.originalUrl} download>
                    <Button variant="secondary" size="sm" className="w-full mt-2 text-xs">
                      DOWNLOAD
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
