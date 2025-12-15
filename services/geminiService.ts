import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserPreferences, Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recommendationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    category: { 
      type: Type.STRING, 
      enum: ["COOKING", "DELIVERY", "EAT_OUT"],
      description: "Type of the recommendation" 
    },
    name: { type: Type.STRING, description: "Name of the dish or restaurant type" },
    description: { type: Type.STRING, description: "Short appetizing description" },
    reasoning: { 
      type: Type.STRING, 
      description: "Why this matches the user's request. If the user provided an 'Additional Request', you MUST explicitly explain how this recommendation satisfies that specific request." 
    },
    timeEstimate: { type: Type.STRING, description: "Estimated time (e.g., '요리 30분', '배달 40분')" },
    difficultyOrAccessibility: { type: Type.STRING, description: "Effort level or accessibility (e.g., '쉬움', '맛집 많음', '배달 빠름')" },
    calories: { type: Type.STRING, description: "Approximate calories" },
    components: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "For Cooking: Ingredients list. For Delivery/Eat Out: Recommended specific menu items to order." 
    },
    guide: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "For Cooking: Step-by-step instructions. For Delivery/Eat Out: Tips for ordering, finding good places, or what to look for."
    }
  },
  required: ["category", "name", "description", "reasoning", "timeEstimate", "difficultyOrAccessibility", "components", "guide", "calories"],
};

const responseSchema: Schema = {
  type: Type.ARRAY,
  items: recommendationSchema,
};

export const generateDinnerRecommendations = async (prefs: UserPreferences): Promise<Recommendation[]> => {
  const prompt = `
    You are a professional Korean menu planner and food consultant.
    Suggest 3 distinct dinner menus based on the user's preferences.
    
    User Context:
    - Preferred Dining Method: ${prefs.diningOption} (If 'ANY', suggest a mix of Cooking, Delivery, or Eating Out based on the vibe)
    - Cuisine Style: ${prefs.cuisine}
    - Spiciness: ${prefs.spiciness}
    - Mood: ${prefs.mood}
    - Additional Request (Free Text): "${prefs.additionalRequest || "None"}"

    Rules:
    1. If the user chose 'Cooking', provide recipes.
    2. If 'Delivery', recommend dishes popular for delivery in Korea and tips on what to look for (e.g., "Review event items").
    3. If 'Eat Out', recommend types of restaurants or dishes best eaten at a restaurant (e.g., K-BBQ).
    4. "Additional Request" is free text. It may contain allergies, budget ("under 10,000 won"), specific cravings ("something hot"), or exclusions ("no flour"). STRICTLY ADHERE to this.
    5. **CRITICAL:** If an "Additional Request" is provided, the 'reasoning' field MUST explicitly explain how this recommendation satisfies that specific request (e.g., "You asked for something spicy, so I chose...").
    6. Ensure the recommendations are culturally appropriate for a Korean dinner context.
    7. The response MUST be in Korean (Hangul).
    8. Return strictly JSON matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, 
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No data returned from AI");
    
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};