import { NextResponse } from "next/server"
import { db } from "@/db"
import { images } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq, desc } from "drizzle-orm"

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
    console.error("Get images error:", error)
    return NextResponse.json({ error: "Failed to fetch images" }, { status: 500 })
  }
}
