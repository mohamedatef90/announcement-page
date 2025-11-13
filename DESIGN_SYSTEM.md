# Design System Documentation

## WorldPosta Unified Login Announcement Microsite

This document provides a comprehensive overview of the design system, scroll behavior, and color design for the WorldPosta announcement microsite.

---

## 1. Color Design

### Color Philosophy
The microsite uses a **monochromatic/achromatic color system** with subtle gradients to create depth and visual interest while maintaining a clean, professional aesthetic.

### Color Palette

#### Background Colors
- **Primary Background**: `#FFFFFF` (Pure White)
  - Used as the base color and center of radial gradients
- **Gradient Edge**: `#F5F5F5` (Off-white/Light Gray)
  - Subtle edge color for the scroll container gradient

#### Section Colors
- **Section Background**: `#1A1A1A` (Very Dark Charcoal/Black)
  - Base color for all section backgrounds
- **Section Gradient Center**: `#295344` (Teal-tinted Dark Gray)
  - Lighter center point of section radial gradients
- **Section Gradient Edge**: `#052b35` (Deep Teal-Charcoal)
  - Darker edge of section radial gradients

#### Text Colors
- **Primary Text**: `#FFFFFF` (White)
  - Main headings and important text
- **Secondary Text**: `#E0E0E0` (Light Grey)
  - Body text and secondary information
- **Button Text**: `#1A1A1A` (Dark)
  - Text on white buttons for maximum contrast

#### Accent & Navigation
- **Accent Color**: `#FFFFFF` (White)
  - Used for buttons, highlights, and active states
- **Navigation Dots**: `rgba(224, 224, 224, 0.5)` (Semi-transparent Light Grey)
  - Inactive navigation indicators
- **Active Navigation**: `#FFFFFF` (White)
  - Active navigation dots and highlighted elements

#### Utility Colors
- **Divider**: `rgba(0, 0, 0, 0.08)` (Nearly Transparent Black)
  - Subtle dividing lines and borders

### Gradient Implementation

#### Scroll Container Background
```css
background: radial-gradient(
  circle at center,
  #FFFFFF 0%,      /* Pure white at center */
  #F5F5F5 100%     /* Subtle gray at edges */
);
```

#### Section Background
```css
background: radial-gradient(
  circle at center,
  #295344 0%,      /* Teal-tinted dark gray at center */
  #052b35 100%     /* Deep teal-charcoal at edges */
);
```

---

## 2. Typography System

### Font Stack
- **Primary Font**: `'Inter'`
- **Fallback Stack**: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
- **Special Font**: `'DM Serif Text'` (Section 1 title only)

### Font Weights
- **Normal**: `400` - Body text
- **Medium**: `500` - Navigation items, labels
- **Bold**: `700` - Headings, buttons, emphasis

### Font Sizes
| Token | Size | Usage |
|-------|------|-------|
| `--font-size-base` | `16px` | Body text, standard UI elements |
| `--font-size-sm` | `14px` | Small labels, navbar items |
| `--font-size-lg` | `24px` | Large text, navbar logo |
| `--font-size-xl` | `32px` | Subsection headings |
| `--font-size-xxl` | `48px` | Section titles |
| `--font-size-huge` | `120px` | Display text (reserved) |

### Line Heights
- **Base**: `1.6` - Comfortable reading for body text
- **Tight**: `1.5` - Headings and compact text

### Responsive Typography
Uses `clamp()` for fluid typography:
- **Section Titles**: `clamp(32px, 5vw, 48px)`
- **Section Text**: `clamp(16px, 2vw, 24px)`
- **Benefits List**: `clamp(16px, 2vw, 24px)`

---

## 3. Spacing System

### Spacing Scale
| Token | Size | Usage |
|-------|------|-------|
| `--space-xs` | `8px` | Minimal spacing, padding |
| `--space-sm` | `16px` | Small gaps, compact padding |
| `--space-md` | `24px` | Standard spacing |
| `--space-lg` | `48px` | Large sections, generous padding |
| `--space-xl` | `64px` | Extra large spacing |
| `--space-xxl` | `96px` | Oversized spacing |
| `--space-xxxl` | `128px` | Maximum spacing |

### Application
- **Navbar padding**: `24px` (vertical) × `48px` (horizontal)
- **Section padding**: `48px` (all sides)
- **Content margins**: `24px` between elements
- **Navigation gaps**: `16px` between tabs

---

## 4. Border & Shadows

### Border Radius
| Token | Size | Usage |
|-------|------|-------|
| `--radius-sm` | `4px` | Small buttons, focus outlines |
| `--radius-md` | `8px` | Standard buttons, inputs |
| `--radius-lg` | `16px` | Large containers, images |
| `--radius-xl` | `24px` | Extra large elements |
| `--radius-full` | `50%` | Circular elements |

### Shadow System
| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 2px 4px rgba(0,0,0,0.1)` | Subtle depth |
| `--shadow-md` | `0 4px 8px rgba(0,0,0,0.15)` | Standard elevation |
| `--shadow-lg` | `0 8px 16px rgba(0,0,0,0.2)` | Prominent elevation |
| `--shadow-main` | `0 4px 12px rgba(0,0,0,0.15)` | Main content shadow |
| `--shadow-section` | `0 2px 8px rgba(0,0,0,0.1)` | Section containers |

---

## 5. Scroll Behavior

### Scroll System Architecture

The microsite implements a **section-based scroll system** with scroll-snapping behavior, where each section occupies the full viewport and navigation is section-to-section rather than free-scrolling.

### Core Implementation

#### Scroll Container
```css
.scroll-container {
  width: 100vw;
  height: 100vh;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
}
```

#### Section Snapping
```css
.section {
  width: 100vw;
  height: 100vh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}
```

### Navigation Methods

The scroll system supports **5 independent navigation methods**:

#### 1. Navigation Dots (Right Side)
- Fixed position on right side of viewport
- 7 numbered dots (one per section)
- Hover effects reveal section labels
- Active state indicates current section
- **Hidden on mobile** (≤768px)

#### 2. Navbar Tabs (Top)
- Horizontal tabs in header
- One tab per section
- Active tab highlighted with background and bold font
- **Hidden on mobile** (≤768px)

#### 3. Slide-out Menu (Hamburger)
- Accessible via kebab menu button (top-right)
- Slides in from right side
- Full section list with descriptions
- Active section indicated with left border
- Closes on overlay click or Escape key
- **Primary navigation on mobile**

#### 4. Keyboard Navigation
| Key | Action |
|-----|--------|
| `Arrow Down` / `Page Down` | Next section |
| `Arrow Up` / `Page Up` | Previous section |
| `Home` | Jump to first section |
| `End` | Jump to last section |

#### 5. Touch Gestures
- **Swipe up**: Next section (50px minimum, 300ms maximum)
- **Swipe down**: Previous section
- Optimized for mobile devices

#### 6. Wheel Navigation
- Scroll wheel events are throttled (1000ms delay)
- Converts wheel events to section-based navigation
- Prevents rapid, uncontrolled scrolling
- Requires 50px minimum deltaY

### Active Section Detection

The system uses a **dual approach** for tracking the active section:

#### Primary: IntersectionObserver
- Monitors when sections enter viewport
- 50% threshold for triggering active state
- Efficient and performant

#### Backup: Scroll Position Calculation
- Fallback for browsers with limited IntersectionObserver support
- Calculates position based on scroll offset

### State Management

#### Scroll State
- `currentSection`: Index of active section (0-6)
- `isScrolling`: Prevents interference during scroll animations
- `scrollDownTimeout`: Auto-hides scroll indicator after 3 seconds

#### Touch State
- `startY`: Initial touch Y position
- `startTime`: Timestamp of touch start
- Used to calculate swipe velocity and distance

### Scroll Indicator Behavior

#### Visibility Rules
- **Visible**: On sections 1-6 (after user interaction)
- **Hidden**: On section 7 (last section)
- **Auto-hide**: After 3 seconds of inactivity
- **Reappear**: On mouse move or touch

#### Animations
- **Text rotation**: 20s continuous rotation (reduced to 10s on hover)
- **Arrow bounce**: 2s ease-in-out infinite
- **Respects reduced motion**: Animations disabled if user prefers reduced motion

### Accessibility Features

#### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  scroll-behavior: auto;
  animation: none;
}
```

When `prefers-reduced-motion` is enabled:
- Smooth scrolling becomes instant
- All animations are disabled
- Typing animation removed from Section 1 title

#### Focus Management
- All interactive elements have visible focus indicators
- 2px solid white outline with 2-4px offset
- Keyboard navigation fully supported
- ARIA labels and attributes for screen readers

#### Semantic Structure
- Proper heading hierarchy (h1, h2, h3)
- Landmark regions (banner, navigation, main)
- Button roles and labels
- Section landmarks for screen readers

---

## 6. Transitions & Animations

### Transition Speeds
| Token | Duration | Usage |
|-------|----------|-------|
| `--transition-fast` | `150ms ease` | Quick feedback (hover states) |
| `--transition-base` | `300ms ease` | Standard transitions |
| `--transition-slow` | `500ms ease` | Deliberate, noticeable transitions |

### Key Animations

#### Section 1 Title - Typing Effect
```css
@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}
```
- Duration: 3.5s
- Steps: 40 (step-end)
- Includes blinking caret (0.75s)

#### Scroll Text - Rotation
```css
@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```
- Duration: 20s (10s on hover)
- Linear infinite

#### Arrow Bounce
```css
@keyframes arrowBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(4px); }
}
```
- Duration: 2s
- Ease-in-out infinite

#### Float Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  25% { transform: translateY(-20px) rotate(1deg); }
  50% { transform: translateY(-10px) rotate(0deg); }
  75% { transform: translateY(-25px) rotate(-1deg); }
}
```
- Duration: 6s
- Ease-in-out infinite
- Pauses on hover/focus

---

## 7. Z-Index System

### Layering Hierarchy
| Layer | Value | Usage |
|-------|-------|-------|
| `--z-navbar` | `200` | Top navigation bar |
| `--z-slide-menu` | `250` | Slide-out menu panel |
| `--z-slide-menu-overlay` | `240` | Menu backdrop overlay |
| `--z-nav-dots` | `100` | Right-side navigation dots |
| `--z-scroll-down` | `99` | Scroll down indicator |

---

## 8. Responsive Breakpoints

### Mobile (≤768px)
- Navbar tabs hidden
- Hamburger menu becomes primary navigation
- Smaller navbar padding: `16px × 24px`
- Smaller logo: `16px`
- Full-width slide menu
- Smaller scroll indicator: `60px`
- Navigation dot labels hidden
- Section padding reduced: `24px`

### Desktop (>768px)
- Navbar tabs visible
- Hamburger menu available as secondary option
- Full navigation dots with labels
- Standard spacing and sizing
- Hover effects active

### Large Screens (≥1920px)
- Maximum content width increases to `1400px`
- Maintains aspect ratios and readability

---

## 9. Component Patterns

### Buttons

#### Primary Button (Video Button)
- Background: `#FFFFFF`
- Color: `#1A1A1A`
- Padding: `24px × 64px`
- Border radius: `8px`
- Shadow: `--shadow-md` (increases to `--shadow-lg` on hover)
- Transform: `-2px` translateY on hover

#### Navigation Button (Menu Toggle)
- Background: Transparent
- Border: `2px solid #FFFFFF`
- Size: `44px × 44px` (40px on mobile)
- Border radius: `50%` (circular)
- Hover: `rgba(255,255,255,0.1)` background + scale(1.05)

### Navigation Elements

#### Navbar Tab
- Inactive: `#E0E0E0` (secondary color)
- Active: `#FFFFFF` with background `rgba(255,255,255,0.15)`
- Padding: `8px × 16px`
- Border radius: `4px`
- Font weight: Medium → Bold when active

#### Slide Menu Link
- Inactive: `#E0E0E0`
- Active: `#FFFFFF` with 3px left border
- Padding: `24px × 48px`
- Hover: Shifts left by `16px` with background

#### Navigation Dot
- Inactive: `36px` circle with `rgba(255,255,255,0.4)` border
- Active: White background with `4px` glow shadow, scale(1.15)
- Number inside: White (inactive) → Dark (active)
- Label: Opacity 0 → 1 on hover/active

### Content Containers

#### Section Content
- Max width: `1200px` (1400px on ≥1920px screens)
- Centered with auto margins
- Full width within constraints
- Text align: Center

#### Benefits List
- Max width: `900px`
- Text align: Left
- Bullet: Large dot (`1.5em`) positioned absolutely
- Padding left: `48px`
- Strong tags highlighted in white

---

## 10. Performance Optimizations

### CSS Optimizations
- `content-visibility: auto` on sections for rendering optimization
- `will-change: transform` on animated elements
- Fixed background attachment on gradients
- Passive event listeners for scroll/touch events

### Scroll Performance
- Throttled wheel events (1000ms)
- `isScrolling` flag prevents scroll conflicts
- Single observer for all sections
- Efficient DOM queries with NodeList caching

---

## 11. Best Practices & Guidelines

### Color Usage
- Always use white (`#FFFFFF`) for primary interactive elements
- Maintain sufficient contrast ratios (WCAG AA minimum)
- Use secondary text color (`#E0E0E0`) for less important information
- Dark backgrounds with light text for all sections

### Typography
- Use `clamp()` for responsive sizing
- Maintain readability with proper line-height
- Limit line length to 800-900px for optimal reading
- Use semantic HTML headings (h1, h2, h3)

### Spacing
- Use spacing tokens consistently
- Maintain generous whitespace for breathing room
- Scale spacing proportionally on mobile
- Align elements to spacing grid

### Animation
- Always respect `prefers-reduced-motion`
- Use `will-change` sparingly and remove after animation
- Prefer CSS animations over JavaScript for performance
- Keep animations subtle and purposeful

### Accessibility
- Provide keyboard navigation for all interactive elements
- Include ARIA labels for screen readers
- Maintain focus indicators
- Test with reduced motion and high contrast modes
- Use semantic HTML structure

---

## 12. File Structure

```
/
├── index.html              # Main HTML structure
├── styles/
│   └── main.css            # Complete design system CSS
├── src/
│   ├── main.ts             # Scroll controller logic
│   └── types.d.ts          # TypeScript type definitions
├── build/
│   └── main.js             # Compiled TypeScript
├── CLAUDE.md               # Project overview
└── DESIGN_SYSTEM.md        # This file
```

---

## Summary

This design system prioritizes:

1. **Simplicity**: Monochromatic color scheme with subtle gradients
2. **Accessibility**: Full keyboard navigation, motion preferences, screen reader support
3. **Performance**: Optimized scroll behavior, efficient animations
4. **Responsiveness**: Mobile-first approach with progressive enhancement
5. **User Experience**: Multiple navigation methods, smooth transitions, clear feedback

The scroll behavior creates an engaging, presentation-like experience while maintaining web standards and accessibility best practices.
