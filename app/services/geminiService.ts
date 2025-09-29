import { GenerativeModel, GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI with your API key
const GEMINI_API_KEY = "AIzaSyA5uyFOlwZGUBCCl7Pnw-zs7CiOH9rFlmA";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Initialize the model
let model: GenerativeModel;

try {
  model = genAI.getGenerativeModel({ model: "gemini-pro" });
} catch (error) {
  console.error("Failed to initialize Gemini model:", error);
  model = null as any;
}

/**
 * Generate detailed information about an organism
 * @param organismName - The name of the organism
 * @returns Promise resolving to detailed information about the organism
 */
export const getOrganismDetails = async (organismName: string) => {
  if (!model) {
    throw new Error("Gemini model not initialized");
  }

  try {
    const prompt = `Provide detailed scientific information about ${organismName} in the following JSON format:
{
  "name": "${organismName}",
  "scientificName": "[scientific name]",
  "category": "[Plant/Animal/Fungi/Insect/Bird/Mammal/etc.]",
  "description": "[comprehensive description including habitat, behavior, and key characteristics]",
  "characteristics": [
    "[key characteristic 1]",
    "[key characteristic 2]",
    "[key characteristic 3]",
    "[key characteristic 4]"
  ],
  "habitat": "[detailed habitat information]",
  "uses": [
    "[use/benefit 1]",
    "[use/benefit 2]",
    "[use/benefit 3]"
  ],
  "funFacts": [
    "[interesting fact 1]",
    "[interesting fact 2]",
    "[interesting fact 3]"
  ],
  "conservationStatus": "[conservation status if applicable]"
}

Ensure all fields are filled with accurate, detailed information. If you don't have specific information for any field, provide the most accurate general information available.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Try to parse the JSON response
    try {
      // Extract JSON from markdown code blocks if present
      let jsonString = text;
      if (text.startsWith("```json")) {
        jsonString = text.substring(7, text.length - 3);
      } else if (text.startsWith("```")) {
        jsonString = text.substring(3, text.length - 3);
      }
      
      const organismData = JSON.parse(jsonString);
      return { data: organismData, error: null };
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", text);
      throw new Error("Failed to parse AI response");
    }
  } catch (error) {
    console.error("Error generating organism details:", error);
    return { data: null, error };
  }
};

/**
 * Generate a fun fact about an organism
 * @param organismName - The name of the organism
 * @returns Promise resolving to a fun fact about the organism
 */
export const getFunFact = async (organismName: string) => {
  if (!model) {
    throw new Error("Gemini model not initialized");
  }

  try {
    const prompt = `Share an interesting and educational fun fact about ${organismName}. 
    The fact should be surprising, engaging, and scientifically accurate. 
    Keep it concise, around 1-2 sentences.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return { data: text.trim(), error: null };
  } catch (error) {
    console.error("Error generating fun fact:", error);
    return { data: null, error };
  }
};

/**
 * Generate a comparison between two organisms
 * @param organism1 - The first organism name
 * @param organism2 - The second organism name
 * @returns Promise resolving to a comparison between the two organisms
 */
export const compareOrganisms = async (organism1: string, organism2: string) => {
  if (!model) {
    throw new Error("Gemini model not initialized");
  }

  try {
    const prompt = `Compare ${organism1} and ${organism2}. 
    Highlight their key similarities and differences in terms of:
    1. Physical characteristics
    2. Habitat and distribution
    3. Ecological role
    4. Unique adaptations
    5. Conservation status (if applicable)
    
    Present the information in a clear, structured format that's easy to understand.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return { data: text, error: null };
  } catch (error) {
    console.error("Error comparing organisms:", error);
    return { data: null, error };
  }
};