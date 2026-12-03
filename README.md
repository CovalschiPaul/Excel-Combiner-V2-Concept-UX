# Excel Combiner V2 — UX Concept

A UX case study reimagining the interface for **Excel Combiner**, a Python tool for batch-merging Excel workbooks.

The original GUI worked, but gave users little feedback before processing. This redesign focuses on making the workflow understandable before anything runs:

- **Pre-flight file review:** show selected workbooks and their readiness before combining.
- **Plain-language settings:** make the combine method, output name, and header handling explicit.
- **Actionable feedback:** replace vague completion messages with a clear preview and result summary.

## Preview

![Excel Combiner V2 interface preview](./assets/excel-combiner-preview.svg)

**[Open the interactive HTML prototype](./index.html)**

The prototype runs locally in your browser and demonstrates file selection, drag-and-drop, status feedback, and combine settings. It is a UX demonstration only: it does not read, merge, upload, or export workbook contents, and it is not connected to the production Python application.

## Project structure

- `index.html` — self-contained interactive prototype
- `assets/excel-combiner-preview.svg` — static interface preview for the README

## Run it

Download or clone this repository and open `index.html` in a modern browser. No build tools or dependencies are required.

## Scope

This repository presents the **interface concept**, not the underlying Excel-merging engine. The prototype uses sample filenames and simulated preview feedback so reviewers can explore the intended interaction without installing Python dependencies.
