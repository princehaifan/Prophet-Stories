import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Image generation will be mocked.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const generateImageWithImagen = async (prompt: string): Promise<string> => {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `A beautiful, child-friendly illustration for a storybook, in a gentle and colorful style. ${prompt}`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
        throw new Error("Image generation failed or returned no images.");
    }
};

const getMockImage = async (prompt: string): Promise<string> => {
    const seed = prompt.replace(/\s/g, '');
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`https://picsum.photos/seed/${seed}/800/450`);
        }, 1200);
    });
};

export const generateImage = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return getMockImage(prompt);
  }
  return generateImageWithImagen(prompt);
};
