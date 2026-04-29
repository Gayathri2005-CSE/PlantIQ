import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "../translations/translations";

type LanguageType = "en" | "ta";

type LanguageContextType = {
  language: LanguageType;
  changeLanguage: (lang: LanguageType) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: any) => {
  const [language, setLanguage] = useState<LanguageType>("en");

  // 🔥 LOAD SAVED LANGUAGE
  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLang = await AsyncStorage.getItem("appLanguage");

      if (savedLang === "ta" || savedLang === "en") {
        setLanguage(savedLang);
        i18n.locale = savedLang;
      } else {
        // fallback to default i18n locale
        i18n.locale = "en";
      }
    } catch (error) {
      console.log("Language Load Error:", error);
    }
  };

  // 🔥 CHANGE LANGUAGE
  const changeLanguage = async (lang: LanguageType) => {
    try {
      setLanguage(lang);
      i18n.locale = lang;

      // ✅ SAVE LANGUAGE
      await AsyncStorage.setItem("appLanguage", lang);
    } catch (error) {
      console.log("Language Save Error:", error);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// ✅ SAFE HOOK
export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};