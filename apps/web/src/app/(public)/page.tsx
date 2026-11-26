import type { Metadata } from 'next';
import { getSession } from '@/lib/session';
import { HeroSection } from '@/features/landing/hero-section';
import { TechStackStrip } from '@/features/landing/tech-stack-strip';
import { FeaturesSection } from '@/features/landing/features-section';
import { HowItWorksSection } from '@/features/landing/how-it-works-section';
import { CapabilitiesStrip } from '@/features/landing/capabilities-strip';
import { CtaSection } from '@/features/landing/cta-section';

export const metadata: Metadata = {
  title: {
    absolute: 'DataScope — Enterprise Data Discovery & Intelligence',
  },
  description:
    'Discover, search, and analyze high-volume enterprise datasets with typed field metadata, multi-condition server-side filtering, and dataset-level access control.',
  openGraph: {
    title: 'DataScope — Enterprise Data Discovery & Intelligence',
    description:
      'Explore 100,000+ indexed enterprise records with server-side pagination, PostgreSQL full-text and trigram search, saved views, and role-based permissions.',
    type: 'website',
  },
};

export default async function PublicEntry() {
  const user = await getSession();

  return (
    <>
      <HeroSection user={user} />
      <TechStackStrip />
      <FeaturesSection />
      <HowItWorksSection />
      <CapabilitiesStrip />
      <CtaSection user={user} />
    </>
  );
}
