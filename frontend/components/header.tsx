"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Heart,
  Menu,
  X,
  MessageCircle,
  AudioWaveform,
  LogOut,
  LogIn,
  Calendar,
  Globe,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { SignInButton } from "@/components/auth/sign-in-button";
import { useSession } from "@/lib/contexts/session-context";
import { useLanguage } from "@/lib/contexts/language-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { bookVaccine, VaccineBookingResponse } from "@/lib/api/vaccine";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "or", name: "Odia", flag: "🇮🇳" },
];

interface VaccineBooking {
  disease: string;
  date: string;
  location: string;
}

export function Header() {
  const { isAuthenticated, logout, user } = useSession();
  const { currentLanguage, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLanguageDialog, setShowLanguageDialog] = useState(false);
  
  // Vaccine booking states
  const [showVaccineDialog, setShowVaccineDialog] = useState(false);
  const [vaccineBooking, setVaccineBooking] = useState<VaccineBooking>({
    disease: "",
    date: "",
    location: "",
  });
  const [vaccineConfirmation, setVaccineConfirmation] = useState<VaccineBookingResponse | null>(null);
  
  // Language change handler
  const handleLanguageChange = (langCode: string) => {
    console.log('Changing language to:', langCode);
    setLanguage(langCode);
    setShowLanguageDialog(false);
  };
  
  // Vaccine booking handler
  const handleVaccineBooking = async () => {
    if (!vaccineBooking.disease || !vaccineBooking.date || !vaccineBooking.location) {
      return;
    }

    try {
      const result = await bookVaccine(vaccineBooking);
      setVaccineConfirmation(result);
      setVaccineBooking({ disease: "", date: "", location: "" });
    } catch (error) {
      console.error("Error booking vaccine:", error);
      setVaccineConfirmation({
        success: false,
        bookingId: "ERROR",
        campDetails: {
          name: "Error",
          address: "Please try again",
          city: "",
          region: "",
          country: "",
        },
        booking: vaccineBooking,
      });
    }
  };



  console.log("Header: Auth state:", { isAuthenticated, user });
  const navItems = [
    { href: "/features", label: t("Features") },
    { href: "/about", label: t("About Wellie") },
  ];

  return (
    <div className="w-full fixed top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="absolute inset-0 border-b border-primary/10" />
      <header className="relative max-w-6xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-2 transition-opacity hover:opacity-80"
          >
            <div className="text-2xl">🩺</div>
            <div className="flex flex-col">
              <span className="font-semibold text-lg bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Wellie
              </span>
              <span className="text-xs dark:text-muted-foreground">
                Your AI Health Companion{" "}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {/* Vaccine Booking Button */}
              <Dialog open={showVaccineDialog} onOpenChange={setShowVaccineDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 hidden md:flex">
                    <Calendar className="w-4 h-4" />
                    {t("Book Vaccine")}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t("Book Vaccination")}</DialogTitle>
                    <DialogDescription>
                      {t("Enter your details to book a vaccination appointment")}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="disease">{t("Disease/Vaccine Type")}</Label>
                      <Input
                        id="disease"
                        value={vaccineBooking.disease}
                        onChange={(e) =>
                          setVaccineBooking({ ...vaccineBooking, disease: e.target.value })
                        }
                        placeholder={t("e.g., COVID-19, Flu, Hepatitis B")}
                      />
                    </div>
                    <div>
                      <Label htmlFor="date">{t("Preferred Date")}</Label>
                      <Input
                        id="date"
                        type="date"
                        value={vaccineBooking.date}
                        onChange={(e) =>
                          setVaccineBooking({ ...vaccineBooking, date: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">{t("Location")}</Label>
                      <Input
                        id="location"
                        value={vaccineBooking.location}
                        onChange={(e) =>
                          setVaccineBooking({ ...vaccineBooking, location: e.target.value })
                        }
                        placeholder={t("Enter your city or area")}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleVaccineBooking} className="flex-1">
                        {t("Confirm Booking")}
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setVaccineConfirmation(null);
                          setVaccineBooking({ disease: "", date: "", location: "" });
                        }}
                        className="px-4"
                      >
                        {t("Cancel")}
                      </Button>
                    </div>
                    {vaccineConfirmation && (
                      <div className={cn(
                        "mt-4 p-4 rounded-lg border max-h-96 overflow-y-auto",
                        vaccineConfirmation.success
                          ? "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800"
                          : "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"
                      )}>
                        <div className={cn(
                          "text-sm",
                          vaccineConfirmation.success 
                            ? "text-green-800 dark:text-green-200" 
                            : "text-red-800 dark:text-red-200"
                        )}>
                          {vaccineConfirmation.success ? (
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-lg flex items-center gap-2">
                                  ✅ {t("Vaccination Appointment Confirmed!")}
                                </h4>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  onClick={() => setVaccineConfirmation(null)}
                                  className="h-6 w-6 p-0"
                                >
                                  ✕
                                </Button>
                              </div>
                              
                              <div className="bg-background p-3 rounded border">
                                <h5 className="font-medium mb-2">📋 {t("Booking Details")}</h5>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                  <p><strong>{t("Booking ID")}:</strong> {vaccineConfirmation.bookingId}</p>
                                  <p><strong>{t("Token")}:</strong> {vaccineConfirmation.confirmationDetails?.tokenNumber}</p>
                                  <p><strong>{t("Vaccine")}:</strong> {vaccineConfirmation.booking.disease}</p>
                                  <p><strong>{t("Date")}:</strong> {vaccineConfirmation.booking.date}</p>
                                  <p><strong>{t("Time Slot")}:</strong> {vaccineConfirmation.confirmationDetails?.appointmentSlot}</p>
                                  <p><strong>{t("Wait Time")}:</strong> {vaccineConfirmation.confirmationDetails?.estimatedWaitTime} {t("minutes")}</p>
                                </div>
                              </div>

                              <div className="bg-background p-3 rounded border">
                                <h5 className="font-medium mb-2 flex items-center gap-1">
                                  <MapPin className="w-4 h-4" /> {t("Vaccination Center")}
                                </h5>
                                <p className="font-medium">{vaccineConfirmation.campDetails.name}</p>
                                <p className="text-xs text-muted-foreground">{vaccineConfirmation.campDetails.address}</p>
                              </div>

                              {vaccineConfirmation.confirmationDetails?.instructions && (
                                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                                  <h5 className="font-medium mb-2 text-blue-800 dark:text-blue-200">📝 {t("Important Instructions")}</h5>
                                  <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
                                    {vaccineConfirmation.confirmationDetails.instructions.map((instruction, index) => (
                                      <li key={index} className="flex items-start gap-1">
                                        <span className="text-blue-500">•</span>
                                        {t(instruction)}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              
                              <p className="text-xs text-center text-muted-foreground mt-4 p-2 bg-yellow-50 dark:bg-yellow-950 rounded border border-yellow-200 dark:border-yellow-800">
                                📱 {t("Save this confirmation for your records. Show this at the vaccination center.")}
                              </p>
                            </div>
                          ) : (
                            <p>❌ Error booking vaccine. Please try again.</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Language Button */}
              <Dialog open={showLanguageDialog} onOpenChange={setShowLanguageDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 hidden md:flex">
                    <Globe className="w-4 h-4" />
                    {t(LANGUAGES.find(l => l.code === currentLanguage)?.name || "English")}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t("Select Language")}</DialogTitle>
                    <DialogDescription>
                      {t("Choose your preferred language for the interface")}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-2">
                    {LANGUAGES.map((lang) => (
                      <Button
                        key={lang.code}
                        variant={currentLanguage === lang.code ? "default" : "outline"}
                        className="w-full justify-start gap-2"
                        onClick={() => handleLanguageChange(lang.code)}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        {t(lang.name)}
                      </Button>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>

              <ThemeToggle />

              {isAuthenticated ? (
                <>
                  <Button
                    asChild
                    className="hidden md:flex gap-2 bg-primary/90 hover:bg-primary"
                  >
                    <Link href="/dashboard">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {t("Start Chat")}
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={logout}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    {t("Sign out")}
                  </Button>
                </>
              ) : (
                <SignInButton />
              )}

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-primary/10">
            <nav className="flex flex-col space-y-1 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/5 rounded-md transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {/* Mobile Vaccine Booking */}
              <Button
                variant="outline"
                className="mx-4 gap-2 justify-start"
                onClick={() => {
                  setShowVaccineDialog(true);
                  setIsMenuOpen(false);
                }}
              >
                <Calendar className="w-4 h-4" />
                {t("Book Vaccine")}
              </Button>
              
              {/* Mobile Language Selection */}
              <Button
                variant="outline"
                className="mx-4 gap-2 justify-start"
                onClick={() => {
                  setShowLanguageDialog(true);
                  setIsMenuOpen(false);
                }}
              >
                <Globe className="w-4 h-4" />
                {t(LANGUAGES.find(l => l.code === currentLanguage)?.name || "English")}
              </Button>
              
              {isAuthenticated && (
                <Button
                  asChild
                  className="mt-2 mx-4 gap-2 bg-primary/90 hover:bg-primary"
                >
                  <Link href="/dashboard">
                    <MessageCircle className="w-4 h-4" />
                    <span>{t("Start Chat")}</span>
                  </Link>
                </Button>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* <LoginModal /> */}
    </div>
  );
}
