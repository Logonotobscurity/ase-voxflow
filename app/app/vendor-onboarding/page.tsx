import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { SessionSwitcher } from '@/components/SessionSwitcher';
import { Footer } from '@/components/Footer';
import { VendorOnboarding } from '@/components/VendorOnboarding';

export const metadata: Metadata = {
  title: 'Vendor onboarding',
  description: 'Structured vendor registration intake with local identifiers and distinct-approver decision for African operations.',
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
