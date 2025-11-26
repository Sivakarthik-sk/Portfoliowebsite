import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Calendar, MapPin, GraduationCap, Code } from 'lucide-react';

const milestones = [
  {
    year: '2025',
    title: 'ICSRF 2025 Social Hackathon',
    description: 'Developed ML-driven social impact solution',
    icon: Code,
  },
  {
    year: '2024',
    title: 'IEEE Conference Submission',
    description: 'Published research on AI & Machine Learning applications',
    icon: GraduationCap,
  },
  {
    year: '2024',
    title: 'GPT-OSS Hackathon',
    description: 'Built agent-powered automation and robotics demos',
    icon: Code,
  },
  {
    year: '2023',
    title: 'Buildathon Winner',
    description: 'Rapid prototyping and MVP development',
    icon: MapPin,
  },
  {
    year: '2023',
    title: 'Full-Stack Development',
    description: 'Mastered modern web technologies and frameworks',
    icon: Code,
  },
  {
    year: '2022',
    title: 'AI/ML Specialization',
    description: 'Deep dive into machine learning and neural networks',
    icon: GraduationCap,
  },
];

export default function AboutTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={containerRef}>
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A timeline of achievements, innovations, and continuous learning
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary to-primary/0 hidden md:block" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <Card className="p-6 glass-morphism hover-elevate transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <milestone.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium text-primary">{milestone.year}</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary neon-border z-10">
                  <div className="w-4 h-4 rounded-full bg-background" />
                </div>

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
