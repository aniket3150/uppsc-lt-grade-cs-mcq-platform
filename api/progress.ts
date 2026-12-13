// Vercel Serverless Function: Automatic Cross-Device Cloud Progress Sync.
// Uses private Vercel Blob storage (BLOB_READ_WRITE_TOKEN) when connected on Vercel.
// Gracefully reports { configured: false } in local dev without throwing errors.

import { get, put } from '@vercel/blob';

const PROGRESS_PATHNAME = 'csprep/user-progress-v1.json';

function jsonRes(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

export async function GET(): Promise<Response> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonRes({ configured: false, provider: 'none', payload: null });
  }

  try {
    const result = await get(PROGRESS_PATHNAME, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return jsonRes({ configured: true, provider: 'vercel-blob', payload: null });
    }
    const text = await new Response(result.stream).text();
    const payload = JSON.parse(text);
    return jsonRes({
      configured: true,
      provider: 'vercel-blob',
      updatedAt: payload?.exportedAt || null,
      payload,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    // First-time load before any progress blob exists yet
    if (/not found|404|BlobNotFound/i.test(msg)) {
      return jsonRes({ configured: true, provider: 'vercel-blob', payload: null });
    }
    return jsonRes({ configured: true, provider: 'vercel-blob', error: msg, payload: null }, 500);
  }
}

export async function PUT(request: Request): Promise<Response> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonRes({ configured: false, saved: false });
  }

  try {
    const payload = await request.json();
    if (!payload || typeof payload !== 'object' || !('data' in payload)) {
      return jsonRes({ error: 'Invalid sync payload' }, 400);
    }

    const serialized = JSON.stringify({
      ...payload,
      syncedAt: new Date().toISOString(),
    });

    await put(PROGRESS_PATHNAME, serialized, {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    });

    return jsonRes({
      configured: true,
      provider: 'vercel-blob',
      saved: true,
      syncedAt: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return jsonRes({ configured: true, saved: false, error: msg }, 500);
  }
}
