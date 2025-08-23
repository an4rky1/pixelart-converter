import { NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq } from "drizzle-orm"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await db.select()
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1)

    if (!user.length) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { password, ...userData } = user[0]
    return NextResponse.json({ user: userData })
  } catch (error) {
    logError("Profile error", error)
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}
