'use client';

import { useState } from 'react';

export function SessionSwitcher() {
  const [status, setStatus] = useState('No session set (defaults to Ada)');

  async function switchTo(actor: 'ada' | 'approver') {
    const res = await fetch('/api/v1/session', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ actor }),
    });
    if (res.ok) {
      setStatus(actor === 'ada' ? 'Signed in as Ada (builder)' : 'Signed in as Approver');
    } else {
      setStatus('Switch failed');
    }
  }

  async function clear() {
    await fetch('/api/v1/session', { method: 'DELETE' });
    setStatus('Session cleared');
  }

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, padding: '8px 0' }}>
      <span style={{ color: '#555' }}>{status}</span>
      <button className="btn btn-ghost" type="button" onClick={() => void switchTo('ada')}>Be Ada</button>
      <button className="btn btn-ghost" type="button" onClick={() => void switchTo('approver')}>Be Approver</button>
      <button className="btn btn-ghost" type="button" onClick={() => void clear()}>Clear</button>
    </div>
  );
}
