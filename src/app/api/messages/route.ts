import { NextResponse } from "next/server";
import { getEmailConfigStatus } from "@/lib/email-delivery";
import { isInboxAuthenticated, isPassphraseConfigured } from "@/lib/inbox-auth";
import { listMessages } from "@/lib/messages-store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isPassphraseConfigured()) {
    return NextResponse.json(
      {
        error: "INBOX_PASSWORD is not configured in environment variables.",
        needsSetup: true,
      },
      { status: 503 }
    );
  }

  const authed = await isInboxAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { messages, status } = await listMessages();
    const emailConfig = getEmailConfigStatus();

    return NextResponse.json({
      messages,
      storage: status,
      email: emailConfig,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load inbox messages.",
      },
      { status: 500 }
    );
  }
}
