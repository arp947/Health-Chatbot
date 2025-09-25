"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeImage = exports.uploadMiddleware = void 0;
const generative_ai_1 = require("@google/generative-ai");
const logger_1 = require("../utils/logger");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
// Initialize Gemini API
const genAI = new generative_ai_1.GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyCJ9rq74_Fft04HAjPilJo2GDuYNH2YDTE");
// Configure multer for image uploads
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path_1.default.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        if (mimetype && extname) {
            return cb(null, true);
        }
        else {
            cb(new Error("Only image files are allowed"));
        }
    },
});
exports.uploadMiddleware = upload.single("image");
const analyzeImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image file provided" });
        }
        const { language = 'en' } = req.body;
        logger_1.logger.info("Analyzing uploaded image:", {
            filename: req.file.originalname,
            size: req.file.size,
            mimetype: req.file.mimetype,
            language: language,
        });
        // Convert image buffer to base64
        const imageBase64 = req.file.buffer.toString("base64");
        const mimeType = req.file.mimetype;
        // Use Gemini Vision model for image analysis
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
        // Language-specific prompts
        const languageMap = {
            'en': 'English',
            'hi': 'Hindi',
            'or': 'Odia'
        };
        const responseLanguage = languageMap[language] || 'English';
        let prompt;
        if (language === 'hi') {
            prompt = `आप एक AI स्वास्थ्य सहायक हैं जो एक चिकित्सा छवि का विश्लेषण कर रहे हैं। कृपया केवल हिंदी में प्रदान करें:

1. **दृश्य अवलोकन**: छवि में आप क्या देख सकते हैं इसका वर्णन करें
2. **संभावित स्थितियां**: संभावित स्वास्थ्य स्थितियों की सूची बनाएं (अस्वीकरण के साथ)
3. **सामान्य लक्षण**: पहचानी गई स्थितियों से जुड़े लक्षणों का वर्णन करें
4. **रोकथाम के सुझाव**: पहचानी गई स्थितियों के लिए सामान्य रोकथाम सलाह दें
5. **चिकित्सा सलाह**: पेशेवर चिकित्सा सहायता कब लेनी चाहिए इसकी सिफारिश करें

महत्वपूर्ण अस्वीकरण:
- यह कोई चिकित्सा निदान नहीं है
- उचित निदान और उपचार के लिए हमेशा स्वास्थ्य पेशेवरों से सलाह लें
- यह विश्लेषण केवल शिक्षा के उद्देश्य से है
- गंभीर लक्षणों के लिए तुरंत चिकित्सा सहायता लें

कृपया अपने विश्लेषण में विस्तृत लेकिन सावधान रहें।`;
        }
        else if (language === 'or') {
            prompt = `ଆପଣ ଏକ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ ଯାହା ଏକ ଚିକିତ୍ସା ଛବିର ବିଶ୍ଳେଷଣ କରୁଛନ୍ତି। ଦୟାକରି କେବଳ ଓଡିଆରେ ପ୍ରଦାନ କରନ୍ତୁ:

1. **ଦୃଶ୍ୟ ଅବଲୋକନ**: ଛବିରେ ଆପଣ କଣ ଦେଖିପାରିବେ ତାହାର ବର୍ଣନା କରନ୍ତୁ
2. **ସମ୍ଭାବ୍ୟ ଅବସ୍ଥା**: ସମ୍ଭାବ୍ୟ ସ୍ୱାସ୍ଥ୍ୟ ଅବସ୍ଥାର ସୂଚୀ ବନାନ୍ତୁ (ଅସ୍ବୀକାର ସହିତ)
3. **ସାଧାରଣ ଲକ୍ଷଣ**: ଚିହ୍ନିତ ଅବସ୍ଥା ସାଥେ ଜଡ଼ିତ ଲକ୍ଷଣଗୁଡ଼ିକର ବର୍ଣନା କରନ୍ତୁ
4. **ରୋକଥାମ ସୁଝାବ**: ଚିହ୍ନିତ ଅବସ୍ଥା ପାଇଁ ସାଧାରଣ ରୋକଥାମ ସଲାହ ଦିଅନ୍ତୁ
5. **ଚିକିତ୍ସା ସଲାହ**: ପେଶାଦାର ଚିକିତ୍ସା ସାହାଯ୍ୟ କେବେ ନେବାକୁ ହେବ ତାହାର ସିଫାରିଶ କରନ୍ତୁ

ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଅସ୍ବୀକାର:
- ଏହା କୌଣସି ଚିକିତ୍ସା ନିରାକରଣ ନୁହେଁ
- ଉପଯୁକ୍ତ ନିରାକରଣ ଏବଂ ଚିକିତ୍ସା ପାଇଁ ସର୍ବଦା ସ୍ୱାସ୍ଥ୍ୟ ପେଶାଦାରମାନଙ୍କ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ
- ଏହି ବିଶ୍ଳେଷଣ କେବଳ ଶିକ୍ଷା ଉଦ୍ଦେଶ୍ୟରେ
- ଗମ୍ଭୀର ଲକ୍ଷଣ ପାଇଁ ତୁରନ୍ତ ଚିକିତ୍ସା ସାହାଯ୍ୟ ନିଅନ୍ତୁ

ଦୟାକରି ଆପଣଙ୍କ ବିଶ୍ଳେଷଣରେ ବିସ୍ତୃତ କିନ୍ତୁ ସାବଧାନ ରହନ୍ତୁ।`;
        }
        else {
            prompt = `You are an AI health assistant analyzing a medical image. Please provide:

1. **Visual Observations**: Describe what you can see in the image
2. **Possible Conditions**: List potential health conditions that might be related to what's shown (with disclaimers)
3. **Common Symptoms**: Describe typical symptoms associated with any conditions you identify
4. **Prevention Tips**: Provide general prevention advice for the identified conditions
5. **Medical Advice**: Recommend when to seek professional medical help

IMPORTANT DISCLAIMERS:
- This is not a medical diagnosis
- Always consult healthcare professionals for proper diagnosis and treatment
- This analysis is for educational purposes only
- Seek immediate medical attention for serious symptoms

Please be thorough but cautious in your analysis.`;
        }
        const imagePart = {
            inlineData: {
                data: imageBase64,
                mimeType: mimeType,
            },
        };
        // Try multiple models for image analysis
        const modelNames = ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-2.0-flash"];
        let response;
        for (const modelName of modelNames) {
            try {
                const testModel = genAI.getGenerativeModel({ model: modelName });
                const result = await testModel.generateContent([prompt, imagePart]);
                response = result.response.text();
                logger_1.logger.info(`Image analysis successful with model: ${modelName}`);
                break;
            }
            catch (error) {
                logger_1.logger.warn(`Image analysis failed with ${modelName}:`, error.message);
                continue;
            }
        }
        if (!response) {
            throw new Error("All image analysis models failed");
        }
        logger_1.logger.info("Image analysis completed successfully");
        res.json({
            success: true,
            analysis: response,
            metadata: {
                filename: req.file.originalname,
                size: req.file.size,
                analyzedAt: new Date().toISOString(),
            },
        });
    }
    catch (error) {
        logger_1.logger.error("Error analyzing image:", error);
        res.status(500).json({
            success: false,
            message: "Error analyzing image",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.analyzeImage = analyzeImage;
