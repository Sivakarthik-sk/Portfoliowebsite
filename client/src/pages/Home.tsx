import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/components/Navigation';
import HeroScene from '@/components/HeroScene';
import AboutTimeline from '@/components/AboutTimeline';
import EducationSection from '@/components/EducationSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsGrid from '@/components/SkillsGrid';
import ProjectShowroom from '@/components/ProjectShowroom';
import TrophyShelf from '@/components/TrophyShelf';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen relative">
      <CustomCursor />
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary z-50 origin-left"
        style={{ scaleX }}
      />
      
      <Navigation />
      <HeroScene />
      <AboutTimeline />
      <EducationSection />
      <ExperienceSection />
      <SkillsGrid />
      <ProjectShowroom />
      <TrophyShelf />
      <ContactSection />
      <Footer />
    </div>
  );
}
