import { NextResponse } from "next/server";
import {
  createSessionToken,
  INBOX_COOKIE_NAME,
  isInboxAuthenticated,
  isPassphraseConfigured,
  verifyPassphrase,
} from "@/lib/inbox-auth";

export const dynamic = "force-dynamic";

function isHttpsRequest(request: Request): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

export async function GET() {
  const configured = isPassphraseConfigured();
  const authenticated = configured ? await isInboxAuthenticated() : false;
  return NextResponse.json({ configured, authenticated });
}

export async function POST(request: Request) {
  if (!isPassphraseConfigured()) {
    return NextResponse.json(
      {
        error:
          "INBOX_PASSWORD is not set yet. Add INBOX_PASSWORD to .env.local (local) or Vercel Environment Variables (production).",
        needsSetup: true,
      },
      { status: 503 }
    );
  }

  const body = (await request.json().catch(() => null)) as {
    passphrase?: string;
  } | null;

  const passphrase = body?.passphrase ?? "";
  if (!verifyPassphrase(passphrase)) {
    return NextResponse.json(
      { error: "Incorrect passphrase. Please try again." },
      { status: 401 }
    );
  }

  const token = createSessionToken();
  const secure = isHttpsRequest(request);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(INBOX_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return response;
}

export async function DELETE(request: Request) {
  const secure = isHttpsRequest(request);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(INBOX_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 0,
  });
  return response;
}
