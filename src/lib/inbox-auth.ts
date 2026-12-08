import crypto from "crypto";
import { cookies } from "next/headers";

export const INBOX_COOKIE_NAME = "portfolio_inbox_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function getConfiguredPassphrase(): string {
  return (
    process.env.INBOX_PASSWORD?.trim() ||
    process.env.ADMIN_INBOX_PASSWORD?.trim() ||
    ""
  );
}

export function isPassphraseConfigured(): boolean {
  return getConfiguredPassphrase().length > 0;
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value).digest();
}

export function verifyPassphrase(candidate: string): boolean {
  const expected = getConfiguredPassphrase();
  if (!expected || !candidate) return false;
  return crypto.timingSafeEqual(sha256(candidate), sha256(expected));
}

function getSigningKey(): Buffer | null {
  const passphrase = getConfiguredPassphrase();
  if (!passphrase) return null;
  return sha256(`portfolio-inbox-session-v1:${passphrase}`);
}

export function createSessionToken(): string {
  const key = getSigningKey();
  if (!key) {
    throw new Error("INBOX_PASSWORD is not configured.");
  }
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = String(expiresAt);
  const signature = crypto
    .createHmac("sha256", key)
    .update(payload)
    .digest("base64url");
  return `${payload}.${signature}`;
}

export function verifySessionToken(token?: string | null): boolean {
  if (!token) return false;
  const key = getSigningKey();
  if (!key) return false;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return false;

  const payload = token.slice(0, dotIdx);
  const signature = token.slice(dotIdx + 1);
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", key)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function isInboxAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(INBOX_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
