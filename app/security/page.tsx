import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Security', description: 'Current security boundaries and responsible disclosure for the Ase VOXFLOW demo.' };

export default function SecurityPage() {
  return <LegalPage eyebrow="Trust centre" title="Control is part of the flow." intro="This page distinguishes controls present in the preview from production security work that still requires a verified deployment." sections={[
    { title: 'Identity and access', body: 'Roles are checked. The current demo still trusts headers. That is not authentication. A pilot that treats header-spoofed actors as real users is a pilot that cannot name who decided. Trusted sessions and membership authority are the next gate, not a polish item.' },
    { title: 'Data protection', body: 'A production deployment must verify encryption in transit and at rest, tenant isolation, secret handling, retention and regional processing. Those deployment controls are not proven by this repository.' },
    { title: 'Workflow governance', body: 'The runtime records versioned workflow state, correlated events, execution evidence and explicit approval stops. Durable audit delivery, approval resumption and external side-effect adapters remain unimplemented or unverified.' },
    { title: 'Responsible disclosure', body: 'Security researchers can report a potential issue to security@ase.africa. Include reproducible detail and avoid accessing data that is not yours.' },
  ]} />;
}
