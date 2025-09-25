"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChatHistory = exports.getChatSession = exports.getSessionHistory = exports.sendMessage = exports.createChatSession = void 0;
const ChatSession_1 = require("../models/ChatSession");
const generative_ai_1 = require("@google/generative-ai");
const uuid_1 = require("uuid");
const logger_1 = require("../utils/logger");
const mongoose_1 = require("mongoose");
// Initialize Gemini API
const genAI = new generative_ai_1.GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyCJ9rq74_Fft04HAjPilJo2GDuYNH2YDTE");
// Create a new chat session
const createChatSession = async (req, res) => {
    try {
        // Create dummy user for demo
        const userId = new mongoose_1.Types.ObjectId();
        // Generate a unique sessionId
        const sessionId = (0, uuid_1.v4)();
        const session = new ChatSession_1.ChatSession({
            sessionId,
            userId,
            startTime: new Date(),
            status: "active",
            messages: [],
        });
        await session.save();
        res.status(201).json({
            message: "Chat session created successfully",
            sessionId: session.sessionId,
        });
    }
    catch (error) {
        logger_1.logger.error("Error creating chat session:", error);
        res.status(500).json({
            message: "Error creating chat session",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.createChatSession = createChatSession;
// Send a message in the chat session
const sendMessage = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const { message, language = 'en' } = req.body;
        const userId = new mongoose_1.Types.ObjectId(); // Demo user
        logger_1.logger.info("Processing message:", { sessionId, message, language });
        // Find session by sessionId
        const session = await ChatSession_1.ChatSession.findOne({ sessionId });
        if (!session) {
            logger_1.logger.warn("Session not found:", { sessionId });
            return res.status(404).json({ message: "Session not found" });
        }
        let prompt;
        if (language === 'hi') {
            prompt = `आप एक स्वास्थ्य चैटबॉट हैं। केवल हिंदी में जवाब दें। प्रश्न: ${message}\n\nहिंदी में विस्तार से जवाब दें।`;
        }
        else if (language === 'or') {
            prompt = `ଆପଣ ଏକ ସ୍ୱାସ୍ଥ୍ୟ ଚାଟବଟ୍। କେବଳ ଓଡିଆରେ ଉତ୍ତର ଦିଅନ୍ତୁ। ପ୍ରଶ୍ନ: ${message}\n\nଓଡିଆରେ ବିସ୍ତୃତ ଉତ୍ତର ଦିଅନ୍ତୁ।`;
        }
        else {
            prompt = `You are a health chatbot. Question: ${message}\n\nProvide detailed health information.`;
        }
        // Check if query is health-related first
        const healthCheckPrompt = `Is this question related to health, medicine, diseases, symptoms, medical conditions, or healthcare? Answer only "YES" or "NO".
Question: ${message}`;
        const modelNames = [
            "gemini-1.5-pro",
            "gemini-2.0-flash",
            "gemini-pro-latest",
            "gemini-1.5-flash"
        ];
        let model;
        for (const modelName of modelNames) {
            try {
                model = genAI.getGenerativeModel({ model: modelName });
                await model.generateContent("test");
                logger_1.logger.info(`Using model: ${modelName}`);
                break;
            }
            catch (error) {
                logger_1.logger.warn(`Model ${modelName} failed:`, error.message);
                continue;
            }
        }
        if (!model) {
            throw new Error("All models failed");
        }
        const healthCheckResult = await model.generateContent(healthCheckPrompt);
        const isHealthRelated = healthCheckResult.response.text().trim().toUpperCase().includes("YES");
        let response;
        if (!isHealthRelated) {
            const redirectMessages = {
                'en': "I'm a health chatbot designed to help with medical and health-related questions. Please ask me about diseases, symptoms, health conditions, prevention, or general health information.",
                'hi': "मैं एक स्वास्थ्य चैटबॉट हूं जो चिकित्सा और स्वास्थ्य संबंधी प्रश्नों में मदद करने के लिए डिज़ाइन किया गया है। कृपया मुझसे बीमारियों, लक्षणों, स्वास्थ्य स्थितियों, रोकथाम, या सामान्य स्वास्थ्य जानकारी के बारे में पूछें।",
                'or': "ମୁଁ ଏକ ସ୍ୱାସ୍ଥ୍ୟ ଚାଟବଟ୍ ଯାହା ଚିକିତ୍ସା ଏବଂ ସ୍ୱାସ୍ଥ୍ୟ ସମ୍ବନ୍ଧୀୟ ପ୍ରଶ୍ନରେ ସାହାଯ୍ୟ କରିବା ପାଇଁ ଡିଜାଇନ୍ କରାଯାଇଛି। ଦୟାକରି ମୋତେ ରୋଗ, ଲକ୍ଷଣ, ସ୍ୱାସ୍ଥ୍ୟ ଅବସ୍ଥା, ରୋକଥାମ, କିମ୍ବା ସାଧାରଣ ସ୍ୱାସ୍ଥ୍ୟ ସୂଚନା ବିଷୟରେ ପଚାରନ୍ତୁ।"
            };
            response = redirectMessages[language] || redirectMessages['en'];
        }
        else {
            const result = await model.generateContent(prompt);
            response = result.response.text();
        }
        // Response already generated above
        logger_1.logger.info("Generated response:", response);
        // Add message to session history
        session.messages.push({
            role: "user",
            content: message,
            timestamp: new Date(),
        });
        session.messages.push({
            role: "assistant",
            content: response,
            timestamp: new Date(),
            metadata: {
                healthQuery: true,
            },
        });
        // Save the updated session
        await session.save();
        logger_1.logger.info("Session updated successfully:", { sessionId });
        // Return the response
        res.json({
            response,
            message: response,
            metadata: {
                healthQuery: true,
            },
        });
    }
    catch (error) {
        logger_1.logger.error("Error in sendMessage:", error);
        res.status(500).json({
            message: "Error processing message",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.sendMessage = sendMessage;
// Get chat session history
const getSessionHistory = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const userId = new mongoose_1.Types.ObjectId(); // Demo user
        const session = (await ChatSession_1.ChatSession.findById(sessionId).exec());
        if (!session) {
            return res.status(404).json({ message: "Session not found" });
        }
        res.json({
            messages: session.messages,
            startTime: session.startTime,
            status: session.status,
        });
    }
    catch (error) {
        logger_1.logger.error("Error fetching session history:", error);
        res.status(500).json({ message: "Error fetching session history" });
    }
};
exports.getSessionHistory = getSessionHistory;
const getChatSession = async (req, res) => {
    try {
        const { sessionId } = req.params;
        logger_1.logger.info(`Getting chat session: ${sessionId}`);
        const chatSession = await ChatSession_1.ChatSession.findOne({ sessionId });
        if (!chatSession) {
            logger_1.logger.warn(`Chat session not found: ${sessionId}`);
            return res.status(404).json({ error: "Chat session not found" });
        }
        logger_1.logger.info(`Found chat session: ${sessionId}`);
        res.json(chatSession);
    }
    catch (error) {
        logger_1.logger.error("Failed to get chat session:", error);
        res.status(500).json({ error: "Failed to get chat session" });
    }
};
exports.getChatSession = getChatSession;
const getChatHistory = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const userId = new mongoose_1.Types.ObjectId(); // Demo user
        // Find session by sessionId instead of _id
        const session = await ChatSession_1.ChatSession.findOne({ sessionId });
        if (!session) {
            return res.status(404).json({ message: "Session not found" });
        }
        res.json(session.messages);
    }
    catch (error) {
        logger_1.logger.error("Error fetching chat history:", error);
        res.status(500).json({ message: "Error fetching chat history" });
    }
};
exports.getChatHistory = getChatHistory;
