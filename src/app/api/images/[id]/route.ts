import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { images } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq, and } from "drizzle-orm"
import { logError } from "@/lib/logger"

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const imageId = parseInt(params.id)
    if (isNaN(imageId)) {
      return NextResponse.json({ error: "Invalid image ID" }, { status: 400 })
    }

    await db.delete(images)
      .where(and(
        eq(images.id, imageId),
        eq(images.userId, session.userId)
      ))

    return NextResponse.json({ success: true })
  } catch (error) {
    logError("Delete image error", error)
    return NextResponse.json({ error: "Failed to delete image" }, { status: 500 })
  }
}
