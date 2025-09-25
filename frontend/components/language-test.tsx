"use client";

import { useLanguage } from "@/lib/contexts/language-context";
import { Button } from "@/components/ui/button";

export function LanguageTest() {
  const { currentLanguage, setLanguage, t } = useLanguage();

  return (
    <div className="fixed bottom-4 right-4 bg-background border rounded-lg p-4 shadow-lg z-50">
      <div className="space-y-2">
        <p className="text-sm font-medium">Language Test</p>
        <p className="text-xs">Current: {currentLanguage}</p>
        <p className="text-xs">Test: {t("AI Health Chatbot")}</p>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setLanguage("en")}>EN</Button>
          <Button size="sm" onClick={() => setLanguage("hi")}>HI</Button>
          <Button size="sm" onClick={() => setLanguage("or")}>OR</Button>
        </div>
      </div>
    </div>
  );
}