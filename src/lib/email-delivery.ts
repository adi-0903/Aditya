import { siteConfig } from "@/data/data";

export interface EmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  phoneOrTelegram?: string;
  company?: string;
  companyUrl?: string;
  budget?: string;
}

export interface EmailDeliveryResult {
  configured: boolean;
  delivered: boolean;
  provider?: string;
  error?: string;
}

export interface EmailConfigStatus {
  configured: boolean;
  provider: string | null;
  recipient: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlEmail(payload: EmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br />");

  const extraRows = [
    payload.phoneOrTelegram
      ? `<tr><td style="padding: 6px 0; color: #a1a1aa; font-size: 13px;">Telegram / Phone</td><td style="padding: 6px 0; color: #f4f3ef; font-size: 14px;">${escapeHtml(payload.phoneOrTelegram)}</td></tr>`
      : "",
    payload.company
      ? `<tr><td style="padding: 6px 0; color: #a1a1aa; font-size: 13px;">Company / Role</td><td style="padding: 6px 0; color: #f4f3ef; font-size: 14px;">${escapeHtml(payload.company)}</td></tr>`
      : "",
    payload.companyUrl
      ? `<tr><td style="padding: 6px 0; color: #a1a1aa; font-size: 13px;">Website / URL</td><td style="padding: 6px 0; font-size: 14px;"><a href="${escapeHtml(payload.companyUrl)}" style="color: #c8ff00; text-decoration: none;">${escapeHtml(payload.companyUrl)}</a></td></tr>`
      : "",
    payload.budget
      ? `<tr><td style="padding: 6px 0; color: #a1a1aa; font-size: 13px;">Scope / Budget</td><td style="padding: 6px 0; color: #f4f3ef; font-size: 14px;">${escapeHtml(payload.budget)}</td></tr>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #09090b; color: #f4f3ef; border: 1px solid #27272a; border-radius: 16px; overflow: hidden;">
      <div style="padding: 20px 24px; border-bottom: 1px solid #27272a; background: #111114;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #ff5c28; font-weight: 700;">
          New Portfolio Inquiry
        </p>
        <h2 style="margin: 8px 0 0; font-size: 20px; color: #f4f3ef;">
          ${safeSubject}
        </h2>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <tr>
            <td style="padding: 6px 0; color: #a1a1aa; font-size: 13px; width: 120px;">From</td>
            <td style="padding: 6px 0; color: #f4f3ef; font-size: 14px; font-weight: 600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #a1a1aa; font-size: 13px;">Email</td>
            <td style="padding: 6px 0; font-size: 14px;">
              <a href="mailto:${safeEmail}" style="color: #ff5c28; text-decoration: none;">${safeEmail}</a>
            </td>
          </tr>
          ${extraRows}
        </table>
        <div style="padding: 16px; border-radius: 12px; background: #18181c; border: 1px solid #27272a; font-size: 14px; line-height: 1.6; color: #f4f3ef;">
          ${safeMessage}
        </div>
        <p style="margin: 18px 0 0; font-size: 12px; color: #a1a1aa;">
          Reply directly to this email to respond to ${safeName}.
        </p>
      </div>
    </div>
  `.trim();
}

export function getEmailConfigStatus(): EmailConfigStatus {
  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;

  if (process.env.RESEND_API_KEY?.trim()) {
    return { configured: true, provider: "Resend", recipient };
  }
  if (
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.WEB3FORMS_ACCESS_KEY?.trim()
  ) {
    return { configured: true, provider: "Web3Forms", recipient };
  }
  if (
    process.env.EMAILJS_SERVICE_ID?.trim() &&
    process.env.EMAILJS_TEMPLATE_ID?.trim() &&
    process.env.EMAILJS_PUBLIC_KEY?.trim()
  ) {
    return { configured: true, provider: "EmailJS", recipient };
  }
  if (process.env.CONTACT_WEBHOOK_URL?.trim()) {
    return { configured: true, provider: "Webhook", recipient };
  }

  return { configured: false, provider: null, recipient };
}

export async function sendContactEmail(
  payload: EmailPayload
): Promise<EmailDeliveryResult> {
  const {
    name,
    email,
    subject,
    message,
    phoneOrTelegram,
    company,
    companyUrl,
    budget,
  } = payload;
  const contactToEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const emailSubject = `[Portfolio · ${subject}] from ${name}`;
  const extraLines = [
    phoneOrTelegram ? `Telegram / Phone: ${phoneOrTelegram}` : "",
    company ? `Company / Role: ${company}` : "",
    companyUrl ? `Website / URL: ${companyUrl}` : "",
    budget ? `Scope / Budget: ${budget}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const emailBodyText = `New portfolio inquiry\n\nTopic: ${subject}\nName: ${name}\nEmail: ${email}${extraLines ? `\n${extraLines}` : ""}\n\nMessage:\n${message}`;
  const emailBodyHtml = buildHtmlEmail(payload);

  // 1. Resend API (recommended for Vercel)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resendFromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Portfolio <onboarding@resend.dev>";
    try {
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
          subject: emailSubject,
          text: emailBodyText,
          html: emailBodyHtml,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text().catch(() => "");
        return {
          configured: true,
          delivered: false,
          provider: "Resend",
          error: `Resend rejected delivery (${resendRes.status})${errBody ? `: ${errBody.slice(0, 140)}` : ""}`,
        };
      }
      return { configured: true, delivered: true, provider: "Resend" };
    } catch (err) {
      return {
        configured: true,
        delivered: false,
        provider: "Resend",
        error: err instanceof Error ? err.message : "Resend request failed",
      };
    }
  }

  // 2. Web3Forms (free instant forwarding to Gmail)
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3formsKey) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          replyto: email,
          subject: emailSubject,
          message,
          from_name: `${siteConfig.name} Portfolio`,
        }),
      });

      if (!w3Res.ok) {
        return {
          configured: true,
          delivered: false,
          provider: "Web3Forms",
          error: `Web3Forms rejected delivery (${w3Res.status})`,
        };
      }
      return { configured: true, delivered: true, provider: "Web3Forms" };
    } catch (err) {
      return {
        configured: true,
        delivered: false,
        provider: "Web3Forms",
        error: err instanceof Error ? err.message : "Web3Forms request failed",
      };
    }
  }

  // 3. EmailJS REST API
  const emailjsServiceId = process.env.EMAILJS_SERVICE_ID?.trim();
  const emailjsTemplateId = process.env.EMAILJS_TEMPLATE_ID?.trim();
  const emailjsPublicKey = process.env.EMAILJS_PUBLIC_KEY?.trim();
  const emailjsPrivateKey = process.env.EMAILJS_PRIVATE_KEY?.trim();

  if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
    try {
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
        return {
          configured: true,
          delivered: false,
          provider: "EmailJS",
          error: `EmailJS rejected delivery (${emailjsRes.status})`,
        };
      }
      return { configured: true, delivered: true, provider: "EmailJS" };
    } catch (err) {
      return {
        configured: true,
        delivered: false,
        provider: "EmailJS",
        error: err instanceof Error ? err.message : "EmailJS request failed",
      };
    }
  }

  // 4. Generic Webhook fallback (e.g., Formspree)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!forwardRes.ok) {
        return {
          configured: true,
          delivered: false,
          provider: "Webhook",
          error: `Webhook rejected delivery (${forwardRes.status})`,
        };
      }
      return { configured: true, delivered: true, provider: "Webhook" };
    } catch (err) {
      return {
        configured: true,
        delivered: false,
        provider: "Webhook",
        error: err instanceof Error ? err.message : "Webhook request failed",
      };
    }
  }

  return { configured: false, delivered: false };
}
