# 🧩 Component Documentation

A complete reference for all React components in the Image Generator app.

---

## Table of Contents

- [Component Overview](#component-overview)
- [App](#app)
- [Header](#header)
- [PromptInput](#promptinput)
- [ImageDisplay](#imagedisplay)
- [LoadingSpinner](#loadingspinner)
- [Component Tree](#component-tree)

---

## Component Overview

| Component | File | Purpose |
|-----------|------|---------|
| `App` | `src/App.jsx` | Main application container |
| `Header` | `src/components/Header.jsx` | Logo and title section |
| `PromptInput` | `src/components/PromptInput.jsx` | Text input and generate button |
| `ImageDisplay` | `src/components/ImageDisplay.jsx` | Shows generated images |
| `LoadingSpinner` | `src/components/LoadingSpinner.jsx` | Loading animation |

---

## App

The root component that manages application state and orchestrates all other components.

### File Location

```
src/App.jsx
src/App.css
```

### State

| State | Type | Description |
|-------|------|-------------|
| `imageUrl` | `string \| null` | URL of the generated image |
| `isLoading` | `boolean` | Whether generation is in progress |
| `error` | `string \| null` | Error message if generation failed |

### Functions

#### `handleGenerate(prompt)`

Triggers image generation with the given prompt.

```javascript
const handleGenerate = async (prompt) => {
  setIsLoading(true);
  setError(null);
  setImageUrl(null);

  const result = await generateImage(prompt);

  if (result.success) {
    setImageUrl(result.imageUrl);
  } else {
    setError(result.error);
  }

  setIsLoading(false);
};
```

#### `handleDownload()`

Downloads the current generated image.

```javascript
const handleDownload = () => {
  if (!imageUrl) return;

  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = `generated-image-${Date.now()}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
```

### Rendered Structure

```jsx
<div className="app">
  <div className="background-effects">
    <div className="gradient-orb orb-1" />
    <div className="gradient-orb orb-2" />
    <div className="gradient-orb orb-3" />
  </div>
  
  <main className="main-content">
    <Header />
    <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
    {isLoading ? (
      <LoadingSpinner />
    ) : (
      <ImageDisplay imageUrl={imageUrl} error={error} onDownload={handleDownload} />
    )}
  </main>

  <footer className="footer">
    <p>Powered by Google Gemini AI</p>
  </footer>
</div>
```

---

## Header

Displays the app logo, title, and subtitle.

### File Location

```
src/components/Header.jsx
src/components/Header.css
```

### Props

This component takes no props.

### Usage

```jsx
import Header from './components/Header';

<Header />
```

### Rendered Structure

```jsx
<header className="header">
  <div className="header-content">
    <div className="logo">
      <span className="logo-icon">✦</span>
    </div>
    <h1 className="title">Image Generator</h1>
    <p className="subtitle">Transform your ideas into stunning visuals with AI</p>
  </div>
</header>
```

### CSS Classes

| Class | Description |
|-------|-------------|
| `.header` | Container with centered padding |
| `.header-content` | Max-width wrapper |
| `.logo` | Logo container |
| `.logo-icon` | Animated star icon |
| `.title` | Main heading with Playfair Display font |
| `.subtitle` | Secondary text |

### Animations

- **Logo pulse**: The star icon scales and glows in a 3-second loop

---

## PromptInput

A form with a textarea for entering prompts and a button to trigger generation.

### File Location

```
src/components/PromptInput.jsx
src/components/PromptInput.css
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onGenerate` | `(prompt: string) => void` | Yes | Callback when generate is clicked |
| `isLoading` | `boolean` | Yes | Disables input during loading |

### Usage

```jsx
import PromptInput from './components/PromptInput';

<PromptInput 
  onGenerate={(prompt) => console.log(prompt)} 
  isLoading={false} 
/>
```

### Internal State

| State | Type | Description |
|-------|------|-------------|
| `prompt` | `string` | Current input value |

### Rendered Structure

```jsx
<form className="prompt-form" onSubmit={handleSubmit}>
  <div className="input-wrapper">
    <textarea
      className="prompt-input"
      value={prompt}
      onChange={(e) => setPrompt(e.target.value)}
      placeholder={randomPlaceholder}
      rows={3}
      disabled={isLoading}
    />
    <div className="input-glow" />
  </div>
  <button 
    type="submit" 
    className={`generate-btn ${isLoading ? 'loading' : ''}`}
    disabled={!prompt.trim() || isLoading}
  >
    {isLoading ? (
      <>
        <span className="btn-spinner" />
        Generating...
      </>
    ) : (
      <>
        <span className="btn-icon">✨</span>
        Generate Image
      </>
    )}
  </button>
</form>
```

### CSS Classes

| Class | Description |
|-------|-------------|
| `.prompt-form` | Form container |
| `.input-wrapper` | Relative container for input + glow |
| `.prompt-input` | Styled textarea |
| `.input-glow` | Blur effect behind input on focus |
| `.generate-btn` | Gradient button |
| `.generate-btn.loading` | Loading state styles |
| `.btn-spinner` | Rotating spinner in button |
| `.btn-icon` | Sparkle emoji |

---

## ImageDisplay

Displays the generated image, empty state, or error state.

### File Location

```
src/components/ImageDisplay.jsx
src/components/ImageDisplay.css
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `imageUrl` | `string \| null` | No | URL of generated image |
| `error` | `string \| null` | No | Error message to display |
| `onDownload` | `() => void` | Yes | Callback for download button |

### Usage

```jsx
import ImageDisplay from './components/ImageDisplay';

<ImageDisplay 
  imageUrl="data:image/png;base64,..."
  error={null}
  onDownload={() => handleDownload()}
/>
```

### Conditional Rendering

The component renders different content based on props:

1. **Error state** (when `error` is set):
   ```jsx
   <div className="error-state">
     <span className="error-icon">⚠️</span>
     <p className="error-message">{error}</p>
   </div>
   ```

2. **Empty state** (when no `imageUrl`):
   ```jsx
   <div className="empty-state">
     <div className="empty-icon">🎨</div>
     <p className="empty-text">Your generated image will appear here</p>
     <p className="empty-hint">Enter a prompt above and click Generate</p>
   </div>
   ```

3. **Success state** (when `imageUrl` is set):
   ```jsx
   <div className="image-wrapper">
     <img src={imageUrl} alt="Generated artwork" className="generated-image" />
     <div className="image-overlay">
       <button className="download-btn" onClick={onDownload}>
         <span className="download-icon">↓</span>
         Download
       </button>
     </div>
   </div>
   ```

### CSS Classes

| Class | Description |
|-------|-------------|
| `.image-container` | Outer container |
| `.empty-state` | Dashed border placeholder |
| `.error-state` | Error display container |
| `.image-wrapper` | Contains image and overlay |
| `.generated-image` | The actual image |
| `.image-overlay` | Hover overlay with button |
| `.download-btn` | Glass-effect download button |

### Animations

- **Fade in**: Image appears with scale and opacity animation

---

## LoadingSpinner

An animated loading indicator shown during image generation.

### File Location

```
src/components/LoadingSpinner.jsx
src/components/LoadingSpinner.css
```

### Props

This component takes no props.

### Usage

```jsx
import LoadingSpinner from './components/LoadingSpinner';

<LoadingSpinner />
```

### Rendered Structure

```jsx
<div className="loading-container">
  <div className="loading-content">
    <div className="spinner">
      <div className="spinner-ring" />
      <div className="spinner-ring" />
      <div className="spinner-ring" />
      <div className="spinner-core" />
    </div>
    <p className="loading-text">Creating your masterpiece...</p>
    <p className="loading-hint">This may take a few seconds</p>
  </div>
</div>
```

### CSS Classes

| Class | Description |
|-------|-------------|
| `.loading-container` | Outer container |
| `.loading-content` | Centered content wrapper |
| `.spinner` | Contains animated rings |
| `.spinner-ring` | Individual rotating ring |
| `.spinner-core` | Pulsing center circle |
| `.loading-text` | Primary loading message |
| `.loading-hint` | Secondary hint text |

### Animations

| Element | Animation | Duration |
|---------|-----------|----------|
| Ring 1 | Rotate clockwise | 1.5s |
| Ring 2 | Rotate counter-clockwise | 1.2s |
| Ring 3 | Rotate clockwise | 1s |
| Core | Pulse scale | 1.5s |

---

## Component Tree

```
App
├── Header
├── PromptInput
└── (conditional)
    ├── LoadingSpinner (when loading)
    └── ImageDisplay (when not loading)
        ├── Empty State (no image)
        ├── Error State (has error)
        └── Image + Download (has image)
```

---

## Best Practices Used

### 1. Single Responsibility
Each component has one clear purpose.

### 2. Props Down, Events Up
Data flows down via props; actions flow up via callbacks.

### 3. Conditional Rendering
Components handle their own state variations internally.

### 4. CSS Modules Pattern
Each component has its own CSS file for isolation.

### 5. Semantic HTML
Using proper elements (`header`, `main`, `footer`, `form`, `button`).

---

## Extending Components

### Adding a New Feature

To add a new feature (e.g., image history):

1. Create new component files:
   ```
   src/components/ImageHistory.jsx
   src/components/ImageHistory.css
   ```

2. Add state to `App.jsx`:
   ```javascript
   const [history, setHistory] = useState([]);
   ```

3. Import and render in `App.jsx`:
   ```jsx
   import ImageHistory from './components/ImageHistory';
   
   <ImageHistory images={history} />
   ```

---

<p align="center">
  <a href="../README.md">← Back to README</a>
</p>

