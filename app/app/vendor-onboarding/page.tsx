import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { SessionSwitcher } from '@/components/SessionSwitcher';
import { Footer } from '@/components/Footer';
import { VendorOnboarding } from '@/components/VendorOnboarding';

export const metadata: Metadata = {
  title: 'Vendor onboarding',
  description: 'Demo vendor intake that creates a reviewable workflow and pauses for a distinct demo approver. External registry checks and production identity are not connected.',
};

export default function VendorOnboardingPage() {
  return (
    <>
      <Header />
      <main><div className="container" style={{ paddingTop: 12 }}><SessionSwitcher /></div><VendorOnboarding /></main>
      <Footer />
    </>
  );
}
