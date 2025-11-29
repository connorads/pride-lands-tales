import { GoogleGenAI, Type } from "@google/genai";
import { Story, StoryParams } from "../types";

// Helper to clean JSON string if the model wraps it in markdown code blocks
const cleanJsonString = (str: string): string => {
  return str.replace(/^```json\s*/, '').replace(/\s*```$/, '');
};

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStoryStructure = async (params: StoryParams): Promise<Story> => {
  const prompt = `
    Write a short bedtime story for a child named ${params.childName}.
    The main character is a ${params.protagonist}.
    The story should be set in the African Savanna, similar to the world of The Lion King.
    The theme of the story is: ${params.theme}.
    The setting includes: ${params.setting}.
    
    The story should be exactly 4 pages long. 
    Each page should have a paragraph of text (approx 40-60 words) and a detailed image prompt describing the scene for an illustrator.
    The image prompt must be descriptive, specifying the character's appearance, the background, and the lighting (warm, sunset, magical).
    
    Return the result as a JSON object with a 'title' and a 'pages' array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            pages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  imagePrompt: { type: Type.STRING }
                },
                required: ["text", "imagePrompt"]
              }
            }
          },
          required: ["title", "pages"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text returned from model");
    
    return JSON.parse(cleanJsonString(text)) as Story;
  } catch (error) {
    console.error("Error generating story text:", error);
    throw error;
  }
};

export const generateIllustration = async (prompt: string): Promise<string> => {
  const enhancedPrompt = `Disney animation style, digital art, vibrant colors, soft lighting, cute, detailed background, 4k. ${prompt}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [{ text: enhancedPrompt }]
      }
    });

    // Check for inline data (base64)
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating illustration:", error);
    // Return a placeholder or re-throw
    return "https://picsum.photos/1024/1024?blur=5"; 
  }
};