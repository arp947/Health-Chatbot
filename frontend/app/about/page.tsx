"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Heart, Target, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/contexts/language-context";

export default function AboutPage() {
  const { t } = useLanguage();
  
  const missions = [
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: t("Our Mission"),
      description: t("To democratize access to disease awareness and early detection through ethical AI, helping people make informed health decisions anytime, anywhere."),
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: t("Our Vision"),
      description: t("A world where healthcare knowledge is accessible, multilingual, and reliable—powered by trusted AI guidance and integrated with real medical support systems."),
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: t("Our Values"),
      description: t("Accuracy, Privacy, Accessibility, and Trust form the foundation of our platform, ensuring users receive reliable information while keeping their health data secure."),
    },
  ];
  return (
    <div className="container mx-auto px-4 py-24">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
          {t("About Wellie")}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {t("We're revolutionizing healthcare awareness by combining advanced AI technology with secure and accessible digital platforms. Our chatbot empowers users to understand their symptoms, get disease-related insights, and connect with doctors seamlessly.")}
        </p>
      </motion.div>

      {/* Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {missions.map((mission, index) => (
          <motion.div
            key={mission.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="p-6 text-center h-full bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="mb-4 flex justify-center">{mission.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{mission.title}</h3>
              <p className="text-muted-foreground">{mission.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
