import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot spam trap
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent drop if honeypot field was populated by a spam bot
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() || "Portfolio Inquiry";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const emailBodyText = `New portfolio inquiry\n\nTopic: ${subject}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    // Option 1: Resend API (recommended for Vercel)
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail =
      process.env.CONTACT_TO_EMAIL || "singhaladitya617@gmail.com";
    const resendFromEmail =
      process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio · ${subject}] from ${name}`,
          text: emailBodyText,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Email service rejected delivery. Please retry." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    // Option 2: EmailJS REST API
    const emailjsServiceId = process.env.EMAILJS_SERVICE_ID;
    const emailjsTemplateId = process.env.EMAILJS_TEMPLATE_ID;
    const emailjsPublicKey = process.env.EMAILJS_PUBLIC_KEY;
    const emailjsPrivateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
      const emailjsRes = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: emailjsTemplateId,
            user_id: emailjsPublicKey,
            accessToken: emailjsPrivateKey,
            template_params: {
              from_name: name,
              from_email: email,
              subject,
              message,
            },
          }),
        }
      );

      if (!emailjsRes.ok) {
        return NextResponse.json(
          { error: "EmailJS delivery failed. Please retry." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    // Option 3: Generic Webhook fallback (e.g., Formspree)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          { error: "Webhook delivery failed. Please retry." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
