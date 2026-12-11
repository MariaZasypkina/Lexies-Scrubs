import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL || 'asklexiaboutmed@gmail.com';

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(req: Request) {
  const { name, email, message } = await req.json().catch(() => ({}));

  if (!message || typeof message !== 'string' || !message.trim()) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY environment variable is not set');
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  const senderName = typeof name === 'string' && name.trim() ? name.trim() : 'A reader';
  const senderEmail = typeof email === 'string' ? email.trim() : '';

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: 'Lexies Scrubs <onboarding@resend.dev>',
      to: [CONTACT_EMAIL],
      replyTo: senderEmail || undefined,
      subject: `New question for Lexi from ${senderName}`,
      html: `
        <h2>New message from lexies-scrubs.vercel.app</h2>
        <p><strong>Name:</strong> ${escapeHtml(senderName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(senderEmail || 'not given')}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message.trim()).replace(/\n/g, '<br>')}</p>
      `,
    });

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, id: result.data?.id });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
