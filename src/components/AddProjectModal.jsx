// The form modal for creating a new project.
// Supports two image modes: URL  – user pastes any image link and File – user uploads a .jpg/.png/.gif from their device (converted to a base64 data URL so it displays locally)
// Props: onClose – closes the modal and onAdd   – receives the completed project object

import { useState, useEffect, useRef } from "react";

function AddProjectModal({ onClose, onAdd }) {
  // Form field state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [organization, setOrganization] = useState("");
  const [year, setYear] = useState("2024");
  const [tagsInput, setTagsInput] = useState("");

  // Image state
  // imageMode is either "url" or "file"
  const [imageMode, setImageMode] = useState("url");
  // imageUrl holds the pasted URL (when mode is "url")
  const [imageUrl, setImageUrl] = useState("");
  // imagePreview holds either the pasted URL or a base64 string from an uploaded file
  const [imagePreview, setImagePreview] = useState("");

  // A ref to the hidden file input so we can trigger it programmatically
  const fileInputRef = useRef(null);

  // Called when the user picks a file from their device
  const handleFileChange = (e) => {
    const file = e.target.files[0]; // only take the first file
    if (!file) return;

    // FileReader converts the image file into a base64 string
    // that can be used as an <img src> without uploading to a server
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result); // e.g. "data:image/png;base64,iVBOR..."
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

    const newProject = {
      id: Date.now(),
      title: title.trim(),
      category,
      description: description.trim(),
      organization: organization.trim(),
      year,
      tags: tags.length > 0 ? tags : ["General"],
      // imagePreview is either a URL string, a base64 data URL, or empty string
      image: imagePreview || "",
    };

    onAdd(newProject);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>Add New Project</h2>
        <p>Fill in the details below. Image is optional.</p>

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
                {/* The actual file input is hidden; the zone above triggers it */}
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
            + Add Project
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProjectModal;