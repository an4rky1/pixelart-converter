import { useState, useEffect, useCallback } from "react"
import type { Image, User } from "@/entities/image"
import { logError } from "@/lib/logger"

export function useProfile() {
  const [user, setUser] = useState<User | null>(null)
  const [images, setImages] = useState<Image[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadProfile = useCallback(async () => {
    try {
      const [userData, imageData] = await Promise.all([
        fetch("/api/auth/me").then(res => res.ok ? res.json() : null),
        fetch("/api/images").then(res => res.ok ? res.json() : null),
      ])

      if (userData?.user) setUser(userData.user)
      if (imageData?.images) setImages(imageData.images)
    } catch {
      setError("Please login to view profile")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProfile()
  }, [loadProfile])

  return {
    user,
    images,
    loading,
    error,
  }
}
