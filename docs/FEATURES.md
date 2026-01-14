# ✨ Features

A complete breakdown of every feature in the Image Generator app.

---

## Table of Contents

- [AI Image Generation](#-ai-image-generation)
- [Prompt Input](#-prompt-input)
- [Image Display](#-image-display)
- [Download Functionality](#-download-functionality)
- [Loading States](#-loading-states)
- [Error Handling](#-error-handling)
- [Responsive Design](#-responsive-design)
- [Dark Theme](#-dark-theme)
- [Animations](#-animations)

---

## 🎨 AI Image Generation

The core feature of the app — transforming text descriptions into unique images.

### How It Works

1. You enter a text prompt describing the image you want
2. The prompt is sent to Google's Gemini AI model
3. Gemini generates a unique image based on your description
4. The image is returned and displayed in your browser

### Technical Details

| Property | Value |
|----------|-------|
| **AI Model** | `gemini-2.0-flash-exp-image-generation` |
| **Provider** | Google AI (Gemini) |
| **Output Format** | PNG (base64 encoded) |
| **Response Time** | ~5-15 seconds |

### Code Location

```
src/services/gemini.js
```

### Example Prompts That Work Well

```
✅ "A serene Japanese garden with cherry blossoms at sunset"
✅ "Cyberpunk city street with neon signs and rain reflections"
✅ "Cozy reading nook with warm lighting and stacked books"
✅ "Abstract geometric art with bold colors and sharp angles"
```

---

## ✏️ Prompt Input

A beautiful, user-friendly text input for entering image descriptions.

### Features

| Feature | Description |
|---------|-------------|
| **Multi-line Input** | Textarea allows for detailed prompts |
| **Placeholder Hints** | Random creative prompt suggestions |
| **Focus Effects** | Glowing border on focus |
| **Disabled State** | Prevents input during generation |

### Placeholder Examples

The input randomly shows one of these placeholders:
- *"A serene Japanese garden at sunset..."*
- *"A cyberpunk city with neon lights..."*
- *"A cozy cabin in a snowy forest..."*
- *"An underwater palace made of coral..."*

### Code Location

```
src/components/PromptInput.jsx
src/components/PromptInput.css
```

---

## 🖼️ Image Display

A responsive container that shows your generated images beautifully.

### States

| State | What Shows |
|-------|------------|
| **Empty** | Placeholder with instructions |
| **Loading** | Animated spinner (separate component) |
| **Success** | Generated image with download overlay |
| **Error** | Error message with icon |

### Features

- **Responsive sizing** — fits any screen width
- **Fade-in animation** — smooth appearance when image loads
- **Hover overlay** — reveals download button on hover
- **Shadow effects** — adds depth and visual appeal

### Code Location

```
src/components/ImageDisplay.jsx
src/components/ImageDisplay.css
```

---

## 💾 Download Functionality

Save your generated images with one click.

### How It Works

1. Hover over a generated image
2. Click the **Download** button that appears
3. Image saves as `generated-image-[timestamp].png`

### Technical Implementation

```javascript
const handleDownload = () => {
  const link = document.createElement('a');
  link.href = imageUrl;  // Base64 data URL
  link.download = `generated-image-${Date.now()}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
```

### Features

- **No server required** — downloads directly from browser memory
- **Unique filenames** — timestamp prevents overwriting
- **PNG format** — high quality, lossless compression

---

## ⏳ Loading States

Beautiful feedback while waiting for image generation.

### Loading Spinner

A custom multi-ring animated spinner:

| Element | Animation |
|---------|-----------|
| Outer ring | Rotates clockwise |
| Middle ring | Rotates counter-clockwise |
| Inner ring | Rotates clockwise (faster) |
| Core | Pulses in/out |

### Loading Messages

- **Primary:** *"Creating your masterpiece..."*
- **Secondary:** *"This may take a few seconds"*

### Button Loading State

The generate button shows:
- Spinning indicator
- Text changes to "Generating..."
- Button is disabled to prevent double-clicks

### Code Location

```
src/components/LoadingSpinner.jsx
src/components/LoadingSpinner.css
```

---

## ⚠️ Error Handling

Graceful handling when things go wrong.

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| API key invalid | Wrong or missing key | Check `.env` file |
| Rate limit exceeded | Too many requests | Wait and try again |
| Network error | No internet connection | Check connectivity |
| Generation failed | AI couldn't create image | Try a different prompt |

### Error Display

Errors show with:
- ⚠️ Warning icon
- Clear error message
- Styled error container

### Code Implementation

```javascript
if (result.success) {
  setImageUrl(result.imageUrl);
} else {
  setError(result.error);
}
```

---

## 📱 Responsive Design

Works beautifully on all screen sizes.

### Breakpoints

| Device | Width | Adaptations |
|--------|-------|-------------|
| Mobile | < 480px | Stacked layout, smaller text |
| Tablet | 480-768px | Comfortable spacing |
| Desktop | > 768px | Full experience |

### Responsive Elements

- **Title** — scales with `clamp()` function
- **Input** — full width on all devices
- **Image** — max-width with auto height
- **Buttons** — touch-friendly on mobile

---

## 🌙 Dark Theme

A carefully crafted dark color scheme.

### Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| `--bg-primary` | `#0a0a0f` | Main background |
| `--bg-secondary` | `#12121a` | Secondary surfaces |
| `--text-primary` | `#f5f5f7` | Main text |
| `--text-secondary` | `#a1a1aa` | Subtle text |
| `--accent-primary` | `#ff6b6b` | Coral accent |
| `--accent-secondary` | `#feca57` | Gold accent |
| `--accent-tertiary` | `#ff9ff3` | Pink accent |

### Why Dark Theme?

- 👀 Easier on the eyes during long sessions
- 🎨 Makes generated images pop
- 💻 Popular with developers
- 🌙 Great for evening use

---

## 🎬 Animations

Smooth, purposeful animations throughout the app.

### Animation List

| Element | Animation | Duration |
|---------|-----------|----------|
| Logo icon | Pulsing glow | 3s loop |
| Background orbs | Floating movement | 20s loop |
| Input focus | Border glow | 0.3s |
| Button hover | Lift + shadow | 0.3s |
| Image appear | Fade in + scale | 0.5s |
| Spinner rings | Multi-speed rotation | 1-1.5s |

### Performance

All animations use:
- CSS `transform` and `opacity` (GPU accelerated)
- `will-change` where appropriate
- Reduced motion respected via media query

### Code Location

Animations are defined in each component's CSS file and in:
```
src/index.css (global animations)
src/App.css (background effects)
```

---

## 🔮 Future Features

Potential additions for future development:

- [ ] Image history / gallery
- [ ] Multiple image sizes
- [ ] Style presets (anime, realistic, artistic)
- [ ] Image-to-image variations
- [ ] Share to social media
- [ ] User accounts and saved prompts

---

<p align="center">
  <a href="../README.md">← Back to README</a>
</p>

