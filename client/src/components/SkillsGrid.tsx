import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Code2, Database, Brain, Wrench } from 'lucide-react';

const skills = [
  {
    category: 'Frontend',
    icon: Code2,
    items: [
      { name: 'React.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'HTML5/CSS3', level: 95 },
      { name: 'JavaScript', level: 93 },
      { name: 'Tailwind CSS', level: 90 },
    ],
    color: 'from-cyan-500 to-blue-500',
    gradient: 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10',
  },
  {
    category: 'Backend',
    icon: Database,
    items: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 88 },
      { name: 'Java', level: 85 },
      { name: 'Express.js', level: 87 },
      { name: 'PostgreSQL', level: 82 },
    ],
    color: 'from-green-500 to-emerald-500',
    gradient: 'bg-gradient-to-br from-green-500/10 to-emerald-500/10',
  },
  {
    category: 'AI & ML',
    icon: Brain,
    items: [
      { name: 'Machine Learning', level: 85 },
      { name: 'TensorFlow', level: 80 },
      { name: 'NLP', level: 82 },
      { name: 'Computer Vision', level: 78 },
      { name: 'Data Analysis', level: 85 },
    ],
    color: 'from-purple-500 to-pink-500',
    gradient: 'bg-gradient-to-br from-purple-500/10 to-pink-500/10',
  },
  {
    category: 'Tools & Other',
    icon: Wrench,
    items: [
      { name: 'Git', level: 90 },
      { name: 'Problem Solving', level: 92 },
      { name: 'Project Management', level: 85 },
      { name: 'Communication', level: 88 },
      { name: 'Photography', level: 80 },
    ],
    color: 'from-orange-500 to-red-500',
    gradient: 'bg-gradient-to-br from-orange-500/10 to-red-500/10',
  },
];

function SkillCard({ skillGroup, index }: { skillGroup: typeof skills[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateX: 45 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        type: 'spring',
        stiffness: 80
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={{ 
          rotateY: isHovered ? 5 : 0,
          scale: isHovered ? 1.02 : 1
        }}
        transition={{ duration: 0.3 }}
      >
        <Card className={`p-6 glass-morphism hover-elevate transition-all duration-500 h-full ${skillGroup.gradient}`}>
          <div className="flex items-center gap-3 mb-6">
            <motion.div 
              className={`p-3 rounded-lg bg-gradient-to-r ${skillGroup.color}`}
              animate={{ rotate: isHovered ? 360 : 0 }}
              transition={{ duration: 0.6 }}
            >
              <skillGroup.icon className="h-6 w-6 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold">{skillGroup.category}</h3>
          </div>

          <div className="space-y-5">
            {skillGroup.items.map((skill, skillIndex) => (
              <motion.div 
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{skill.name}</span>
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + skillIndex * 0.05 + 0.3 }}
                  >
                    <Badge variant="secondary" className="text-xs">
                      {skill.level}%
                    </Badge>
                  </motion.div>
                </div>
                <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${skillGroup.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 1.2, 
                      delay: index * 0.1 + skillIndex * 0.08,
                      ease: 'easeOut'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export default function SkillsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={containerRef}>
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{ y }}
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Technical Arsenal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and frameworks I work with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, index) => (
            <SkillCard key={skillGroup.category} skillGroup={skillGroup} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
