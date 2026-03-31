
import { GoogleGenAI } from "@google/genai";
import { Product } from './types';

// Converts a data URL to a Part object for Gemini
const fileToGenerativePart = (dataUrl: string) => {
  const match = dataUrl.match(/^data:(.+);base64,(.+)$/);
  if (!match) {
    throw new Error('Invalid data URL format. Expected "data:mime/type;base64,data".');
  }
  const mimeType = match[1];
  const data = match[2];
  return {
    inlineData: {
      mimeType,
      data,
    },
  };
};

export const extractProductData = async (images: string[]): Promise<Product[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are a product data specialist. Look at these toy catalog pages. For every single product visible across all pages, extract the following information:

    1.  **Name**: The full product name as written, including any codes like (VT) or (A).
    2.  **SKU**: The numerical code found inside the square brackets, for example, [4504].
    3.  **MRP**: The second number in the "Dp/Mrp : 7525/1239" pair. In this example, it would be 1239.
    4.  **Category**: Classify the product into one of the following categories based on the image: "Arts and Crafts", "Toys", "Soft Toys", "Books", "Infants", "Scooter", "Games", "Sports", "Wooden Toys", or "RC Cars".
    5.  **Description**: A fun, 2-sentence description suitable for an online toy shop.

    Your final output must be ONLY a clean JSON array of objects. Do not include any introductory text, closing remarks, or markdown formatting like \`\`\`json. Ensure every product from every page is included in the array.
  `;

  try {
    const imageParts = images.map(fileToGenerativePart);

    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ text: prompt }, ...imageParts] }],
    });
    
    const text = response.text;
    if (!text) {
        throw new Error("Received an empty response from the API.");
    }
    
    const cleanedText = text.replace(/^```json\s*|```\s*$/g, '').trim();

    try {
        const jsonData = JSON.parse(cleanedText);
        return jsonData as Product[];
    } catch (e) {
        console.error("Failed to parse JSON from API response:", cleanedText);
        throw new Error("The API returned data in an invalid JSON format. Please try again.");
    }
  } catch(e) {
      console.error("Error calling Gemini API:", e);
      if (e instanceof Error) {
        throw new Error(`An error occurred while communicating with the API: ${e.message}`);
      }
      throw new Error("An unknown error occurred during the API call.");
  }
};
