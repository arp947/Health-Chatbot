import { Tolgee, DevTools, FormatSimple } from "@tolgee/web";

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatSimple())
  .init({
    language: "en",
    apiUrl: "https://app.tolgee.io",
    apiKey: "tgpak_gizdomrzl43gmojxmjwhcnltgy4xenlhojywo4lsnvtdcnzznjqq",
    defaultLanguage: "en",
    fallbackLanguage: "en",
    availableLanguages: ["en", "hi", "or"],
  });

export const LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "or", name: "Odia", flag: "🇮🇳" },
];

// Translation keys
export const translations = {
  // Common
  "common.loading": "Loading...",
  "common.error": "Error",
  "common.success": "Success",
  "common.cancel": "Cancel",
  "common.confirm": "Confirm",
  "common.save": "Save",
  "common.close": "Close",
  
  // Chat
  "chat.title": "AI Health Chatbot",
  "chat.placeholder": "Ask me about health concerns...",
  "chat.listening": "Listening...",
  "chat.typing": "Typing...",
  "chat.newSession": "New Session",
  "chat.sessions": "Chat Sessions",
  "chat.messages": "messages",
  
  // Voice
  "voice.startListening": "Start voice input",
  "voice.stopListening": "Stop voice input",
  
  // Image
  "image.upload": "Upload Image",
  "image.analyze": "Analyze Image",
  "image.selectImage": "Select Image",
  "image.uploadDescription": "Upload an image for medical analysis and advice",
  
  // Vaccine
  "vaccine.book": "Book Vaccine",
  "vaccine.title": "Book Vaccination",
  "vaccine.description": "Enter your details to book a vaccination appointment",
  "vaccine.disease": "Disease/Vaccine Type",
  "vaccine.date": "Preferred Date",
  "vaccine.location": "Location",
  "vaccine.confirm": "Confirm Booking",
  "vaccine.success": "Booking Confirmed!",
  
  // Language
  "language.select": "Select Language",
  "language.description": "Choose your preferred language for the interface",
  
  // Health suggestions
  "health.diabetes": "What are the symptoms of diabetes?",
  "health.heartDisease": "How can I prevent heart disease?",
  "health.bloodPressure": "Tell me about high blood pressure",
  "health.cancer": "What should I know about cancer prevention?",
};