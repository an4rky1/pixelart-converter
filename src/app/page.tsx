import Link from "next/link"
import { Button } from "@/shared/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-[rgb(var(--primary))]">
            🎨 PIXEL CONVERTER
          </h1>
          <nav className="flex gap-4">
            <Link href="/login">
              <Button variant="outline" size="sm">LOGIN</Button>
            </Link>
            <Link href="/register">
              <Button variant="primary" size="sm">SIGN UP</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="container mx-auto py-20">
        <div className="text-center">
          <div className="text-6xl mb-8">👾</div>
          <h2 className="text-3xl font-bold mb-6 text-[rgb(var(--foreground))]">
            CONVERT IMAGES TO PIXEL ART
          </h2>
          <p className="text-[rgb(var(--muted-foreground))] mb-8 max-w-xl mx-auto">
            Transform your photos into retro pixel art instantly.
            No signup required for basic conversions!
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/convert">
              <Button variant="primary" size="lg">
                START CONVERTING
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline" size="lg">
                VIEW GALLERY
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="pixel-card text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="font-bold mb-2">FAST CONVERSION</h3>
            <p className="text-sm text-[rgb(var(--muted-foreground))]">
              Convert images in seconds
            </p>
          </div>
          <div className="pixel-card text-center">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-bold mb-2">CUSTOMIZABLE</h3>
            <p className="text-sm text-[rgb(var(--muted-foreground))]">
              Adjust pixel size and colors
            </p>
          </div>
          <div className="pixel-card text-center">
            <div className="text-4xl mb-4">💾</div>
            <h3 className="font-bold mb-2">SAVE & SHARE</h3>
            <p className="text-sm text-[rgb(var(--muted-foreground))]">
              Keep your creations forever
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] py-8 mt-20">
        <div className="container mx-auto text-center text-sm text-[rgb(var(--muted-foreground))]">
          © 2025 PIXEL CONVERTER • MADE WITH ❤️ FOR RETRO GAMERS
        </div>
      </footer>
    </div>
  )
}
