import type { Metadata } from 'next';
import { VoiceStudio } from '@/components/VoiceStudio';

export const metadata: Metadata = {
  title: 'Voice studio',
  description: 'Interface-only voice visualizer and scripted session simulator. Live media is not connected.',
};

export default function VoicePage() {
  return <VoiceStudio />;
}
