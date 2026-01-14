# 🎨 Customization Guide

Learn how to customize the look and feel of your Image Generator app.

---

## Table of Contents

- [Theme Customization](#theme-customization)
- [Color Schemes](#color-schemes)
- [Typography](#typography)
- [Component Styling](#component-styling)
- [Animations](#animations)
- [Layout Changes](#layout-changes)
- [Adding Features](#adding-features)

---

## Theme Customization

All theme variables are defined in `src/index.css`. Edit these to change the entire app's appearance.

### CSS Variables Reference

```css
:root {
  /* Background colors */
  --bg-primary: #0a0a0f;      /* Main background */
  --bg-secondary: #12121a;    /* Secondary surfaces */
  
  /* Surface colors (cards, containers) */
  --surface-primary: rgba(255, 255, 255, 0.03);
  --surface-secondary: rgba(255, 255, 255, 0.06);
  
  /* Text colors */
  --text-primary: #f5f5f7;    /* Main text */
  --text-secondary: #a1a1aa;  /* Subtle text */
  --text-muted: #71717a;      /* Very subtle text */
  
  /* Accent colors */
  --accent-primary: #ff6b6b;   /* Main accent (coral) */
  --accent-secondary: #feca57; /* Secondary accent (gold) */
  --accent-tertiary: #ff9ff3;  /* Tertiary accent (pink) */
  
  /* Border */
  --border-color: rgba(255, 255, 255, 0.1);
  
  /* States */
  --error-color: #ef4444;
  --success-color: #22c55e;
}
```

---

## Color Schemes

### Preset Themes

Copy and paste these into your `index.css` to instantly change the theme:

#### 🌊 Ocean Theme
```css
:root {
  --bg-primary: #0a1628;
  --bg-secondary: #0f1d32;
  --surface-primary: rgba(59, 130, 246, 0.05);
  --surface-secondary: rgba(59, 130, 246, 0.1);
  --text-primary: #e2e8f0;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --accent-primary: #3b82f6;
  --accent-secondary: #06b6d4;
  --accent-tertiary: #8b5cf6;
  --border-color: rgba(59, 130, 246, 0.2);
}
```

#### 🌿 Forest Theme
```css
:root {
  --bg-primary: #0a0f0a;
  --bg-secondary: #121a12;
  --surface-primary: rgba(34, 197, 94, 0.05);
  --surface-secondary: rgba(34, 197, 94, 0.1);
  --text-primary: #ecfdf5;
  --text-secondary: #a7f3d0;
  --text-muted: #6ee7b7;
  --accent-primary: #22c55e;
  --accent-secondary: #84cc16;
  --accent-tertiary: #14b8a6;
  --border-color: rgba(34, 197, 94, 0.2);
}
```

#### 🌅 Sunset Theme
```css
:root {
  --bg-primary: #1a0a0a;
  --bg-secondary: #2a1010;
  --surface-primary: rgba(249, 115, 22, 0.05);
  --surface-secondary: rgba(249, 115, 22, 0.1);
  --text-primary: #fef3c7;
  --text-secondary: #fcd34d;
  --text-muted: #f59e0b;
  --accent-primary: #f97316;
  --accent-secondary: #ef4444;
  --accent-tertiary: #eab308;
  --border-color: rgba(249, 115, 22, 0.2);
}
```

#### ☀️ Light Theme
```css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --surface-primary: rgba(0, 0, 0, 0.02);
  --surface-secondary: rgba(0, 0, 0, 0.05);
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --text-muted: #94a3b8;
  --accent-primary: #6366f1;
  --accent-secondary: #8b5cf6;
  --accent-tertiary: #ec4899;
  --border-color: rgba(0, 0, 0, 0.1);
}
```

---

## Typography

### Changing Fonts

1. **Find a font** on [Google Fonts](https://fonts.google.com/)

2. **Update the import** in `src/index.css`:
   ```css
   @import url('https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@400;500;600;700&display=swap');
   ```

3. **Apply the font:**
   ```css
   body {
     font-family: 'YOUR_FONT', sans-serif;
   }
   
   .title {
     font-family: 'YOUR_DISPLAY_FONT', serif;
   }
   ```

### Font Pairing Suggestions

| Heading Font | Body Font | Vibe |
|--------------|-----------|------|
| Playfair Display | DM Sans | Elegant |
| Space Grotesk | Inter | Modern |
| Bebas Neue | Roboto | Bold |
| Cormorant Garamond | Lato | Classic |
| Abril Fatface | Poppins | Dramatic |

### Font Size Scale

Adjust the base size in `index.css`:

```css
html {
  font-size: 16px;  /* Change this to scale everything */
}

/* Or use a custom scale */
:root {
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
}
```

---

## Component Styling

### Header Customization

**File:** `src/components/Header.css`

#### Change the Logo

```css
/* Use a different icon */
.logo-icon {
  font-size: 3rem;
  /* Try different emojis or symbols: ★ ◆ ❋ ✿ ⬡ */
}

/* Or use an image */
.logo-icon {
  background-image: url('/your-logo.svg');
  width: 60px;
  height: 60px;
}
```

#### Modify the Title Style

```css
.title {
  font-size: 4rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  /* Add a text gradient */
  background: linear-gradient(135deg, #ff6b6b, #feca57);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Button Customization

**File:** `src/components/PromptInput.css`

#### Different Button Styles

```css
/* Rounded pill button */
.generate-btn {
  border-radius: 50px;
  padding: 1rem 3rem;
}

/* Outlined button */
.generate-btn {
  background: transparent;
  border: 2px solid var(--accent-primary);
  color: var(--accent-primary);
}

/* Gradient border */
.generate-btn {
  background: var(--bg-primary);
  border: 2px solid transparent;
  background-clip: padding-box;
  position: relative;
}
.generate-btn::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: inherit;
  z-index: -1;
}
```

### Input Customization

```css
/* Rounded input */
.prompt-input {
  border-radius: 30px;
}

/* Underline only */
.prompt-input {
  border: none;
  border-bottom: 2px solid var(--border-color);
  border-radius: 0;
  background: transparent;
}

/* Thick border */
.prompt-input {
  border-width: 3px;
}
```

---

## Animations

### Disable All Animations

For users who prefer reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Speed Up Animations

```css
/* Make everything snappier */
.generate-btn,
.prompt-input,
.download-btn {
  transition-duration: 0.15s;
}
```

### Add New Animations

```css
/* Bounce effect on hover */
.generate-btn:hover {
  animation: bounce 0.5s ease;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* Shake on error */
.error-state {
  animation: shake 0.5s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}
```

### Custom Loading Spinner

```css
/* Simple spinner */
.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid var(--border-color);
  border-top-color: var(--accent-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Dots loader */
.loading-dots {
  display: flex;
  gap: 8px;
}
.loading-dots span {
  width: 12px;
  height: 12px;
  background: var(--accent-primary);
  border-radius: 50%;
  animation: bounce 0.6s ease infinite;
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }
```

---

## Layout Changes

### Centered Layout (Current)

The app currently uses a centered, single-column layout.

### Side-by-Side Layout

To put the input and image side by side:

**Update `src/App.css`:**
```css
.main-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}

/* Stack on mobile */
@media (max-width: 768px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}
```

### Full-Width Layout

```css
.main-content {
  max-width: none;
  padding: 2rem 4rem;
}

.prompt-form,
.image-container {
  max-width: none;
}
```

---

## Adding Features

### Image Size Selection

1. **Add state in App.jsx:**
   ```jsx
   const [imageSize, setImageSize] = useState('1024x1024');
   ```

2. **Create a selector component:**
   ```jsx
   <select value={imageSize} onChange={(e) => setImageSize(e.target.value)}>
     <option value="512x512">Small (512×512)</option>
     <option value="1024x1024">Medium (1024×1024)</option>
     <option value="1024x1792">Portrait</option>
     <option value="1792x1024">Landscape</option>
   </select>
   ```

3. **Pass to the generate function:**
   ```jsx
   onGenerate={(prompt) => handleGenerate(prompt, imageSize)}
   ```

### Style Presets

Add quick style buttons:

```jsx
const stylePresets = [
  { label: '📷 Realistic', suffix: ', photorealistic, highly detailed' },
  { label: '🎨 Artistic', suffix: ', digital art, vibrant colors' },
  { label: '🎌 Anime', suffix: ', anime style, studio ghibli' },
  { label: '🖼️ Oil Painting', suffix: ', oil painting, classical art' },
];

// Add buttons that append to prompt
{stylePresets.map(preset => (
  <button onClick={() => setPrompt(prompt + preset.suffix)}>
    {preset.label}
  </button>
))}
```

### Dark/Light Mode Toggle

1. **Add theme state:**
   ```jsx
   const [theme, setTheme] = useState('dark');
   
   useEffect(() => {
     document.documentElement.setAttribute('data-theme', theme);
   }, [theme]);
   ```

2. **Add CSS for light theme:**
   ```css
   [data-theme="light"] {
     --bg-primary: #ffffff;
     --text-primary: #1a1a1a;
     /* ... other light theme variables */
   }
   ```

3. **Add toggle button:**
   ```jsx
   <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
     {theme === 'dark' ? '☀️' : '🌙'}
   </button>
   ```

---

## Quick Reference

### File Locations

| What to Change | File |
|----------------|------|
| Global theme colors | `src/index.css` |
| Background effects | `src/App.css` |
| Header styles | `src/components/Header.css` |
| Input/button styles | `src/components/PromptInput.css` |
| Image display | `src/components/ImageDisplay.css` |
| Loading animation | `src/components/LoadingSpinner.css` |

### CSS Variable Usage

```css
/* Use variables like this: */
.my-element {
  background: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

/* With fallback: */
.my-element {
  color: var(--accent-primary, #ff6b6b);
}
```

---

<p align="center">
  <strong>Make it your own! 🎨</strong><br>
  <a href="../README.md">← Back to README</a>
</p>

