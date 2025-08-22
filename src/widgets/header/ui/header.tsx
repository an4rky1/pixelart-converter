"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/shared/ui/button"

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    fetch("/api/profile")
      .then(res => setIsLoggedIn(res.ok))
      .catch(() => setIsLoggedIn(false))
  }, [])

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    setIsLoggedIn(false)
    window.location.reload()
  }

  return (
    <header className="border-b-4 border-[rgb(var(--border))] p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-[rgb(var(--primary))]">
          🎨 PIXEL CONVERTER
        </Link>
        <nav className="flex gap-4">
          <Link href="/convert">
            <Button variant="outline" size="sm">CONVERT</Button>
          </Link>
          {isLoggedIn ? (
            <>
              <Link href="/gallery">
                <Button variant="outline" size="sm">GALLERY</Button>
              </Link>
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                LOGOUT
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="outline" size="sm">LOGIN</Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">SIGN UP</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
