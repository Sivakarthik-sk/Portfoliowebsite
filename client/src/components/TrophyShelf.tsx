import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, Award, Medal, Star } from 'lucide-react';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from './ui/hover-card';

const achievements = [
  {
    title: 'Buildathon Winner',
    event: 'National Buildathon 2024',
    description: 'First place for rapid MVP development and innovation',
    date: '2024',
    icon: Trophy,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'ICSRF 2025 Finalist',
    event: 'International Conference on Social Robotics and Future',
    description: 'ML-driven social impact solution presentation',
    date: '2025',
    icon: Award,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'GPT-OSS Hackathon',
    event: 'Open Source AI Hackathon',
    description: 'Agent-powered automation and robotics demonstration',
    date: '2024',
    icon: Medal,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'IEEE Conference',
    event: 'IEEE International Conference',
    description: 'Published research on AI & ML applications',
    date: '2024',
    icon: Star,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'University ML Competition',
    event: 'Inter-University Data Science Challenge',
    description: 'Top performer in machine learning competition',
    date: '2023',
    icon: Trophy,
    color: 'from-red-500 to-rose-500',
  },
  {
    title: 'Competitive Programming',
    event: 'Multiple Online Contests',
    description: 'Consistent high rankings in algorithmic challenges',
    date: '2023-2024',
    icon: Medal,
    color: 'from-indigo-500 to-violet-500',
  },
];

export default function TrophyShelf() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hackathons, competitions, and academic excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <HoverCard>
                <HoverCardTrigger asChild>
                  <Card className="p-6 glass-morphism hover-elevate transition-all duration-300 cursor-pointer h-full">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className={`p-4 rounded-full bg-gradient-to-r ${achievement.color}`}>
                        <achievement.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1" data-testid={`text-achievement-${index}`}>
                          {achievement.title}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {achievement.date}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                </HoverCardTrigger>
                <HoverCardContent className="w-80 glass-morphism">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold">{achievement.event}</h4>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                    <div className="flex items-center gap-2 pt-2">
                      <Badge variant="outline" className="text-xs">
                        {achievement.date}
                      </Badge>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
