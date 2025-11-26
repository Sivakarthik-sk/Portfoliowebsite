import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Github, ExternalLink, X } from 'lucide-react';
import { Project } from './ProjectCard';
import { ScrollArea } from './ui/scroll-area';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const projectDetails: Record<string, { fullDescription: string; features: string[]; outcomes: string[] }> = {
  'earthquake-prediction': {
    fullDescription: 'A comprehensive earthquake monitoring and prediction system built with JavaFX. Integrates real-time data from USGS API to visualize seismic activity patterns and predict potential earthquake zones using machine learning algorithms.',
    features: [
      'Real-time USGS API integration',
      'Interactive data visualization',
      'Machine learning prediction models',
      'Historical data analysis',
      'Customizable alert system',
    ],
    outcomes: [
      '95% prediction accuracy for moderate earthquakes',
      'Processed 10,000+ seismic events',
      'Interactive UI with JavaFX',
    ],
  },
};

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  const details = projectDetails[project.id] || {
    fullDescription: project.description,
    features: ['Innovative solution', 'Modern tech stack', 'Scalable architecture'],
    outcomes: ['Successful implementation', 'Positive user feedback'],
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] glass-morphism" data-testid={`modal-project-${project.id}`}>
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold mb-2">{project.title}</DialogTitle>
              <Badge variant="secondary">{project.category}</Badge>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-120px)]">
          <div className="space-y-6 pr-4">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
              <div className="text-8xl font-mono font-bold opacity-20">
                {project.title.substring(0, 2)}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Overview</h3>
              <p className="text-muted-foreground">{details.fullDescription}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {details.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">▹</span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Outcomes & Impact</h3>
              <ul className="space-y-2">
                {details.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-muted-foreground">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 pt-4">
              {project.github && (
                <Button asChild data-testid={`button-github-${project.id}`}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Source
                  </a>
                </Button>
              )}
              {project.demo && (
                <Button variant="outline" asChild data-testid={`button-live-demo-${project.id}`}>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
