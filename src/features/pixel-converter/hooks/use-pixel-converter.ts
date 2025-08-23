import { useState, useRef, useEffect } from "react"
import type { PixelArtState, PixelArtActions } from "../types"

export function usePixelConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [pixelSize, setPixelSize] = useState(8)
  const [isDragging, setIsDragging] = useState(false)
  const [converting, setConverting] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [livePreview, setLivePreview] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const previewCanvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
      setResult(null)
      setLivePreview(null)
    }
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      handleFileSelect(file)
    }
  }

  const convertToPixelArt = () => {
    if (!preview || !canvasRef.current) return

    setConverting(true)

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height

      const scaledWidth = Math.floor(img.width / pixelSize)
      const scaledHeight = Math.floor(img.height / pixelSize)

      const tempCanvas = document.createElement("canvas")
      const tempCtx = tempCanvas.getContext("2d")
      if (!tempCtx) return

      tempCanvas.width = scaledWidth
      tempCanvas.height = scaledHeight

      tempCtx.imageSmoothingEnabled = false
      ctx.imageSmoothingEnabled = false

      tempCtx.drawImage(img, 0, 0, scaledWidth, scaledHeight)
      ctx.drawImage(
        tempCanvas,
        0,
        0,
        scaledWidth,
        scaledHeight,
        0,
        0,
        img.width,
        img.height
      )

      const resultDataUrl = canvas.toDataURL("image/png")
      setResult(resultDataUrl)
      setConverting(false)
    }
    img.src = preview
  }

  const handleDownload = () => {
    if (!result) return
    const link = document.createElement("a")
    link.download = "pixel-art.png"
    link.href = result
    link.click()
  }

  const resetConversion = () => {
    setSelectedFile(null)
    setPreview(null)
    setResult(null)
    setLivePreview(null)
    setPixelSize(8)
  }

  useEffect(() => {
    if (!preview || !previewCanvasRef.current) return

    const canvas = previewCanvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const maxPreviewSize = 350
      const scale = Math.min(maxPreviewSize / img.width, maxPreviewSize / img.height)
      const previewWidth = Math.floor(img.width * scale)
      const previewHeight = Math.floor(img.height * scale)

      canvas.width = previewWidth
      canvas.height = previewHeight

      const scaledWidth = Math.floor(previewWidth / pixelSize)
      const scaledHeight = Math.floor(previewHeight / pixelSize)

      const tempCanvas = document.createElement("canvas")
      const tempCtx = tempCanvas.getContext("2d")
      if (!tempCtx) return

      tempCanvas.width = scaledWidth
      tempCanvas.height = scaledHeight

      tempCtx.imageSmoothingEnabled = false
      ctx.imageSmoothingEnabled = false

      tempCtx.drawImage(img, 0, 0, scaledWidth, scaledHeight)
      ctx.drawImage(
        tempCanvas,
        0,
        0,
        scaledWidth,
        scaledHeight,
        0,
        0,
        previewWidth,
        previewHeight
      )

      setLivePreview(canvas.toDataURL("image/png"))
    }
    img.src = preview
  }, [preview, pixelSize])

  return {
    state: {
      selectedFile,
      preview,
      pixelSize,
      isDragging,
      converting,
      result,
      livePreview,
    },
    actions: {
      setSelectedFile,
      setPreview,
      setPixelSize,
      setIsDragging,
      setConverting,
      setResult,
      setLivePreview,
      handleFileSelect,
      handleDragOver,
      handleDragLeave,
      handleDrop,
      convertToPixelArt,
      handleDownload,
      resetConversion,
    },
    refs: {
      canvasRef,
      previewCanvasRef,
    },
  }
}
