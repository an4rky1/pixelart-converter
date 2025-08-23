import Link from "next/link"
import { Button } from "@/shared/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--card))]">
        <div className="container-pixel py-6">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-4">
              <span className="text-4xl animate-float">🎨</span>
              <div>
                <h1 className="text-lg font-bold gradient-text">PIXEL CONVERTER</h1>
                <p className="text-[9px] text-[rgb(var(--muted-foreground))] mt-1">TRANSFORM YOUR IMAGES</p>
              </div>
            </Link>
            
            <nav className="flex gap-3">
              <Link href="/convert">
                <Button variant="outline" size="sm">CONVERT</Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm">LOGIN</Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">SIGN UP</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Centered */}
      <main className="container-pixel py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Icon */}
          <div className="text-7xl mb-8 animate-float">👾</div>
          
          {/* Title */}
          <h2 className="text-3xl font-bold mb-6 text-glow">
            CONVERT IMAGES TO
            <br />
            <span className="gradient-text">PIXEL ART</span>
          </h2>
          
          {/* Description */}
          <p className="text-[rgb(var(--muted-foreground))] mb-12 leading-loose max-w-2xl mx-auto">
            Transform your photos into retro pixel art instantly.
            <br />
            No signup required for basic conversions.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex gap-6 justify-center mb-20">
            <Link href="/convert">
              <Button variant="primary" size="lg">
                ▶️ START CONVERTING
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline" size="lg">
                🖼️ VIEW GALLERY
              </Button>
            </Link>
          </div>
          
          {/* Stats - Symmetric 3-column */}
          <div className="grid grid-cols-3 gap-12 max-w-3xl mx-auto pt-16 border-t-4 border-[rgb(var(--border))]">
            <div className="text-center">
              <div className="text-3xl font-bold text-[rgb(var(--primary))] text-glow-sm mb-3">100+</div>
              <div className="text-[9px] text-[rgb(var(--muted-foreground))]">IMAGES CONVERTED</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[rgb(var(--secondary))] text-glow-sm mb-3">50+</div>
              <div className="text-[9px] text-[rgb(var(--muted-foreground))]">HAPPY USERS</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[rgb(var(--accent))] text-glow-sm mb-3">∞</div>
              <div className="text-[9px] text-[rgb(var(--muted-foreground))]">PIXEL FUN</div>
            </div>
          </div>
        </div>

        {/* Features - Symmetric 3-column */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          <div className="pixel-card text-center">
            <div className="text-5xl mb-6">⚡</div>
            <h3 className="font-bold mb-4 text-[rgb(var(--primary))]">FAST CONVERSION</h3>
            <p className="text-[rgb(var(--muted-foreground))] leading-loose">
              Convert images in seconds
              <br />
              with our optimized engine
            </p>
          </div>
          
          <div className="pixel-card text-center">
            <div className="text-5xl mb-6">🎨</div>
            <h3 className="font-bold mb-4 text-[rgb(var(--secondary))]">CUSTOMIZABLE</h3>
            <p className="text-[rgb(var(--muted-foreground))] leading-loose">
              Adjust pixel size and colors
              <br />
              to match your style
            </p>
          </div>
          
          <div className="pixel-card text-center">
            <div className="text-5xl mb-6">💾</div>
            <h3 className="font-bold mb-4 text-[rgb(var(--accent))]">SAVE & SHARE</h3>
            <p className="text-[rgb(var(--muted-foreground))] leading-loose">
              Download and share your
              <br />
              pixel art creations
            </p>
          </div>
        </div>
        
        {/* How it works - Symmetric steps */}
        <div className="mt-32 text-center">
          <h3 className="text-2xl font-bold mb-16">HOW IT WORKS</h3>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-6xl mb-6">1️⃣</div>
              <h4 className="font-bold mb-4">UPLOAD IMAGE</h4>
              <p className="text-[rgb(var(--muted-foreground))] leading-loose">
                Choose any image
                <br />
                from your device
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-6xl mb-6">2️⃣</div>
              <h4 className="font-bold mb-4">ADJUST SETTINGS</h4>
              <p className="text-[rgb(var(--muted-foreground))] leading-loose">
                Set pixel size and
                <br />
                color preferences
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-6xl mb-6">3️⃣</div>
              <h4 className="font-bold mb-4">DOWNLOAD</h4>
              <p className="text-[rgb(var(--muted-foreground))] leading-loose">
                Get your pixel art
                <br />
                instantly
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer - Symmetric */}
      <footer className="border-t-4 border-[rgb(var(--border))] bg-[rgb(var(--card))] py-16 mt-32">
        <div className="container-pixel">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🎨</span>
                <span className="font-bold text-[rgb(var(--primary))]">PIXEL CONVERTER</span>
              </div>
              <p className="text-[9px] text-[rgb(var(--muted-foreground))] leading-loose">
                Transform your images into
                <br />
                beautiful pixel art instantly.
              </p>
            </div>
            
            <div className="text-center">
              <h4 className="font-bold mb-6">QUICK LINKS</h4>
              <ul className="space-y-3 text-[9px]">
                <li><Link href="/convert" className="hover:text-[rgb(var(--primary))]">Convert Image</Link></li>
                <li><Link href="/gallery" className="hover:text-[rgb(var(--primary))]">My Gallery</Link></li>
                <li><Link href="/login" className="hover:text-[rgb(var(--primary))]">Login</Link></li>
                <li><Link href="/register" className="hover:text-[rgb(var(--primary))]">Sign Up</Link></li>
              </ul>
            </div>
            
            <div className="text-center">
              <h4 className="font-bold mb-6">CONNECT</h4>
              <ul className="space-y-3 text-[9px]">
                <li><a href="#" className="hover:text-[rgb(var(--primary))]">Twitter</a></li>
                <li><a href="#" className="hover:text-[rgb(var(--primary))]">Discord</a></li>
                <li><a href="#" className="hover:text-[rgb(var(--primary))]">GitHub</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t-2 border-[rgb(var(--border))] pt-8 text-center text-[9px] text-[rgb(var(--muted-foreground))]">
            <p>© 2025 PIXEL CONVERTER • MADE WITH ❤️ FOR RETRO GAMERS</p>
            <p className="mt-3">PRESS START TO CONVERT</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
