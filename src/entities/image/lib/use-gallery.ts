import { useState, useEffect, useCallback } from "react"
import type { Image } from "@/entities/image"
import { logError } from "@/lib/logger"

export function useGallery() {
  const [images, setImages] = useState<Image[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const checkAuth = useCallback(async () => {
    try {
      const authRes = await fetch("/api/auth/me")
      if (!authRes.ok) {
        setIsLoggedIn(false)
        setLoading(false)
        return
      }
      setIsLoggedIn(true)

      const res = await fetch("/api/images")
      if (!res.ok) throw new Error("Failed to load images")
      const data = await res.json()
      if (data?.images) setImages(data.images)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleDelete = useCallback(async (id: number) => {
    if (!confirm("Delete this image?")) return

    try {
      const res = await fetch(`/api/images/${id}`, { method: "DELETE" })
      if (res.ok) {
        setImages(prev => prev.filter(img => img.id !== id))
      }
    } catch (error) {
      logError("Delete failed", error)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return {
    images,
    loading,
    error,
    isLoggedIn,
    handleDelete,
  }
}
