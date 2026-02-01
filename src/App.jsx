// Owns all state. Passes data and callbacks down to children.
// State:
//   projects       – the full list of projects
//   searchQuery    – text typed into the search box
//   activeCategory – which category pill is selected
//   showModal      – whether the Add Project modal is open
//   deleteConfirm  – null (no dialog) or the project id to confirm deleting

import { useState } from "react";
import "./App.css";
import { INITIAL_PROJECTS, ALL_CATEGORIES } from "./data/initialProjects";
import Header from "./components/Header";
import SearchInput from "./components/SearchInput";
import CategoryFilter from "./components/CategoryFilter";
import ProjectGrid from "./components/ProjectGrid";
import AddProjectModal from "./components/AddProjectModal";
import EditProjectModal from "./components/EditProjectModal";
import ConfirmDialog from "./components/ConfirmDialog";

function App() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  
  // Admin mode — set to true to enable edit/delete controls
  // Set to false for clean client-facing view
  const [isAdmin, setIsAdmin] = useState(false);

  // Filtered projects based on search + category
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      query === "" ||
      project.title.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query)) ||
      project.organization.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  // Event Handlers
  const handleSearchChange = (e) => setSearchQuery(e.target.value);
  const handleCategorySelect = (cat) => setActiveCategory(cat);
  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };
  const handleEditClick = (project) => setEditingProject(project);
  const handleCloseEditModal = () => setEditingProject(null);
  const handleUpdateProject = (updatedProject) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  };
  const handleDeleteClick = (id) => setDeleteConfirm(id);
  const handleDeleteConfirmed = () => {
    setProjects((prev) => prev.filter((p) => p.id !== deleteConfirm));
    setDeleteConfirm(null);
  };
  const handleDeleteCancelled = () => setDeleteConfirm(null);

  return (
    <>
      <Header />

      <main className="main">
        {/* Search + Add Project button (only visible in admin mode) */}
        <div className="controls">
          <SearchInput value={searchQuery} onChange={handleSearchChange} />
          {isAdmin && (
            <button className="btn-add" onClick={handleOpenModal}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Project
            </button>
          )}
        </div>

        {/* Category filter pills */}
        <CategoryFilter
          categories={ALL_CATEGORIES}
          activeCategory={activeCategory}
          onSelect={handleCategorySelect}
        />

        {/* Result count */}
        <p className="result-count">
          Showing <span>{filteredProjects.length}</span> of{" "}
          <span>{projects.length}</span> signals
        </p>

        {/* Project cards grid */}
        <ProjectGrid 
          projects={filteredProjects} 
          onDelete={handleDeleteClick}
          onEdit={handleEditClick}
          isAdmin={isAdmin}
        />
      </main>

      <footer className="footer">
        <p className="footer-brand">pHealth Signals</p>
        <p className="footer-curator">
          Curated and maintained by <strong>Lydia Khasoa</strong>
        </p>
        <p className="footer-meta">
          {projects.length} signals mapped · Last updated February 2025
        </p>
      </footer>

      {/* Add Project modal */}
      {showModal && (
        <AddProjectModal onClose={handleCloseModal} onAdd={handleAddProject} />
      )}

      {/* Edit Project modal */}
      {editingProject && (
        <EditProjectModal
          project={editingProject}
          onClose={handleCloseEditModal}
          onUpdate={handleUpdateProject}
        />
      )}

      {/* Delete confirmation dialog */}
      {deleteConfirm !== null && (
        <ConfirmDialog
          message="This action cannot be undone. Are you sure you want to remove this signal?"
          onConfirm={handleDeleteConfirmed}
          onCancel={handleDeleteCancelled}
        />
      )}
    </>
  );
}

export default App;