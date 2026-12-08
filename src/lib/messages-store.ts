import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { del, get, list, put } from "@vercel/blob";

export type StorageMode =
  | "vercel-blob"
  | "upstash-redis"
  | "supabase"
  | "local-file"
  | "tmp-ephemeral";

export interface MessageDeliveryInfo {
  status: "delivered" | "saved_only" | "failed";
  provider?: string;
  error?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  phoneOrTelegram?: string;
  company?: string;
  companyUrl?: string;
  budget?: string;
  createdAt: string;
  read: boolean;
  delivery: MessageDeliveryInfo;
}

export interface StorageStatus {
  mode: StorageMode;
  persistent: boolean;
  label: string;
}

const REDIS_HASH_KEY = "portfolio:contact:messages";
const BLOB_PREFIX = "messages/";
const MAX_MESSAGES = 500;

let localWriteQueue: Promise<unknown> = Promise.resolve();

function hasVercelBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

function getBlobPathname(id: string): string {
  return `${BLOB_PREFIX}${id}.json`;
}

async function readBlobMessage(pathname: string): Promise<ContactMessage | null> {
  try {
    const result = await get(pathname, {
      access: "private",
      useCache: false,
    });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return null;
    }
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as ContactMessage;
  } catch {
    return null;
  }
}

async function writeBlobMessage(record: ContactMessage): Promise<void> {
  await put(getBlobPathname(record.id), JSON.stringify(record), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

function getUpstashConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.KV_REST_API_TOKEN?.trim();
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

function getSupabaseConfig(): { url: string; serviceKey: string } | null {
  const url =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (url && serviceKey) {
    return { url: url.replace(/\/+$/, ""), serviceKey };
  }
  return null;
}

function getLocalFilePath(): { filePath: string; isTmp: boolean } {
  const isVercel = process.env.VERCEL === "1" || process.env.VERCEL === "true";
  if (isVercel) {
    return {
      filePath: path.join("/tmp", "aditya-portfolio-messages.json"),
      isTmp: true,
    };
  }
  return {
    filePath: path.join(process.cwd(), ".data", "contact-messages.json"),
    isTmp: false,
  };
}

export function getStorageInfo(): StorageStatus {
  if (hasVercelBlob()) {
    return {
      mode: "vercel-blob",
      persistent: true,
      label: "Vercel Private Blob (Persistent Cloud Storage)",
    };
  }
  if (getUpstashConfig()) {
    return {
      mode: "upstash-redis",
      persistent: true,
      label: "Upstash Redis / Vercel KV (Persistent)",
    };
  }
  if (getSupabaseConfig()) {
    return {
      mode: "supabase",
      persistent: true,
      label: "Supabase Postgres (Persistent)",
    };
  }
  const { isTmp } = getLocalFilePath();
  if (isTmp) {
    return {
      mode: "tmp-ephemeral",
      persistent: false,
      label: "Temporary Vercel /tmp storage (Connect Upstash Redis or Supabase for permanent cloud Inbox)",
    };
  }
  return {
    mode: "local-file",
    persistent: true,
    label: "Local JSON file (.data/contact-messages.json)",
  };
}

async function upstashCommand<T = unknown>(args: (string | number)[]): Promise<T> {
  const cfg = getUpstashConfig();
  if (!cfg) {
    throw new Error("Upstash Redis is not configured.");
  }
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Upstash REST error (${res.status})`);
  }
  const data = (await res.json()) as { result: T; error?: string };
  if (data.error) {
    throw new Error(data.error);
  }
  return data.result;
}

async function readLocalMessages(): Promise<ContactMessage[]> {
  const { filePath } = getLocalFilePath();
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ContactMessage[];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return [];
    throw err;
  }
}

async function writeLocalMessages(messages: ContactMessage[]): Promise<void> {
  const { filePath } = getLocalFilePath();
  await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), { recursive: true });
  await fs.writeFile(
    /*turbopackIgnore: true*/ filePath,
    JSON.stringify(messages.slice(0, MAX_MESSAGES), null, 2),
    "utf8"
  );
}

function withLocalLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = localWriteQueue.then(fn, fn);
  localWriteQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function sortNewestFirst(messages: ContactMessage[]): ContactMessage[] {
  return [...messages].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function saveMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
  phoneOrTelegram?: string;
  company?: string;
  companyUrl?: string;
  budget?: string;
  delivery: MessageDeliveryInfo;
}): Promise<{ message: ContactMessage; status: StorageStatus }> {
  const status = getStorageInfo();
  const record: ContactMessage = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    ...(input.phoneOrTelegram ? { phoneOrTelegram: input.phoneOrTelegram } : {}),
    ...(input.company ? { company: input.company } : {}),
    ...(input.companyUrl ? { companyUrl: input.companyUrl } : {}),
    ...(input.budget ? { budget: input.budget } : {}),
    createdAt: new Date().toISOString(),
    read: false,
    delivery: input.delivery,
  };

  if (status.mode === "vercel-blob") {
    await writeBlobMessage(record);
    return { message: record, status };
  }

  if (status.mode === "upstash-redis") {
    await upstashCommand(["HSET", REDIS_HASH_KEY, record.id, JSON.stringify(record)]);
    return { message: record, status };
  }

  if (status.mode === "supabase") {
    const cfg = getSupabaseConfig()!;
    const res = await fetch(`${cfg.url}/rest/v1/contact_messages`, {
      method: "POST",
      headers: {
        apikey: cfg.serviceKey,
        Authorization: `Bearer ${cfg.serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        id: record.id,
        name: record.name,
        email: record.email,
        subject: record.subject,
        message: record.message,
        created_at: record.createdAt,
        read: record.read,
        delivery: record.delivery,
      }),
    });
    if (!res.ok) {
      throw new Error(`Supabase insert failed (${res.status})`);
    }
    return { message: record, status };
  }

  await withLocalLock(async () => {
    const existing = await readLocalMessages();
    existing.unshift(record);
    await writeLocalMessages(existing);
  });

  return { message: record, status };
}

export async function updateMessageDelivery(
  id: string,
  delivery: MessageDeliveryInfo
): Promise<void> {
  const status = getStorageInfo();

  if (status.mode === "vercel-blob") {
    const msg = await readBlobMessage(getBlobPathname(id));
    if (!msg) return;
    msg.delivery = delivery;
    await writeBlobMessage(msg);
    return;
  }

  if (status.mode === "upstash-redis") {
    const raw = await upstashCommand<string | null>(["HGET", REDIS_HASH_KEY, id]);
    if (!raw) return;
    const msg = JSON.parse(raw) as ContactMessage;
    msg.delivery = delivery;
    await upstashCommand(["HSET", REDIS_HASH_KEY, id, JSON.stringify(msg)]);
    return;
  }

  if (status.mode === "supabase") {
    const cfg = getSupabaseConfig()!;
    await fetch(`${cfg.url}/rest/v1/contact_messages?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        apikey: cfg.serviceKey,
        Authorization: `Bearer ${cfg.serviceKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ delivery }),
    });
    return;
  }

  await withLocalLock(async () => {
    const existing = await readLocalMessages();
    const target = existing.find((m) => m.id === id);
    if (!target) return;
    target.delivery = delivery;
    await writeLocalMessages(existing);
  });
}

export async function listMessages(): Promise<{
  messages: ContactMessage[];
  status: StorageStatus;
}> {
  const status = getStorageInfo();

  if (status.mode === "vercel-blob") {
    const { blobs } = await list({ prefix: BLOB_PREFIX, limit: MAX_MESSAGES });
    const loaded = await Promise.all(
      blobs.map((b) => readBlobMessage(b.pathname))
    );
    const valid = loaded.filter((m): m is ContactMessage => m !== null);
    return { messages: sortNewestFirst(valid), status };
  }

  if (status.mode === "upstash-redis") {
    const raw = await upstashCommand<string[] | Record<string, string> | null>([
      "HGETALL",
      REDIS_HASH_KEY,
    ]);
    const parsed: ContactMessage[] = [];
    if (Array.isArray(raw)) {
      for (let i = 1; i < raw.length; i += 2) {
        try {
          parsed.push(JSON.parse(raw[i]) as ContactMessage);
        } catch {
          // Ignore malformed entry
        }
      }
    } else if (raw && typeof raw === "object") {
      for (const value of Object.values(raw)) {
        try {
          parsed.push(JSON.parse(value) as ContactMessage);
        } catch {
          // Ignore malformed entry
        }
      }
    }
    return { messages: sortNewestFirst(parsed), status };
  }

  if (status.mode === "supabase") {
    const cfg = getSupabaseConfig()!;
    const res = await fetch(
      `${cfg.url}/rest/v1/contact_messages?select=*&order=created_at.desc&limit=${MAX_MESSAGES}`,
      {
        headers: {
          apikey: cfg.serviceKey,
          Authorization: `Bearer ${cfg.serviceKey}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase query failed (${res.status})`);
    }
    const rows = (await res.json()) as Array<{
      id: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      created_at: string;
      read: boolean;
      delivery?: MessageDeliveryInfo;
    }>;
    return {
      messages: rows.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        subject: row.subject,
        message: row.message,
        createdAt: row.created_at,
        read: Boolean(row.read),
        delivery: row.delivery ?? { status: "saved_only" },
      })),
      status,
    };
  }

  const existing = await readLocalMessages();
  return { messages: sortNewestFirst(existing), status };
}

export async function markMessageRead(
  id: string,
  read: boolean
): Promise<ContactMessage | null> {
  const status = getStorageInfo();

  if (status.mode === "vercel-blob") {
    const msg = await readBlobMessage(getBlobPathname(id));
    if (!msg) return null;
    msg.read = read;
    await writeBlobMessage(msg);
    return msg;
  }

  if (status.mode === "upstash-redis") {
    const raw = await upstashCommand<string | null>(["HGET", REDIS_HASH_KEY, id]);
    if (!raw) return null;
    const msg = JSON.parse(raw) as ContactMessage;
    msg.read = read;
    await upstashCommand(["HSET", REDIS_HASH_KEY, id, JSON.stringify(msg)]);
    return msg;
  }

  if (status.mode === "supabase") {
    const cfg = getSupabaseConfig()!;
    const res = await fetch(
      `${cfg.url}/rest/v1/contact_messages?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: {
          apikey: cfg.serviceKey,
          Authorization: `Bearer ${cfg.serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({ read }),
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{
      id: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      created_at: string;
      read: boolean;
      delivery?: MessageDeliveryInfo;
    }>;
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      subject: row.subject,
      message: row.message,
      createdAt: row.created_at,
      read: Boolean(row.read),
      delivery: row.delivery ?? { status: "saved_only" },
    };
  }

  return withLocalLock(async () => {
    const existing = await readLocalMessages();
    const target = existing.find((m) => m.id === id);
    if (!target) return null;
    target.read = read;
    await writeLocalMessages(existing);
    return target;
  });
}

export async function deleteMessage(id: string): Promise<boolean> {
  const status = getStorageInfo();

  if (status.mode === "vercel-blob") {
    await del(getBlobPathname(id));
    return true;
  }

  if (status.mode === "upstash-redis") {
    const deleted = await upstashCommand<number>(["HDEL", REDIS_HASH_KEY, id]);
    return deleted > 0;
  }

  if (status.mode === "supabase") {
    const cfg = getSupabaseConfig()!;
    const res = await fetch(
      `${cfg.url}/rest/v1/contact_messages?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: {
          apikey: cfg.serviceKey,
          Authorization: `Bearer ${cfg.serviceKey}`,
        },
      }
    );
    return res.ok;
  }

  return withLocalLock(async () => {
    const existing = await readLocalMessages();
    const next = existing.filter((m) => m.id !== id);
    if (next.length === existing.length) return false;
    await writeLocalMessages(next);
    return true;
  });
}
