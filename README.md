<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI" />
</p>

<h1 align="center">✦ Image Generator</h1>

<p align="center">
  <strong>Transform your ideas into stunning visuals with AI</strong><br>
  A modern React web application powered by Google's Gemini AI
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-features">Features</a> •
  <a href="#-documentation">Documentation</a> •
  <a href="#-resources">Resources</a>
</p>

---

## 🎓 Workshop Information

This project was created for a **University of Chicago** workshop on building AI-powered applications.

| | |
|---|---|
| **Instructor** | [Agnel Nieves](https://agnelnieves.com) |
| **Institution** | University of Chicago |
| **Topic** | Building AI Image Generation Apps with React |

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have:
- **Node.js 18+** installed ([Download here](https://nodejs.org/))
- A **Google AI Studio API key** ([Get one free](https://aistudio.google.com/apikey))

### Installation

```bash
# 1. Clone or navigate to the project
cd Image-generator

# 2. Install dependencies
npm install

# 3. Set up your API key
#    Open .env and replace 'your_api_key_here' with your actual key
#    VITE_GEMINI_API_KEY=your_actual_api_key

# 4. Start the development server
npm run dev

# 5. Open http://localhost:5173 in your browser
```

### First Image Generation

1. Type a creative prompt like: *"A cozy cabin in a snowy forest at golden hour"*
2. Click **Generate Image**
3. Wait a few seconds for the AI to create your image
4. Hover over the image and click **Download** to save it

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 **AI Image Generation** | Generate unique images from text descriptions using Google Gemini |
| 💾 **One-Click Download** | Save your generated images instantly as PNG files |
| ⚡ **Real-Time Feedback** | Beautiful loading animations while your image is being created |
| 🌙 **Dark Theme** | Eye-friendly dark interface with vibrant accent colors |
| 📱 **Responsive Design** | Works beautifully on desktop, tablet, and mobile |
| ✨ **Animated UI** | Smooth animations and hover effects throughout |

> 📖 **Learn more:** See [docs/FEATURES.md](docs/FEATURES.md) for detailed feature documentation.

---

## 🏗️ Project Architecture

```
Image-generator/
├── public/                 # Static assets
├── src/
│   ├── components/         # React UI components
│   │   ├── Header.jsx      # App header with logo and title
│   │   ├── PromptInput.jsx # Text input and generate button
│   │   ├── ImageDisplay.jsx# Generated image display
│   │   └── LoadingSpinner.jsx # Loading animation
│   ├── services/
│   │   └── gemini.js       # Gemini AI API integration
│   ├── App.jsx             # Main application component
│   ├── App.css             # App-level styles
│   ├── index.css           # Global styles and CSS variables
│   └── main.jsx            # Application entry point
├── docs/                   # 📚 Documentation
├── .env                    # Environment variables (API key)
├── .env.example            # Environment template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # You are here!
```

---

## 🛠️ Tech Stack

| Technology | Purpose | Documentation |
|------------|---------|---------------|
| **React 19** | UI Framework | [react.dev](https://react.dev) |
| **Vite 7** | Build Tool & Dev Server | [vitejs.dev](https://vitejs.dev) |
| **Google Gemini AI** | Image Generation | [ai.google.dev](https://ai.google.dev) |
| **CSS3** | Styling & Animations | [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) |

---

## 📚 Documentation

Explore the detailed documentation in the `docs/` folder:

| Document | Description |
|----------|-------------|
| [**FEATURES.md**](docs/FEATURES.md) | Complete feature breakdown with examples |
| [**COMPONENTS.md**](docs/COMPONENTS.md) | React component API reference |
| [**API-PROVIDERS.md**](docs/API-PROVIDERS.md) | Guide to Gemini, DALL-E, Stability AI & more |
| [**PROMPT-GUIDE.md**](docs/PROMPT-GUIDE.md) | How to write effective image prompts |
| [**CUSTOMIZATION.md**](docs/CUSTOMIZATION.md) | Theming and styling guide |
| [**DEPLOYMENT.md**](docs/DEPLOYMENT.md) | Deploy to Vercel, Netlify & more |
| [**TROUBLESHOOTING.md**](docs/TROUBLESHOOTING.md) | Common issues and solutions |
| [**RESOURCES.md**](docs/RESOURCES.md) | Learning resources and links |

---

## 📖 Resources

### Official Documentation
- 📘 [React Documentation](https://react.dev/learn) - Learn React fundamentals
- ⚡ [Vite Guide](https://vitejs.dev/guide/) - Understanding the build tool
- 🤖 [Google AI for Developers](https://ai.google.dev/docs) - Gemini API docs
- 🎨 [Gemini API Cookbook](https://github.com/google-gemini/cookbook) - Code examples

### Learning Platforms
- 🎓 [freeCodeCamp](https://www.freecodecamp.org/) - Free coding courses
- 📺 [Fireship](https://www.youtube.com/@Fireship) - Quick tech explainers
- 🎥 [Web Dev Simplified](https://www.youtube.com/@WebDevSimplified) - React tutorials

### AI & Image Generation
- 🖼️ [Lexica.art](https://lexica.art/) - Prompt inspiration gallery
- 📝 [PromptHero](https://prompthero.com/) - Prompt examples
- 🎨 [Civitai](https://civitai.com/) - AI art community

### Workshop Instructor
- 🌐 [agnelnieves.com](https://agnelnieves.com) - Agnel Nieves' portfolio
- 📧 Contact through the website for workshop questions

> 📖 **See more:** Check out [docs/RESOURCES.md](docs/RESOURCES.md) for a comprehensive resource list.

---

## 🧩 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at `localhost:5173` |
| `npm run build` | Build for production (output in `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Your Google AI Studio API key | ✅ Yes |

### Getting Your API Key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key and paste it in your `.env` file

---

## 🚢 Deployment

Ready to share your app with the world?

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Drag and drop the 'dist' folder to netlify.com
```

> 📖 **See more:** Check out [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment guides.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- 🐛 Report bugs
- 💡 Suggest features
- 🔧 Submit pull requests

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <strong>Built with ❤️ for the University of Chicago Workshop</strong><br>
  <a href="https://agnelnieves.com">agnelnieves.com</a>
</p>
# uchicago-vibe-coding-image-gen
