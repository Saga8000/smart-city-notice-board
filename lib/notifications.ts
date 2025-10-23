import nodemailer from "nodemailer"

const emailActive = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_HOST)
const smsActive = Boolean(process.env.MSG91_AUTH_KEY && process.env.MSG91_SENDER_ID)

export const notificationStatus = {
  email: emailActive ? "active" : "inactive",
  sms: smsActive ? "active" : "inactive",
}

export async function sendNotification({
  toEmail,
  toPhone,
  subject,
  message,
}: {
  toEmail?: string
  toPhone?: string
  subject?: string
  message: string
}) {
  // Email
  if (emailActive && toEmail) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: toEmail,
      subject: subject || "Smart City Notification",
      text: message,
      html: `<p>${message}</p>`,
    })
  }

  // SMS via MSG91
  if (smsActive && toPhone) {
    // Format phone number to Indian format if it's 10 digits
    let formattedPhone = toPhone.trim()
    if (formattedPhone.length === 10) {
      formattedPhone = `91${formattedPhone}` // Add country code for India
    } else if (formattedPhone.startsWith('0')) {
      formattedPhone = `91${formattedPhone.substring(1)}` // Remove leading 0 and add 91
    } else if (formattedPhone.startsWith('+')) {
      formattedPhone = formattedPhone.substring(1) // Remove + if present
    }

    const msg91Url = 'https://api.msg91.com/api/v5/flow/'
    const msg91Data = {
      flow_id: process.env.MSG91_FLOW_ID || 'YOUR_FLOW_ID', // Create a flow in MSG91 dashboard
      sender: process.env.MSG91_SENDER_ID || 'SMTCIT', // Your 6-digit sender ID
      mobiles: formattedPhone,
      ...(subject && { subject }),
      message: message.trim(),
    }

    try {
      const response = await fetch(msg91Url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'authkey': process.env.MSG91_AUTH_KEY as string,
        },
        body: JSON.stringify(msg91Data),
      })

      const result = await response.json()
      if (result.type !== 'success') {
        console.error('MSG91 API Error:', result.message || 'Unknown error')
      }
    } catch (error) {
      console.error('Error sending SMS:', error)
    }
  }
}
