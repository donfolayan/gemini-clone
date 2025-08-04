import { GoogleGenerativeAI } from "@google/generative-ai";

async function main(prompt, onChunk = null) {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash-lite",
    tools: [{ googleSearch: {} }],
    systemInstruction: "You are a helpful AI assistant."
  });

  try {
    const request = {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    };
    
    const result = await model.generateContentStream(request);
    
    let fullResponse = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      
      if (onChunk) {
        onChunk(chunkText);
      }
      
      fullResponse += chunkText;
    }
    
    return fullResponse;
  } catch (error) {
    console.error("Error generating content:", error);
    
    // Handle specific quota errors
    if (error.message.includes('429') || error.message.includes('quota')) {
      throw new Error("API quota exceeded. Please try again later or upgrade your plan.");
    }
    
    throw error;
  }
}

export default main;