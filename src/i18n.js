import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "../public/locales/en/en";
import fr from "../public/locales/fr/fr";
import ar from "../public/locales/ar/ar";
i18next
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: "en",
    returnObjects: true,
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ar: { translation: ar },
    },
  });
