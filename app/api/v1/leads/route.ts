import { NextRequest, NextResponse } from 'next/server';

const leads: { email: string; intent: string; at: string }[] = [];

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase();
  const intent = String(body.intent || 'waitlist');
  if (!email.includes('@')) {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
  }
  leads.push({ email, intent, at: new Date().toISOString() });
  return NextResponse.json({ ok: true });
}
