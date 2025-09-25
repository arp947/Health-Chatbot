"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Brain,
  Shield,
  Fingerprint,
  Activity,
  Bot,
  LineChart,
  Wifi,
  Heart,
} from "lucide-react";
import { useLanguage } from "@/lib/contexts/language-context";

export default function FeaturesPage() {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: <Bot className="w-10 h-10 text-primary" />,
      title: t("AI-Powered Disease Awareness"),
      description: t("24/7 access to an intelligent chatbot trained on medical knowledge, helping users understand symptoms and possible health conditions."),
    },
    {
      icon: <Shield className="w-10 h-10 text-primary" />,
      title: t("Secure Health Data"),
      description: t("Your health queries and reports are securely stored using encryption and privacy-first practices, ensuring full confidentiality."),
    },
    {
      icon: <Brain className="w-10 h-10 text-primary" />,
      title: t("Smart Symptom Analysis"),
      description: t("Advanced NLP and AI models analyze user symptoms to suggest possible conditions and guide towards appropriate departments or specialists."),
    },
    {
      icon: <Activity className="w-10 h-10 text-primary" />,
      title: t("Early Risk Detection"),
      description: t("Real-time analysis of symptoms for early signs of critical diseases, with prompts to seek immediate medical attention if needed."),
    },
    {
      icon: <Wifi className="w-10 h-10 text-primary" />,
      title: t("Hospital & Doctor Integration"),
      description: t("Connects users to nearby hospitals and doctors for seamless appointment booking and disease-specific consultation."),
    },
    {
      icon: <LineChart className="w-10 h-10 text-primary" />,
      title: t("Personal Health Tracker"),
      description: t("Keeps a record of your past chats, appointments, and reports—so you can monitor your health journey over time."),
    },
    {
      icon: <Fingerprint className="w-10 h-10 text-primary" />,
      title: t("Multilingual Support"),
      description: t("Live translations (via Tolgee API) for English, Hindi, and Odia, ensuring accessibility for diverse users."),
    },
    {
      icon: <Heart className="w-10 h-10 text-primary" />,
      title: t("Holistic Care"),
      description: t("Integration with wearable devices (future scope) to provide real-time vitals and a comprehensive view of your health."),
    },
  ];
  return (
    <div className="container mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
          {t("Platform Features")}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {t("Discover how our AI-powered platform revolutionizes healthcare awareness with cutting-edge technology and unwavering privacy protection.")}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-300 bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center mt-16"
      >
        <h2 className="text-2xl font-semibold mb-4">{t("Ready to Get Started?")}</h2>
        <p className="text-muted-foreground mb-8">
          {t("Join thousands of users benefiting from AI-powered healthcare awareness.")}
        </p>
        <a
          href="/dashboard"
          className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          {t("Start Your Health Journey")}
          <Heart className="ml-2 w-5 h-5" />
        </a>
      </motion.div>
    </div>
  );
}
