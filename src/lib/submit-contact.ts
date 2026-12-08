export interface SubmitContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  phoneOrTelegram?: string;
  company?: string;
  companyUrl?: string;
  budget?: string;
  hp_field?: string;
}

export interface SubmitContactResult {
  ok: boolean;
  error?: string;
  emailDelivered?: boolean;
  savedToInbox?: boolean;
}

export async function submitContactForm(
  payload: SubmitContactInput
): Promise<SubmitContactResult> {
  // Ignore bot submissions quietly
  if (payload.hp_field && payload.hp_field.trim().length > 0) {
    return { ok: true };
  }

  const web3formsKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || "";

  let web3formsDelivered = false;
  let web3formsError: string | undefined;

  // Web3Forms free tier requires browser-originated requests (server fetch gets 403 from Cloudflare)
  if (web3formsKey) {
    try {
      const extraDetails = [
        payload.phoneOrTelegram
          ? `Telegram / Phone: ${payload.phoneOrTelegram}`
          : "",
        payload.company ? `Company / Role: ${payload.company}` : "",
        payload.companyUrl ? `Website / URL: ${payload.companyUrl}` : "",
        payload.budget ? `Scope / Budget: ${payload.budget}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const fullMessage = extraDetails
        ? `${payload.message}\n\n---\n${extraDetails}`
        : payload.message;

      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: payload.name,
          email: payload.email,
          replyto: payload.email,
          subject: `[Portfolio · ${payload.subject}] from ${payload.name}`,
          from_name: "Aditya Singhal Portfolio",
          message: fullMessage,
          botcheck: false,
        }),
      });

      const w3Data = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (w3Res.ok && w3Data?.success) {
        web3formsDelivered = true;
      } else {
        web3formsError =
          w3Data?.message || `Web3Forms error (${w3Res.status})`;
      }
    } catch {
      web3formsError = "Could not reach Web3Forms from browser.";
    }
  }

  // Save to the portfolio /messages Inbox (and run server email fallback if Web3Forms wasn't handled client-side)
  try {
    const apiRes = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        clientEmailDelivered: web3formsDelivered,
        clientEmailProvider: web3formsDelivered ? "Web3Forms" : undefined,
        clientEmailError: !web3formsDelivered ? web3formsError : undefined,
      }),
    });

    const apiData = (await apiRes.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
      emailDelivered?: boolean;
      savedToInbox?: boolean;
    } | null;

    if (!apiRes.ok) {
      if (web3formsDelivered) {
        // Email succeeded even if Inbox API failed
        return { ok: true, emailDelivered: true, savedToInbox: false };
      }
      return {
        ok: false,
        error:
          apiData?.error ||
          web3formsError ||
          "Message delivery failed. Please retry or email directly.",
      };
    }

    if (web3formsKey && !web3formsDelivered && !apiData?.emailDelivered) {
      return {
        ok: false,
        error:
          web3formsError ||
          "Web3Forms could not send the email. Please verify your access key.",
      };
    }

    return {
      ok: true,
      emailDelivered: Boolean(web3formsDelivered || apiData?.emailDelivered),
      savedToInbox: Boolean(apiData?.savedToInbox),
    };
  } catch {
    if (web3formsDelivered) {
      return { ok: true, emailDelivered: true, savedToInbox: false };
    }
    return {
      ok: false,
      error: web3formsError || "Network error while sending. Please try again.",
    };
  }
}
