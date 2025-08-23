"use client"

import Link from "next/link"
import { Header } from "@/widgets/header"
import { Footer } from "@/widgets/footer"
import { Button } from "@/shared/ui/button"
import { Card, CardContent } from "@/shared/ui/card"
import { useProfile } from "@/entities/user"

export default function ProfilePage() {
  const { user, images, loading, error } = useProfile()

  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="text-center py-8">
              <div className="text-4xl mb-4">🔒</div>
              <p className="text-[rgb(var(--foreground))] mb-4">{error || "Please login"}</p>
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
            <p className="text-[rgb(var(--muted-foreground))]">Loading...</p>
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
            <div className="text-6xl mb-4 animate-float">👤</div>
            <h1 className="text-2xl font-bold text-glow mb-2">My Profile</h1>
            <p className="text-[rgb(var(--muted-foreground))] text-sm">{user?.email}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl mb-2">🖼️</div>
                <div className="text-2xl font-bold text-[rgb(var(--primary))]">{images.length}</div>
                <div className="text-xs text-[rgb(var(--muted-foreground))]">Images Converted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-2xl font-bold text-[rgb(var(--primary))]">Free</div>
                <div className="text-xs text-[rgb(var(--muted-foreground))]">Account Type</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl mb-2">📅</div>
                <div className="text-2xl font-bold text-[rgb(var(--primary))]">2025</div>
                <div className="text-xs text-[rgb(var(--muted-foreground))]">Member Since</div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mb-8">
            <Link href="/convert">
              <Button variant="primary" size="lg">Convert More Images</Button>
            </Link>
          </div>

          {images.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-center mb-6">Recent Creations</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.slice(0, 8).map((img) => (
                  <Card key={img.id} className="overflow-hidden">
                    <div className="pixel-border-sm overflow-hidden">
                      <img
                        src={img.pixelatedData || img.pixelatedUrl || img.originalData || img.originalUrl || ""}
                        alt="Pixel art"
                        className="w-full aspect-square object-cover"
                      />
                    </div>
                    <CardContent className="p-2">
                      <div className="text-xs text-[rgb(var(--muted-foreground))] text-center">
                        {new Date(img.createdAt).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
