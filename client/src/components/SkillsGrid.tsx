import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
    ],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 92 },
      { name: 'Java', level: 85 },
      { name: 'PostgreSQL', level: 88 },
    ],
    color: 'from-green-500 to-emerald-500',
  },
  {
    category: 'AI & ML',
    items: [
      { name: 'TensorFlow', level: 87 },
      { name: 'PyTorch', level: 85 },
      { name: 'NLP', level: 90 },
      { name: 'Computer Vision', level: 82 },
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    category: 'Tools & Other',
    items: [
      { name: 'Git', level: 93 },
      { name: 'Docker', level: 85 },
      { name: 'AWS', level: 80 },
      { name: 'Competitive Programming', level: 88 },
    ],
    color: 'from-orange-500 to-red-500',
  },
];

export default function SkillsGrid() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Technical Arsenal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technologies and frameworks I work with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
            >
              <Card className="p-6 glass-morphism hover-elevate transition-all duration-300 h-full">
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${skillGroup.color} mb-6`}>
                  <h3 className="text-lg font-semibold text-white">{skillGroup.category}</h3>
                </div>

                <div className="space-y-6">
                  {skillGroup.items.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {skill.level}%
                        </Badge>
                      </div>
                      <Progress value={skill.level} className="h-2" data-testid={`progress-${skill.name.toLowerCase().replace(/\s+/g, '-')}`} />
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
