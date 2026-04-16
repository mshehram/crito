
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Pricing from '@/components/Pricing';
import Integrations from '@/components/Integrations';
import Testimonials from '@/components/Testimonials';
import Features from '@/components/Features';
import NewsSection from '@/components/latestnews'

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-purple-100">
      <Navbar />
      <Hero/>
      <Integrations/>
      <Pricing/>    
      <Features/>
      <NewsSection/>
      <Testimonials/>
      <Footer/>
      </main>
  );
}