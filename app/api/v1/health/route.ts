import { NextResponse } from 'next/server';
import { getPlatform } from '@/lib/server/platform';

export async function GET() {
  try {
    const platform = getPlatform();
    return NextResponse.json({
      ok: true,
      persistence: platform.persistence,
      runtime: process.env.ASE_RUNTIME_MODE ?? 'demo',
      durable: platform.persistence === 'postgresql',
    });
  } catch (error) {
    return NextResponse.json({
      ok: false,
      error: error instanceof Error ? error.message : 'unknown',
    }, { status: 500 });
  }
}
