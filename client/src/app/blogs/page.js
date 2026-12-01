import BlogsClient from './BlogsClient';

export const metadata = {
  title: 'Vehicle Scrapping Guides & Blog',
  description:
    "Guides on India's vehicle scrappage policy, RC cancellation on Parivahan, scrap value and how RVSFs work, from the CarCrush24 team.",
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: 'Vehicle Scrapping Guides & Blog | CarCrush24',
    description:
      "Guides on India's vehicle scrappage policy, RC cancellation on Parivahan, scrap value and how RVSFs work, from the CarCrush24 team.",
    url: '/blogs',
    siteName: 'CarCrush24',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Vehicle Scrapping Guides & Blog | CarCrush24',
    description:
      "Guides on India's vehicle scrappage policy, RC cancellation on Parivahan, scrap value and how RVSFs work, from the CarCrush24 team.",
  },
};

export default function BlogsPage() {
  return <BlogsClient />;
}
