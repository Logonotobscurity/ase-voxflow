import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ApproverInbox } from '@/components/ApproverInbox';

export const metadata: Metadata = {
  title: 'Approver inbox',
  description: 'Review and decide pending workflow approvals for vendor onboarding and other requests.',
};

export default function ApprovalsPage() {
  return (
    <>
      <Header />
      <main><ApproverInbox /></main>
      <Footer />
    </>
  );
}
