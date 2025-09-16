// gemini.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = "AIzaSyCMnKW5G2ary7o7YQR2WSj-n4eZ3BnKPLU";

async function main(prompt) {
  const ai = new GoogleGenerativeAI(GEMINI_API_KEY);

  // ✅ Use a text model
  const model = "gemini-1.5-flash";

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: String(prompt), // ✅ ensure it's always string
        },
      ],
    },
  ];

  const config = {
    maxOutputTokens: 512,
  };

  // ✅ Correct model + streaming call
  const modelInstance = ai.getGenerativeModel({ model });
  const response = await modelInstance.generateContentStream({
    contents,
    generationConfig: config,
  });

  let finalText = "";

  for await (const chunk of response.stream) {
    const chunkText = chunk.text();
    if (chunkText) {
      finalText += chunkText;
    }
  }

  return finalText.trim();
}

export default main;
