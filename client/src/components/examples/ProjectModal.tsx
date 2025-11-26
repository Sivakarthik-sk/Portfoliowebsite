import { useState } from 'react';
import ProjectModal from '../ProjectModal';
import { Project } from '../ProjectCard';
import { Button } from '../ui/button';

const sampleProject: Project = {
  id: 'earthquake-prediction',
  title: 'Earthquake Prediction System',
  description: 'Real-time earthquake monitoring and prediction using JavaFX and USGS API integration',
  tech: ['JavaFX', 'USGS API', 'Machine Learning', 'Data Visualization', 'Java'],
  category: 'AI/ML',
  github: 'https://github.com/sivakarthik-sk',
};

export default function ProjectModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Button onClick={() => setIsOpen(true)}>Open Project Modal</Button>
      <ProjectModal
        project={sampleProject}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
