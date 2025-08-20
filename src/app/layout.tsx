import type { Metadata } from "next"
import "@/app/globals.css"

export const metadata: Metadata = {
  title: "Pixel Art Converter",
  description: "Convert your images to pixel art instantly",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
