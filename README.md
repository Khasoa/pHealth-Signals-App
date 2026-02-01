## pH Signals — Public Health Research Index

A modern React application for curating and organizing critical public health research across food safety, disease surveillance, environmental health, nutrition, and related biological indicators.

This platform is designed to help users discover credible, high-impact research signals without having to sift through dozens of journals, databases, or organizational websites.

Compiled and maintained by Lydia K. Buchichi

## What This Platform Is

pH Signals is an independently curated public health research index.

It does not publish original research. Instead, it organizes and highlights peer-reviewed studies, institutional reports, and surveillance outputs produced by universities, public health agencies, and research organizations.

Each entry represents a research signal — evidence that informs population health understanding, policy, or systems decision-making.

## Who This Is For

This platform is intended for:

• Public health professionals
• Food safety and quality specialists
• Environmental health officers
• Epidemiologists and surveillance analysts
• Health researchers and students
• Policy and systems-level decision makers

## Core Features

- Curated Research Index:
Browse a collection of selected public health research items displayed in a responsive card layout.

- Search & Filtering:
Dynamically filter research by title, keywords, organization, or category.

- Category-Based Organization:
Research is organized across domains such as Food Safety, Public Health, Environmental Health, Nutrition, and Research & Surveillance.

- Responsive Design:
Optimized for desktop, tablet, and mobile viewing.

## Admin & Curation Features

- Add Research Entries:
Add new research items through a controlled form interface.

- Edit Existing Entries:
Update titles, descriptions, links, or metadata.

- Delete Entries:
Remove outdated or irrelevant research with confirmation.

Note: “Projects” in the codebase represent curated research items, reports, or surveillance outputs.

## Component Architecture
- Components
App.jsx	Root component: manages all global state
Header.jsx:	Site title and introduction
SearchInput.jsx:	Search functionality
CategoryFilter.jsx:	Category selection
ProjectGrid.jsx:	Grid layout or empty state
ProjectCard.jsx:	Individual research card
AddProjectModal.jsx:	Add research entry form
EditProjectModal.jsx:	Edit research entry form
ConfirmDialog.jsx:	Delete confirmation

## Data Flow & Design Philosophy

• All state is managed in App.jsx
• Data flows downward through props
• User actions propagate upward via callbacks
• Minimal prop drilling
• Designed to be backend-ready

## Categories Included

• Food Safety — outbreaks, contamination, HACCP, regulation
• Public Health — population health, systems, policy
• Environmental Health — water, sanitation, exposure pathways
• Research & Surveillance — epidemiology, monitoring, indicators
• Other — cross-cutting or interdisciplinary work

Categories can be customized in src/data/initialProjects.js.

## Known Limitations

• No persistent storage — data resets on refresh
• No backend or database (yet)
• Uploaded images are temporary (base64)
• No external API integration in the current version

These limitations are intentional for a front-end–focused implementation.

## Technologies Used

• React 18 (Hooks: useState, useEffect, useRef)
• Vite (development and build tooling)
• Plain CSS (no UI frameworks)
• FileReader API for image handling

No external dependencies beyond React and Vite.

## Future Enhancements

• Backend integration (database + API)
• Persistent storage (localStorage or server-side)
• Tag-based signal classification
• Bioinformatics and molecular signal categories
• Data visualization and trend summaries

## Disclaimer

All research content belongs to the original authors and publishing organizations.
This platform serves as a navigation and discovery layer, not a replacement for original sources.
