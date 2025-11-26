import { useState } from 'react';
import ProjectCard, { Project } from '../ProjectCard';

const sampleProject: Project = {
  id: 'earthquake-prediction',
  title: 'Earthquake Prediction System',
  description: 'Real-time earthquake monitoring and prediction using JavaFX and USGS API integration',
  tech: ['JavaFX', 'USGS API', 'Machine Learning', 'Data Visualization'],
  category: 'AI/ML',
  github: 'https://github.com/sivakarthik-sk',
};

export default function ProjectCardExample() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-sm mx-auto">
        <ProjectCard
          project={sampleProject}
          onView={(project) => {
            setSelectedProject(project);
            console.log('View project:', project);
          }}
        />
      </div>
      {selectedProject && (
        <div className="mt-4 text-center text-muted-foreground">
          Selected: {selectedProject.title}
        </div>
      )}
    </div>
  );
}
