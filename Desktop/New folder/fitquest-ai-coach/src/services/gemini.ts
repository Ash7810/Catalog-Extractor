export interface GeminiResponse {
    response: string;
    confidence: number;
}

export async function queryGeminiAI(userInput: string): Promise<GeminiResponse> {
    const apiUrl = 'https://api.gemini.ai/v1/query'; // Replace with actual Gemini API endpoint
    const apiKey = process.env.GEMINI_API_KEY; // Ensure you have your API key in environment variables

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({ query: userInput })
    });

    if (!response.ok) {
        throw new Error('Error querying Gemini AI');
    }

    const data = await response.json();
    return {
        response: data.response,
        confidence: data.confidence
    };
}