# AI Image Generation Website Blueprint

## Overview

This project aims to create a web application that allows users to input a script and generate AI-powered images for each paragraph. The application is built using modern web technologies (HTML, CSS, JavaScript) following the "Baseline" standards for maximum compatibility and performance.

## Current State

- Basic HTML structure with textarea and generate button.
- Initial styling with CSS variables.
- JavaScript logic to split text into paragraphs and generate placeholder images from `picsum.photos`.
- A simple `image-caption` Web Component.

## Enhancements Plan (v2)

### 1. Visual Design & Aesthetics
- **Color Palette:** Transition to `oklch()` color space for more vibrant and consistent colors.
- **Typography:** Use modern, expressive fonts (system fonts with fallback).
- **Texture & Depth:** Add a subtle noise texture to the background and multi-layered shadows to cards for a "lifted" look.
- **Interactivity:** Add hover effects, transitions, and a "glow" effect on interactive elements.

### 2. Modern CSS Features
- **Container Queries:** Ensure the `image-caption` component adapts to its container size.
- **Cascade Layers (@layer):** Organize styles into `base`, `layout`, and `components`.
- **:has() Selector:** Use for advanced styling based on child states (e.g., highlighting the container when images are loading).
- **Logical Properties:** Use `margin-inline`, `padding-block`, etc., for better internationalization support.

### 3. Web Component Improvements
- Improve the `ImageCaption` component with better encapsulation and styling.
- Add a loading state (skeleton screen) while images are being "generated" (fetched).

### 4. Interactive Features
- **Loading State:** Show a progress indicator or skeleton screens during generation.
- **Empty State:** Better visual feedback when no script is entered.
- **Download/Share:** Add buttons to each image card (future enhancement).

## Implementation Steps (v2)

1.  **Update `style.css`:**
    *   Introduce `@layer` for better organization.
    *   Define a modern color palette using `oklch`.
    *   Add background texture and advanced shadow system.
    *   Implement Container Queries for the component.
2.  **Enhance `ImageCaption` component in `main.js`:**
    *   Add internal styling and structure improvements.
    *   Handle image loading states.
3.  **Refine `main.js` logic:**
    *   Add a delay to simulate AI processing.
    *   Improve the paragraph splitting logic.
4.  **Update `index.html`:**
    *   Add any necessary wrapper elements for the new design.
