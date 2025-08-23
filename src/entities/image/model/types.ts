export interface Image {
  id: number
  originalUrl: string | null
  originalData: string | null
  pixelatedUrl: string | null
  pixelatedData: string | null
  pixelSize: number
  createdAt: string
}

export interface User {
  id: number
  email: string
}
