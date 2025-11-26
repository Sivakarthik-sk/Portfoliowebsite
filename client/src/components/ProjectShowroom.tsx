import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard, { Project } from './ProjectCard';
import ProjectModal from './ProjectModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

//todo: remove mock functionality
const projects: Project[] = [
  {
    id: 'earthquake-prediction',
    title: 'Earthquake Prediction System',
    description: 'Real-time earthquake monitoring and prediction using JavaFX and USGS API integration',
    tech: ['JavaFX', 'USGS API', 'ML', 'Data Viz'],
    category: 'AI/ML',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'blog-platform',
    title: 'Full-Stack Blog Platform',
    description: 'Complete blogging solution with authentication, CRUD operations, and user profiles',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Express'],
    category: 'Full-Stack',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'olabs-ai',
    title: 'OLabs AI Enhancements',
    description: 'AI-driven features for virtual laboratory simulations (GPT-OSS Hackathon)',
    tech: ['Python', 'GPT-4', 'FastAPI', 'React'],
    category: 'Hackathon',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'animated-form',
    title: 'Animated HTML Form',
    description: 'Interactive form with validation, sound effects, and advanced cursor animations',
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    category: 'Frontend',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'icsrf-social',
    title: 'ICSRF 2025 Social Impact',
    description: 'ML-powered solution addressing social challenges (ICSRF 2025 Hackathon)',
    tech: ['Python', 'TensorFlow', 'Flask', 'React'],
    category: 'Hackathon',
  },
  {
    id: 'buildathon-mvp',
    title: 'Buildathon MVP',
    description: 'Rapid prototyping and sprint-based development showcase',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    category: 'Hackathon',
  },
  {
    id: 'sentiment-analysis',
    title: 'NLP Sentiment Analysis',
    description: 'Real-time sentiment analysis tool for social media and customer feedback',
    tech: ['Python', 'NLTK', 'Transformers', 'Streamlit'],
    category: 'AI/ML',
    github: 'https://github.com/sivakarthik-sk',
  },
  {
    id: 'recommendation-engine',
    title: 'Recommendation System',
    description: 'Collaborative filtering and content-based recommendation engine',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'FastAPI'],
    category: 'AI/ML',
  },
];

const categories = ['All', 'AI/ML', 'Full-Stack', 'Hackathon', 'Frontend'];

export default function ProjectShowroom() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold glow-text mb-4">
            Project Showcase
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Innovative solutions across AI/ML, full-stack development, and hackathon victories
          </p>
        </motion.div>

        <Tabs defaultValue="All" className="mb-8" onValueChange={setActiveCategory}>
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5 mb-8">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                data-testid={`tab-${category.toLowerCase()}`}
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onView={setSelectedProject}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No projects found in this category
          </div>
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
