import SitemapClient from './SitemapClient';

export const metadata = {
  title: 'Sitemap',
  description:
    'Browse all pages on the CarCrush24 website, including vehicle scrapping services, instant quote tool, knowledge hub guides, legal policies, and contact info.',
  alternates: {
    canonical: '/sitemap',
  },
  openGraph: {
    title: 'Sitemap | CarCrush24',
    description:
      'Browse all pages on the CarCrush24 website, including vehicle scrapping services, instant quote tool, knowledge hub guides, legal policies, and contact info.',
    url: '/sitemap',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Sitemap | CarCrush24',
    description:
      'Browse all pages on the CarCrush24 website, including vehicle scrapping services, instant quote tool, knowledge hub guides, legal policies, and contact info.',
  },
};

export default function SitemapPage() {
  return <SitemapClient />;
}
