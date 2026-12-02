'use client';

import { useState } from 'react';

type Intake = {
  legalName: string;
  tradingName: string;
  country: string;
  registrationNumber: string;
  taxId: string;
  primaryContact: string;
  email: string;
  phone: string;
  expectedSpendMinor: number;
  currency: string;
  category: string;
  notes: string;
};

const empty: Intake = {
  legalName: '',
  tradingName: '',
  country: 'Nigeria',
  registrationNumber: '',
  taxId: '',
  primaryContact: '',
  email: '',
  phone: '',
  expectedSpendMinor: 0,
  currency: 'NGN',
  category: 'Goods',
  notes: '',
};

export function VendorOnboarding() {
  const [form, setForm] = useState<Intake>(empty);
  const [status, setStatus] = useState<'idle' | 'saving' | 'waiting' | 'done' | 'error'>('idle');
  const [feedback, setFeedback] = useState('Complete the sample intake, then submit it for demo review.');
  const [executionId, setExecutionId] = useState<string | null>(null);
  const [approvalId, setApprovalId] = useState<string | null>(null);
  const [aiHint, setAiHint] = useState('');

  function applyCountryHints(country: string) {
    const hints: Record<string, string> = {
      Nigeria: 'Nigeria: use CAC registration number + FIRS TIN. Expected documents include Certificate of Incorporation.',
      Kenya: 'Kenya: use Registrar of Companies certificate + KRA PIN. Directors need individual PINs.',
      Ghana: 'Ghana: Registrar-General certificate + GRA TIN. GIPC registration may apply for foreign investors.',
      'South Africa': 'South Africa: CIPC certificate + SARS tax reference.',
    };
    setAiHint(hints[country] || 'Provide local registration and tax identifiers for the selected country.');
  }

  function update<K extends keyof Intake>(key: K, value: Intake[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit() {
    if (!form.legalName || !form.taxId || !form.email) {
      setFeedback('Legal name, tax ID, and email are required.');
      return;
    }
    setStatus('saving');
    setFeedback('Preparing the vendor onboarding demo workflow…');
    try {
      const headers = {
        'content-type': 'application/json',
        'x-ase-tenant-id': 'tenant_demo',
        'x-ase-actor-id': 'actor_ada',
        'x-ase-role': 'BUILDER',
      };
      // Minimal starter graph: intake trigger → human approval
      const workflowPayload = {
        name: `Vendor onboarding · ${form.legalName}`,
        description: 'Structured vendor registration request with human approval.',
        status: 'READY' as const,
        nodes: [
          { id: 'intake', type: 'trigger' as const, label: 'Vendor intake', configuration: {}, metadata: {} },
          { id: 'approve', type: 'human_approval' as const, label: 'Procurement / finance approval', configuration: {}, metadata: {} },
        ],
        edges: [{ id: 'e1', source: 'intake', target: 'approve', metadata: {} }],
        metadata: { source: 'vendor-onboarding-ui', region: form.country },
      };
      const saveRes = await fetch('/api/v1/workflows', {
        method: 'POST',
        headers,
        body: JSON.stringify(workflowPayload),
      });
      if (!saveRes.ok) throw new Error(await saveRes.text());
      const saved = await saveRes.json();
      const workflowId = saved.data.workflow.id as string;

      setFeedback('Submitting the request to the demo approval flow…');
      const execRes = await fetch(`/api/v1/workflows/${workflowId}/executions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          input: {
            ...form,
            requestedBy: 'Ada M.',
            kind: 'vendor_registration',
          },
          maxDurationMs: 30000,
          maxCostMinor: 100000,
        }),
      });
      if (!execRes.ok) throw new Error(await execRes.text());
      const exec = await execRes.json();
      const execution = exec.data.execution;
      setExecutionId(execution.id);
      const waitingNode = (execution.nodeResults as { status: string; output?: { approvalId?: string } }[] | undefined)
        ?.find((r) => r.status === 'WAITING_APPROVAL');
      const appr = waitingNode?.output?.approvalId ?? null;
      setApprovalId(appr);
      setStatus('waiting');
      setFeedback(appr
        ? `Waiting for approval. Open /app/approvals as the approver. Approval ${appr}`
        : `Submitted. Execution ${execution.id} is ${execution.status}.`);
    } catch (e) {
      setStatus('error');
      setFeedback(e instanceof Error ? e.message : 'Submission failed');
    }
  }

  return (
    <div className="vendor-form" style={{ fontFamily: 'system-ui' }}>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>Vendor onboarding</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 16, fontSize: 14, lineHeight: 1.65 }}>
        Capture a sample supplier profile and submit it to a workflow that pauses for a different demo approver. This screen does not verify CAC, tax, or registry records; production identity, durable storage, and external vendor checks are not connected.
        For Nigeria, the form can record a CAC registration number and TIN. For Kenya, it can record a company registration number and KRA PIN.
      </p>

      <div style={{ display: 'grid', gap: 10 }}>
        <label>Legal name <input className="field" value={form.legalName} onChange={(e) => update('legalName', e.target.value)} required /></label>
        <label>Trading name <input className="field" value={form.tradingName} onChange={(e) => update('tradingName', e.target.value)} /></label>
        <label>Country
          <select className="field" value={form.country} onChange={(e) => { update('country', e.target.value); applyCountryHints(e.target.value); }}>
            <option>Nigeria</option>
            <option>Kenya</option>
            <option>Ghana</option>
            <option>South Africa</option>
            <option>Other</option>
          </select>
        </label>
        <label>Registration number (CAC / equivalent) <input className="field" value={form.registrationNumber} onChange={(e) => update('registrationNumber', e.target.value)} /></label>
        <label>Tax ID (TIN / KRA PIN / equivalent) <input className="field" value={form.taxId} onChange={(e) => update('taxId', e.target.value)} required /></label>
        <label>Primary contact <input className="field" value={form.primaryContact} onChange={(e) => update('primaryContact', e.target.value)} /></label>
        <label>Email <input className="field" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required /></label>
        <label>Phone <input className="field" value={form.phone} onChange={(e) => update('phone', e.target.value)} /></label>
        <label>Category
          <select className="field" value={form.category} onChange={(e) => update('category', e.target.value)}>
            <option>Goods</option>
            <option>Services</option>
            <option>Logistics</option>
            <option>Professional</option>
          </select>
        </label>
        <label>Expected annual spend (minor units)
          <input className="field" type="number" value={form.expectedSpendMinor} onChange={(e) => update('expectedSpendMinor', Number(e.target.value) || 0)} />
        </label>
        <label>Notes <textarea className="field" rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} /></label>
      </div>

      {aiHint && <p style={{ fontSize: 13, background: '#f0f7ff', padding: 8, borderRadius: 6 }}><strong>Country guidance:</strong> {aiHint}</p>}
      <div style={{ marginTop: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn btn-primary" disabled={status === 'saving'} onClick={() => void submit()}>
          {status === 'saving' ? 'Submitting…' : 'Submit demo request'}
        </button>
        <a href="/app/approvals" style={{ fontSize: 14 }}>Open approver inbox</a>
      </div>

      <p role="status" aria-live="polite" style={{ marginTop: 12, fontSize: 14, color: status === 'error' ? '#b42318' : 'var(--ink)' }}>{feedback}</p>
      {executionId && <p style={{ fontSize: 13, color: '#555' }}>Execution: {executionId}{approvalId ? ` · Approval: ${approvalId}` : ''}</p>}
    </div>
  );
}
