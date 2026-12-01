import ReachSection from '../../components/ReachSection';

export const metadata = {
  title: 'Test Pin | CarCrush24',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: '/test-pin',
  },
};

export default function TestPinPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <ReachSection />
    </div>
  );
}
