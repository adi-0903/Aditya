import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email-delivery";
import {
  getStorageInfo,
  saveMessage,
  updateMessageDelivery,
} from "@/lib/messages-store";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  phoneOrTelegram?: string;
  company?: string;
  companyUrl?: string;
  budget?: string;
  hp_field?: string; // Honeypot spam trap
  clientEmailDelivered?: boolean;
  clientEmailProvider?: string;
  clientEmailError?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent drop if honeypot field was populated by a spam bot
    if (body.hp_field && body.hp_field.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() || "Portfolio Inquiry";
    const message = body.message?.trim() ?? "";
    const phoneOrTelegram = body.phoneOrTelegram?.trim() || undefined;
    const company = body.company?.trim() || undefined;
    const companyUrl = body.companyUrl?.trim() || undefined;
    const budget = body.budget?.trim() || undefined;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (
      name.length > 120 ||
      subject.length > 160 ||
      message.length > 5000 ||
      (phoneOrTelegram && phoneOrTelegram.length > 120) ||
      (company && company.length > 160) ||
      (companyUrl && companyUrl.length > 300) ||
      (budget && budget.length > 120)
    ) {
      return NextResponse.json(
        { error: "Message exceeds maximum allowed length." },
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

    // 1. Persist to the portfolio Inbox store so the message is never silently lost
    let savedId: string | null = null;
    let storageStatus = getStorageInfo();

    try {
      const saved = await saveMessage({
        name,
        email,
        subject,
        message,
        phoneOrTelegram,
        company,
        companyUrl,
        budget,
        delivery: { status: "saved_only" },
      });
      savedId = saved.message.id;
      storageStatus = saved.status;
    } catch (storageErr) {
      console.error("Failed to save contact message:", storageErr);
    }

    // 2. Attempt server email forwarding unless already sent client-side (e.g. Web3Forms free tier)
    const emailResult = body.clientEmailDelivered
      ? {
          configured: true,
          delivered: true,
          provider: body.clientEmailProvider || "Web3Forms",
        }
      : await sendContactEmail({
          name,
          email,
          subject,
          message,
          phoneOrTelegram,
          company,
          companyUrl,
          budget,
        });

    if (!emailResult.configured && !body.clientEmailError) {
      console.warn(
        `[contact] Saved message ${savedId ?? "(unsaved)"} to /messages Inbox, but email forwarding is NOT configured yet. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY or RESEND_API_KEY to .env.local to receive emails in ${process.env.CONTACT_TO_EMAIL || "singhaladitya617@gmail.com"}.`
      );
    }

    if (savedId) {
      const nextDelivery = emailResult.configured
        ? emailResult.delivered
          ? { status: "delivered" as const, provider: emailResult.provider }
          : {
              status: "failed" as const,
              provider: emailResult.provider,
              error: emailResult.error,
            }
        : body.clientEmailError
          ? {
              status: "failed" as const,
              provider: "Web3Forms",
              error: body.clientEmailError,
            }
          : { status: "saved_only" as const };

      await updateMessageDelivery(savedId, nextDelivery).catch((err) => {
        console.error("Failed to update message delivery state:", err);
      });
    }

    // If an email provider is configured and rejected the email, surface the error
    if (emailResult.configured && !emailResult.delivered) {
      return NextResponse.json(
        {
          error:
            emailResult.error ||
            "Email service rejected delivery. Please retry or email directly.",
        },
        { status: 502 }
      );
    }

    // Never pretend success if neither email nor persistent storage is active
    if (!emailResult.delivered && (!savedId || !storageStatus.persistent)) {
      return NextResponse.json(
        {
          error:
            "Message delivery is not configured on the server yet. Please email singhaladitya617@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: savedId,
      emailDelivered: emailResult.delivered,
      savedToInbox: Boolean(savedId),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
