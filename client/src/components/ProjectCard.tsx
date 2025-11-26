import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github } from 'lucide-react';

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
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Card className="overflow-hidden glass-morphism hover-elevate transition-all duration-300 h-full flex flex-col">
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-mono font-bold opacity-20">
              {project.title.substring(0, 2)}
            </div>
          </div>
          <Badge className="absolute top-4 right-4" variant="secondary">
            {project.category}
          </Badge>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-semibold mb-2" data-testid={`text-project-title-${project.id}`}>
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-4 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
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
            )}
            {project.demo && (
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
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
