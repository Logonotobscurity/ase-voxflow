import type { Metadata } from 'next';
import { VendorDashboard } from '@/components/VendorDashboard';

export const metadata: Metadata = {
  title: 'Vendor operations',
  description: 'Illustrative supplier records, risk scores and purchasing views for the VOXFLOW demo; no live ERP or vendor registry is connected.',
};

export default function VendorsPage() {
  return <VendorDashboard />;
}
