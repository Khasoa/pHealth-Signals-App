import { useState, useEffect, useRef } from "react";

function EditProjectModal({ project, onClose, onUpdate }) {
  // Form field state - initialize with existing project data
  const [title, setTitle] = useState(project.title);
  const [category, setCategory] = useState(project.category);
  const [description, setDescription] = useState(project.description);
  const [organization, setOrganization] = useState(project.organization);
  const [year, setYear] = useState(project.year);
  const [tagsInput, setTagsInput] = useState(project.tags.join(", "));

  // Image state
  const [imageMode, setImageMode] = useState(
    project.image && project.image.startsWith("data:") ? "file" : "url"
  );
  const [imageUrl, setImageUrl] = useState(
    project.image && !project.image.startsWith("data:") ? project.image : ""
  );
  const [imagePreview, setImagePreview] = useState(project.image || "");

  const fileInputRef = useRef(null);

  // Called when the user picks a file from their device
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Sync the URL input with the preview whenever the user types a URL
  useEffect(() => {
    if (imageMode === "url") {
      setImagePreview(imageUrl);
    }
  }, [imageUrl, imageMode]);

  // When switching modes, clear the preview
  const switchMode = (mode) => {
    setImageMode(mode);
    setImagePreview("");
    setImageUrl("");
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !category || !description.trim() || !organization.trim()) {
      alert("Please fill in all required fields (marked with *).");
      return;
    }

    // Parse comma-separated tags
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const updatedProject = {
      ...project, // keep the original id and any other fields
      title: title.trim(),
      category,
      description: description.trim(),
      organization: organization.trim(),
      year,
      tags: tags.length > 0 ? tags : ["General"],
      image: imagePreview || "",
    };

    onUpdate(updatedProject);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>Edit Project</h2>
        <p>Update the details below.</p>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group">
            <label>Project Title *</label>
            <input
              type="text"
              placeholder="e.g. Foodborne Illness Investigation"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Category + Year */}
          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">— Select —</option>
                <option value="Food Safety">Food Safety</option>
                <option value="Public Health">Public Health</option>
                <option value="Research">Research</option>
                <option value="Environmental Health">Environmental Health</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Year</label>
              <select value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
              </select>
            </div>
          </div>

          {/* Organization */}
          <div className="form-group">
            <label>Organization *</label>
            <input
              type="text"
              placeholder="e.g. Kenya Ministry of Health"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description *</label>
            <textarea
              placeholder="Describe the project scope, methodology, and outcomes…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label>Tags (comma-separated, optional)</label>
            <input
              type="text"
              placeholder="e.g. Epidemiology, Data Analysis, Policy"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
          </div>

          {/* ── IMAGE SECTION ── */}
          <div className="form-group">
            <label>Project Image (optional)</label>

            {/* Toggle between URL and File upload */}
            <div className="image-toggle">
              <button
                type="button"
                className={imageMode === "url" ? "active" : ""}
                onClick={() => switchMode("url")}
              >
                Paste URL
              </button>
              <button
                type="button"
                className={imageMode === "file" ? "active" : ""}
                onClick={() => switchMode("file")}
              >
                Upload File
              </button>
            </div>

            {/* URL input — shown when mode is "url" */}
            {imageMode === "url" && (
              <input
                type="text"
                placeholder="https://example.com/image.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            )}

            {/* File upload zone — shown when mode is "file" */}
            {imageMode === "file" && (
              <div
                className="upload-zone"
                onClick={() => fileInputRef.current.click()}
              >
                <p>
                  <strong>Click here</strong> to choose an image
                </p>
                <p style={{ marginTop: 4, fontSize: "0.75rem" }}>
                  Supports .jpg, .png, .gif
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif"
                  onChange={handleFileChange}
                />
              </div>
            )}

            {/* Preview — shown whenever we have an image to display */}
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
          </div>

          <button type="submit" className="btn-submit">
            Update Project
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProjectModal;