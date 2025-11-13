# Navbar Component - Reusable Guide

A standalone, reusable navbar component with smooth animations and toggle functionality.

## 📦 Files Included

- `navbar.css` - Standalone CSS styles
- `navbar.js` - Standalone JavaScript functionality
- This guide - Complete documentation

## 🚀 Quick Start

### Option 1: Copy Files

1. Copy `navbar.css` to your project
2. Copy `navbar.js` to your project
3. Include them in your HTML:

```html
<link rel="stylesheet" href="navbar.css">
<script src="navbar.js"></script>
```

### Option 2: Copy Code Manually

Copy the CSS and JavaScript code directly into your project files.

## 📋 HTML Structure

Add this HTML structure to your page:

```html
<header class="navbar" role="banner">
    <div class="logo">
        <!-- Option 1: Logo Image -->
        <img src="path/to/your-logo.png" alt="Your Logo">
        
        <!-- Option 2: Text Logo -->
        <!-- <span>Your Logo</span> -->
    </div>
    
    <nav class="nav-links" role="navigation" aria-label="Main navigation">
        <a href="#home" class="nav-link">Home</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#services" class="nav-link">Services</a>
        <a href="#contact" class="nav-link">Contact</a>
    </nav>
    
    <button class="nav-user" aria-label="Toggle navigation menu" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14"/>
        </svg>
    </button>
</header>
```

## 🎨 CSS Variables

The navbar requires these CSS variables. Add them to your `:root` selector:

```css
:root {
    /* Colors */
    --color-fg: #ffffff;
    --color-accent: #ffffff;
    
    /* Spacing */
    --space-xs: 0.5rem;
    --space-sm: 1rem;
    --space-md: 2rem;
    --space-lg: 4rem;
    
    /* Border Radius */
    --radius-sm: 8px;
    
    /* Transitions */
    --transition-smooth: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Customizing Variables

You can customize the navbar appearance by changing these variables:

- `--color-fg`: Text color for nav links
- `--color-accent`: Active link color
- `--space-*`: Spacing values (adjust navbar positioning and gaps)
- `--radius-sm`: Border radius for links
- `--transition-smooth`: Animation timing

## ⚙️ Features

### ✅ Included Features

- **Slide-in/out animation** - Nav links animate smoothly when toggled
- **Staggered animation delays** - Each link animates with a slight delay for a polished effect
- **Toggle button** - Circular button with hover effects and rotation animation
- **Click outside to close** - Nav links close when clicking outside
- **Keyboard support** - Escape key closes the nav links
- **Active link highlighting** - Automatically highlights the current page/section
- **Fully responsive** - Adapts to different screen sizes
- **No external dependencies** - Pure CSS and vanilla JavaScript

### 🎯 How It Works

1. **Default State**: Nav links are hidden (opacity: 0, translated right)
2. **Toggle**: Click the `.nav-user` button to show/hide nav links
3. **Animation**: Links slide in with staggered delays
4. **Active State**: Current page link is highlighted

## 🔧 Customization

### Change Navbar Position

The navbar uses `position: absolute` by default. To make it fixed:

```css
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
}
```

### Change Toggle Button Icon

Replace the SVG in the `.nav-user` button with your own icon:

```html
<button class="nav-user">
    <!-- Your custom SVG or icon here -->
</button>
```

### Customize Animation Speed

Adjust the transition delays in the CSS:

```css
.nav-link:nth-child(1) { transition-delay: 0.1s; } /* Faster */
.nav-link:nth-child(2) { transition-delay: 0.2s; }
/* etc. */
```

### Change Logo Size

Adjust the logo image width:

```css
.logo img {
    width: 300px; /* Larger logo */
}
```

## 📱 Responsive Breakpoints

The navbar includes responsive styles for:

- **1024px and below**: Reduced spacing, smaller logo
- **768px and below**: Wrapped layout, smaller font sizes
- **480px and below**: Compact mobile layout

### Customizing Breakpoints

Modify the media queries in `navbar.css`:

```css
@media (max-width: 1200px) {
    /* Your custom styles */
}
```

## 🐛 Troubleshooting

### Nav links not showing

- **Check CSS variables**: Make sure all required CSS variables are defined
- **Check HTML structure**: Ensure `.nav-links` and `.nav-user` elements exist
- **Check JavaScript**: Verify `navbar.js` is loaded and no console errors

### Animations not working

- **Check CSS**: Ensure `navbar.css` is loaded
- **Check browser support**: Modern browsers required (CSS transitions supported)
- **Check reduced motion**: Users with `prefers-reduced-motion` may not see animations

### Toggle button not working

- **Check JavaScript**: Ensure `navbar.js` is loaded
- **Check console**: Look for JavaScript errors
- **Check selectors**: Verify `.nav-user` and `.nav-links` classes match your HTML

### Active link not highlighting

- **Check href values**: Ensure nav link `href` attributes match your page URLs
- **Check JavaScript**: The active link detection uses `window.location.hash` or `pathname`

## 📝 Complete Example

Here's a complete HTML example:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Navbar Component Example</title>
    
    <style>
        :root {
            --color-fg: #ffffff;
            --color-accent: #ffffff;
            --space-xs: 0.5rem;
            --space-sm: 1rem;
            --space-md: 2rem;
            --space-lg: 4rem;
            --radius-sm: 8px;
            --transition-smooth: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        body {
            margin: 0;
            padding: 0;
            background: #1a1a1a;
            color: #ffffff;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
    </style>
    
    <link rel="stylesheet" href="navbar.css">
</head>
<body>
    <header class="navbar" role="banner">
        <div class="logo">
            <img src="logo.png" alt="Logo">
        </div>
        
        <nav class="nav-links" role="navigation" aria-label="Main navigation">
            <a href="#home" class="nav-link">Home</a>
            <a href="#about" class="nav-link">About</a>
            <a href="#services" class="nav-link">Services</a>
            <a href="#contact" class="nav-link">Contact</a>
        </nav>
        
        <button class="nav-user" aria-label="Toggle navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14"/>
            </svg>
        </button>
    </header>
    
    <main style="padding: 8rem 2rem;">
        <h1>Your Content Here</h1>
        <p>Click the toggle button to show/hide the navigation links.</p>
    </main>
    
    <script src="navbar.js"></script>
</body>
</html>
```

## 🔗 Integration with Frameworks

### React

```jsx
import './navbar.css';
import './navbar.js';

function Navbar() {
    return (
        <header className="navbar">
            <div className="logo">
                <img src="/logo.png" alt="Logo" />
            </div>
            <nav className="nav-links">
                <a href="#home" className="nav-link">Home</a>
                <a href="#about" className="nav-link">About</a>
            </nav>
            <button className="nav-user" aria-label="Toggle menu">
                <svg>...</svg>
            </button>
        </header>
    );
}
```

### Vue

```vue
<template>
    <header class="navbar">
        <div class="logo">
            <img src="/logo.png" alt="Logo" />
        </div>
        <nav class="nav-links">
            <a href="#home" class="nav-link">Home</a>
            <a href="#about" class="nav-link">About</a>
        </nav>
        <button class="nav-user" aria-label="Toggle menu">
            <svg>...</svg>
        </button>
    </header>
</template>

<script>
import './navbar.css';
import './navbar.js';
</script>
```

## 📄 License

Free to use in your projects. No attribution required.

## 🤝 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all files are included correctly
3. Check browser console for errors
4. Ensure CSS variables are defined

---

**Ready to use!** Copy the files and customize as needed for your project.

