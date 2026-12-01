import QuoteClient from './QuoteClient';

export const metadata = {
  title: 'Get an Instant Vehicle Scrap Quote',
  description:
    'Get an instant scrap value quote for your car, bike or commercial vehicle. Book free doorstep towing and receive instant bank payout with CarCrush24.',
  alternates: {
    canonical: '/quote',
  },
  openGraph: {
    title: 'Get an Instant Vehicle Scrap Quote | CarCrush24',
    description:
      'Get an instant scrap value quote for your car, bike or commercial vehicle. Book free doorstep towing and receive instant bank payout with CarCrush24.',
    url: '/quote',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Get an Instant Vehicle Scrap Quote | CarCrush24',
    description:
      'Get an instant scrap value quote for your car, bike or commercial vehicle. Book free doorstep towing and receive instant bank payout with CarCrush24.',
  },
};

export default function QuotePage() {
  return <QuoteClient />;
}
