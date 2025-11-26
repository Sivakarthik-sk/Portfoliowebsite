import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/components/Navigation';
import HeroScene from '@/components/HeroScene';
import AboutTimeline from '@/components/AboutTimeline';
import SkillsGrid from '@/components/SkillsGrid';
import ProjectShowroom from '@/components/ProjectShowroom';
import TrophyShelf from '@/components/TrophyShelf';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <CustomCursor />
      <Navigation />
      <HeroScene />
      <AboutTimeline />
      <SkillsGrid />
      <ProjectShowroom />
      <TrophyShelf />
      <ContactSection />
      <Footer />
    </div>
  );
}
