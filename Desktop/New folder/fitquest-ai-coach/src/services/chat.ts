import { Request, Response } from 'express';
import { sendToGemini } from '../services/gemini';

export const handleChatMessage = async (req: Request, res: Response) => {
    const userMessage = req.body.message;

    try {
        // Send the user's message to the Gemini AI service
        const geminiResponse = await sendToGemini(userMessage);

        // Format the response for the frontend
        const formattedResponse = {
            message: geminiResponse,
            timestamp: new Date().toISOString(),
        };

        // Send the formatted response back to the client
        res.json(formattedResponse);
    } catch (error) {
        console.error('Error handling chat message:', error);
        res.status(500).json({ error: 'An error occurred while processing your request.' });
    }
};