import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const education = [
  {
    institution: 'Amrita Vishwa Vidyapeetham',
    degree: 'Bachelor of Technology - B.Tech',
    field: 'Computer Science and Engineering',
    period: 'Aug 2024 - Dec 2028',
    grade: '9.1 CGPA',
    location: 'Nagercoil, Tamil Nadu',
    description: 'Currently pursuing B.Tech in Computer Science and Engineering with strong foundation in data structures, algorithms, database management, and software engineering.',
    skills: ['Full-Stack Development', 'Node.js', 'Java', 'Problem Solving'],
    icon: GraduationCap,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    institution: 'Sri Chaitanya College of Education',
    degree: 'Class 12',
    field: 'Mathematics and Computer Science',
    period: 'Jul 2020 - Jul 2024',
    grade: 'A+',
    location: 'India',
    description: 'Completed higher secondary education with focus on Mathematics and Computer Science. Developed a hotel management project in Python.',
    skills: ['Python', 'Mathematics', 'Problem Solving'],
    achievements: ['JEE MAINS Exam', 'INTSO Mathematics Bronze'],
    icon: BookOpen,
    color: 'from-purple-500 to-pink-500',
  },
];

export default function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="education" className="py-24 relative overflow-hidden" ref={containerRef}>
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Education
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Academic foundation and continuous learning journey
          </p>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="p-8 glass-morphism hover-elevate transition-all duration-500 overflow-hidden relative">
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${edu.color}`} />
                
                <div className="flex flex-col md:flex-row gap-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${edu.color} self-start`}>
                    <edu.icon className="h-8 w-8 text-white" />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-bold" data-testid={`text-education-${index}`}>
                          {edu.institution}
                        </h3>
                        <p className="text-lg text-primary font-medium">{edu.degree}</p>
                        <p className="text-muted-foreground">{edu.field}</p>
                      </div>
                      <div className="flex flex-col items-start md:items-end gap-2">
                        <Badge variant="secondary" className="text-sm">{edu.period}</Badge>
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                          <Award className="h-3 w-3 mr-1" />
                          {edu.grade}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-muted-foreground">{edu.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {edu.skills.map((skill) => (
                        <Badge key={skill} variant="outline">{skill}</Badge>
                      ))}
                    </div>

                    {edu.achievements && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {edu.achievements.map((achievement) => (
                          <Badge key={achievement} className="bg-accent/20 text-accent-foreground">
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
