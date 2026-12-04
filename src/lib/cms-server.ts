import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { put, get, list, del, BlobAccessError } from "@vercel/blob";
import type { BackendMode, CmsData, ContactMessage, MediaAsset } from "@/types/cms";
import { defaultCmsData, defaultContactMessages } from "@/data/cms-defaults";

export const ADMIN_SESSION_COOKIE = "portfolio_admin_session";
const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "cms-store.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

const CMS_BLOB_KEY = "portfolio/cms.json";
const MSG_BLOB_PREFIX = "portfolio/messages/";
const UPLOAD_BLOB_PREFIX = "portfolio/uploads/";
/** Same-origin proxy used to serve private-store uploads to public visitors. */
export const MEDIA_PROXY_PREFIX = "/api/media/";

interface LocalStore {
  cms: CmsData;
  messages: ContactMessage[];
}

/* ------------------------------------------------------------------ */
/* Backend mode detection                                              */
/* ------------------------------------------------------------------ */

export function getPhpApiUrl(): string | null {
  const url = process.env.PHP_API_URL?.trim();
  return url ? url.replace(/\/+$/, "") : null;
}

export function blobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export function getBackendMode(): BackendMode {
  if (getPhpApiUrl()) return "php-mysql";
  if (blobEnabled()) return "vercel-blob";
  return "local-preview";
}

/* ------------------------------------------------------------------ */
/* Stateless HMAC admin sessions (work on read-only serverless hosts)  */
/* ------------------------------------------------------------------ */

function sessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    "dev-portfolio-local-session-secret"
  );
}

function signSessionToken(email: string, expiresAt: number): string {
  const payload = `${expiresAt}.${Buffer.from(email, "utf8").toString("base64url")}`;
  const sig = crypto.createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): { email: string } | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [exp, emailB64, sig] = parts;
  const expected = crypto
    .createHmac("sha256", sessionSecret())
    .update(`${exp}.${emailB64}`)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  if (!Number.isFinite(Number(exp)) || Number(exp) < Date.now()) return null;
  try {
    return { email: Buffer.from(emailB64, "base64url").toString("utf8") };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Local filesystem store (dev) with in-memory fallback (read-only)    */
/* ------------------------------------------------------------------ */

let memoryStore: LocalStore | null = null;

function ensureLocalStore(): LocalStore {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, "utf8")) as Partial<LocalStore>;
      memoryStore = {
        cms: {
          ...structuredClone(defaultCmsData),
          ...(parsed.cms || {}),
          site: { ...defaultCmsData.site, ...(parsed.cms?.site || {}) },
          about: { ...defaultCmsData.about, ...(parsed.cms?.about || {}) },
        },
        messages: Array.isArray(parsed.messages)
          ? parsed.messages
          : structuredClone(defaultContactMessages),
      };
      return memoryStore;
    }
  } catch {
    /* fall through to defaults */
  }
  memoryStore = {
    cms: structuredClone(defaultCmsData),
    messages: structuredClone(defaultContactMessages),
  };
  writeLocalStore(memoryStore);
  return memoryStore;
}

function writeLocalStore(store: LocalStore): void {
  memoryStore = store;
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Read-only filesystem (e.g. Vercel without Blob) — keep changes in memory
    // for this instance. Connect Vercel Blob for durable, cross-visitor edits.
  }
}

/* ------------------------------------------------------------------ */
/* Vercel Blob helpers — works with BOTH public and private stores     */
/* ------------------------------------------------------------------ */

type BlobAccess = "public" | "private";
let cachedAccess: BlobAccess | null = null;

/** Resolve the store access mode: explicit env override, else auto-detected. */
function configuredAccess(): BlobAccess {
  const env = process.env.BLOB_ACCESS?.trim().toLowerCase();
  if (env === "private") return "private";
  if (env === "public") return "public";
  return cachedAccess ?? "public";
}

/** True when the store rejected the access mode (public-vs-private mismatch). */
function isAccessMismatch(err: unknown): boolean {
  if (err instanceof BlobAccessError) return true;
  const msg = err instanceof Error ? err.message : String(err);
  return /private store|public store|public access|private access|configured with (private|public) access/i.test(
    msg
  );
}

/**
 * Run a Blob operation with the resolved access mode. If the store rejects it
 * (e.g. "Cannot use public access on a private store"), flip the mode, retry,
 * and remember it — so the same code works on public AND private stores.
 */
async function withAccess<T>(fn: (access: BlobAccess) => Promise<T>): Promise<T> {
  const first = configuredAccess();
  try {
    const result = await fn(first);
    cachedAccess = first;
    return result;
  } catch (err) {
    if (isAccessMismatch(err)) {
      const other: BlobAccess = first === "public" ? "private" : "public";
      const result = await fn(other);
      cachedAccess = other;
      return result;
    }
    throw err;
  }
}

interface BlobPutOptions {
  addRandomSuffix?: boolean;
  allowOverwrite?: boolean;
  contentType?: string;
  cacheControlMaxAge?: number;
}

function blobPut(pathname: string, body: string | Buffer, opts: BlobPutOptions) {
  return withAccess((access) =>
    put(pathname, body, {
      access,
      addRandomSuffix: opts.addRandomSuffix ?? false,
      allowOverwrite: opts.allowOverwrite ?? false,
      contentType: opts.contentType,
      cacheControlMaxAge: opts.cacheControlMaxAge,
    })
  );
}

function blobGet(pathname: string) {
  return withAccess((access) => get(pathname, { access, useCache: false }));
}

async function blobReadJson<T>(pathname: string): Promise<T | null> {
  const res = await blobGet(pathname);
  if (!res || res.statusCode !== 200 || !res.stream) return null;
  const text = await new Response(res.stream).text();
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function blobReadCms(): Promise<CmsData | null> {
  const d = await blobReadJson<Partial<CmsData>>(CMS_BLOB_KEY);
  if (!d) return null;
  return {
    ...structuredClone(defaultCmsData),
    ...d,
    site: { ...defaultCmsData.site, ...(d.site || {}) },
    about: { ...defaultCmsData.about, ...(d.about || {}) },
  };
}

async function blobWriteCms(data: CmsData): Promise<void> {
  await blobPut(CMS_BLOB_KEY, JSON.stringify(data), {
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

async function blobReadMessages(): Promise<ContactMessage[]> {
  const { blobs } = await list({ prefix: MSG_BLOB_PREFIX, limit: 1000 });
  if (!blobs.length) return structuredClone(defaultContactMessages);
  const newest = [...blobs].sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  )[0];
  const data = await blobReadJson<{ messages?: ContactMessage[] }>(newest.pathname);
  return Array.isArray(data?.messages) ? data!.messages! : [];
}

async function blobWriteMessages(messages: ContactMessage[]): Promise<void> {
  const previous = await list({ prefix: MSG_BLOB_PREFIX, limit: 1000 });
  await blobPut(`${MSG_BLOB_PREFIX}inbox.json`, JSON.stringify({ messages }), {
    addRandomSuffix: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
  const oldUrls = previous.blobs.map((b) => b.url);
  if (oldUrls.length) await del(oldUrls).catch(() => null);
}

/**
 * Read an uploaded media blob as a stream (used by the /api/media proxy so
 * private-store images can be displayed to public visitors).
 */
export async function readBlobMedia(
  pathname: string
): Promise<{ stream: ReadableStream<Uint8Array>; contentType: string } | null> {
  if (!pathname.startsWith(UPLOAD_BLOB_PREFIX)) return null;
  const res = await blobGet(pathname);
  if (!res || res.statusCode !== 200 || !res.stream) return null;
  return { stream: res.stream, contentType: res.blob.contentType || "application/octet-stream" };
}

/* ------------------------------------------------------------------ */
/* Session API                                                         */
/* ------------------------------------------------------------------ */

export async function getSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_SESSION_COOKIE)?.value || null;
}

export async function verifyAdminSession(): Promise<{
  authenticated: boolean;
  email?: string;
  token?: string;
}> {
  const token = await getSessionToken();
  if (!token) return { authenticated: false };

  const phpUrl = getPhpApiUrl();
  if (phpUrl) {
    try {
      const res = await fetch(`${phpUrl}/api/admin/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (!res.ok) return { authenticated: false };
      const data = await res.json();
      return { authenticated: true, email: data.user?.email, token };
    } catch {
      return { authenticated: false };
    }
  }

  const session = verifySessionToken(token);
  if (!session) return { authenticated: false };
  return { authenticated: true, email: session.email, token };
}

export async function loginAdmin(email: string, password: string): Promise<{
  ok: boolean;
  token?: string;
  email?: string;
  error?: string;
}> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl) {
    const res = await fetch(`${phpUrl}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
    const data = await res.json();
    if (!res.ok || !data.token) {
      return { ok: false, error: data.error || "Invalid credentials." };
    }
    return { ok: true, token: data.token, email: data.user?.email || email };
  }

  const expectedEmail = (process.env.ADMIN_EMAIL || "admin@sura.dev").toLowerCase().trim();
  const expectedPass = process.env.ADMIN_PASSWORD || "admin1234";

  if (email.toLowerCase().trim() !== expectedEmail || password !== expectedPass) {
    return { ok: false, error: "Invalid email or password." };
  }

  const token = signSessionToken(expectedEmail, Date.now() + 7 * 24 * 60 * 60 * 1000);
  return { ok: true, token, email: expectedEmail };
}

export async function logoutAdmin(): Promise<void> {
  const phpUrl = getPhpApiUrl();
  if (!phpUrl) return; // stateless sessions: the cookie is cleared by the route
  const token = await getSessionToken();
  if (!token) return;
  await fetch(`${phpUrl}/api/admin/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  }).catch(() => null);
}

/* ------------------------------------------------------------------ */
/* CMS read / write                                                    */
/* ------------------------------------------------------------------ */

export async function readCmsData(): Promise<CmsData> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl) {
    try {
      const res = await fetch(`${phpUrl}/api/cms`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json?.data) {
          return {
            ...structuredClone(defaultCmsData),
            ...json.data,
            site: { ...defaultCmsData.site, ...(json.data.site || {}) },
            about: { ...defaultCmsData.about, ...(json.data.about || {}) },
          };
        }
      }
    } catch {
      // Fall through cleanly if PHP backend is unreachable during build
    }
  }

  if (blobEnabled()) {
    try {
      const fromBlob = await blobReadCms();
      if (fromBlob) return fromBlob;
    } catch {
      // fall through to local/defaults
    }
  }

  return ensureLocalStore().cms;
}

export async function saveCmsData(patch: Partial<CmsData>, token?: string): Promise<CmsData> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl && token) {
    const res = await fetch(`${phpUrl}/api/admin/cms`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(patch),
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "PHP MySQL backend rejected save.");
    return json.data;
  }

  const current = await readCmsData();
  const next: CmsData = {
    ...current,
    ...patch,
    site: patch.site ? { ...current.site, ...patch.site } : current.site,
    about: patch.about ? { ...current.about, ...patch.about } : current.about,
  };

  if (blobEnabled()) {
    await blobWriteCms(next);
    return next;
  }

  const store = ensureLocalStore();
  store.cms = next;
  writeLocalStore(store);
  return next;
}

export async function resetLocalCms(): Promise<CmsData> {
  const fresh = structuredClone(defaultCmsData);
  if (blobEnabled()) {
    await blobWriteCms(fresh);
    return fresh;
  }
  const store = ensureLocalStore();
  store.cms = fresh;
  writeLocalStore(store);
  return fresh;
}

/* ------------------------------------------------------------------ */
/* Contact messages                                                    */
/* ------------------------------------------------------------------ */

export async function createContactSubmission(input: {
  name: string;
  email: string;
  serviceId?: string;
  serviceName: string;
  budget?: string;
  message: string;
}): Promise<ContactMessage> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl) {
    const res = await fetch(`${phpUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Could not submit message.");
    return json.message;
  }

  const msg: ContactMessage = {
    id: `msg-${crypto.randomBytes(6).toString("hex")}`,
    name: input.name.trim(),
    email: input.email.trim(),
    serviceId: input.serviceId,
    serviceName: input.serviceName.trim(),
    budget: input.budget?.trim() || "",
    message: input.message.trim(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (blobEnabled()) {
    const messages = await blobReadMessages();
    messages.unshift(msg);
    await blobWriteMessages(messages);
    return msg;
  }

  const store = ensureLocalStore();
  store.messages.unshift(msg);
  writeLocalStore(store);
  return msg;
}

export async function listContactMessages(token?: string): Promise<ContactMessage[]> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl && token) {
    const res = await fetch(`${phpUrl}/api/admin/messages`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed to load messages.");
    return json.messages || [];
  }
  if (blobEnabled()) return blobReadMessages();
  return ensureLocalStore().messages;
}

async function persistMessages(messages: ContactMessage[]): Promise<void> {
  if (blobEnabled()) {
    await blobWriteMessages(messages);
    return;
  }
  const store = ensureLocalStore();
  store.messages = messages;
  writeLocalStore(store);
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactMessage["status"],
  token?: string
): Promise<boolean> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl && token) {
    const res = await fetch(`${phpUrl}/api/admin/messages/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
      cache: "no-store",
    });
    return res.ok;
  }

  const messages = await listContactMessages();
  const target = messages.find((m) => m.id === id);
  if (!target) return false;
  target.status = status;
  await persistMessages(messages);
  return true;
}

export async function deleteContactMessage(id: string, token?: string): Promise<boolean> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl && token) {
    const res = await fetch(`${phpUrl}/api/admin/messages/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    return res.ok;
  }

  const messages = await listContactMessages();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  await persistMessages(next);
  return true;
}

/* ------------------------------------------------------------------ */
/* Media uploads                                                       */
/* ------------------------------------------------------------------ */

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
  "image/x-icon": "ico",
  "image/vnd.microsoft.icon": "ico",
};

function sanitizeSvg(rawSvg: string): string {
  return rawSvg
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

export async function saveUploadedMedia(file: File, alt: string, token?: string): Promise<MediaAsset> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl && token) {
    const form = new FormData();
    form.append("file", file);
    form.append("alt", alt);
    const res = await fetch(`${phpUrl}/api/admin/upload`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form,
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Image upload failed.");
    return json.asset;
  }

  let ext = ALLOWED_IMAGE_TYPES[file.type];
  if (!ext && file.name.toLowerCase().endsWith(".ico")) ext = "ico";
  else if (!ext && file.name.toLowerCase().endsWith(".svg")) ext = "svg";
  if (!ext) {
    throw new Error("Unsupported image format. Upload PNG, SVG, ICO, JPG, WebP, GIF, or AVIF.");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("Image exceeds 8MB limit.");
  }

  const baseName =
    file.name
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "product-image";
  const filename = `${baseName}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
  let buffer = Buffer.from(await file.arrayBuffer());

  if (ext === "svg") {
    const rawSvg = buffer.toString("utf8");
    if (!/<svg[\s>]/i.test(rawSvg)) throw new Error("Invalid SVG file.");
    buffer = Buffer.from(sanitizeSvg(rawSvg), "utf8");
  }

  const resolvedMime =
    file.type || (ext === "svg" ? "image/svg+xml" : ext === "ico" ? "image/x-icon" : "image/png");

  // Vercel Blob: durable uploads. Public stores serve the blob URL directly;
  // private stores are served through the same-origin /api/media proxy.
  if (blobEnabled()) {
    const blob = await blobPut(`${UPLOAD_BLOB_PREFIX}${filename}`, buffer, {
      addRandomSuffix: true,
      contentType: resolvedMime,
    });
    const isPrivate = configuredAccess() === "private";
    const asset: MediaAsset = {
      id: `media-${crypto.randomBytes(5).toString("hex")}`,
      filename,
      url: isPrivate ? `${MEDIA_PROXY_PREFIX}${blob.pathname}` : blob.url,
      alt: alt.trim() || baseName,
      mimeType: resolvedMime,
      sizeBytes: buffer.length,
      createdAt: new Date().toISOString(),
    };
    const cms = await readCmsData();
    cms.mediaLibrary = [asset, ...cms.mediaLibrary];
    await blobWriteCms(cms);
    return asset;
  }

  // Local development: write into /public/uploads.
  if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);

  const asset: MediaAsset = {
    id: `media-${crypto.randomBytes(5).toString("hex")}`,
    filename,
    url: `/uploads/${filename}`,
    alt: alt.trim() || baseName,
    mimeType: resolvedMime,
    sizeBytes: buffer.length,
    createdAt: new Date().toISOString(),
  };

  const store = ensureLocalStore();
  store.cms.mediaLibrary.unshift(asset);
  writeLocalStore(store);
  return asset;
}

export async function deleteMediaAsset(id: string, token?: string): Promise<boolean> {
  const phpUrl = getPhpApiUrl();
  if (phpUrl && token) {
    const res = await fetch(`${phpUrl}/api/admin/media/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    return res.ok;
  }

  if (blobEnabled()) {
    const cms = await readCmsData();
    const found = cms.mediaLibrary.find((m) => m.id === id);
    if (!found) return false;
    // Proxy URLs map back to the blob pathname; public URLs delete directly.
    const target = found.url.startsWith(MEDIA_PROXY_PREFIX)
      ? found.url.slice(MEDIA_PROXY_PREFIX.length)
      : found.url;
    await del(target).catch(() => null);
    cms.mediaLibrary = cms.mediaLibrary.filter((m) => m.id !== id);
    await blobWriteCms(cms);
    return true;
  }

  const store = ensureLocalStore();
  const found = store.cms.mediaLibrary.find((m) => m.id === id);
  if (!found) return false;
  if (found.url.startsWith("/uploads/")) {
    const filePath = path.join(UPLOAD_DIR, path.basename(found.url));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  store.cms.mediaLibrary = store.cms.mediaLibrary.filter((m) => m.id !== id);
  writeLocalStore(store);
  return true;
}
