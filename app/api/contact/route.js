import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_ADDRESS,
        pass: process.env.EMAIL_PASS_KEY,
      },
    });

    await transporter.sendMail({
      from: `"MockMate AI" <${process.env.EMAIL_ADDRESS}>`,
      to: process.env.EMAIL_ADDRESS,
      replyTo: email,
      subject: `📬 New Contact Message from ${name}`,
      html: `
        <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">

          <!-- Header -->
          <div style="background:#0f766e;padding:28px 32px;">
            <p style="margin:0;font-size:13px;color:#99f6e4;letter-spacing:1px;text-transform:uppercase;font-weight:600;">MockMate AI</p>
            <h1 style="margin:8px 0 0;font-size:22px;color:#ffffff;font-weight:700;">New Contact Message</h1>
          </div>

          <!-- Body -->
          <div style="padding:28px 32px;background:#f9fafb;">

            <!-- Sender info -->
            <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;padding:16px 20px;margin-bottom:20px;">
              <p style="margin:0 0 10px;font-size:13px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;font-weight:600;">From</p>
              <p style="margin:0;font-size:16px;color:#111827;font-weight:700;">${name}</p>
              <p style="margin:4px 0 0;font-size:14px;color:#0f766e;">${email}</p>
            </div>

            <!-- Message -->
            <div style="background:#ffffff;border:1px solid #e5e7eb;border-left:4px solid #0f766e;border-radius:8px;padding:16px 20px;margin-bottom:24px;">
              <p style="margin:0 0 10px;font-size:13px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;font-weight:600;">Message</p>
              <p style="margin:0;font-size:15px;color:#374151;line-height:1.7;white-space:pre-wrap;">${message}</p>
            </div>

            <!-- CTA -->
            <div style="text-align:center;">
              <a href="mailto:${email}?subject=Re: Your message on MockMate AI" style="display:inline-block;background:#0f766e;color:#ffffff;font-size:15px;font-weight:700;padding:14px 32px;border-radius:8px;text-decoration:none;">
                Reply to ${name}
              </a>
            </div>

          </div>

          <!-- Footer -->
          <div style="padding:16px 32px;background:#f3f4f6;border-top:1px solid #e5e7eb;text-align:center;">
            <p style="margin:0;font-size:12px;color:#9ca3af;">
              Sent via MockMate AI &bull; ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>

        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
