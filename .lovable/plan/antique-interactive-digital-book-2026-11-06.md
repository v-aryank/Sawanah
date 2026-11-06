# Antique Interactive Digital Book

## Goal
Replace the starter screen with an explorable, responsive antique book mockup, following the uploaded brief. This is a frontend-only experience with realistic sample content and no backend.

## Build
- Create a structured 16-page sample book and reusable page renderers for varied editorial layouts: cover/frontispiece, contents, prose, image/gallery, project/specification, diagram, timeline, catalog, documents, notes, map, references, and colophon.
- Make the book the first-screen focus: dark archival surroundings, a centered two-page spread on larger screens, tactile paper styling, spine/page depth, and a single-page reading layout on mobile.
- Add functional open/close, previous/next and chapter navigation, clickable contents, direct page selection, progress/page labels, zoom/reset, draggable magnifier, fullscreen, and an optional sound toggle disabled by default. Use keyboard and touch navigation where practical.
- Define the visual system in `src/styles.css` with semantic antique-paper, walnut, ink, and gold tokens; use classic editorial typography and restrained paper/grain details.
- Give the home route app-specific metadata and preserve the existing TanStack Start structure. No authentication, persistence, external APIs, or new dependencies.

## Validation
- Check the live preview in desktop and mobile sizes.
- Exercise book opening, page navigation, contents navigation, zoom, and magnifier.
- Review browser console and current build diagnostics; resolve issues caused by the work.
