import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.text();
  // Log for now; wire to analytics later
  console.log('[vitals]', body.slice(0, 200));
  return NextResponse.json({ ok: true });
}
