import { Novu } from "@novu/api";
import { isInboxAuthenticated } from "@/lib/inbox-auth";

export const dynamic = "force-dynamic";

function canSubscribe(topicKey: string): boolean {
  const raw = process.env.NOVU_ALLOWED_TOPICS?.trim();
  if (!raw) return false;
  const allowed = new Set(
    raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  );
  return allowed.has(topicKey);
}

export async function POST(request: Request) {
  const authenticated = await isInboxAuthenticated();
  if (!authenticated) {
    return new Response(null, { status: 401 });
  }

  const secretKey = process.env.NOVU_SECRET_KEY?.trim();
  if (!secretKey) {
    return Response.json(
      { error: "NOVU_SECRET_KEY is not configured." },
      { status: 503 }
    );
  }

  const novu = new Novu({ secretKey });
  const subscriberId =
    process.env.NOVU_SUBSCRIBER_ID?.trim() || "portfolio-owner";

  const body = (await request.json().catch(() => ({}))) as {
    topicKey?: unknown;
  };
  const topicKey =
    typeof body?.topicKey === "string" ? body.topicKey.trim() : "";

  try {
    if (topicKey) {
      if (!canSubscribe(topicKey)) {
        return new Response(null, { status: 403 });
      }
      const { result } = await novu.subscribers.tokens.create(
        { topic: topicKey },
        subscriberId
      );
      return Response.json({ token: result.token });
    }

    const { result } = await novu.subscribers.tokens.create({}, subscriberId);
    return Response.json({ token: result.token });
  } catch {
    return Response.json(
      { error: "Failed to create Novu subscriber token." },
      { status: 502 }
    );
  }
}
