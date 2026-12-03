import type { Metadata } from 'next';
import { PrivacyContent } from '@/features/privacy/privacy-content';

export const metadata: Metadata = {
  title: 'Політика конфіденційності — Paymock',
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
