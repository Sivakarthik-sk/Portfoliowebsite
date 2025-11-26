import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, Eye } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image?: string;
  github?: string;
  demo?: string;
  category: string;
}

interface ProjectCardProps {
  project: Project;
  onView: (project: Project) => void;
}

export default function ProjectCard({ project, onView }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: '1000px' }}
    >
      <Card className="overflow-hidden glass-morphism hover-elevate transition-all duration-500 h-full flex flex-col group">
        <div className="aspect-video relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30"
            animate={{
              backgroundPosition: isHovered ? ['0% 0%', '100% 100%'] : '0% 0%',
            }}
            transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
          />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="text-6xl font-mono font-bold opacity-20"
              animate={{ 
                rotateY: isHovered ? 10 : 0,
                scale: isHovered ? 1.1 : 1 
              }}
              transition={{ duration: 0.3 }}
            >
              {project.title.substring(0, 2)}
            </motion.div>
          </div>
          
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
            initial={{ opacity: 0 }}
          >
            <Button
              size="sm"
              onClick={() => onView(project)}
              className="gap-2"
            >
              <Eye className="h-4 w-4" />
              View Details
            </Button>
          </motion.div>

          <motion.div
            className="absolute top-4 right-4"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Badge 
              className={`text-xs ${
                project.category === 'AI/ML' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                  : project.category === 'Hackathon'
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                  : project.category === 'Full-Stack'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500'
              } text-white border-0`}
            >
              {project.category}
            </Badge>
          </motion.div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <motion.h3 
            className="text-xl font-semibold mb-2" 
            data-testid={`text-project-title-${project.id}`}
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {project.title}
          </motion.h3>
          <p className="text-muted-foreground mb-4 flex-1 text-sm">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Badge variant="outline" className="text-xs">
                  {tech}
                </Badge>
              </motion.div>
            ))}
            {project.tech.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.tech.length - 4}
              </Badge>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => onView(project)}
              className="flex-1"
              data-testid={`button-view-details-${project.id}`}
            >
              View Details
            </Button>
            {project.github && (
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  data-testid={`link-github-${project.id}`}
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            )}
            {project.demo && (
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  data-testid={`link-demo-${project.id}`}
                >
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
