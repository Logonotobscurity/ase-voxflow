import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Pages',
  description: 'Complete listing of public and application pages on Ase VOXFLOW.',
};

const groups = [
  {
    title: 'Marketing & trust',
    items: [
      ['/', 'Home'],
      ['/platform', 'Platform overview'],
      ['/solutions', 'Solutions'],
      ['/marketplace', 'Marketplace'],
      ['/resources', 'Resources'],
      ['/company', 'Company'],
      ['/privacy', 'Privacy'],
      ['/security', 'Security'],
      ['/terms', 'Terms'],
    ],
  },
  {
    title: 'Application',
    items: [
      ['/app/canvas', 'Visual canvas'],
      ['/app/vendor-onboarding', 'Vendor onboarding'],
      ['/app/approvals', 'Approver inbox'],
      ['/app/vendors', 'Vendor operations'],
      ['/app/voice', 'Voice studio'],
    ],
  },
];

export default function PagesListing() {
  return (
    <>
      <Header />
      <main style={{ maxWidth: 720, margin: '2rem auto', padding: '0 1rem' }}>
        <h1>Pages</h1>
        <p style={{ color: '#555', marginBottom: 24 }}>
          Directory of current Ase VOXFLOW routes. Application pages use the demo identity path.
        </p>
        {groups.map((g) => (
          <section key={g.title} style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 18 }}>{g.title}</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {g.items.map(([href, label]) => (
                <li key={href} style={{ margin: '6px 0' }}>
                  <Link href={href} style={{ color: '#1a1a1a', textDecoration: 'underline' }}>{label}</Link>
                  <span style={{ color: '#888', marginLeft: 8, fontSize: 13 }}>{href}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
