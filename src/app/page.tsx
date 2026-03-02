import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServicesStats from '@/components/ServicesStats';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import WhyMe from '@/components/WhyMe';
import VideoShowcase from '@/components/VideoShowcase';
import CaseStudies from '@/components/CaseStudies';
import FAQ from '@/components/FAQ';
import AboutMe from '@/components/AboutMe';
import SpecialOffer from '@/components/SpecialOffer';
import Contact from '@/components/Contact';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 overflow-hidden font-sans">
      <Navbar />
      <Hero />
      <ServicesStats />
      <Process />
      <Testimonials />
      <WhyMe />
      <VideoShowcase />
      <CaseStudies />
      <FAQ />
      <AboutMe />
      <SpecialOffer />
      <Contact />
      <FloatingWhatsApp />

      {/* Simple Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center border-t border-slate-800">
        <p>© {new Date().getFullYear()} - جميع الحقوق محفوظة لخبراء الإعلانات.</p>
      </footer>
    </main>
  );
}
