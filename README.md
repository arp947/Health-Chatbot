# AI-Driven Public Health Chatbot for Disease Awareness

A comprehensive health awareness platform that provides AI-powered disease information, symptom analysis, and preventive health guidance.

## 🏥 Project Overview

This project has been transformed from a therapy chatbot into an AI-Driven Public Health Chatbot focused on disease awareness. The platform helps users understand various health conditions, learn about symptoms, and receive evidence-based health information.

## ✨ Key Features

### Backend Features
- **Health Record Management**: Track symptoms, severity, and health concerns
- **Disease Information Database**: Comprehensive disease information with symptoms, causes, prevention, and treatment
- **AI-Powered Health Analysis**: Google Gemini AI integration for intelligent health conversations
- **Health Activity Tracking**: Log health activities, vaccinations, checkups, and preventive measures
- **Risk Assessment**: Analyze health concerns and provide urgency levels

### Frontend Features
- **Health Dashboard**: Overview of health metrics and activities
- **Disease Information Component**: Detailed disease information with expandable sections
- **Health Activity Logger**: Track health activities and their benefits
- **Health Chat Interface**: AI-powered chat for health questions and disease awareness
- **Health Tracker**: Visual representation of health activities over time

## 🛠️ Technology Stack

### Backend
- **Node.js** with TypeScript
- **Express.js** for API server
- **MongoDB** with Mongoose for database
- **Google Gemini AI** for intelligent health conversations
- **Inngest** for background job processing
- **JWT** for authentication

### Frontend
- **Next.js 14** with TypeScript
- **React** with modern hooks
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for components
- **Lucide React** for icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Health-Chatbot
   ```

2. **Install backend dependencies**
   ```bash
   cd ai-therapist-agent-backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**

   Create a `.env` file in the backend directory:
   ```env
   GEMINI_API_KEY=AIzaSyCHnhXr2YqeI7yxiJNxrnd33DjppsMWARU
   MONGODB_URI=mongodb+srv://a94731386_db_user:aR5SnqL6o0F2Qgeq@cluster0.cj020n8.mongodb.net/health-chatbot
   JWT_SECRET=your-jwt-secret
   PORT=3001
   ```

5. **Build and run the backend**
   ```bash
   cd ai-therapist-agent-backend
   npm run build
   npm start
   ```

6. **Run the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

## 📱 Usage

### Health Dashboard
- View health metrics and activity overview
- Track health activities and their benefits
- Access disease information and resources

### Health Chat
- Ask questions about diseases and symptoms
- Get AI-powered health information
- Receive preventive health advice

### Disease Information
- Browse comprehensive disease database
- Learn about symptoms, causes, and prevention
- Access official resources and helplines

### Health Activity Logging
- Log health activities (exercise, nutrition, sleep, etc.)
- Track health benefits and categories
- Monitor preventive health measures

## 🔧 API Endpoints

### Health Records
- `POST /api/health/records` - Create health record
- `GET /api/health/diseases` - Get all diseases
- `GET /api/health/diseases/:diseaseName` - Get specific disease info
- `POST /api/health/diseases/search` - Search diseases by symptoms

### Health Activities
- `POST /api/health-activities/` - Log health activity
- `GET /api/health-activities/recommendations` - Get health recommendations
- `GET /api/health-activities/history` - Get activity history

### Chat
- `POST /chat/sessions` - Create chat session
- `POST /chat/sessions/:sessionId/messages` - Send message
- `GET /chat/sessions/:sessionId/history` - Get chat history

## 🏗️ Project Structure

```
Health-Chatbot/
├── ai-therapist-agent-backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── inngest/         # Background job functions
│   │   └── utils/           # Utility functions
│   └── dist/                # Compiled JavaScript
├── frontend/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   │   ├── health/          # Health-specific components
│   │   └── ui/              # Reusable UI components
│   └── lib/                 # Utility libraries
└── README.md
```

## 🎯 Key Transformations Made

### Backend Changes
1. **Models Updated**:
   - `Mood` → `HealthRecord` (symptoms, severity, duration)
   - `Activity` → `HealthActivity` (health-focused activities)
   - Added `Disease` model for disease information
   - Updated `ChatSession` for health topics

2. **Controllers Modified**:
   - Mood controller → Health record controller
   - Activity controller → Health activity controller
   - Chat controller updated for health awareness

3. **AI Functions Updated**:
   - Therapy-focused prompts → Health awareness prompts
   - Emotional analysis → Health concern analysis
   - Risk assessment for health conditions

### Frontend Changes
1. **Components Created**:
   - `DiseaseInfo` - Comprehensive disease information
   - `HealthActivityLogger` - Health activity tracking
   - `HealthTracker` - Health metrics visualization

2. **Pages Updated**:
   - Home page → Health awareness landing
   - Dashboard → Health metrics dashboard
   - Therapy chat → Health chat interface

3. **UI Theme Changed**:
   - Therapy colors → Health-focused colors
   - Mental health icons → Health/medical icons
   - Wellness terminology → Health awareness terminology

## 🔒 Security & Privacy

- All health conversations are encrypted and secure
- User data is protected with proper authentication
- API keys are securely managed
- Professional medical boundaries maintained

## 📋 Important Notes

⚠️ **Medical Disclaimer**: This chatbot provides educational health information only and should not replace professional medical advice. Always consult healthcare professionals for medical concerns.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions about the health chatbot, please contact the development team.

---

**Built for SIH (Smart India Hackathon) - AI-Driven Public Health Chatbot for Disease Awareness**

