"use client"

import Link from "next/link"
import { Header } from "@/widgets/header"
import { Footer } from "@/widgets/footer"
import { Button } from "@/shared/ui/button"
import { useRegister } from "@/features/auth"

export default function RegisterPage() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    loading,
    handleSubmit,
  } = useRegister()

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-8 py-16">
        <div className="pixel-card w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4 animate-float">🎨</div>
            <h1 className="text-2xl font-bold text-glow mb-2">Create Account</h1>
            <p className="text-[rgb(var(--muted-foreground))] text-base">Sign Up to Get Started</p>
          </div>

          {error && (
            <div className="bg-[rgb(var(--error))] pixel-border-sm px-4 py-3 mb-6 text-base text-white leading-loose">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-base font-bold mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
                placeholder="pixel@artist.com"
                required
              />
            </div>

            <div>
              <label className="block text-base font-bold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                placeholder="••••••••"
                required
                minLength={6}
              />
              <p className="text-[9px] text-[rgb(var(--muted-foreground))] mt-2">Min 6 characters</p>
            </div>

            <div>
              <label className="block text-base font-bold mb-2">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full"
                placeholder="••••••••"
                required
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full" isLoading={loading}>
              {loading ? "..." : "✨ Create Account"}
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}
