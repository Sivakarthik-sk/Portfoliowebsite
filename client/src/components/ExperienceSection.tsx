import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Briefcase, MapPin, Calendar, Users } from 'lucide-react';

const experiences = [
  {
    title: 'LiveInLabs Team Lead',
    company: 'Amrita Vishwa Vidyapeetham',
    type: 'Leadership Role',
    period: 'Aug 2024 - Present',
    location: 'Nagercoil, Tamil Nadu',
    description: 'Leading a team in the LiveInLabs initiative, focusing on sustainable development and community engagement projects combining technology with social impact.',
    skills: ['Team Leadership', 'Project Management', 'Community Engagement'],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Smart Labs Team Lead',
    company: 'Amrita Vishwa Vidyapeetham',
    type: 'Leadership Role',
    period: 'Aug 2024 - Present',
    location: 'Nagercoil, Tamil Nadu',
    description: 'Leading the Smart Labs team to develop innovative technology solutions for laboratory automation and digital transformation initiatives.',
    skills: ['IoT', 'Automation', 'Technical Leadership'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Full Stack Web Developer',
    company: 'InternsVeda',
    type: 'Internship',
    period: 'Dec 2024 - Jan 2025',
    location: 'Remote',
    description: 'Designed and developed responsive web applications using React and Node.js. Integrated RESTful APIs and optimized backend logic, reducing processing time by 30% through improved UI/UX.',
    skills: ['React.js', 'Node.js', 'Full-Stack Development', 'REST APIs', 'HTML5', 'CSS'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Campus Ambassador',
    company: 'DevTown',
    type: 'Internship',
    period: 'Aug 2024 - Mar 2025',
    location: 'Bengaluru, Karnataka (Hybrid)',
    description: 'Promoted tech education and developer community initiatives. Organized workshops and events to help students learn modern development practices.',
    skills: ['Community Building', 'Event Management', 'Technical Advocacy'],
    color: 'from-orange-500 to-red-500',
  },
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="py-24 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional journey and leadership roles
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-accent to-primary"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1">
                  <Card className="p-6 glass-morphism hover-elevate transition-all duration-500 group">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${exp.color} group-hover:scale-110 transition-transform duration-300`}>
                        <Briefcase className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold" data-testid={`text-experience-${index}`}>
                          {exp.title}
                        </h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                        <Badge variant="outline" className="mt-1">{exp.type}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </div>

                <div className="hidden md:flex items-center justify-center w-16">
                  <motion.div
                    className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} ring-4 ring-background`}
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
