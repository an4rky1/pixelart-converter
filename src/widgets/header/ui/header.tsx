"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/shared/ui/button"
import { Settings } from "@/shared/ui/settings"

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (res.ok) {
          setIsLoggedIn(true)
        }
      })
      .catch(() => setIsLoggedIn(false))
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    setIsLoggedIn(false)
    window.location.reload()
  }

  return (
    <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--card))]">
      <div className="max-w-6xl mx-auto px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-3xl">🎨</span>
            <span className="font-bold gradient-text text-lg">PIXEL CONVERTER</span>
          </Link>
          <div className="flex items-center gap-2">
            <Settings />
            {loading ? (
              <span className="text-sm text-muted-foreground">...</span>
            ) : isLoggedIn ? (
              <>
                <Link href="/gallery" className="inline-block">
                  <Button variant="ghost" size="md">Gallery</Button>
                </Link>
                <Link href="/profile" className="inline-block">
                  <Button variant="ghost" size="md">Profile</Button>
                </Link>
                <Button variant="ghost" size="md" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <>
                <Link href="/login" className="inline-block">
                  <Button variant="ghost" size="md">Login</Button>
                </Link>
                <Link href="/register" className="inline-block">
                  <Button size="md">Sign Up</Button>
                </Link>
              </>
            )}
            <Link href="/" className="inline-block">
              <Button variant="ghost" size="md">Home</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
