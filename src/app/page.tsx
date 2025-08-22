import Link from "next/link"
import { Button } from "@/shared/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))] scanlines crt-flicker">
      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--card))] sticky top-0 z-50">
        <div className="container-pixel py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="text-3xl animate-float">🎨</span>
              <div>
                <h1 className="text-lg font-bold gradient-text">PIXEL CONVERTER</h1>
                <p className="text-[10px] text-[rgb(var(--muted-foreground))]">TRANSFORM YOUR IMAGES</p>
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

      {/* Hero Section */}
      <main className="container-pixel py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated emoji */}
          <div className="text-7xl mb-8 animate-float">👾</div>
          
          <h2 className="text-3xl font-bold mb-6 text-glow">
            CONVERT IMAGES TO
            <br />
            <span className="gradient-text">PIXEL ART</span>
          </h2>
          
          <p className="text-[rgb(var(--muted-foreground))] mb-10 max-w-2xl mx-auto leading-loose">
            Transform your photos into retro pixel art instantly.
            No signup required for basic conversions!
          </p>
          
          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center mb-16">
            <Link href="/convert">
              <Button variant="primary" size="lg" className="animate-pulse-glow">
                ▶️ START CONVERTING
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline" size="lg">
                🖼️ VIEW GALLERY
              </Button>
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t-4 border-[rgb(var(--border))]">
            <div>
              <div className="text-3xl font-bold text-[rgb(var(--primary))] text-glow-sm mb-2">100+</div>
              <div className="text-[10px] text-[rgb(var(--muted-foreground))]">IMAGES CONVERTED</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[rgb(var(--secondary))] text-glow-sm mb-2">50+</div>
              <div className="text-[10px] text-[rgb(var(--muted-foreground))]">HAPPY USERS</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[rgb(var(--accent))] text-glow-sm mb-2">∞</div>
              <div className="text-[10px] text-[rgb(var(--muted-foreground))]">PIXEL FUN</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          <div className="pixel-card text-center hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="font-bold mb-3 text-[rgb(var(--primary))]">FAST CONVERSION</h3>
            <p className="text-[rgb(var(--muted-foreground))] leading-loose">
              Convert images in seconds
              <br />
              with our optimized engine
            </p>
          </div>
          
          <div className="pixel-card text-center hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="font-bold mb-3 text-[rgb(var(--secondary))]">CUSTOMIZABLE</h3>
            <p className="text-[rgb(var(--muted-foreground))] leading-loose">
              Adjust pixel size and colors
              <br />
              to match your style
            </p>
          </div>
          
          <div className="pixel-card text-center hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-4">💾</div>
            <h3 className="font-bold mb-3 text-[rgb(var(--accent))]">SAVE & SHARE</h3>
            <p className="text-[rgb(var(--muted-foreground))] leading-loose">
              Download and share your
              <br />
              pixel art creations
            </p>
          </div>
        </div>
        
        {/* How it works */}
        <div className="mt-24 text-center">
          <h3 className="text-2xl font-bold mb-12">HOW IT WORKS</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="text-6xl mb-4">1️⃣</div>
              <h4 className="font-bold mb-2">UPLOAD IMAGE</h4>
              <p className="text-[rgb(var(--muted-foreground))] text-[10px] leading-loose">
                Choose any image from
                <br />
                your device
              </p>
              {/* Arrow */}
              <div className="hidden md:block absolute top-1/2 -right-4 text-2xl">→</div>
            </div>
            
            <div className="relative">
              <div className="text-6xl mb-4">2️⃣</div>
              <h4 className="font-bold mb-2">ADJUST SETTINGS</h4>
              <p className="text-[rgb(var(--muted-foreground))] text-[10px] leading-loose">
                Set pixel size and
                <br />
                color preferences
              </p>
              {/* Arrow */}
              <div className="hidden md:block absolute top-1/2 -right-4 text-2xl">→</div>
            </div>
            
            <div>
              <div className="text-6xl mb-4">3️⃣</div>
              <h4 className="font-bold mb-2">DOWNLOAD</h4>
              <p className="text-[rgb(var(--muted-foreground))] text-[10px] leading-loose">
                Get your pixel art
                <br />
                instantly
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] bg-[rgb(var(--card))] py-12 mt-24">
        <div className="container-pixel">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🎨</span>
                <span className="font-bold text-[rgb(var(--primary))]">PIXEL CONVERTER</span>
              </div>
              <p className="text-[10px] text-[rgb(var(--muted-foreground))] leading-loose">
                Transform your images into
                <br />
                beautiful pixel art instantly.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">QUICK LINKS</h4>
              <ul className="space-y-2 text-[10px]">
                <li><Link href="/convert" className="hover:text-[rgb(var(--primary))]">Convert Image</Link></li>
                <li><Link href="/gallery" className="hover:text-[rgb(var(--primary))]">My Gallery</Link></li>
                <li><Link href="/login" className="hover:text-[rgb(var(--primary))]">Login</Link></li>
                <li><Link href="/register" className="hover:text-[rgb(var(--primary))]">Sign Up</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">CONNECT</h4>
              <ul className="space-y-2 text-[10px]">
                <li><a href="#" className="hover:text-[rgb(var(--primary))]">Twitter</a></li>
                <li><a href="#" className="hover:text-[rgb(var(--primary))]">Discord</a></li>
                <li><a href="#" className="hover:text-[rgb(var(--primary))]">GitHub</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t-2 border-[rgb(var(--border))] pt-8 text-center text-[10px] text-[rgb(var(--muted-foreground))]">
            <p>© 2025 PIXEL CONVERTER • MADE WITH ❤️ FOR RETRO GAMERS</p>
            <p className="mt-2">PRESS START TO CONVERT</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
