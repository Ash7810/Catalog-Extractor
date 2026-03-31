export interface UserMessage {
    userId: string;
    message: string;
    timestamp: Date;
}

export interface AIResponse {
    responseId: string;
    message: string;
    timestamp: Date;
}

export interface ChatSession {
    sessionId: string;
    userId: string;
    messages: UserMessage[];
    responses: AIResponse[];
}

export interface GeminiQuery {
    query: string;
    userId: string;
}

export interface GeminiResponse {
    response: string;
    confidence: number;
}