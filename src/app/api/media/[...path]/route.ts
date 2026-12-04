import { readBlobMedia } from "@/lib/cms-server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Same-origin proxy for uploaded media stored in a PRIVATE Vercel Blob store.
 * Private blobs can't be loaded directly by visitors' browsers, so this route
 * reads them server-side (with the read-write token) and streams them back.
 * Public-store uploads use their direct blob URL and never hit this route.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  const pathname = (segments || []).join("/");

  try {
    const media = await readBlobMedia(pathname);
    if (!media) {
      return new Response("Not found", { status: 404 });
    }
    return new Response(media.stream, {
      status: 200,
      headers: {
        "Content-Type": media.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
