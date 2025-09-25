"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translationService } from "../services/translation";

interface LanguageContextType {
  currentLanguage: string;
  setLanguage: (lang: string) => void;
  translate: (text: string) => Promise<string>;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const staticTranslations = {
  en: {
    "AI Health Chatbot": "AI Health Chatbot",
    "Ask me about health concerns...": "Ask me about health concerns...",
    "Listening...": "Listening...",
    "Typing...": "Typing...",
    "New Session": "New Session",
    "Chat Sessions": "Chat Sessions",
    "Book Vaccine": "Book Vaccine",
    "Select Language": "Select Language",
    "Confirm Booking": "Confirm Booking",
    "Cancel": "Cancel",
    "English": "English",
    "Hindi": "Hindi",
    "Odia": "Odia",
    "How can I help with your health concerns today?": "How can I help with your health concerns today?",
    "Complete the activity to continue...": "Complete the activity to continue...",
    "You": "You",
    "Book Vaccination": "Book Vaccination",
    "Enter your details to book a vaccination appointment": "Enter your details to book a vaccination appointment",
    "Disease/Vaccine Type": "Disease/Vaccine Type",
    "Preferred Date": "Preferred Date",
    "Location": "Location",
    "Choose your preferred language for the interface": "Choose your preferred language for the interface",
    "Your AI Agent for Disease Awareness": "Your AI Agent for Disease Awareness",
    "Stay Informed": "Stay Informed",
    "Stay Healthy": "Stay Healthy",
    "Experience a smarter way of healthcare awareness. Our AI chatbot is here to guide you, answer health queries, and help you connect with doctors when needed.": "Experience a smarter way of healthcare awareness. Our AI chatbot is here to guide you, answer health queries, and help you connect with doctors when needed.",
    "How Are You Feeling Today?": "How Are You Feeling Today?",
    "Tell us your symptoms → Get insights & suggestions": "Tell us your symptoms → Get insights & suggestions",
    "Begin Your Health Journey": "Begin Your Health Journey",
    "How Wellie Helps You": "How Wellie Helps You",
    "AI-powered health support at your fingertips": "AI-powered health support at your fingertips",
    "24/7 Awareness": "24/7 Awareness",
    "Always available to provide instant health information": "Always available to provide instant health information",
    "Smart Insights": "Smart Insights",
    "Detect possible diseases based on your symptoms": "Detect possible diseases based on your symptoms",
    "Private & Secure": "Private & Secure",
    "Your data is safe, encrypted, and never shared": "Your data is safe, encrypted, and never shared",
    "Evidence-Based": "Evidence-Based",
    "Information backed by verified medical sources": "Information backed by verified medical sources",
  },
  hi: {
    "AI Health Chatbot": "एआई स्वास्थ्य चैटबॉट",
    "Ask me about health concerns...": "स्वास्थ्य संबंधी चिंताओं के बारे में पूछें...",
    "Listening...": "सुन रहा है...",
    "Typing...": "टाइप कर रहा है...",
    "New Session": "नया सत्र",
    "Chat Sessions": "चैट सत्र",
    "Book Vaccine": "टीका बुक करें",
    "Select Language": "भाषा चुनें",
    "Confirm Booking": "बुकिंग की पुष्टि करें",
    "Cancel": "रद्द करें",
    "English": "अंग्रेजी",
    "Hindi": "हिंदी",
    "Odia": "ओडिया",
    "How can I help with your health concerns today?": "आज मैं आपकी स्वास्थ्य संबंधी चिंताओं में कैसे मदद कर सकता हूं?",
    "Complete the activity to continue...": "जारी रखने के लिए गतिविधि पूरी करें...",
    "You": "आप",
    "Book Vaccination": "टीकाकरण बुक करें",
    "Enter your details to book a vaccination appointment": "टीकाकरण अपॉइंटमेंट बुक करने के लिए अपना विवरण दर्ज करें",
    "Disease/Vaccine Type": "रोग/टीका प्रकार",
    "Preferred Date": "पसंदीदा तारीख",
    "Location": "स्थान",
    "Choose your preferred language for the interface": "इंटरफेस के लिए अपनी पसंदीदा भाषा चुनें",
    "Your AI Agent for Disease Awareness": "आपका AI एजेंट रोग जागरूकता के लिए",
    "Stay Informed": "जानकार रखें",
    "Stay Healthy": "स्वस्थ रहें",
    "Experience a smarter way of healthcare awareness. Our AI chatbot is here to guide you, answer health queries, and help you connect with doctors when needed.": "स्वास्थ्य जागरूकता का एक स्मार्ट तरीका अनुभव करें। हमारा AI चैटबॉट आपका मार्गदर्शन करने, स्वास्थ्य प्रश्नों का उत्तर देने और जरूरत पड़ने पर डॉक्टरों से जोड़ने में मदद करने के लिए यहाँ है।",
    "How Are You Feeling Today?": "आज आप कैसा महसूस कर रहे हैं?",
    "Tell us your symptoms → Get insights & suggestions": "अपने लक्षण बताएं → जानकारी और सुझाव पाएं",
    "Begin Your Health Journey": "अपनी स्वास्थ्य यात्रा शुरू करें",
    "How Wellie Helps You": "Wellie आपकी कैसे मदद करता है",
    "AI-powered health support at your fingertips": "आपकी उंगलियों पर AI-संचालित स्वास्थ्य सहायता",
    "24/7 Awareness": "24/7 जागरूकता",
    "Always available to provide instant health information": "तुरंत स्वास्थ्य जानकारी प्रदान करने के लिए हमेशा उपलब्ध",
    "Smart Insights": "स्मार्ट अंतर्दृष्टि",
    "Detect possible diseases based on your symptoms": "आपके लक्षणों के आधार पर संभावित बीमारियों का पता लगाएं",
    "Private & Secure": "निजी और सुरक्षित",
    "Your data is safe, encrypted, and never shared": "आपका डेटा सुरक्षित, एन्क्रिप्टेड है और कभी साझा नहीं किया जाता",
    "Evidence-Based": "साक्ष्य-आधारित",
    "Information backed by verified medical sources": "सत्यापित चिकित्सा स्रोतों द्वारा समर्थित जानकारी",
    "Welcome back": "वापस स्वागत है",
    "there": "वहाँ",
    "Quick Actions": "त्वरित कार्य",
    "Start your wellness journey": "अपनी कल्याण यात्रा शुरू करें",
    "Start Therapy": "चिकित्सा शुरू करें",
    "Begin a new session": "एक नया सत्र शुरू करें",
    "Track Mood": "मूड ट्रैक करें",
    "Check-in": "चेक-इन",
    "Quick wellness check": "त्वरित कल्याण जांच",
    "Today's Overview": "आज का अवलोकन",
    "Your wellness metrics for": "आपके कल्याण मेट्रिक्स के लिए",
    "Insights": "अंतर्दृष्टि",
    "Personalized recommendations based on your activity patterns": "आपकी गतिविधि पैटर्न के आधार पर व्यक्तिगत सिफारिशें",
    "Complete more activities to receive personalized insights": "व्यक्तिगत अंतर्दृष्टि प्राप्त करने के लिए अधिक गतिविधियां पूरी करें",
    "Move the slider to track your current mood": "अपने वर्तमान मूड को ट्रैक करने के लिए स्लाइडर को हिलाएं",
    "AI Check-in": "AI चेक-इन",
    "Platform Features": "प्लेटफॉर्म विशेषताएं",
    "AI-Powered Disease Awareness": "AI-संचालित रोग जागरूकता",
    "Secure Health Data": "सुरक्षित स्वास्थ्य डेटा",
    "Smart Symptom Analysis": "स्मार्ट लक्षण विश्लेषण",
    "Early Risk Detection": "प्रारंभिक जोखिम पहचान",
    "Hospital & Doctor Integration": "अस्पताल और डॉक्टर एकीकरण",
    "Personal Health Tracker": "व्यक्तिगत स्वास्थ्य ट्रैकर",
    "Multilingual Support": "बहुभाषी सहायता",
    "Holistic Care": "समग्र देखभाल",
    "Ready to Get Started?": "शुरू करने के लिए तैयार?",
    "About Wellie": "Wellie के बारे में",
    "Our Mission": "हमारा मिशन",
    "Our Vision": "हमारा दृष्टिकोण",
    "Our Values": "हमारे मूल्य",
    "Discover how our AI-powered platform revolutionizes healthcare awareness with cutting-edge technology and unwavering privacy protection.": "जानिए कि कैसे हमारा AI-संचालित प्लेटफॉर्म अत्याधुनिक तकनीक और अटूट गोपनीयता सुरक्षा के साथ स्वास्थ्य जागरूकता में क्रांति लाता है।",
    "24/7 access to an intelligent chatbot trained on medical knowledge, helping users understand symptoms and possible health conditions.": "चिकित्सा ज्ञान पर प्रशिक्षित एक बुद्धिमान चैटबॉट तक 24/7 पहुंच, जो उपयोगकर्ताओं को लक्षणों और संभावित स्वास्थ्य स्थितियों को समझने में मदद करता है।",
    "Your health queries and reports are securely stored using encryption and privacy-first practices, ensuring full confidentiality.": "आपके स्वास्थ्य प्रश्न और रिपोर्ट एन्क्रिप्शन और गोपनीयता-प्राथमिक प्रथाओं का उपयोग करके सुरक्षित रूप से संग्रहीत किए जाते हैं, जो पूरी गोपनीयता सुनिश्चित करते हैं।",
    "Advanced NLP and AI models analyze user symptoms to suggest possible conditions and guide towards appropriate departments or specialists.": "उन्नत NLP और AI मॉडल उपयोगकर्ता के लक्षणों का विश्लेषण करके संभावित स्थितियों का सुझाव देते हैं और उपयुक्त विभागों या विशेषज्ञों की ओर मार्गदर्शन करते हैं।",
    "Real-time analysis of symptoms for early signs of critical diseases, with prompts to seek immediate medical attention if needed.": "गंभीर बीमारियों के प्रारंभिक लक्षणों के लिए लक्षणों का वास्तविक समय विश्लेषण, जरूरत पड़ने पर तुरंत चिकित्सा सहायता लेने के लिए संकेत के साथ।",
    "Connects users to nearby hospitals and doctors for seamless appointment booking and disease-specific consultation.": "उपयोगकर्ताओं को निर्बाध अपॉइंटमेंट बुकिंग और रोग-विशिष्ट परामर्श के लिए नजदीकी अस्पतालों और डॉक्टरों से जोड़ता है।",
    "Keeps a record of your past chats, appointments, and reports—so you can monitor your health journey over time.": "आपकी पिछली चैट, अपॉइंटमेंट और रिपोर्ट का रिकॉर्ड रखता है—ताकि आप समय के साथ अपनी स्वास्थ्य यात्रा की निगरानी कर सकें।",
    "Live translations (via Tolgee API) for English, Hindi, and Odia, ensuring accessibility for diverse users.": "अंग्रेजी, हिंदी और ओडिया के लिए लाइव अनुवाद (Tolgee API के माध्यम से), जो विविध उपयोगकर्ताओं के लिए पहुंच सुनिश्चित करता है।",
    "Integration with wearable devices (future scope) to provide real-time vitals and a comprehensive view of your health.": "वास्तविक समय की जीवन शक्ति और आपके स्वास्थ्य का व्यापक दृश्य प्रदान करने के लिए पहनने योग्य उपकरणों (भविष्य का दायरा) के साथ एकीकरण।",
    "Join thousands of users benefiting from AI-powered healthcare awareness.": "AI-संचालित स्वास्थ्य जागरूकता से लाभ उठाने वाले हजारों उपयोगकर्ताओं के साथ जुड़ें।",
    "e.g., COVID-19, Flu, Hepatitis B": "जैसे, COVID-19, फ्लू, हेपेटाइटिस B",
    "dd-mm-yyyy": "दिन-महीना-वर्ष",
    "Enter your city or area": "अपना शहर या क्षेत्र दर्ज करें",
    "Vaccination Appointment Confirmed!": "टीकाकरण अपॉइंटमेंट की पुष्टि हो गई!",
    "Booking Details": "बुकिंग विवरण",
    "Booking ID": "बुकिंग आईडी",
    "Token": "टोकन",
    "Vaccine": "टीका",
    "Date": "तारीख",
    "Time Slot": "समय स्लॉट",
    "Wait Time": "प्रतीक्षा समय",
    "minutes": "मिनट",
    "Vaccination Center": "टीकाकरण केंद्र",
    "District Hospital": "जिला अस्पताल",
    "Main Road": "मुख्य सड़क",
    "India": "भारत",
    "Important Instructions": "महत्वपूर्ण निर्देश",
    "Bring a valid government-issued photo ID": "एक वैध सरकारी फोटो पहचान पत्र लाएं",
    "Arrive 15 minutes before your appointment": "अपनी अपॉइंटमेंट से 15 मिनट पहले पहुंचें",
    "Wear a mask and maintain social distancing": "मास्क पहनें और सामाजिक दूरी बनाए रखें",
    "Inform about any allergies or medical conditions": "किसी भी एलर्जी या चिकित्सा स्थिति के बारे में बताएं",
    "Save this confirmation for your records. Show this at the vaccination center.": "अपने रिकॉर्ड के लिए इस पुष्टि को सेव करें। टीकाकरण केंद्र पर यह दिखाएं।",
    "Your AI Health Companion": "आपका AI स्वास्थ्य साथी",
    "We're revolutionizing healthcare awareness by combining advanced AI technology with secure and accessible digital platforms. Our chatbot empowers users to understand their symptoms, get disease-related insights, and connect with doctors seamlessly.": "हम उन्नत AI तकनीक को सुरक्षित और सुलभ डिजिटल प्लेटफॉर्म के साथ जोड़कर स्वास्थ्य जागरूकता में क्रांति ला रहे हैं। हमारा चैटबॉट उपयोगकर्ताओं को अपने लक्षणों को समझने, बीमारी संबंधी जानकारी प्राप्त करने और डॉक्टरों से निर्बाध रूप से जुड़ने में सशक्त बनाता है।",
    "To democratize access to disease awareness and early detection through ethical AI, helping people make informed health decisions anytime, anywhere.": "नैतिक AI के माध्यम से बीमारी जागरूकता और प्रारंभिक पहचान तक पहुंच को लोकतांत्रिक बनाना, लोगों को कभी भी, कहीं भी सूचित स्वास्थ्य निर्णय लेने में मदद करना।",
    "A world where healthcare knowledge is accessible, multilingual, and reliable—powered by trusted AI guidance and integrated with real medical support systems.": "एक ऐसी दुनिया जहां स्वास्थ्य ज्ञान सुलभ, बहुभाषी और विश्वसनीय हो—विश्वसनीय AI मार्गदर्शन द्वारा संचालित और वास्तविक चिकित्सा सहायता प्रणालियों के साथ एकीकृत।",
    "Accuracy, Privacy, Accessibility, and Trust form the foundation of our platform, ensuring users receive reliable information while keeping their health data secure.": "सटीकता, गोपनीयता, पहुंच और विश्वास हमारे प्लेटफॉर्म की नींव बनाते हैं, यह सुनिश्चित करते हुए कि उपयोगकर्ताओं को विश्वसनीय जानकारी मिले और उनका स्वास्थ्य डेटा सुरक्षित रहे।",
    "Sign out": "साइन आउट",
    "Features": "विशेषताएं",
    "Start Chat": "चैट शुरू करें",
  },
  or: {
    "AI Health Chatbot": "AI ସ୍ୱାସ୍ଥ୍ୟ ଚାଟବଟ୍",
    "Ask me about health concerns...": "ସ୍ୱାସ୍ଥ୍ୟ ସମ୍ବନ୍ଧୀୟ ଚିନ୍ତା ବିଷୟରେ ପଚାରନ୍ତୁ...",
    "Listening...": "ଶୁଣୁଛି...",
    "Typing...": "ଟାଇପ୍ କରୁଛି...",
    "New Session": "ନୂତନ ଅଧିବେଶନ",
    "Chat Sessions": "ଚାଟ୍ ଅଧିବେଶନ",
    "Book Vaccine": "ଟିକା ବୁକ୍ କରନ୍ତୁ",
    "Select Language": "ଭାଷା ବାଛନ୍ତୁ",
    "Confirm Booking": "ବୁକିଂ ନିଶ୍ଚିତ କରନ୍ତୁ",
    "Cancel": "ବାତିଲ୍ କରନ୍ତୁ",
    "English": "ଇଂରାଜୀ",
    "Hindi": "ହିନ୍ଦୀ",
    "Odia": "ଓଡିଆ",
    "How can I help with your health concerns today?": "ଆଜି ମୁଁ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଚିନ୍ତାରେ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
    "Complete the activity to continue...": "ଜାରି ରଖିବା ପାଇଁ କାର୍ଯ୍ୟକଳାପ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ...",
    "You": "ଆପଣ",
    "Book Vaccination": "ଟିକାକରଣ ବୁକ୍ କରନ୍ତୁ",
    "Enter your details to book a vaccination appointment": "ଟିକାକରଣ ନିଯୁକ୍ତି ବୁକ୍ କରିବା ପାଇଁ ଆପଣଙ୍କ ବିବରଣୀ ପ୍ରବେଶ କରନ୍ତୁ",
    "Disease/Vaccine Type": "ରୋଗ/ଟିକା ପ୍ରକାର",
    "Preferred Date": "ପସନ୍ଦର ତାରିଖ",
    "Location": "ସ୍ଥାନ",
    "Choose your preferred language for the interface": "ଇଣ୍ଟରଫେସ୍ ପାଇଁ ଆପଣଙ୍କ ପସନ୍ଦର ଭାଷା ବାଛନ୍ତୁ",
    "Your AI Agent for Disease Awareness": "ଆପଣଙ୍କର AI ଏଜେଣ୍ଟ ରୋଗ ଜାଗରୂକତା ପାଇଁ",
    "Stay Informed": "ଜାଣନ୍ତୁ",
    "Stay Healthy": "ସ୍ୱସ୍ଥ ରହନ୍ତୁ",
    "Experience a smarter way of healthcare awareness. Our AI chatbot is here to guide you, answer health queries, and help you connect with doctors when needed.": "ସ୍ୱାସ୍ଥ୍ୟ ଜାଗରୂକତାର ଏକ ସ୍ମାର୍ଟ ଉପାୟ ଅନୁଭବ କରନ୍ତୁ। ଆମର AI ଚ୍ୟାଟବଟ୍ ଆପଣଙ୍କୁ ମାର୍ଗଦର୍ଶନ କରିବା, ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନର ଉତ୍ତର ଦେବା ଏବଂ ଆବଶ୍ୟକ ହେଲେ ଡାକ୍ତରମାନଙ୍କ ସାଥେ ଯୋଗାଯୋଗ କରିବାରେ ସାହାଯ୍ୟ କରିବା ପାଇଁ ଏଠାରେ ଅଛି।",
    "How Are You Feeling Today?": "ଆଜି ଆପଣ କେମିତି ଅନୁଭବ କରୁଛନ୍ତି?",
    "Tell us your symptoms → Get insights & suggestions": "ଆପଣଙ୍କ ଲକ୍ଷଣ କହନ୍ତୁ → ଅନ୍ତର୍ଦୃଷ୍ଟି ଏବଂ ସୁଝାବ ପାଆନ୍ତୁ",
    "Begin Your Health Journey": "ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ",
    "How Wellie Helps You": "Wellie ଆପଣଙ୍କୁ କିପରି ସାହାୟ୍ୟ କରେ",
    "AI-powered health support at your fingertips": "ଆପଣଙ୍କ ଆଙ୍ଗୁଳିରେ AI-ଚାଳିତ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟତା",
    "24/7 Awareness": "24/7 ଜାଗରୂକତା",
    "Always available to provide instant health information": "ତୁରନ୍ତ ସ୍ୱାସ୍ଥ୍ୟ ଜାଣକାରୀ ପ୍ରଦାନ କରିବା ପାଇଁ ସର୍ବଦା ଉପଲବ୍ଧ",
    "Smart Insights": "ସ୍ମାର୍ଟ ଅନ୍ତର୍ଦୃଷ୍ଟି",
    "Detect possible diseases based on your symptoms": "ଆପଣଙ୍କ ଲକ୍ଷଣ ଆଧାରରେ ସମ୍ଭାବ୍ୟ ରୋଗ ପତା ଲଗାନ୍ତୁ",
    "Private & Secure": "ବ୍ୟକ୍ତିଗତ ଏବଂ ସୁରକ୍ଷିତ",
    "Your data is safe, encrypted, and never shared": "ଆପଣଙ୍କ ଡାଟା ସୁରକ୍ଷିତ, ଏନକ୍ରିପ୍ଟେଡ୍ ଏବଂ କଖନୋ ସାଝା କରାଯାଇ ନାହିଁ",
    "Evidence-Based": "ପ୍ରମାଣ-ଆଧାରିତ",
    "Information backed by verified medical sources": "ସତ୍ୟାଯିତ ଚିକିତ୍ସା ସ୍ରୋତ ଦ୍ୱାରା ସମର୍ଥିତ ଜାଣକାରୀ",
    "Welcome back": "ସ୍ୱାଗତ ଫେରି",
    "there": "ସେଠାରେ",
    "Quick Actions": "ଶୀଘ୍ର କାର୍ଯ୍ୟ",
    "Start your wellness journey": "ଆପଣଙ୍କ କଲ୍ୟାଣ ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ",
    "Start Therapy": "ଚିକିତ୍ସା ଆରମ୍ଭ କରନ୍ତୁ",
    "Begin a new session": "ଏକ ନୂତନ ଅଧିବେଶନ ଆରମ୍ଭ କରନ୍ତୁ",
    "Track Mood": "ମୁଡ୍ ଟ୍ରାକ୍ କରନ୍ତୁ",
    "Check-in": "ଚେକ୍-ଇନ୍",
    "Quick wellness check": "ଶୀଘ୍ର କଲ୍ୟାଣ ଯାଞ୍ଚ",
    "Today's Overview": "ଆଜିର ସମୀକ୍ଷା",
    "Your wellness metrics for": "ଆପଣଙ୍କ କଲ୍ୟାଣ ମେଟ୍ରିକ୍ସ ପାଇଁ",
    "Insights": "ଅନ୍ତର୍ଦୃଷ୍ଟି",
    "Personalized recommendations based on your activity patterns": "ଆପଣଙ୍କ କାର୍ଯ୍ୟକଳାପ ପ୍ୟାଟର୍ନ ଉପରେ ଆଧାରିତ ବ୍ୟକ୍ତିଗତ ସୁପାରିଶ",
    "Complete more activities to receive personalized insights": "ବ୍ୟକ୍ତିଗତ ଅନ୍ତର୍ଦୃଷ୍ଟି ପାଇବା ପାଇଁ ଅଧିକ କାର୍ଯ୍ୟକଳାପ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ",
    "Move the slider to track your current mood": "ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ମୁଡ୍ ଟ୍ରାକ୍ କରିବା ପାଇଁ ସ୍ଲାଇଡର୍ ଘୁଞ୍ଚାନ୍ତୁ",
    "AI Check-in": "AI ଚେକ୍-ଇନ୍",
    "Platform Features": "ପ୍ଲାଟଫର୍ମ ବିଶେଷତା",
    "AI-Powered Disease Awareness": "AI-ଚାଳିତ ରୋଗ ଜାଗରୂକତା",
    "Secure Health Data": "ସୁରକ୍ଷିତ ସ୍ୱାସ୍ଥ୍ୟ ଡାଟା",
    "Smart Symptom Analysis": "ସ୍ମାର୍ଟ ଲକ୍ଷଣ ବିଶ୍ଳେଷଣ",
    "Early Risk Detection": "ଆରମ୍ଭିକ ଝୁଁକି ପତା ଲଗାଇବା",
    "Hospital & Doctor Integration": "ଆସ୍ପତାଲ ଏବଂ ଡାକ୍ତର ଏକୀକରଣ",
    "Personal Health Tracker": "ବ୍ୟକ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ଟ୍ରାକର",
    "Multilingual Support": "ବହୁଭାଷିକ ସହାୟତା",
    "Holistic Care": "ସମଗ୍ର ଦେଖଭାଳ",
    "Ready to Get Started?": "ଆରମ୍ଭ କରିବା ପାଇଁ ତୈୟାର?",
    "About Wellie": "Wellie ବିଷୟରେ",
    "Our Mission": "ଆମର ଲକ୍ଷ୍ୟ",
    "Our Vision": "ଆମର ଦୃଷ୍ଟିଭଙ୍ଗି",
    "Our Values": "ଆମର ମୂଲ୍ୟବୋଧ",
    "Discover how our AI-powered platform revolutionizes healthcare awareness with cutting-edge technology and unwavering privacy protection.": "ଜାଣନ୍ତୁ କିପରି ଆମର AI-ଚାଳିତ ପ୍ଲାଟଫର୍ମ ଅତ୍ୟାଧୁନିକ ତକନୀକି ଏବଂ ଅଟୁଟ ଗୋପନୀୟତା ସୁରକ୍ଷା ସାଥେ ସ୍ୱାସ୍ଥ୍ୟ ଜାଗରୂକତାରେ କ୍ରାନ୍ତି ଆଣିଥାଏ।",
    "24/7 access to an intelligent chatbot trained on medical knowledge, helping users understand symptoms and possible health conditions.": "ଚିକିତ୍ସା ଜ୍ଞାନରେ ପ୍ରଶିକ୍ଷିତ ଏକ ବୁଦ୍ଧିମାନ ଚ୍ୟାଟବଟ୍ ପର୍ଯ୍ୟନ୍ତ 24/7 ପହୁଁଚ, ଯାହା ଉପଯୋଗକାରୀମାନଙ୍କୁ ଲକ୍ଷଣ ଏବଂ ସମ୍ଭାବ୍ୟ ସ୍ୱାସ୍ଥ୍ୟ ଅବସ୍ଥା ବୁଝିବାରେ ସାହାଯ୍ୟ କରେ।",
    "Your health queries and reports are securely stored using encryption and privacy-first practices, ensuring full confidentiality.": "ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନ ଏବଂ ରିପୋର୍ଟ ଏନକ୍ରିପ୍ସନ୍ ଏବଂ ଗୋପନୀୟତା-ପ୍ରାଥମିକ ଅଭ୍ୟାସ ବ୍ୟବହାର କରି ସୁରକ୍ଷିତ ଭାବରେ ସଂଗ୍ରହ କରାଯାଇ, ଯାହା ସମ୍ପୂର୍ଣ୍ଣ ଗୋପନୀୟତା ନିଶ୍ଚିତ କରେ।",
    "Advanced NLP and AI models analyze user symptoms to suggest possible conditions and guide towards appropriate departments or specialists.": "ଉନ୍ନତ NLP ଏବଂ AI ମଡେଲ ଉପଯୋଗକାରୀଙ୍କ ଲକ୍ଷଣର ବିଶ୍ଳେଷଣ କରି ସମ୍ଭାବ୍ୟ ଅବସ୍ଥାର ସୁଝାବ ଦେଇ ଏବଂ ଉପଯୁକ୍ତ ବିଭାଗ କିମ୍ବା ବିଶେଷଜ୍ଞମାନଙ୍କ ଦିକକୁ ମାର୍ଗଦର୍ଶନ କରେ।",
    "Real-time analysis of symptoms for early signs of critical diseases, with prompts to seek immediate medical attention if needed.": "ଗୁରୁତର ରୋଗର ଆରମ୍ଭିକ ଲକ୍ଷଣ ପାଇଁ ଲକ୍ଷଣର ବାସ୍ତବ ସମୟ ବିଶ୍ଳେଷଣ, ଆବଶ୍ୟକ ହେଲେ ତୁରନ୍ତ ଚିକିତ୍ସା ସହାୟତା ନେବା ପାଇଁ ସଂକେତ ସହିତ।",
    "Connects users to nearby hospitals and doctors for seamless appointment booking and disease-specific consultation.": "ନିର୍ବିଘ୍ନ ଅପାଇଣ୍ଟମେଣ୍ଟ ବୁକିଂ ଏବଂ ରୋଗ-ବିଶିଷ୍ଟ ପରାମର୍ଶ ପାଇଁ ଉପଯୋଗକାରୀମାନଙ୍କୁ ନିକଟସ୍ଥ ଆସ୍ପତାଲ ଏବଂ ଡାକ୍ତରମାନଙ୍କ ସାଥେ ଯୋଗାଯୋଗ କରାଏ।",
    "Keeps a record of your past chats, appointments, and reports—so you can monitor your health journey over time.": "ଆପଣଙ୍କ ପୂର୍ବ ଚ୍ୟାଟ, ଅପାଇଣ୍ଟମେଣ୍ଟ ଏବଂ ରିପୋର୍ଟର ରିକର୍ଡ ରାଖେ—ଯାହାଫଳରେ ଆପଣ ସମୟ ସାଥେ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଯାତ୍ରାର ନିଗରାନୀ କରିପାରିବେ।",
    "Live translations (via Tolgee API) for English, Hindi, and Odia, ensuring accessibility for diverse users.": "ଇଂରାଜୀ, ହିନ୍ଦୀ ଏବଂ ଓଡିଆ ପାଇଁ ଲାଇଭ ଅନୁବାଦ (Tolgee API ଦ୍ୱାରା), ଯାହା ବିଭିନ୍ନ ଉପଯୋଗକାରୀମାନଙ୍କ ପାଇଁ ପହୁଁଚ ନିଶ୍ଚିତ କରେ।",
    "Integration with wearable devices (future scope) to provide real-time vitals and a comprehensive view of your health.": "ବାସ୍ତବ ସମୟର ଜୀବନ ଶକ୍ତି ଏବଂ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟର ବ୍ୟାପକ ଦୃଶ୍ୟ ପ୍ରଦାନ କରିବା ପାଇଁ ପହିରା ଯାଇପାରୁ ଉପକରଣ (ଭବିଷ୍ୟତର ଦାୟରା) ସାଥେ ଏକୀକରଣ।",
    "Join thousands of users benefiting from AI-powered healthcare awareness.": "AI-ଚାଳିତ ସ୍ୱାସ୍ଥ୍ୟ ଜାଗରୂକତାରୁ ଲାଭାନ୍ବିତ ହଜାର ହଜାର ଉପଯୋଗକାରୀଙ୍କ ସାଥେ ଯୋଗ ଦିଅନ୍ତୁ।",
    "e.g., COVID-19, Flu, Hepatitis B": "ଯେପରି, COVID-19, ଫ୍ଲୁ, ହେପାଟାଇଟିସ B",
    "dd-mm-yyyy": "ଦିନ-ମାସ-ବର୍ଷ",
    "Enter your city or area": "ଆପଣଙ୍କ ସହର କିମ୍ବା ଅଞ୍ଚଳ ପ୍ରବେଶ କରନ୍ତୁ",
    "Vaccination Appointment Confirmed!": "ଟିକାକରଣ ଅପାଇଣ୍ଟମେଣ୍ଟ ନିଶ୍ଚିତ ହୋଇଛି!",
    "Booking Details": "ବୁକିଂ ବିବରଣୀ",
    "Booking ID": "ବୁକିଂ ଆଇଡି",
    "Token": "ଟୋକେନ",
    "Vaccine": "ଟିକା",
    "Date": "ତାରିଖ",
    "Time Slot": "ସମୟ ସ୍ଲଟ",
    "Wait Time": "ଅପେକ୍ଷା ସମୟ",
    "minutes": "ମିନିଟ",
    "Vaccination Center": "ଟିକାକରଣ କେନ୍ଦ୍ର",
    "District Hospital": "ଜିଲ୍ଲା ଡାକ୍ତରଖାନା",
    "Main Road": "ମୁଖ୍ୟ ରାସ୍ତା",
    "India": "ଭାରତ",
    "Important Instructions": "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ନିର୍ଦ୍ଦେଶ",
    "Bring a valid government-issued photo ID": "ଏକ ବୈଧ ସରକାରୀ ଫଟୋ ପରିଚୟ ପତ୍ର ଆଣନ୍ତୁ",
    "Arrive 15 minutes before your appointment": "ଆପଣଙ୍କ ଅପାଇଣ୍ଟମେଣ୍ଟର 15 ମିନିଟ ପୂର୍ବରୁ ପହଞ୍ଚନ୍ତୁ",
    "Wear a mask and maintain social distancing": "ମାସ୍କ ପିନ୍ଧନ୍ତୁ ଏବଂ ସାମାଜିକ ଦୂରତା ବଜାୟ ରଖନ୍ତୁ",
    "Inform about any allergies or medical conditions": "କୌଣସି ଆଲର୍ଜି କିମ୍ବା ଚିକିତ୍ସା ଅବସ୍ଥା ବିଷୟରେ ଜଣାନ୍ତୁ",
    "Save this confirmation for your records. Show this at the vaccination center.": "ଆପଣଙ୍କ ରେକର୍ଡ ପାଇଁ ଏହି ନିଶ୍ଚିତକରଣ ସେଭ କରନ୍ତୁ। ଟିକାକରଣ କେନ୍ଦ୍ରରେ ଏହା ଦେଖାନ୍ତୁ।",
    "Your AI Health Companion": "ଆପଣଙ୍କର AI ସ୍ୱାସ୍ଥ୍ୟ ସାଥୀ",
    "We're revolutionizing healthcare awareness by combining advanced AI technology with secure and accessible digital platforms. Our chatbot empowers users to understand their symptoms, get disease-related insights, and connect with doctors seamlessly.": "ଆମେ ଉନ୍ନତ AI ପ୍ରଯୁକ୍ତିକୁ ସୁରକ୍ଷିତ ଏବଂ ସୁଗମ ଡିଜିଟାଲ ପ୍ଲାଟଫର୍ମ ସହିତ ମିଶାଇ ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତାରେ ବିପ୍ଳବ ଆଣୁଛୁ। ଆମର ଚାଟବଟ ଉପଯୋଗକର୍ତ୍ତାମାନଙ୍କୁ ସେମାନଙ୍କର ଲକ୍ଷଣ ବୁଝିବା, ରୋଗ ସମ୍ବନ୍ଧୀୟ ଜ୍ଞାନ ପାଇବା ଏବଂ ଡାକ୍ତରମାନଙ୍କ ସହିତ ନିର୍ବଚ୍ଛିନ୍ନ ଭାବରେ ସଂଯୋଗ କରିବାରେ ସଶକ୍ତ କରେ।",
    "To democratize access to disease awareness and early detection through ethical AI, helping people make informed health decisions anytime, anywhere.": "ନୈତିକ AI ମାଧ୍ୟମରେ ରୋଗ ସଚେତନତା ଏବଂ ପ୍ରାରମ୍ଭିକ ଚିହ୍ନଟକୁ ଗଣତାନ୍ତ୍ରିକ କରିବା, ଲୋକମାନଙ୍କୁ ଯେକୌଣସି ସମୟରେ, ଯେକୌଣସି ସ୍ଥାନରେ ସୂଚିତ ସ୍ୱାସ୍ଥ୍ୟ ନିଷ୍ପତ୍ତି ନେବାରେ ସାହାଯ୍ୟ କରିବା।",
    "A world where healthcare knowledge is accessible, multilingual, and reliable—powered by trusted AI guidance and integrated with real medical support systems.": "ଏକ ଜଗତ ଯେଉଁଠାରେ ସ୍ୱାସ୍ଥ୍ୟ ଜ୍ଞାନ ସୁଗମ, ବହୁଭାଷିକ ଏବଂ ବିଶ୍ୱସନୀୟ—ବିଶ୍ୱସ୍ତ AI ମାର୍ଗଦର୍ଶନ ଦ୍ୱାରା ଚାଳିତ ଏବଂ ପ୍ରକୃତ ଚିକିତ୍ସା ସହାୟତା ପ୍ରଣାଳୀ ସହିତ ଏକୀକୃତ।",
    "Accuracy, Privacy, Accessibility, and Trust form the foundation of our platform, ensuring users receive reliable information while keeping their health data secure.": "ସଠିକତା, ଗୋପନୀୟତା, ସୁଗମତା ଏବଂ ବିଶ୍ୱାସ ଆମର ପ୍ଲାଟଫର୍ମର ମୂଳଦୁଆ ଗଠନ କରେ, ଯାହା ନିଶ୍ଚିତ କରେ ଯେ ଉପଯୋଗକର୍ତ୍ତାମାନେ ବିଶ୍ୱସନୀୟ ସୂଚନା ପାଆନ୍ତି ଏବଂ ସେମାନଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ତଥ୍ୟ ସୁରକ୍ଷିତ ରହେ।",
    "Sign out": "ସାଇନ ଆଉଟ",
    "Features": "ବିଶେଷତାମାନେ",
    "Start Chat": "ଚାଟ୍ ଆରମ୍ଭ କରନ୍ତୁ",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const savedLang = localStorage.getItem("preferred-language");
      if (savedLang && staticTranslations[savedLang as keyof typeof staticTranslations]) {
        setCurrentLanguage(savedLang);
      }
    }
  }, []);

  const setLanguage = (lang: string) => {
    console.log('Setting language to:', lang);
    setCurrentLanguage(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem("preferred-language", lang);
    }
  };

  const translate = async (text: string): Promise<string> => {
    return await translationService.translateText(text, currentLanguage);
  };

  const t = (text: string): string => {
    if (!mounted) return text;
    const translations = staticTranslations[currentLanguage as keyof typeof staticTranslations] || staticTranslations.en;
    const translated = translations[text as keyof typeof translations];
    console.log(`Translating "${text}" to ${currentLanguage}:`, translated || text);
    return translated || text;
  };

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      setLanguage,
      translate,
      t,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}