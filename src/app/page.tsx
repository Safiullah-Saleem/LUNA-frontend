import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/landing/Hero';
import Flow from '@/components/landing/Flow';
import Features from '@/components/landing/Features';
import AIExperience from '@/components/landing/AIExperience';
import MirrorMode from '@/components/landing/MirrorMode';
import DashboardPreview from '@/components/landing/DashboardPreview';
import Storytelling from '@/components/landing/Storytelling';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-luna-navy selection:bg-luna-purple selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Flow />
      <Features />
      <AIExperience />
      <MirrorMode />
      <DashboardPreview />
      <Storytelling />
      <Footer />
    </main>
  );
}
