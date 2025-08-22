"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/shared/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/shared/ui/card"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      
      router.push("/convert")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--background))] scanlines crt-flicker py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="text-4xl mb-2 animate-float">🎮</div>
          <CardTitle className="text-center text-glow">WELCOME BACK</CardTitle>
          <p className="text-[10px] text-[rgb(var(--muted-foreground))]">LOGIN TO CONTINUE</p>
        </CardHeader>
        
        <CardContent>
          {error && (
            <div className="bg-[rgb(var(--error))] pixel-border-sm px-4 py-3 mb-4 text-[10px] text-white leading-loose">
              ⚠️ {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold mb-2">EMAIL</label>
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
              <label className="block text-[10px] font-bold mb-2">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                placeholder="••••••••"
                required
              />
            </div>
            
            <Button type="submit" disabled={loading} className="w-full" isLoading={loading}>
              {loading ? "LOADING..." : "🚀 LOGIN"}
            </Button>
          </form>
        </CardContent>
        
        <CardFooter className="text-center text-[10px]">
          <p className="w-full">
            NO ACCOUNT?{" "}
            <Link href="/register" className="text-[rgb(var(--primary))] underline hover:text-[rgb(var(--secondary))]">
              CREATE ONE
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
