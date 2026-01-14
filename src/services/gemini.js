import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function generateImage(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp-image-generation" });
    
    const result = await model.generateContent({
      contents: [{
        role: "user",
        parts: [{ text: prompt }]
      }],
      generationConfig: {
        responseModalities: ["image", "text"]
      }
    });

    const response = result.response;
    const parts = response.candidates[0].content.parts;
    
    // Find the image part in the response
    for (const part of parts) {
      if (part.inlineData) {
        const imageData = part.inlineData.data;
        const mimeType = part.inlineData.mimeType;
        return {
          success: true,
          imageUrl: `data:${mimeType};base64,${imageData}`,
          mimeType
        };
      }
    }
    
    throw new Error("No image was generated");
  } catch (error) {
    console.error("Error generating image:", error);
    return {
      success: false,
      error: error.message || "Failed to generate image"
    };
  }
}


