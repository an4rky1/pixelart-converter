import type { Metadata } from "next"
import "@/app/globals.css"
import { ThemeProvider } from "@/lib/theme"
import { LanguageProvider } from "@/lib/language"

export const metadata: Metadata = {
  title: "Pixel Art Converter",
  description: "Convert images to pixel art",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
