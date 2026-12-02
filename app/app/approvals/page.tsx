import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { SessionSwitcher } from '@/components/SessionSwitcher';
import { Footer } from '@/components/Footer';
import { ApproverInbox } from '@/components/ApproverInbox';

export const metadata: Metadata = {
  title: 'Approver inbox',
  description: 'Review pending workflow requests in the configured demo environment. Production authentication and durable multi-tenant storage are not demonstrated.',
};

export default function ApprovalsPage() {
  return (
    <>
      <Header />
      <main><div className="container" style={{ paddingTop: 12 }}><SessionSwitcher /></div><ApproverInbox /></main>
      <Footer />
    </>
  );
}
