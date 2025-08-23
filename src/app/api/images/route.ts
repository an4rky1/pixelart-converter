import { NextResponse } from "next/server"
import { db } from "@/db"
import { images } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq, desc } from "drizzle-orm"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userImages = await db.select()
      .from(images)
      .where(eq(images.userId, session.userId))
      .orderBy(desc(images.createdAt))

    return NextResponse.json({ images: userImages })
  } catch (error) {
    logError("Get images error", error)
    return NextResponse.json({ error: "Failed to fetch images" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { originalData, pixelatedData, pixelSize } = body

    const [newImage] = await db.insert(images).values({
      originalData,
      pixelatedData,
      pixelSize: pixelSize || 8,
      userId: session.userId,
    }).returning()

    return NextResponse.json({ image: newImage })
  } catch (error) {
    logError("Save image error", error)
    return NextResponse.json({ error: "Failed to save image" }, { status: 500 })
  }
}
