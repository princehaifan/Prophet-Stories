
import { GoogleGenAI, Type } from "@google/genai";
import type { GeneratedContent } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a mock service.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    story: {
      type: Type.ARRAY,
      description: "An array of 5 story pages.",
      items: {
        type: Type.OBJECT,
        properties: {
          page_no: { type: Type.INTEGER, description: "The page number, starting from 1." },
          text: { type: Type.STRING, description: "The paragraph of text for this page. Must be simple and for a child aged 6-12." },
          image_prompt: { type: Type.STRING, description: "A simple prompt for an image generator, e.g., 'Young Prophet Yusuf standing by a well'." }
        },
        required: ["page_no", "text", "image_prompt"]
      }
    },
    quiz: {
      type: Type.ARRAY,
      description: "An array of 4 quiz questions.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING, description: "The quiz question." },
          options: {
            type: Type.ARRAY,
            description: "An array of exactly 4 possible string answers.",
            items: { type: Type.STRING }
          },
          correct_answer: { type: Type.STRING, description: "The correct answer from the options array." }
        },
        required: ["question", "options", "correct_answer"]
      }
    }
  },
  required: ["story", "quiz"]
};


const generateStoryAndQuizWithGemini = async (prophetName: string): Promise<GeneratedContent> => {
  const prophetNameToUse = prophetName.replace(" ﷺ", "");

  const prompt = `You are a master storyteller for children aged 6-12. Your task is to generate a short, engaging, and age-appropriate story about Prophet ${prophetNameToUse}, peace be upon him. The story must be accurate and respectful. After the story, create a simple quiz to test comprehension. Provide the output in the specified JSON format.

The story should be broken down into exactly 5 pages. Each page needs a short paragraph of text and a simple, descriptive prompt for an illustration that a different AI can use to generate an image.

The quiz should have 4 multiple-choice questions. Each question must have 4 options, and one must be the correct answer. The questions should be directly related to the story you just told. Do not include phrases like 'Based on the story...' in the questions.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  const jsonText = response.text;
  const parsedJson = JSON.parse(jsonText);

  // Basic validation
  if (!parsedJson.story || !parsedJson.quiz || parsedJson.story.length !== 5 || parsedJson.quiz.length !== 4) {
      throw new Error("Received malformed content from API");
  }

  return parsedJson;
};


const getMockContent = (prophetName: string): GeneratedContent => {
    return {
        story: Array.from({ length: 5 }, (_, i) => ({
            page_no: i + 1,
            text: `This is page ${i + 1} of the story about Prophet ${prophetName}. It's a wonderful tale of faith and courage that inspires everyone.`,
            image_prompt: `A beautiful illustration of Prophet ${prophetName} on page ${i+1}.`
        })),
        quiz: Array.from({ length: 4 }, (_, i) => ({
            question: `What is question number ${i + 1} about Prophet ${prophetName}?`,
            options: ['Option A', 'Option B', 'Correct Answer', 'Option D'],
            correct_answer: 'Correct Answer'
        }))
    };
};

export const generateStoryAndQuiz = async (prophetName: string): Promise<GeneratedContent> => {
  if (!process.env.API_KEY) {
    return new Promise(resolve => setTimeout(() => resolve(getMockContent(prophetName)), 1500));
  }
  return generateStoryAndQuizWithGemini(prophetName);
};
