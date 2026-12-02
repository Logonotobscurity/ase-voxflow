'use client';

import { useEffect, useState } from 'react';

type Approval = {
  id: string;
  resourceType: string;
  resourceId: string;
  status: string;
  requestedBy: string;
  reason?: string;
  requestedAt: string;
  metadata?: Record<string, unknown>;
};

export function ApproverInbox() {
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [acting, setActing] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/approvals?status=REQUESTED', {
        headers: {
          'x-ase-tenant-id': 'tenant_demo',
          'x-ase-actor-id': 'actor_approver',
          'x-ase-role': 'APPROVER',
        },
      });
      if (!res.ok) throw new Error(await res.text());
      const json = await res.json();
      setApprovals(json.data?.approvals ?? json.approvals ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load approvals');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  async function decide(id: string, decision: 'APPROVED' | 'REJECTED') {
    const reason = window.prompt(`Reason for ${decision.toLowerCase()}:`, decision === 'APPROVED' ? 'Approved for pilot' : 'Rejected for pilot');
    if (!reason || reason.length < 3) return;
    setActing(id);
    try {
      const res = await fetch(`/api/v1/approvals/${id}/decision`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-ase-tenant-id': 'tenant_demo',
          'x-ase-actor-id': 'actor_approver',
          'x-ase-role': 'APPROVER',
        },
        body: JSON.stringify({ decision, reason }),
      });
      if (!res.ok) throw new Error(await res.text());
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Decision failed');
    } finally {
      setActing(null);
    }
  }

  return (
    <div className="inbox-list">
      <p className="eyebrow"><span className="eyebrow-dot" /> Demo review workspace</p>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Approver inbox</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 16, lineHeight: 1.65 }}>
        Review requests submitted through the configured demo tenant and approver identity. Decisions are sent to the current demo API. This preview does not establish production authentication, durable multi-tenant storage, or external fulfilment.
      </p>
      <button className="btn btn-ghost" onClick={() => void load()} style={{ marginBottom: 16 }}>Refresh inbox</button>
      {loading && <p role="status">Loading pending approvals…</p>}
      {error && <p role="alert" style={{ color: '#b42318' }}>{error}</p>}
      {!loading && approvals.length === 0 && <p>No pending approvals.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {approvals.map((a) => (
          <li key={a.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, marginBottom: 12 }}>
            <div><strong>{a.id}</strong> · {a.resourceType}</div>
            <div style={{ fontSize: 14, color: '#333' }}>Requested by {a.requestedBy} · {a.requestedAt}</div>
            {a.reason && <div style={{ marginTop: 4 }}>{a.reason}</div>}
            {a.metadata && Object.keys(a.metadata).length > 0 && (
              <pre style={{ fontSize: 12, background: '#f6f6f6', padding: 8, borderRadius: 4, marginTop: 6, overflow: 'auto' }}>
                {JSON.stringify(a.metadata, null, 2)}
              </pre>
            )}
            <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
              <button className="btn btn-primary" disabled={acting === a.id} onClick={() => void decide(a.id, 'APPROVED')}>{acting === a.id ? 'Saving…' : 'Approve'}</button>
              <button className="btn btn-danger" disabled={acting === a.id} onClick={() => void decide(a.id, 'REJECTED')}>Reject</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
