import React from 'react';
import { Container } from 'react-bootstrap';
import ProjectsLite from './ProjectsLite';
// Purged old project UIs: ProjectTable, ProjectCards, LazyProjectSection, etc.

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-dark">
      <Container>
        <h2 className="section-title text-center">Projects</h2>
        <ProjectsLite />
      </Container>
    </section>
  );
};

export default ProjectsSection;
