import type { Metadata } from 'next';
import { CanvasStudio } from '@/components/CanvasStudio';

export const metadata: Metadata = {
  title: 'Visual canvas',
  description: 'Design, validate and run workflow graphs with bounded execution and explicit approvals.',
};

export default function CanvasPage() {
  return <CanvasStudio />;
}
