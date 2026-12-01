import ContactClient from './ContactClient';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact CarCrush24 for vehicle scrapping in Delhi and Roorkee. Call 9068665363 / +91 9258204723 or email info@carcrush24.com.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | CarCrush24',
    description:
      'Contact CarCrush24 for vehicle scrapping in Delhi and Roorkee. Call 9068665363 / +91 9258204723 or email info@carcrush24.com.',
    url: '/contact',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact Us | CarCrush24',
    description:
      'Contact CarCrush24 for vehicle scrapping in Delhi and Roorkee. Call 9068665363 / +91 9258204723 or email info@carcrush24.com.',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
