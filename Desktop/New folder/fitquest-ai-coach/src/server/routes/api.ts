import express from 'express';
import { handleChatRequest } from '../../services/chat';

const router = express.Router();

// Route for handling chat messages
router.post('/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const response = await handleChatRequest(userMessage);
        res.json({ response });
    } catch (error) {
        console.error('Error handling chat request:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;