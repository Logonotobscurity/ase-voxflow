import type { Metadata, Viewport } from 'next';
import './globals.css';
import './revamp.css';
import { PwaRegister } from '@/components/PwaRegister';
import { JsonLd, organizationLd, softwareLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: { default: 'Ase — Operational intelligence in motion', template: '%s · Ase' },
  description: 'Model operational knowledge as visible workflow graphs with bounded demo execution and explicit approval states in Ase VOXFLOW. Built for African operations.',
  keywords: ['workflow', 'vendor onboarding', 'African operations', 'approval', 'VOXFLOW', 'Ase'],
  openGraph: {
    title: 'Ase — Operational intelligence in motion',
    description: 'Visible workflow graphs, bounded execution, and explicit approvals for African operations.',
    url: 'https://ase-voxflow.netlify.app',
    siteName: 'Ase VOXFLOW',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Ase VOXFLOW' },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffcc33' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><JsonLd data={organizationLd} /><JsonLd data={softwareLd} />{children}<PwaRegister /></body></html>;
}
