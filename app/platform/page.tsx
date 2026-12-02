import type { Metadata } from 'next';
import { PlatformOverview } from '@/components/PlatformOverview';

export const metadata: Metadata = {
  title: 'VOXFLOW Platform',
  description: 'The graph is visible and the approval can be decided. Persistence across restart and production identity are still fail-closed. That boundary is the product status.',
};

export default function PlatformPage() {
  return <PlatformOverview />;
}
