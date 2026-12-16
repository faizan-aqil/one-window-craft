import { config } from '../config/config.js'

// Optional e-mail alert when someone fills the contact form.
// Only runs when SMTP_HOST, SMTP_USER, SMTP_PASS and NOTIFY_EMAIL are set in .env. Never blocks or breaks the form.
export async function notifyNewLead(lead) {
  const { host, port, user, pass, notifyTo } = config.mail
  if (!host || !user || !pass || !notifyTo) return
  try {
    const { default: nodemailer } = await import('nodemailer')
    const transport = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } })
    const lines = [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone || '-'}`,
      `Marketplace: ${lead.marketplace || '-'}`,
      `Service: ${lead.service || '-'}`,
      `Plan: ${lead.plan || '-'}`,
      `Budget: ${lead.budget || '-'}`,
      '',
      lead.message || '',
    ]
    await transport.sendMail({
      from: `"Website" <${user}>`,
      to: notifyTo,
      replyTo: lead.email,
      subject: `New website enquiry from ${lead.name}`,
      text: lines.join('\n'), // plain text only: nothing the visitor typed is ever rendered as HTML
    })
  } catch (err) {
    console.error('Lead e-mail failed:', err.message)
  }
}
