"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/shared/ui/button"
import { Card, CardContent } from "@/shared/ui/card"

export default function RegisterPage() {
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
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      
      // Auto login after register
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      
      if (loginRes.ok) {
        router.push("/convert")
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--background))]">
      <Card className="w-full max-w-md">
        <CardContent>
          <h1 className="text-xl font-bold text-center mb-6">CREATE ACCOUNT</h1>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 mb-4 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">EMAIL</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border-4 border-[rgb(var(--border))] bg-[rgb(var(--card))]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold mb-2">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border-4 border-[rgb(var(--border))] bg-[rgb(var(--card))]"
                required
                minLength={6}
              />
            </div>
            
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "CREATING..." : "SIGN UP"}
            </Button>
          </form>
          
          <p className="text-center mt-4 text-sm">
            Already have account?{" "}
            <Link href="/login" className="text-[rgb(var(--primary))] underline">
              LOGIN
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
