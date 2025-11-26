import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowUp, Github, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl font-mono font-bold glow-text mb-2">SK</div>
            <p className="text-sm text-muted-foreground">
              Full-Stack Developer | AI & ML Specialist
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              © {new Date().getFullYear()} Sivakarthik B. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              asChild
              data-testid="footer-link-github"
            >
              <a href="https://github.com/sivakarthik-sk" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              data-testid="footer-link-email"
            >
              <a href="mailto:sivakarthikbtech@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="default"
              size="icon"
              onClick={scrollToTop}
              data-testid="button-scroll-top"
              className="neon-border"
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <motion.div
          className="mt-8 pt-6 border-t border-border/30"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#achievements" className="hover:text-primary transition-colors">Achievements</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
