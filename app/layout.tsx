import type { Metadata, Viewport } from 'next';
import './globals.css';
import './revamp.css';
import { PwaRegister } from '@/components/PwaRegister';
import { JsonLd, organizationLd, softwareLd, faqLd } from '@/components/JsonLd';
import { WebVitals } from '@/components/WebVitals';

export const metadata: Metadata = {
  metadataBase: new URL('https://ase-voxflow.netlify.app'),
  title: { default: 'Ase VOXFLOW — Visible vendor approval for African operations', template: '%s · Ase VOXFLOW' },
  description: 'Ase VOXFLOW is a workflow canvas where a builder submits a structured vendor request and a distinct approver decides. The approval record is the product. Demo path is process-local; production identity and durable storage remain fail-closed.',
  keywords: ['vendor onboarding', 'approval workflow', 'African operations', 'VOXFLOW', 'Ase', 'human approval', 'workflow canvas'],
  authors: [{ name: 'Oluwamayowa Adebola Logo', url: 'https://github.com/Logonotobscurity' }],
  creator: 'LOG_ON AI Solution Agency',
  openGraph: {
    title: 'Ase VOXFLOW — Visible vendor approval',
    description: 'Submit a vendor request. A distinct approver decides. The record is the product. Demo is process-local; production remains fail-closed.',
    url: 'https://ase-voxflow.netlify.app',
    siteName: 'Ase VOXFLOW',
    type: 'website',
    locale: 'en_NG',
  },
  twitter: { card: 'summary_large_image', title: 'Ase VOXFLOW', description: 'Visible vendor approval for African operations.' },
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg' },
  alternates: { canonical: 'https://ase-voxflow.netlify.app' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffcc33' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><JsonLd data={organizationLd} /><JsonLd data={softwareLd} /><JsonLd data={faqLd} /><WebVitals />{children}<PwaRegister /></body></html>;
}
