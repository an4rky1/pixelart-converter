import Link from "next/link"
import { Header } from "@/widgets/header"
import { Footer } from "@/widgets/footer"
import { Button } from "@/shared/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[rgb(var(--primary))] opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <Header />

        <main className="max-w-7xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block pixel-border-sm px-4 py-2 mb-6 bg-[rgb(var(--muted))]">
                <span className="text-[10px] text-[rgb(var(--primary))]">
                  ✨ FREE ONLINE TOOL
                </span>
              </div>

              <h1 className="text-4xl font-bold mb-6 leading-tight">
                TURN YOUR PHOTOS INTO
                <br />
                <span className="gradient-text">RETRO PIXEL ART</span>
              </h1>

              <p className="text-[rgb(var(--muted-foreground))] mb-8 leading-loose text-base">
                No signup needed. Just upload, adjust, download.
                <br />
                All processing happens in your browser.
              </p>

              <div className="flex gap-4 mb-8">
                <Link href="/convert">
                  <Button variant="primary" size="lg">🚀 START NOW</Button>
                </Link>
                <Link href="#how-it-works">
                  <Button variant="outline" size="lg">HOW?</Button>
                </Link>
              </div>

              <div className="flex gap-8 pt-8 border-t-2 border-[rgb(var(--border))]">
                <div>
                  <div className="text-3xl font-bold text-[rgb(var(--primary))]">
                    100+
                  </div>
                  <div className="text-[9px] text-[rgb(var(--muted-foreground))] mt-1">
                    IMAGES TODAY
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[rgb(var(--secondary))]">
                    0.5s
                  </div>
                  <div className="text-[9px] text-[rgb(var(--muted-foreground))] mt-1">
                    AVG CONVERT
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[rgb(var(--accent))]">
                    100%
                  </div>
                  <div className="text-[9px] text-[rgb(var(--muted-foreground))] mt-1">
                    FREE
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="pixel-border-lg p-2 bg-[rgb(var(--card))]">
                <div className="aspect-square bg-gradient-to-br from-[rgb(var(--primary))] to-[rgb(var(--secondary))] rounded flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <div className="text-6xl mb-4 animate-float">🖼️</div>
                    <p className="text-[10px] text-white/80">DRAG & DROP IMAGE</p>
                    <p className="text-[9px] text-white/60 mt-2">OR CLICK TO BROWSE</p>
                  </div>

                  <div className="absolute top-4 left-4 w-4 h-4 bg-white/20" />
                  <div className="absolute top-4 right-4 w-3 h-3 bg-white/20" />
                  <div className="absolute bottom-4 left-4 w-3 h-3 bg-white/20" />
                  <div className="absolute bottom-12 right-4 w-4 h-4 bg-white/20" />
                </div>
              </div>

              <div className="absolute -top-4 -right-4 pixel-border-sm bg-[rgb(var(--card))] px-4 py-2">
                <span className="text-[9px]">🔒 NO UPLOAD</span>
              </div>
              <div className="absolute -bottom-4 -left-4 pixel-border-sm bg-[rgb(var(--card))] px-4 py-2">
                <span className="text-[9px]">⚡ INSTANT</span>
              </div>
            </div>
          </div>
        </main>

        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="h-1 bg-gradient-to-r from-[rgb(var(--primary))] via-[rgb(var(--secondary))] to-[rgb(var(--accent))]" />
        </div>

        <section className="max-w-7xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="pixel-card lg:col-span-2">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="font-bold mb-3 text-[rgb(var(--primary))] text-lg">
                BLAZING FAST
              </h3>
              <p className="text-[rgb(var(--muted-foreground))] leading-loose text-base">
                All processing happens in your browser. No server uploads, no
                waiting. Your images never leave your device.
              </p>
            </div>

            <div className="pixel-card">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="font-bold mb-3 text-[rgb(var(--secondary))] text-lg">
                PIXEL SIZE
              </h3>
              <p className="text-[rgb(var(--muted-foreground))] leading-loose text-base">
                From 4px to 32px. Fine detail or chunky retro.
              </p>
            </div>

            <div className="pixel-card">
              <div className="text-5xl mb-4">💾</div>
              <h3 className="font-bold mb-3 text-[rgb(var(--accent))] text-lg">
                PNG DOWNLOAD
              </h3>
              <p className="text-[rgb(var(--muted-foreground))] leading-loose text-base">
                High quality PNG. Transparent background option.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="h-1 bg-gradient-to-r from-[rgb(var(--accent))] via-[rgb(var(--secondary))] to-[rgb(var(--primary))]" />
        </div>

        <section id="how-it-works" className="max-w-7xl mx-auto px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-3">3 SIMPLE STEPS</h2>
            <p className="text-[10px] text-[rgb(var(--muted-foreground))]">
              THAT&apos;S IT
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-10 left-0 right-0 h-1 bg-[rgb(var(--border))]">
              <div className="h-full w-1/2 bg-gradient-to-r from-[rgb(var(--primary))] to-[rgb(var(--secondary))]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center relative">
                <div className="w-20 h-20 mx-auto mb-6 pixel-border-lg bg-[rgb(var(--card))] flex items-center justify-center text-3xl relative z-10">
                  📤
                </div>
                <h3 className="font-bold mb-3 text-lg">1. UPLOAD</h3>
                <p className="text-[rgb(var(--muted-foreground))] text-base leading-loose">
                  Drag & drop or click to browse
                  <br />
                  Any image format works
                </p>
              </div>

              <div className="text-center relative">
                <div className="w-20 h-20 mx-auto mb-6 pixel-border-lg bg-[rgb(var(--card))] flex items-center justify-center text-3xl relative z-10">
                  ⚙️
                </div>
                <h3 className="font-bold mb-3 text-lg">2. ADJUST</h3>
                <p className="text-[rgb(var(--muted-foreground))] text-base leading-loose">
                  Slide to set pixel size
                  <br />
                  Preview in real-time
                </p>
              </div>

              <div className="text-center relative">
                <div className="w-20 h-20 mx-auto mb-6 pixel-border-lg bg-[rgb(var(--card))] flex items-center justify-center text-3xl relative z-10">
                  💾
                </div>
                <h3 className="font-bold mb-3 text-lg">3. DOWNLOAD</h3>
                <p className="text-[rgb(var(--muted-foreground))] text-base leading-loose">
                  Click download button
                  <br />
                  PNG ready to use
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="h-1 bg-gradient-to-r from-[rgb(var(--primary))] via-[rgb(var(--secondary))] to-[rgb(var(--accent))]" />
        </div>

        <section className="max-w-4xl mx-auto px-8 py-24 text-center">
          <div className="pixel-border-lg p-16 bg-[rgb(var(--card))]">
            <div className="text-6xl mb-6 animate-float">🎮</div>
            <h2 className="text-3xl font-bold mb-4">READY TO PIXELATE?</h2>
            <p className="text-[rgb(var(--muted-foreground))] mb-8 leading-loose text-base">
              Join hundreds of others converting images today.
              <br />
              No account needed. No watermarks. Just pixels.
            </p>
            <Link href="/convert" className="inline-block">
              <Button variant="primary" size="lg" className="animate-pulse">
                🚀 CONVERT YOUR IMAGE NOW
              </Button>
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
