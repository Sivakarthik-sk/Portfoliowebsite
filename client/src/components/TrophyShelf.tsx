import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, Award, Medal, Star, Target, Sparkles } from 'lucide-react';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from './ui/hover-card';

const achievements = [
  {
    title: 'Build-a-thon 2025',
    event: 'The Buildathon Foundation',
    description: 'Participated in national-level hackathon demonstrating AI/ML and problem-solving skills',
    date: 'Oct 2025',
    type: 'Participation',
    icon: Trophy,
    color: 'from-yellow-500 to-orange-500',
    credentialId: '986f8519-51c1-480a-8a65-311c8553826e',
    skills: ['Problem Solving', 'AI', 'Machine Learning'],
  },
  {
    title: 'OLabs Hackathon',
    event: 'Amrita Vishwa Vidyapeetham',
    description: 'Selected for final round - developed innovative web solutions for virtual laboratories',
    date: 'Apr 2024',
    type: 'Finalist',
    icon: Star,
    color: 'from-cyan-500 to-blue-500',
    skills: ['Web Development', 'Problem Solving', 'Back-End Development'],
  },
  {
    title: 'Research Opportunities Workshop',
    event: 'Amrita Vishwa Vidyapeetham, Amritapuri',
    description: 'Engaged in workshop on Research Opportunities in Computer Science',
    date: 'Oct 2024',
    type: 'Certificate',
    icon: Award,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Full Stack Development',
    event: 'InternsVeda',
    description: 'Completed comprehensive internship in full-stack web development',
    date: 'Jan 2024',
    type: 'Certification',
    icon: Medal,
    color: 'from-green-500 to-emerald-500',
    credentialId: 'iVEDA1500',
    skills: ['Full-Stack', 'React.js', 'Node.js', 'AI'],
  },
  {
    title: 'Freedom With AI',
    event: 'Freedom With AI Masterclass',
    description: 'Certificate of Achievement in AI fundamentals and applications',
    date: 'Sep 2024',
    type: 'Certificate',
    icon: Sparkles,
    color: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'INTSO Mathematics',
    event: 'International Talent Search Olympiad',
    description: 'Bronze medal in International Mathematics Olympiad',
    date: '2024',
    type: 'Bronze Medal',
    icon: Medal,
    color: 'from-amber-600 to-yellow-600',
  },
];

export default function TrophyShelf() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);

  return (
    <section id="achievements" className="py-24 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Achievements & Certifications
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hackathons, certifications, and academic excellence
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: '1000px' }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100 
              }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              <HoverCard>
                <HoverCardTrigger asChild>
                  <Card className="p-6 glass-morphism hover-elevate transition-all duration-500 cursor-pointer h-full relative overflow-hidden group">
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${achievement.color} opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity`} />
                    
                    <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                      <motion.div 
                        className={`p-4 rounded-full bg-gradient-to-r ${achievement.color}`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <achievement.icon className="h-8 w-8 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1" data-testid={`text-achievement-${index}`}>
                          {achievement.title}
                        </h3>
                        <div className="flex gap-2 justify-center flex-wrap">
                          <Badge variant="secondary" className="text-xs">
                            {achievement.date}
                          </Badge>
                          <Badge 
                            className={`text-xs bg-gradient-to-r ${achievement.color} text-white border-0`}
                          >
                            {achievement.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                </HoverCardTrigger>
                <HoverCardContent className="w-80 glass-morphism">
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold">{achievement.event}</h4>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                    {achievement.skills && (
                      <div className="flex flex-wrap gap-1">
                        {achievement.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {achievement.credentialId && (
                      <p className="text-xs text-muted-foreground">
                        Credential ID: {achievement.credentialId}
                      </p>
                    )}
                  </div>
                </HoverCardContent>
              </HoverCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
