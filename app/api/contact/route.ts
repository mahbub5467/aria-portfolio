import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: Request) {
  try {
    const { name, role, email, message } = await req.json();

    if (!name?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
    const recipientEmail =
      process.env.GMAIL_TO?.trim() || "ariatasnim95@gmail.com";

    if (!gmailUser || !gmailPass) {
      return NextResponse.json(
        { error: "Email server is not configured in .env.local." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name.trim());
    const safeRole = escapeHtml((role || "General Inquiry").trim());
    const safeEmail = escapeHtml((email || "Not provided").trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br/>");

    await transporter.sendMail({
      from: `"Aria Teacher Portfolio" <${gmailUser}>`,
      to: recipientEmail,
      replyTo: email?.trim() ? email.trim() : undefined,
      subject: `Portfolio Inquiry (${role || "General"}) — ${name.trim()}`,
      text: `Name: ${name.trim()}\nInquiry Type: ${
        role || "General"
      }\nEmail: ${email?.trim() || "Not provided"}\n\nMessage:\n${message.trim()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #d4a253; border-radius: 12px; overflow: hidden;">
          <div style="background: #1b365d; color: #faf6ee; padding: 18px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New Portfolio Inquiry</h2>
            <p style="margin: 4px 0 0; font-size: 12px; color: #e5b869;">Aria Tasnim Mridula · Educator Portfolio</p>
          </div>
          <div style="padding: 20px 24px; background: #fffdf8; color: #1b365d; font-size: 14px; line-height: 1.6;">
            <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 0 0 8px;"><strong>Inquiry Type:</strong> ${safeRole}</p>
            <p style="margin: 0 0 16px;"><strong>Sender Email:</strong> ${safeEmail}</p>
            <div style="padding: 14px; background: #faf6ee; border-left: 4px solid #c46d45; border-radius: 6px;">
              <strong>Message:</strong><br/>${safeMessage}
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}