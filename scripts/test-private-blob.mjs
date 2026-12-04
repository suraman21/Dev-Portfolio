// Integration test: run the REAL cms-server.ts against a mocked @vercel/blob
// that simulates a PRIVATE store (rejects access:'public'). Verifies auto-fallback,
// private media proxy URLs, the readBlobMedia guard, and inbox round-trips.
import { registerHooks } from "node:module";

process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_TEST_private";
delete process.env.PHP_API_URL;
delete process.env.BLOB_ACCESS;

// In-memory blob storage shared by the mock.
const store = new Map(); // pathname -> { body: Buffer, contentType }
globalThis.__blobStore = store;
globalThis.__blobCounters = { publicAttempts: 0, privateAttempts: 0 };

const MOCK = `
const store = globalThis.__blobStore;
const counters = globalThis.__blobCounters;
export class BlobAccessError extends Error {
  constructor() { super("Access denied, please provide a valid token for this resource."); this.name = "BlobAccessError"; }
}
function rejectPublic(access) {
  if (access === "public") {
    counters.publicAttempts++;
    throw new Error("Vercel Blob: Cannot use public access on a private store. The store is configured with private access.");
  }
  counters.privateAttempts++;
}
export async function put(pathname, body, options = {}) {
  rejectPublic(options.access);
  let key = pathname;
  if (options.addRandomSuffix) {
    const dot = pathname.lastIndexOf(".");
    const base = dot > 0 ? pathname.slice(0, dot) : pathname;
    const ext = dot > 0 ? pathname.slice(dot) : "";
    key = base + "-" + Math.random().toString(36).slice(2, 8) + ext;
  }
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(String(body));
  store.set(key, { body: buf, contentType: options.contentType || "application/octet-stream" });
  return { url: "https://private.blob.vercel-storage.com/" + key, pathname: key, contentType: options.contentType, size: buf.length, uploadedAt: new Date() };
}
export async function get(pathname, options = {}) {
  rejectPublic(options.access);
  const entry = store.get(pathname);
  if (!entry) return null;
  return { statusCode: 200, stream: new Response(entry.body).body, headers: new Headers({ "content-type": entry.contentType }), blob: { url: "https://private.blob.vercel-storage.com/" + pathname, pathname, contentType: entry.contentType, size: entry.body.length, uploadedAt: new Date() } };
}
export async function list(options = {}) {
  const prefix = options.prefix || "";
  const blobs = [];
  for (const [pathname, entry] of store.entries()) {
    if (pathname.startsWith(prefix)) blobs.push({ url: "https://private.blob.vercel-storage.com/" + pathname, pathname, contentType: entry.contentType, size: entry.body.length, uploadedAt: new Date() });
  }
  return { blobs, cursor: undefined, hasMore: false };
}
export async function del(urlOrPathname) {
  const key = Array.isArray(urlOrPathname) ? urlOrPathname : [urlOrPathname];
  for (const k of key) {
    const pathname = k.startsWith("http") ? new URL(k).pathname.slice(1) : k;
    store.delete(pathname);
  }
}
`;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "@vercel/blob") return { url: "mock:vercel-blob", shortCircuit: true };
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url === "mock:vercel-blob") return { format: "module", source: MOCK, shortCircuit: true };
    return nextLoad(url, context);
  },
});

const cms = await import("../src/lib/cms-server.ts");

let failures = 0;
function check(name, cond) {
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}`);
  if (!cond) failures++;
}

// 1. Backend mode detection
check("backend mode = vercel-blob", cms.getBackendMode() === "vercel-blob");

// 2. First read tries public, gets rejected, falls back to private
const data1 = await cms.readCmsData();
check("readCmsData returns content on empty store", data1.site.name.length > 0);
check("public access attempted then rejected", globalThis.__blobCounters.publicAttempts >= 1);
check("private access used after fallback", globalThis.__blobCounters.privateAttempts >= 1);

// 3. Save CMS (uses cached private mode + allowOverwrite on fixed key)
const saved = await cms.saveCmsData({ site: { name: "Sura Aman (edited)" } });
check("saveCmsData persists site.name", saved.site.name === "Sura Aman (edited)");
check("cms.json stored without random suffix", store.has("portfolio/cms.json"));

// 4. Read back reflects the write (now served from blob, not local fallback)
const data2 = await cms.readCmsData();
check("readCmsData reflects saved edit", data2.site.name === "Sura Aman (edited)");

// 5. Upload media on private store -> same-origin proxy URL
const file = new File([Buffer.from([0x89, 0x50, 0x4e, 0x47])], "logo.png", { type: "image/png" });
const asset = await cms.saveUploadedMedia(file, "Logo");
check("private upload returns /api/media proxy URL", asset.url.startsWith("/api/media/portfolio/uploads/"));
check("uploaded blob exists in store", [...store.keys()].some((k) => k.startsWith("portfolio/uploads/") && k.endsWith(".png")));

// 6. readBlobMedia serves the upload and guards other paths
const mediaPath = asset.url.replace("/api/media/", "");
const media = await cms.readBlobMedia(mediaPath);
check("readBlobMedia returns stream for upload", media && media.contentType === "image/png");
check("readBlobMedia guards non-upload path", (await cms.readBlobMedia("portfolio/cms.json")) === null);
check("readBlobMedia guards traversal", (await cms.readBlobMedia("../secret")) === null);

// 7. Inbox round-trip
const msg = await cms.createContactSubmission({ name: "Test", email: "t@e.com", serviceName: "Web design", message: "Hello" });
const msgs = await cms.listContactMessages();
check("createContactSubmission + list round-trip", msgs.length === 1 && msgs[0].name === "Test");
await cms.deleteContactMessage(msg.id);
check("deleteContactMessage removes it", (await cms.listContactMessages()).length === 0);

// 8. Delete media asset maps proxy URL back to blob pathname
const deleted = await cms.deleteMediaAsset(asset.id);
check("deleteMediaAsset removes private upload", deleted && ![...store.keys()].some((k) => k === mediaPath));

console.log(failures === 0 ? "\nALL TESTS PASSED" : `\n${failures} TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
