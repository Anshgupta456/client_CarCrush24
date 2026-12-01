import HowItWorksClient from './HowItWorksClient';

export const metadata = {
  title: 'How Vehicle Scrapping Works',
  description:
    "See CarCrush24's 5-step vehicle scrapping process: instant quote, free doorstep towing, on-spot bank payment, and official CoD & CVS issuance.",
  alternates: {
    canonical: '/how-it-works',
  },
  openGraph: {
    title: 'How Vehicle Scrapping Works | CarCrush24',
    description:
      "See CarCrush24's 5-step vehicle scrapping process: instant quote, free doorstep towing, on-spot bank payment, and official CoD & CVS issuance.",
    url: '/how-it-works',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'How Vehicle Scrapping Works | CarCrush24',
    description:
      "See CarCrush24's 5-step vehicle scrapping process: instant quote, free doorstep towing, on-spot bank payment, and official CoD & CVS issuance.",
  },
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
