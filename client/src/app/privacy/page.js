import PrivacyClient from './PrivacyClient';

export const metadata = {
  title: 'Privacy Policy',
  description:
    'Read how CarCrush24 collects, verifies, uses and protects your personal data and vehicle RC documents during RVSF scrapping and RTO deregistration.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | CarCrush24',
    description:
      'Read how CarCrush24 collects, verifies, uses and protects your personal data and vehicle RC documents during RVSF scrapping and RTO deregistration.',
    url: '/privacy',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | CarCrush24',
    description:
      'Read how CarCrush24 collects, verifies, uses and protects your personal data and vehicle RC documents during RVSF scrapping and RTO deregistration.',
  },
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
