import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import ProjectCard, { Project } from './ProjectCard';
import ProjectModal from './ProjectModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

//todo: remove mock functionality
const projects: Project[] = [
  {
    id: 'earthquake-prediction',
    title: 'Earthquake Prediction System',
    description: 'Real-time earthquake monitoring and prediction using JavaFX and USGS API integration with ML algorithms',
    tech: ['JavaFX', 'USGS API', 'Machine Learning', 'Data Visualization'],
    category: 'AI/ML',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'blog-platform',
    title: 'Full-Stack Blog Platform',
    description: 'Complete blogging solution with authentication, CRUD operations, user profiles, and publishing workflow',
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'Express.js'],
    category: 'Full-Stack',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'olabs-hackathon',
    title: 'OLabs AI Virtual Labs',
    description: 'AI-driven features for virtual laboratory simulations - Selected for OLabs Hackathon Finals',
    tech: ['Python', 'AI/ML', 'FastAPI', 'React.js'],
    category: 'Hackathon',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'animated-form',
    title: 'Animated HTML Form',
    description: 'Interactive form with validation, sound effects, light/dark mode, and advanced cursor animations',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    category: 'Frontend',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'hotel-management',
    title: 'Hotel Management System',
    description: 'Python-based hotel management system with booking, billing, and customer management features',
    tech: ['Python', 'Database', 'OOP', 'CLI'],
    category: 'Full-Stack',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'sentiment-analysis',
    title: 'NLP Sentiment Analysis',
    description: 'Real-time sentiment analysis tool for social media and customer feedback using NLP techniques',
    tech: ['Python', 'NLTK', 'Transformers', 'Streamlit'],
    category: 'AI/ML',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'buildathon-project',
    title: 'Build-a-thon 2025 Project',
    description: 'AI/ML-powered solution developed during the national Build-a-thon 2025 hackathon',
    tech: ['AI/ML', 'Python', 'React.js', 'Problem Solving'],
    category: 'Hackathon',
  },
  {
    id: 'image-classification',
    title: 'Image Classification Demo',
    description: 'Deep learning model for image classification using CNNs and transfer learning',
    tech: ['Python', 'TensorFlow', 'CNN', 'Keras'],
    category: 'AI/ML',
  },
];

const categories = ['All', 'AI/ML', 'Full-Stack', 'Hackathon', 'Frontend'];

export default function ProjectShowroom() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden" ref={containerRef}>
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Project Showcase
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Innovative solutions across AI/ML, full-stack development, and hackathon projects
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="All" className="mb-8" onValueChange={setActiveCategory}>
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent">
              {categories.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <TabsTrigger
                    value={category}
                    data-testid={`tab-${category.toLowerCase()}`}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-full"
                  >
                    {category}
                  </TabsTrigger>
                </motion.div>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  layout
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -50 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.1,
                          type: 'spring',
                          stiffness: 100
                        }}
                      >
                        <ProjectCard
                          project={project}
                          onView={setSelectedProject}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div 
            className="text-center py-12 text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No projects found in this category
          </motion.div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
