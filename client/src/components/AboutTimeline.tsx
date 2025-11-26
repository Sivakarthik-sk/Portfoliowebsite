import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Calendar, MapPin, GraduationCap, Code, Briefcase, Trophy, Users } from 'lucide-react';

const milestones = [
  {
    year: '2025',
    title: 'Build-a-thon 2025',
    description: 'Participated in national hackathon, showcasing AI/ML and problem-solving skills',
    icon: Trophy,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    year: '2024',
    title: 'LiveInLabs & Smart Labs Lead',
    description: 'Leading teams in sustainable development and laboratory automation initiatives',
    icon: Users,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    year: '2024',
    title: 'B.Tech at Amrita Vishwa Vidyapeetham',
    description: 'Started Computer Science and Engineering degree with 9.1 CGPA',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    year: '2024',
    title: 'OLabs Hackathon Finalist',
    description: 'Selected for final round developing AI-driven virtual lab solutions',
    icon: Code,
    color: 'from-purple-500 to-pink-500',
  },
  {
    year: '2024',
    title: 'Full Stack Development Internship',
    description: 'InternsVeda - Built responsive web apps with React and Node.js',
    icon: Briefcase,
    color: 'from-orange-500 to-red-500',
  },
  {
    year: '2024',
    title: 'DevTown Campus Ambassador',
    description: 'Promoted tech education and organized developer community events',
    icon: Users,
    color: 'from-indigo-500 to-violet-500',
  },
  {
    year: '2024',
    title: 'Higher Secondary Completed',
    description: 'Sri Chaitanya - A+ grade with INTSO Mathematics Bronze',
    icon: GraduationCap,
    color: 'from-green-500 to-emerald-500',
  },
];

export default function AboutTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A timeline of growth, learning, and achievements
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-accent to-primary"
              style={{ 
                scaleY: lineScaleY,
                transformOrigin: 'top',
                height: '100%'
              }}
            />
          </div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 80
                }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="p-6 glass-morphism hover-elevate transition-all duration-500">
                      <div className={`flex items-start gap-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <motion.div 
                          className={`p-3 rounded-lg bg-gradient-to-br ${milestone.color}`}
                          whileHover={{ rotate: 10, scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <milestone.icon className="h-6 w-6 text-white" />
                        </motion.div>
                        <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium text-primary">{milestone.year}</span>
                          </div>
                          <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                          <p className="text-muted-foreground">{milestone.description}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </div>

                <motion.div 
                  className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent neon-border z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1 + 0.3,
                    type: 'spring',
                    stiffness: 200
                  }}
                >
                  <div className="w-4 h-4 rounded-full bg-background" />
                </motion.div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
