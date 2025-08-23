export interface PixelArtState {
  selectedFile: File | null
  preview: string | null
  pixelSize: number
  isDragging: boolean
  converting: boolean
  result: string | null
  livePreview: string | null
}

export interface PixelArtActions {
  setSelectedFile: (file: File | null) => void
  setPreview: (preview: string | null) => void
  setPixelSize: (size: number) => void
  setIsDragging: (dragging: boolean) => void
  setConverting: (converting: boolean) => void
  setResult: (result: string | null) => void
  setLivePreview: (preview: string | null) => void
}
