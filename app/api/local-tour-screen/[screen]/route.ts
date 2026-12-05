import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { NextRequest } from 'next/server';
import { hasCurrentProductScreen } from '@/components/product-screen-source';

const loopbackHosts = new Set(['localhost', '127.0.0.1', '[::1]']);

export async function GET(request: NextRequest, { params }: { params: Promise<{ screen: string }> }) {
  const folder = process.env.UCXO_LOCAL_STAGING_DIR;
  const site = request.headers.get('sec-fetch-site');
  if (!folder || !loopbackHosts.has(request.nextUrl.hostname) ||
      (site && site !== 'same-origin' && site !== 'none')) {
    return new Response(null, { status: 404 });
  }

  const { screen } = await params;
  if (!hasCurrentProductScreen(screen)) return new Response(null, { status: 404 });

  try {
    const image = await readFile(path.join(folder, screen + '.webp'));
    return new Response(new Uint8Array(image), {
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'private, no-store',
        'Cross-Origin-Resource-Policy': 'same-origin',
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
