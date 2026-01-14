# Image Generator

A modern React web app that generates images using Google's Gemini AI.

![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-6-purple)
![Gemini](https://img.shields.io/badge/Gemini-AI-green)

## Features

- 🎨 Generate images from text prompts
- ⚡ Fast and responsive UI
- 💾 Download generated images
- 🎯 Clean, modern design

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google AI Studio API key

### Installation

1. Clone the repository and navigate to the project:
   ```bash
   cd Image-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your API key:
   - Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey)
   - Open the `.env` file and replace `your_api_key_here` with your actual API key:
     ```
     VITE_GEMINI_API_KEY=your_actual_api_key
     ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## Usage

1. Enter a descriptive prompt for the image you want to generate
2. Click "Generate" and wait for the AI to create your image
3. Download your generated image with the download button

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Google Gemini AI** - Image generation
- **CSS** - Styling

## License

MIT
