"use client"

import Link from "next/link"
import { Header } from "@/widgets/header"
import { Footer } from "@/widgets/footer"
import { Button } from "@/shared/ui/button"
import { Card, CardContent } from "@/shared/ui/card"
import { useGallery } from "@/entities/image"

export default function GalleryPage() {
  const { images, loading, error, isLoggedIn, handleDelete } = useGallery()

  if (!isLoggedIn && !loading) {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="text-center py-8">
              <div className="text-4xl mb-4">🔒</div>
              <p className="text-[rgb(var(--foreground))] mb-4">Please login to view your gallery</p>
              <div className="flex gap-2 justify-center">
                <Link href="/login">
                  <Button variant="primary">Login</Button>
                </Link>
                <Link href="/register">
                  <Button variant="outline">Sign Up</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-[rgb(var(--muted-foreground))]">Loading gallery...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="text-5xl mb-4 animate-float">🖼️</div>
            <h1 className="text-xl font-bold text-glow mb-2">My Gallery</h1>
            <p className="text-[rgb(var(--muted-foreground))] text-sm">
              {images.length} {images.length === 1 ? "IMAGE" : "IMAGES"}
            </p>
          </div>

          {images.length === 0 ? (
            <Card className="max-w-md mx-auto">
              <CardContent className="text-center py-12">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-[rgb(var(--muted-foreground))] mb-6 leading-loose">
                  No images yet. Convert your first image!
                </p>
                <Link href="/convert">
                  <Button variant="primary" size="lg">Start Converting</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img) => (
                <Card key={img.id} className="overflow-hidden">
                  <div className="pixel-border-sm overflow-hidden">
                    <img
                      src={img.pixelatedData || img.pixelatedUrl || img.originalData || img.originalUrl || ""}
                      alt="Pixel art"
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                  <CardContent className="p-3">
                    <div className="text-xs text-[rgb(var(--muted-foreground))] mb-3">
                      {img.pixelSize}px • {new Date(img.createdAt).toLocaleDateString()}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={img.pixelatedData || img.pixelatedUrl || img.originalData || img.originalUrl || ""}
                        download={`pixel-art-${img.id}.png`}
                        className="w-full"
                      >
                        <Button variant="primary" size="sm" className="w-full text-xs">
                          💾 Save
                        </Button>
                      </a>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs"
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
      </main>
      <Footer />
    </div>
  )
}
