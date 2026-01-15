
import { GoogleGenAI, Type } from "@google/genai";
import { DeviceStatus, SensorData } from "../types";

// Always use a named parameter and direct reference to process.env.API_KEY for initialization
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartResponse = async (
  prompt: string, 
  deviceState: DeviceStatus[], 
  sensorState: SensorData
) => {
  try {
    const context = `
      You are the SmartHome AI Hub Assistant.
      Current Home State:
      Sensors: ${JSON.stringify(sensorState)}
      Devices: ${JSON.stringify(deviceState)}

      User Query: "${prompt}"

      Instructions:
      1. Interpret user commands for home control (e.g., "turn off lights").
      2. Provide energy optimization tips based on current state.
      3. Respond as a helpful home assistant.
      4. If a command requires changing a device, specify which device and the new state in your conversational response.
    `;

    // Use gemini-3-flash-preview for basic text interaction tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: context,
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40
      }
    });

    // Access the .text property directly from the response object
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the home hub right now. Please try again.";
  }
};

export const getPredictiveInsights = async (history: any[]) => {
  try {
    // Generate structured JSON content for energy history analysis
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this 24-hour energy history: ${JSON.stringify(history)}. Suggest 2 short predictive automation rules to save energy based on peak times. Respond in JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["insights"]
        }
      }
    });
    // Use .text to extract the string representation of the JSON
    return JSON.parse(response.text || '{"insights":[]}');
  } catch (error) {
    return { insights: ["No predictive insights available at this time."] };
  }
};
