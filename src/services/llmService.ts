import { GoogleGenAI } from '@google/genai';

export class LlmService {
  async summarize(text: string): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('LLM_SERVICE_UNCONFIGURED');
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Please provide a concise summary of the following text. The summary MUST be exactly 3-6 bullet points.\n\nText:\n${text}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || 'No summary generated.';
  }
}
