import { NextRequest, NextResponse } from 'next/server';
import { createSessionCookie } from '@/lib/infrastructure/identity-verifiers';

const DEMO_ACTORS = {
  ada: { actorId: 'actor_ada', tenantId: 'tenant_demo', role: 'BUILDER' },
  approver: { actorId: 'actor_approver', tenantId: 'tenant_demo', role: 'APPROVER' },
} as const;

export async function POST(request: NextRequest) {
  if (process.env.ASE_RUNTIME_MODE !== 'demo') {
    return NextResponse.json({ error: 'Session switch is demo-only' }, { status: 403 });
  }
  const body = await request.json().catch(() => ({}));
  const key = body.actor as keyof typeof DEMO_ACTORS;
  const actor = DEMO_ACTORS[key];
  if (!actor) {
    return NextResponse.json({ error: 'Unknown actor. Use "ada" or "approver".' }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true, actor });
  res.headers.set('Set-Cookie', createSessionCookie(actor.actorId, actor.tenantId, actor.role));
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.headers.set('Set-Cookie', 'ase_session=; Path=/; Max-Age=0');
  return res;
}
