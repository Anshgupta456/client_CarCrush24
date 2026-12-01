import TermsClient from './TermsClient';

export const metadata = {
  title: 'Terms & Conditions',
  description:
    'Read the official terms and conditions governing vehicle ownership eligibility, scrap valuation, free doorstep towing, payment, and CoD & CVS at CarCrush24.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms & Conditions | CarCrush24',
    description:
      'Read the official terms and conditions governing vehicle ownership eligibility, scrap valuation, free doorstep towing, payment, and CoD & CVS at CarCrush24.',
    url: '/terms',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Terms & Conditions | CarCrush24',
    description:
      'Read the official terms and conditions governing vehicle ownership eligibility, scrap valuation, free doorstep towing, payment, and CoD & CVS at CarCrush24.',
  },
};

export default function TermsPage() {
  return <TermsClient />;
}
