import * as Localization from "expo-localization";
import { I18n } from "i18n-js";

const i18n = new I18n({
  // ================= ENGLISH =================
  en: {
    // GENERAL
    welcome: "Welcome",
    home: "Home",
    settings: "Settings",

    // NAVIGATION
    myPlants: "My Plants",
    history: "History",
    analytics: "Analytics",
    alerts: "Alerts",
    result: "Result",

    // SETTINGS
    darkMode: "Dark Mode",
    notifications: "Notifications",
    language: "Language",
    english: "English",
    tamil: "Tamil",

    // EXTRA
    about: "About",

    // ACTIONS
    scan: "Scan",
    upload: "Upload",
    save: "Save",
    cancel: "Cancel",

    // RESULT
    description: "Description",
    fertilizer: "Fertilizer",
    treatment: "Treatment",
    routines: "Care Routine",
    unknown: "Unknown Result",

    // HOME
    tagline: "AI Powered Plant Diagnostics",
    quickScan: "Quick Scan",
    dashboard: "Dashboard",
    supportedCrops: "Supported Crops",
    recentScan: "Recent Scan",
    noScans: "No recent scans",
    scanPlant: "Scan your plant to detect diseases instantly",

    // MY PLANTS
    noPlants: "No plants added yet",
    all: "All",

    // HISTORY
    historyTitle: "History",
    scanHistory: "Scan History",
    searchDisease: "Search disease...",
    delete: "Delete",
    today: "Today",
    yesterday: "Yesterday",

    // ANALYTICS
    overall: "Overall Analysis",
    totalScans: "Total Scans",
    healthy: "Healthy",
    diseased: "Diseased",
    analysis: "Analysis",
    modelPerformance: "Model Performance",
    bestModel: "YOLO gives better accuracy",
    weeklyScans: "Weekly Scans",
    monthly: "Monthly",
    monthlyScans: "Monthly Scans",

    // ALERTS
    noAlerts: "No alerts found",

    // CROPS
    chilli: "Chilli",
    tomato: "Tomato",
    groundnut: "Groundnut",

    // 🌿 DISEASES (IMPORTANT FIX)
    "chilli healthy": "Chilli Healthy 🌿",
    "chilli leaf curl": "Chilli Leaf Curl 🌀",
    "chilli leaf spot": "Chilli Leaf Spot 🟤",

    "tomato healthy": "Tomato Healthy 🍅",
    "tomato early blight": "Tomato Early Blight 🍂",
    "tomato late blight": "Tomato Late Blight ⚠️",

    "groundnut healthy": "Groundnut Healthy 🌱",
    "groundnut leaf spot": "Groundnut Leaf Spot 🟤",
  },

  // ================= TAMIL =================
  ta: {
    // GENERAL
    welcome: "வரவேற்கிறோம்",
    home: "முகப்பு",
    settings: "அமைப்புகள்",

    // NAVIGATION
    myPlants: "என் செடிகள்",
    history: "வரலாறு",
    analytics: "பகுப்பாய்வு",
    alerts: "எச்சரிக்கைகள்",
    result: "முடிவு",

    // SETTINGS
    darkMode: "டார்க் மோடு",
    notifications: "அறிவிப்புகள்",
    language: "மொழி",
    english: "ஆங்கிலம்",
    tamil: "தமிழ்",

    // EXTRA
    about: "பற்றி",

    // ACTIONS
    scan: "ஸ்கேன்",
    upload: "பதிவேற்று",
    save: "சேமிக்கவும்",
    cancel: "ரத்து செய்",

    // RESULT
    description: "விளக்கம்",
    fertilizer: "உரம்",
    treatment: "சிகிச்சை",
    routines: "பாதுகாப்பு முறைகள்",
    unknown: "தெரியாத முடிவு",

    // HOME
    tagline: "ஏஐ மூலம் இயங்கும் தாவர நோய் கண்டறிதல்",
    quickScan: "விரைவு ஸ்கேன்",
    dashboard: "டாஷ்போர்டு",
    supportedCrops: "ஆதரவு பயிர்கள்",
    recentScan: "சமீபத்திய ஸ்கேன்",
    noScans: "சமீபத்திய ஸ்கேன் இல்லை",
    scanPlant: "உங்கள் செடியை ஸ்கேன் செய்து நோய்களை கண்டறியுங்கள்",

    // MY PLANTS
    noPlants: "இன்னும் செடிகள் இல்லை",
    all: "அனைத்து",

    // HISTORY
    historyTitle: "வரலாறு",
    scanHistory: "ஸ்கேன் வரலாறு",
    searchDisease: "நோயை தேடு...",
    delete: "நீக்கு",
    today: "இன்று",
    yesterday: "நேற்று",

    // ANALYTICS
    overall: "மொத்த பகுப்பாய்வு",
    totalScans: "மொத்த ஸ்கேன்கள்",
    healthy: "ஆரோக்கியமானது",
    diseased: "நோயுற்றது",
    analysis: "பகுப்பாய்வு",
    modelPerformance: "மாதிரி செயல்திறன்",
    bestModel: "YOLO அதிக துல்லியம் தருகிறது",
    weeklyScans: "வார ஸ்கேன்கள்",
    monthly: "மாதாந்திரம்",
    monthlyScans: "மாதாந்திர ஸ்கேன்கள்",

    // ALERTS
    noAlerts: "எச்சரிக்கைகள் இல்லை",

    // CROPS
    chilli: "மிளகாய்",
    tomato: "தக்காளி",
    groundnut: "வேர்க்கடலை",

    // 🌿 DISEASES (FIXED)
    "chilli healthy": "மிளகாய் ஆரோக்கியம் 🌿",
    "chilli leaf curl": "மிளகாய் இலை சுருட்டல் 🌀",
    "chilli leaf spot": "மிளகாய் இலை தழும்பு 🟤",

    "tomato healthy": "தக்காளி ஆரோக்கியம் 🍅",
    "tomato early blight": "தக்காளி ஆரம்ப கரும்புள்ளி 🍂",
    "tomato late blight": "தக்காளி தாமத கரும்புள்ளி ⚠️",

    "groundnut healthy": "வேர்க்கடலை ஆரோக்கியம் 🌱",
    "groundnut leaf spot": "வேர்க்கடலை இலை தழும்பு 🟤",
  },
});

// ✅ AUTO DETECT LANGUAGE
const deviceLocale = Localization.locale || "en";
i18n.locale = deviceLocale.startsWith("ta") ? "ta" : "en";

// ✅ FALLBACK
i18n.enableFallback = true;

export default i18n;