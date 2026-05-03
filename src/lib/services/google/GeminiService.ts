import { GoogleGenAI } from '@google/genai';

// Initialize the SDK. It automatically picks up the GEMINI_API_KEY from process.env if available.
// In a Vite app, process.env is usually not available on the client directly unless polyfilled or defined in vite.config.ts
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const GeminiService = {
  /**
   * Summarize a task or thread using Gemini
   */
  async summarize(text: string): Promise<string> {
    if (!apiKey) return "Gemini API key is missing. Cannot summarize.";
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Summarize the following task update briefly and identify any blockers:\n\n${text}`,
      });
      return response.text || "No summary generated.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Failed to generate summary.";
    }
  },

  /**
   * Suggest prioritization based on context
   */
  async suggestPriority(taskDescription: string): Promise<string> {
      if (!apiKey) return "Unprioritized";
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `Given this task: "${taskDescription}", suggest a priority (Low, Medium, High, Critical) and briefly explain why in one sentence.`,
        });
        return response.text || "Medium";
      } catch (error) {
        console.error("Gemini Error:", error);
        return "Medium";
      }
  }
};
