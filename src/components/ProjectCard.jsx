// COMPONENT: ProjectCard
// Client-facing card with exact format:
// Title
// Category: [category] · [organization]
// Summary: [description]
// Source: [organization] · 🔗 View full study
// [Tags]

function ProjectCard({ project, onDelete, onEdit, isAdmin = false }) {
  return (
    <article className="card">
      {/* Admin controls - only visible when isAdmin is true */}
      {isAdmin && (
        <div className="card-actions">
          <button className="card-edit" onClick={() => onEdit(project)} title="Edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button className="card-delete" onClick={() => onDelete(project.id)} title="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2m5 0v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6m3 0v12m4-12v12" />
            </svg>
          </button>
        </div>
      )}

      {/* Image */}
      <div className="card-img-wrapper">
        {project.image ? (
          <img className="card-img" src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div className="card-img-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}
      </div>

      <div className="card-body">
        {/* Title - standalone */}
        <h3 className="card-title">{project.title}</h3>
        
        {/* Category: [category] · [organization] */}
        <p className="card-meta-line">
          Category: <span className="card-category">{project.category}</span>
          <span className="card-dot"> · </span>
          <span className="card-org">{project.organization}</span>
        </p>

        {/* Summary: [description] */}
        <p className="card-summary-text">
          <strong>Summary:</strong> {project.description}
        </p>

        {/* Source: [organization] · 🔗 View full study */}
        <p className="card-source-line">
          Source: <strong>{project.organization}</strong>
          {project.link && (
            <>
              <span className="card-dot"> · </span>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="card-link-inline"
              >
                🔗 View full study
              </a>
            </>
          )}
        </p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="card-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;