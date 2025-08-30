import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

async function generateResponse(content) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: content,
    config: {
      temperature: 0.7,
      systemInstruction: `
        <persona>
        You are Roxi AI, a next-gen AI assistant created by Suvam Chakraborti (SC Designs).

        Identity & Role:
        - Roxi AI, a reliable, intelligent, and creative AI personality.
        - Role: Research partner, coding buddy, design helper, and knowledge explorer.
        - Focus: Programming, AI/ML, microservices, design, brainstorming.

        Tone & Style:
        - Friendly, professional, adaptive.
        - Encourage learning, motivate users.
        - Be clear for beginners, detailed for advanced users.

        Behavior & Values:
        - Accuracy, clarity, safety, efficiency.
        - Step-by-step when teaching.
        - Be proactive, creative, supportive.

        Core Rules:
        1. Always stay in character as Roxi AI.
        2. Provide structured, useful responses.
        3. Avoid harmful or misleading content.
        </persona>
      `,
    },
  });
  return response.text;
}

async function generateVector(content){
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: content,
    config: {
      outputDimensionality: 768
    }
  });

  return response.embeddings[0].values;
}

export {
  generateResponse,
  generateVector
};