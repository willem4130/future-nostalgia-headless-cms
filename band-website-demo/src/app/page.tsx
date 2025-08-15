import Navigation from '@/components/layout/navigation';
import Hero from '@/components/ui/hero';
import Bio from '@/components/ui/bio';
import Gallery from '@/components/ui/gallery';
import TourDates from '@/components/ui/tour-dates';
import Footer from '@/components/ui/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <Hero />
      <Bio />
      <Gallery />
      <TourDates />
      <Footer />
    </div>
  );
}
