import type { Metadata } from 'next';
import { VendorDashboard } from '@/components/VendorDashboard';

export const metadata: Metadata = {
  title: 'Vendor operations',
  description: 'Sample vendor registry, risk scores and purchasing views for the Ase demo.',
};

export default function VendorsPage() {
  return <VendorDashboard />;
}
