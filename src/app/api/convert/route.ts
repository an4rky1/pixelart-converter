import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { db } from "@/db"
import { images } from "@/db/schema"

const HUGGINGFACE_API_URL = "https://api-inference.huggingface.co/models"

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const formData = await req.formData()
    const file = formData.get("image") as File
    const pixelSize = formData.get("pixelSize") || "8"
    
    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }
    
    // Convert image to pixel art using simple algorithm
    // In production, use Hugging Face API or similar
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const base64 = buffer.toString('base64')
    
    // For now, store original and create placeholder
    // Real pixelation would happen here
    const imageUrl = `data:${file.type};base64,${base64}`
    
    const savedImage = await db.insert(images).values({
      originalUrl: imageUrl,
      pixelatedUrl: imageUrl, // Placeholder - real conversion later
      userId: session.userId,
      pixelSize: parseInt(pixelSize as string),
    }).returning()
    
    return NextResponse.json({ 
      success: true,
      image: savedImage[0]
    })
  } catch (error) {
    console.error("Convert error:", error)
    return NextResponse.json({ error: "Conversion failed" }, { status: 500 })
  }
}
