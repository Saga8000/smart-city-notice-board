import type { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import { notificationStatus, sendNotification } from "@/lib/notifications"

export async function GET() {
  // Return status and recipient counts preview
  const counts = { users: 0, emails: 0, phones: 0 }
  try {
    const users = await prisma.user.findMany({ select: { email: true, phone: true } })
    counts.users = users.length
    counts.emails = users.filter((u) => !!u.email).length
    counts.phones = users.filter((u) => !!u.phone).length
  } catch {}
  return new Response(
    JSON.stringify({ ok: true, status: notificationStatus, counts }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  )
}

export async function POST(req: NextRequest) {
  try {
    const { title, message } = await req.json()
    if (!message) {
      return new Response(JSON.stringify({ ok: false, error: "Message is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    const users = await prisma.user.findMany({ select: { email: true, phone: true } })

    const results: { email?: string; phone?: string; status: string; error?: string }[] = []

    for (const u of users) {
      try {
        await sendNotification({ toEmail: u.email || undefined, toPhone: u.phone || undefined, subject: title, message })
        if (u.email) results.push({ email: u.email, status: "sent" })
        if (u.phone) results.push({ phone: u.phone, status: "sent" })
      } catch (err: any) {
        const msg = err?.message || String(err)
        if (u.email) results.push({ email: u.email, status: "failed", error: msg })
        if (u.phone) results.push({ phone: u.phone, status: "failed", error: msg })
      }
    }

    return new Response(JSON.stringify({ ok: true, info: "Dispatch to users complete", results }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err?.message || "Invalid request" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    })
  }
}
