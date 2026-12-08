import { NextResponse } from "next/server";
import { isInboxAuthenticated, isPassphraseConfigured } from "@/lib/inbox-auth";
import { deleteMessage, markMessageRead } from "@/lib/messages-store";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isPassphraseConfigured()) {
    return NextResponse.json(
      { error: "INBOX_PASSWORD is not configured." },
      { status: 503 }
    );
  }

  const authed = await isInboxAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json().catch(() => null)) as {
    read?: boolean;
  } | null;

  if (typeof body?.read !== "boolean") {
    return NextResponse.json(
      { error: "Missing boolean 'read' field." },
      { status: 400 }
    );
  }

  const updated = await markMessageRead(id, body.read);
  if (!updated) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }

  return NextResponse.json({ message: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isPassphraseConfigured()) {
    return NextResponse.json(
      { error: "INBOX_PASSWORD is not configured." },
      { status: 503 }
    );
  }

  const authed = await isInboxAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteMessage(id);
  if (!deleted) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
