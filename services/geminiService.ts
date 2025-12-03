import { GoogleGenAI } from "@google/genai";

// This service handles AI interactions for the dashboard.
// It is set up to be connected when an API key is available in process.env.API_KEY.

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'dummy-key' });

/**
 * Simulates analyzing a medical document for discharge flags.
 * In a real scenario, this would send the document text/image to Gemini.
 */
export const analyzeDocument = async (text: string) => {
  try {
    if (!process.env.API_KEY) {
      console.warn("No API Key found. Returning mock analysis.");
      return {
        summary: "Mock summary: Patient stable, ready for discharge pending cardiac review.",
        flags: ["Check Troponin levels", "Confirm insurance pre-auth"]
      };
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this medical discharge summary and extract key action items and potential risks: ${text}`,
    });

    return response.text;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    throw error;
  }
};

/**
 * Generate a discharge plan summary based on patient data
 */
export const generateDischargePlan = async (patientData: any) => {
   try {
    if (!process.env.API_KEY) return "Mock discharge plan generated.";
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a patient-friendly discharge plan for: ${JSON.stringify(patientData)}`,
    });
    return response.text;
  } catch (error) {
    console.error("Plan generation failed:", error);
    throw error;
  }
};