## Health & Research Portfolio Platform
A professional React portfolio application for showcasing work in food safety, public health, environmental health, and research. Built with proper component architecture and full CRUD operations.

## What This Is
A digital platform for health professionals and researchers to go through recently curated critical public health issues. Designed for:

Food safety specialists
Public health workers
Environmental health officers
Health researchers
Epidemiologists


## Features
 Browse Projects — View all work in a responsive card grid
 Search — Real-time filtering by title, tags, organization, or description
 Filter by Category — Food Safety, Public Health, Research, Environmental Health
 Fully Responsive — Works on desktop, tablet, and mobile
- Admin Features:
 Add Projects — Modal form with image support (URL or file upload)
 Edit Projects — Click the edit icon on any card to modify existing work
 Delete Projects — Click the delete icon with confirmation dialog



## Sample Projects Included
The app comes with sample projects across public and environmental health

## Component Architecture
ComponentPurposeApp.jsxRoot component — manages all stateHeader.jsxHero bannerSearchInput.jsxSearch text inputCategoryFilter.jsxCategory filter pillsProjectGrid.jsxGrid of cards or empty stateProjectCard.jsxSingle project card with edit/delete buttonsAddProjectModal.jsxForm for adding new projectsEditProjectModal.jsxForm for editing existing projectsConfirmDialog.jsxDelete confirmation dialog
## Data Flow:

All state lives in App.jsx
Data flows down via props
Events flow up via callbacks
No prop drilling


## Categories Available

Food Safety — Outbreak investigations, HACCP, food handling
Public Health — Community health, disease surveillance, health systems
Research — Clinical trials, epidemiology, policy research
Environmental Health — Water quality, sanitation, WASH programs
Other — Any work that doesn't fit above

You can customize categories in src/data/initialProjects.js and both modal components.

## Known Limitations

No persistence — Data lives in React state only. Refreshing resets to sample projects. Add localStorage or a backend to persist data.
File uploads are temporary — Uploaded images convert to base64 and work until refresh. Real apps would upload to a server/cloud storage.
No image validation — Accepts any URL without checking if it's actually an image.


## Technologies

- React 18 — Hooks (useState, useEffect, useRef)
- Vite — Fast dev server
- Plain CSS — No frameworks, just custom properties
- FileReader API — For local image uploads

No external dependencies beyond React and Vite.