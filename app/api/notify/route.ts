import type { NextRequest } from "next/server"
import { notificationStatus } from "@/lib/notifications"

export async function POST(req: NextRequest) {
  try {
    const { title, message, emails = [], phones = [] } = await req.json()

    const results: { email?: string; phone?: string; status: string; error?: string }[] = []

    // Email via Nodemailer if configured
    const hasEmailCfg = !!(
      process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SMTP_FROM
    )

    if (hasEmailCfg && Array.isArray(emails) && emails.length > 0) {
      try {
        const nodemailer = await import("nodemailer")
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        })

        for (const to of emails) {
          try {
            await transporter.sendMail({
              from: process.env.SMTP_FROM,
              to,
              subject: title || "Smart City Notification",
              text: message,
              html: `<p>${message || ""}</p>`,
            })
            results.push({ email: to, status: "sent" })
          } catch (err: any) {
            results.push({ email: to, status: "failed", error: err?.message || String(err) })
          }
        }
      } catch (err: any) {
        results.push({ status: "email_config_error", error: err?.message || String(err) })
      }
    } else if (Array.isArray(emails)) {
      // Simulate success when not configured
      for (const to of emails) results.push({ email: to, status: "simulated" })
    }

    // SMS via Twilio if configured
    const hasSmsCfg = !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM)
    if (hasSmsCfg && Array.isArray(phones) && phones.length > 0) {
      try {
        const twilio = (await import("twilio")).default
        const client = twilio(process.env.TWILIO_ACCOUNT_SID!, process.env.TWILIO_AUTH_TOKEN!)
        for (const phone of phones) {
          try {
            await client.messages.create({
              from: process.env.TWILIO_FROM!,
              to: phone,
              body: `${title ? `[${title}] ` : ""}${message || ""}`.trim(),
            })
            results.push({ phone, status: "sent" })
          } catch (err: any) {
            results.push({ phone, status: "failed", error: err?.message || String(err) })
          }
        }
      } catch (err: any) {
        results.push({ status: "sms_config_error", error: err?.message || String(err) })
      }
    } else if (Array.isArray(phones)) {
      // Simulate success when not configured
      for (const phone of phones) results.push({ phone, status: "simulated" })
    }

    return new Response(JSON.stringify({ ok: true, info: "Dispatch complete", results }), {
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

export async function GET() {
  return new Response(JSON.stringify({ ok: true, status: notificationStatus }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}
