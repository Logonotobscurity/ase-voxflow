'use client';

import { useState } from 'react';

export function WaitlistForm({ intent = 'waitlist' }: { intent?: 'waitlist' | 'partner' | 'demo' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) return;
    try {
      const res = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, intent }),
      });
      setStatus(res.ok ? 'ok' : 'err');
      if (res.ok) setEmail('');
    } catch {
      setStatus('err');
    }
  }

  const label = intent === 'partner' ? 'Partner with us' : intent === 'demo' ? 'Request a guided demo' : 'Join the waitlist';

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Work email"
        aria-label="Email"
        style={{ flex: '1 1 200px', minHeight: 46, padding: '0 14px', border: '2px solid #000', borderRadius: 7, fontSize: 16, color: '#000', background: '#fff' }}
      />
      <button className="btn btn-dark" type="submit">{label}</button>
      {status === 'ok' && <span style={{ color: '#000', fontSize: 14 }}>Got it. We will be in touch.</span>}
      {status === 'err' && <span style={{ color: '#000', fontSize: 14 }}>Could not save. Try again.</span>}
    </form>
  );
}
