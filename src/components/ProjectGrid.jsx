// Renders the grid of cards, or an empty state message.
// Props:
//   projects – the filtered array of project objects
//   onDelete – passed straight down to each ProjectCard

import ProjectCard from "./ProjectCard";

function ProjectGrid({ projects, onDelete, onEdit, isAdmin }) {
  if (projects.length === 0) {
    return (
      <div className="project-grid">
        <div className="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h3>No projects found</h3>
          <p>Try adjusting your search or filter{isAdmin && ", or add a new project"}!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard 
          key={project.id} 
          project={project} 
          onDelete={onDelete}
          onEdit={onEdit}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
}

export default ProjectGrid;