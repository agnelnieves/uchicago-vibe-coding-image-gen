# 🤖 AI Image Generation Providers

A comprehensive guide to different AI providers you can use for image generation.

---

## Table of Contents

- [Google Gemini (Current)](#google-gemini-current)
- [OpenAI DALL-E](#openai-dall-e)
- [Stability AI](#stability-ai)
- [Replicate](#replicate)
- [Hugging Face](#hugging-face)
- [Comparison Table](#comparison-table)
- [Switching Providers](#switching-providers)

---

## Google Gemini (Current)

**This is the provider currently used in this project.**

### Overview

| Property | Value |
|----------|-------|
| **Company** | Google |
| **Model** | `gemini-2.0-flash-exp-image-generation` |
| **Pricing** | Free tier available |
| **Quality** | Good |
| **Speed** | ~5-15 seconds |

### Getting Started

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Create an API key
4. Add to your `.env` file:
   ```
   VITE_GEMINI_API_KEY=your_key_here
   ```

### Code Example

```javascript
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(API_KEY);

async function generateImage(prompt) {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash-exp-image-generation" 
  });
  
  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["image", "text"] }
  });

  const parts = result.response.candidates[0].content.parts;
  for (const part of parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
}
```

### Pros & Cons

| Pros | Cons |
|------|------|
| ✅ Free tier available | ❌ Quality can vary |
| ✅ Easy to set up | ❌ Experimental model |
| ✅ Official Google SDK | ❌ Limited customization |
| ✅ Good documentation | |

### Documentation

- [Google AI for Developers](https://ai.google.dev/docs)
- [Gemini API Cookbook](https://github.com/google-gemini/cookbook)

---

## OpenAI DALL-E

The industry-leading image generation model from OpenAI.

### Overview

| Property | Value |
|----------|-------|
| **Company** | OpenAI |
| **Models** | DALL-E 3, DALL-E 2 |
| **Pricing** | Paid only (~$0.04/image) |
| **Quality** | Excellent |
| **Speed** | ~10-20 seconds |

### Getting Started

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create an account and add payment method
3. Generate an API key
4. Install the SDK: `npm install openai`

### Code Example

```javascript
import OpenAI from 'openai';

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for client-side demo
});

async function generateImage(prompt) {
  const response = await openai.images.generate({
    model: "dall-e-3",
    prompt: prompt,
    n: 1,
    size: "1024x1024",
  });
  
  return response.data[0].url;
}
```

### Pros & Cons

| Pros | Cons |
|------|------|
| ✅ Best prompt adherence | ❌ No free tier |
| ✅ Excellent text rendering | ❌ More expensive |
| ✅ Consistent quality | ❌ Content restrictions |
| ✅ Great documentation | |

### Pricing

| Model | Size | Price |
|-------|------|-------|
| DALL-E 3 | 1024×1024 | $0.040 |
| DALL-E 3 | 1024×1792 | $0.080 |
| DALL-E 3 HD | 1024×1024 | $0.080 |
| DALL-E 2 | 1024×1024 | $0.020 |

### Documentation

- [OpenAI API Reference](https://platform.openai.com/docs/api-reference/images)
- [DALL-E Guide](https://platform.openai.com/docs/guides/images)

---

## Stability AI

The company behind Stable Diffusion, offering powerful image generation APIs.

### Overview

| Property | Value |
|----------|-------|
| **Company** | Stability AI |
| **Models** | SD3, SD3 Turbo, SDXL |
| **Pricing** | Free credits, then paid |
| **Quality** | Excellent |
| **Speed** | ~3-10 seconds |

### Getting Started

1. Go to [Stability AI Platform](https://platform.stability.ai/)
2. Create an account (get free credits!)
3. Generate an API key
4. Use the REST API directly

### Code Example

```javascript
async function generateImage(prompt) {
  const response = await fetch(
    "https://api.stability.ai/v2beta/stable-image/generate/sd3",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "Accept": "image/*"
      },
      body: JSON.stringify({
        prompt: prompt,
        output_format: "png",
        aspect_ratio: "1:1"
      })
    }
  );

  const blob = await response.blob();
  return URL.createObjectURL(blob);
}
```

### Available Models

| Model | Best For | Speed |
|-------|----------|-------|
| **SD3** | Highest quality | Slower |
| **SD3 Turbo** | Fast + quality | Fast |
| **SDXL** | Balanced | Medium |
| **SD 1.6** | Legacy support | Fast |

### Pros & Cons

| Pros | Cons |
|------|------|
| ✅ Free credits to start | ❌ Complex pricing |
| ✅ Multiple models | ❌ Learning curve |
| ✅ Great customization | ❌ Rate limits |
| ✅ Inpainting & upscaling | |

### Documentation

- [Stability AI API Docs](https://platform.stability.ai/docs/api-reference)
- [Model Documentation](https://stability.ai/stable-diffusion)

---

## Replicate

A platform hosting hundreds of AI models, including top image generators.

### Overview

| Property | Value |
|----------|-------|
| **Company** | Replicate |
| **Models** | Flux, SDXL, many more |
| **Pricing** | Pay per compute second |
| **Quality** | Varies by model |
| **Speed** | Varies by model |

### Getting Started

1. Go to [Replicate](https://replicate.com/)
2. Create an account
3. Get your API token
4. Install the SDK: `npm install replicate`

### Code Example

```javascript
import Replicate from 'replicate';

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

async function generateImage(prompt) {
  const output = await replicate.run(
    "black-forest-labs/flux-schnell",
    {
      input: {
        prompt: prompt,
        num_outputs: 1,
        aspect_ratio: "1:1"
      }
    }
  );
  
  return output[0]; // Returns image URL
}
```

### Popular Models on Replicate

| Model | Type | Quality |
|-------|------|---------|
| **Flux Schnell** | Fast generation | Excellent |
| **Flux Dev** | High quality | Best |
| **SDXL** | Stable Diffusion | Great |
| **Kandinsky** | Artistic | Good |

### Pros & Cons

| Pros | Cons |
|------|------|
| ✅ Hundreds of models | ❌ No free tier |
| ✅ Easy model switching | ❌ Cold start delays |
| ✅ Great documentation | ❌ Costs can add up |
| ✅ Flux access | |

### Documentation

- [Replicate Docs](https://replicate.com/docs)
- [Model Explorer](https://replicate.com/explore)

---

## Hugging Face

Open-source AI model hosting with a generous free tier.

### Overview

| Property | Value |
|----------|-------|
| **Company** | Hugging Face |
| **Models** | Many open-source models |
| **Pricing** | Free tier available |
| **Quality** | Varies |
| **Speed** | Can be slow (free tier) |

### Getting Started

1. Go to [Hugging Face](https://huggingface.co/)
2. Create a free account
3. Generate an access token
4. Install the SDK: `npm install @huggingface/inference`

### Code Example

```javascript
import { HfInference } from '@huggingface/inference';

const hf = new HfInference(process.env.HF_TOKEN);

async function generateImage(prompt) {
  const blob = await hf.textToImage({
    model: 'stabilityai/stable-diffusion-xl-base-1.0',
    inputs: prompt,
  });
  
  return URL.createObjectURL(blob);
}
```

### Pros & Cons

| Pros | Cons |
|------|------|
| ✅ Free tier | ❌ Rate limits |
| ✅ Open source models | ❌ Slower on free tier |
| ✅ Great community | ❌ Quality varies |
| ✅ Many model options | |

### Documentation

- [Inference API Docs](https://huggingface.co/docs/api-inference)
- [Model Hub](https://huggingface.co/models)

---

## Comparison Table

| Provider | Free Tier | Quality | Speed | Ease of Use | Best For |
|----------|-----------|---------|-------|-------------|----------|
| **Gemini** | ✅ Yes | Good | Medium | ⭐⭐⭐⭐⭐ | Beginners |
| **DALL-E 3** | ❌ No | Excellent | Medium | ⭐⭐⭐⭐⭐ | Best quality |
| **Stability AI** | ✅ Limited | Excellent | Fast | ⭐⭐⭐⭐ | Customization |
| **Replicate** | ❌ No | Best | Varies | ⭐⭐⭐⭐ | Model variety |
| **Hugging Face** | ✅ Yes | Good | Slow | ⭐⭐⭐ | Experimentation |

---

## Switching Providers

To switch this app to a different provider:

### 1. Install the Provider's SDK

```bash
# For OpenAI
npm install openai

# For Replicate
npm install replicate

# For Hugging Face
npm install @huggingface/inference
```

### 2. Update Environment Variables

Add the new API key to your `.env`:

```
VITE_OPENAI_API_KEY=sk-...
# or
VITE_REPLICATE_API_TOKEN=r8_...
# or
VITE_HF_TOKEN=hf_...
```

### 3. Create a New Service File

Create a new file like `src/services/openai.js` or `src/services/stability.js` with the appropriate code.

### 4. Update the Import in App.jsx

```javascript
// Change this:
import { generateImage } from './services/gemini';

// To this:
import { generateImage } from './services/openai';
```

---

## Recommendations

| Use Case | Recommended Provider |
|----------|---------------------|
| **Learning/Workshop** | Gemini (free + easy) |
| **Production App** | DALL-E 3 or Stability AI |
| **Highest Quality** | DALL-E 3 or Flux |
| **Budget Conscious** | Hugging Face or Gemini |
| **Most Flexibility** | Replicate |

---

<p align="center">
  <a href="../README.md">← Back to README</a>
</p>

