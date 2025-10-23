import type { NextRequest } from "next/server"
import { prisma } from "@/lib/db"

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, phone: true, area: true, interests: true, createdAt: true },
    })
    return new Response(JSON.stringify({ ok: true, users }), { status: 200, headers: { "Content-Type": "application/json" } })
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err?.message || "Failed to fetch users" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const name = String(body?.name || "").trim()
    const email = String(body?.email || "").trim().toLowerCase()
    const phone = body?.phone ? String(body.phone).trim() : null
    const area = body?.area ? String(body.area).trim() : null
    const interests = Array.isArray(body?.interests) ? body.interests : undefined

    if (!name || !email) {
      return new Response(JSON.stringify({ ok: false, error: "Name and email are required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Ensure unique email
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return new Response(JSON.stringify({ ok: false, error: "Email already exists" }), {
        status: 409,
        headers: { "Content-Type": "application/json" },
      })
    }

    const user = await prisma.user.create({
      data: { name, email, phone: phone || undefined, area: area || undefined, interests },
      select: { id: true, name: true, email: true, phone: true, area: true, interests: true, createdAt: true },
    })

    return new Response(JSON.stringify({ ok: true, user }), { status: 201, headers: { "Content-Type": "application/json" } })
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err?.message || "Failed to create user" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    })
  }
}
