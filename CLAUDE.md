# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-page scroll microsite for WorldPosta's Unified Login announcement. It's a TypeScript-based single-page application with custom scroll-snapping behavior and interactive navigation.

## Build Commands

**Compile TypeScript:**
```bash
tsc
```

This compiles `src/main.ts` to `build/main.js` according to the configuration in `tsconfig.json`. The compiled JavaScript is referenced directly in `index.html`.

**Development:**
Open `index.html` in a browser to view the site. No build server is required - this is a static site.

## Architecture

### Core Structure

The application is built around a single class (`FullPageScroll` in `src/main.ts`) that manages all scroll and navigation interactions:

- **Scroll Management**: Uses both IntersectionObserver and scroll events to track which section is active
- **Navigation Systems**:
  - Navbar tabs (horizontal tabs in header - hidden on mobile)
  - Slide-out menu (hamburger menu in navbar)
  - Keyboard navigation (arrow keys, PageUp/Down, Home/End)
  - Touch gestures (swipe detection)
  - Scroll wheel handling
- **State Management**: Maintains current section, scroll state, and touch state internally

### Key Interaction Patterns

1. **Section Scrolling**: Scroll is "hijacked" - wheel events are intercepted and converted to section-based navigation. Uses `scrollIntoView()` with smooth behavior.

2. **Active Section Detection**: Dual approach using IntersectionObserver (primary) with scroll position calculation as backup. Updates navbar tabs and menu links to reflect current section.

3. **Navbar Navigation**: Horizontal tabs displayed in header on desktop. Each tab corresponds to a section and highlights when that section is active. Hidden on mobile (≤768px) in favor of the hamburger menu.

4. **Scroll Down Indicator**: Auto-hides after 3 seconds of inactivity, reappears on user interaction, permanently hidden on final section.

5. **Section 1 Title Animation**: Uses a CSS typing animation effect with blinking cursor instead of color gradient animation.

6. **Accessibility**: Respects `prefers-reduced-motion` by switching from smooth to instant scrolling and disabling animations.

### File Organization

- `src/main.ts` - Main application logic (FullPageScroll class)
- `src/types.d.ts` - TypeScript type definitions
- `styles/main.css` - All styling with CSS custom properties design system
- `index.html` - Static HTML with 7 sections (s1-s7)
- `build/` - TypeScript compilation output
- `content/` - Empty directory (potentially for future content)
- `assets/` - Empty directory (potentially for future assets)

### TypeScript Configuration

Strict mode enabled with:
- ES2020 target and module format
- DOM type definitions included
- Source maps and declarations generated
- Unused locals/parameters flagged as errors
- No implicit returns or fallthrough cases allowed

## Navigation Implementation

All navigation methods ultimately call `scrollToSection(sectionNumber)`, which:
1. Sets `isScrolling` flag to prevent interference
2. Updates active section state immediately
3. Calls `scrollIntoView()` on target section
4. Resets flag after animation completes

The navigation system uses `data-section` attributes to map navigation elements to section numbers. When the active section changes:
- Navbar tabs update (`.active` class added to current tab)
- Slide menu links update (`.active` class added to current link)
- Scroll down indicator visibility adjusts (hidden on last section)

## Important Implementation Notes

- **No right-side navigation dots**: The project previously had navigation dots on the right side, but they have been completely removed from HTML, CSS, and TypeScript.
- **Mobile responsiveness**: Navbar tabs are hidden on mobile (≤768px width) to prevent clutter. The hamburger menu provides full navigation on smaller screens.
- **Section 1 title styling**: Uses `DM Serif Text` font with a typing animation. The animation is defined in CSS and plays automatically on page load.
