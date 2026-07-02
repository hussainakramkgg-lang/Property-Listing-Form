# Property Listing Studio — PRD

## Original Problem Statement
Convert a Tailwind/vanilla-JS property listing form + PDF template into a Vue.js 2 + Vuetify 2 (CDN) app with a modern & professional UI. Flow: (1) fill all property details and review them, (2) provide an Edit button and a Download PDF button that produces a better-formatted, beautifully styled PDF.

## User Choices (2026-02-07)
- Single standalone HTML file (Vue 2 + Vuetify 2 CDN)
- PDF via html2pdf.js CDN (jsPDF-backed)
- Frontend-only, no database
- English UI
- Modern blue / professional theme

## Architecture
- `/app/frontend/public/property.html` — Standalone Vue 2 + Vuetify 2 SPA (Manrope + Fraunces fonts, MDI icons). Uses html2pdf.js for A4 PDF generation.
- `/app/frontend/src/App.js` — React shell that simply redirects `/` → `/property.html`.
- No backend routes touched. FastAPI + MongoDB remain untouched.

## Personas
- Real estate agents / brokerages that need quick, client-ready listing brochures without a design tool.

## Core Requirements (static)
- Company branding (logo + name + tagline)
- Agent photo (circular avatar for PDF footer)
- Property details: title, type, location, price, area, status, ownership, landmarks
- Description (multi-line)
- Up to 10 property images with removable thumbnails
- Contact block: name, position, phone, email, website
- Two-step flow: Form → Review with live PDF preview
- Edit button (returns to form preserving data) and Download PDF button
- Validation: Property Title required before proceeding to review

## Implemented (2026-02-07)
- Full Vue 2 + Vuetify 2 SPA with hero band, section cards, upload zones (logo, agent, gallery), reset button, snackbar feedback
- Live A4 PDF preview at #pdfDocument with:
  - Header (logo + company + tagline + reference code + top stripe)
  - Title + location + gradient asking-price box
  - Dynamic image gallery layout (1–5 images, "+N" overlay for the rest)
  - Facts grid (type/area/status/ownership)
  - Description block with landmarks callout
  - Agent footer card
- html2pdf.js PDF export with jsPDF a4 portrait, scale 2, loading overlay
- All data-testid attributes present on inputs, chips, buttons, and the PDF root
- 100% functional test pass (21/21 assertions via testing_agent_v3, iteration 1)

## Backlog / Next
- P1: Multi-page PDF support if description/gallery overflow one A4
- P1: Save/load listings via LocalStorage (fast re-use)
- P2: Theme variants (dark, terracotta, forest) for brand match
- P2: QR code linking to a live listing URL on the PDF
- P2: Optional MongoDB backend for saving listings across devices
