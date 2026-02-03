import { GoogleGenAI } from '@google/genai';
import { GeneratedFile } from '../types';

export const generatePythonSolution = async (): Promise<GeneratedFile[]> => {
  if (!process.env.API_KEY) {
    throw new Error('Gemini API Key missing');
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    I need a simple, "human-coded" Python solution for a job interview task.
    Task: Create a Binance Futures Testnet Trading Bot.
    
    Requirements:
    1. Language: Python 3.x
    2. Place MARKET and LIMIT orders (BUY/SELL).
    3. Input: symbol, side, type, quantity, price via CLI (argparse).
    4. Output: Clear order summary and response logging.
    5. Structure: 
       - bot/client.py (Binance API wrapper using 'requests' library)
       - bot/orders.py (Order logic)
       - main.py (CLI entry point)
       - README.md (Setup instructions)
    
    Constraint: Make the code simple, readable, and robust. Add comments.
    
    Return the response as a JSON array of objects with keys: "filename", "language", "content".
    Do not use markdown code blocks in the content strings.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-latest',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedFile[];
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};