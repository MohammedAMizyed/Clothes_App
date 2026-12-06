import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import ar from "../public/locales/ar/translation.json"
import en from "../public/locales/en/translation.json"

function savedLang() {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "ar"
  } catch {
    return "ar"
  }
}

// Keep <html lang/dir> in sync so popovers/tooltips (rendered in portals) follow RTL too,
// and remember the choice across reloads.
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr"
  try {
    localStorage.setItem("lang", lng)
  } catch {
    /* storage unavailable */
  }
})

i18n.use(initReactI18next).init({
  lng: savedLang(), // default: Arabic
  fallbackLng: "en",
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
})

export default i18n
