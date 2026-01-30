import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    logout: 'Logout',
    
    // Landing
    welcomeBack: 'Welcome back',
    continueJourney: 'Continue your transformation journey',
    getStarted: 'Get Started',
    login: 'Login',
    
    // Dashboard
    quickActions: 'Quick Actions',
    dailyWisdom: 'Daily Wisdom',
    emergencyCalm: 'Emergency Calm',
    aiChat: 'AI Chat',
    gratitude: 'Gratitude',
    streaks: 'Streaks',
    rituals: 'Rituals',
    journeys: 'Journeys',
    patterns: 'Patterns',
    
    // Descriptions
    ancientTeachings: 'Ancient wisdom',
    panicRelief: '90-sec panic relief',
    getRitualHelp: 'Get ritual help',
    dailyPractice: 'Daily practice',
    trackConsistency: 'Track consistency',
    yourLibrary: 'Your library',
    multiDayPaths: 'Multi-day paths',
    emotionalInsights: 'Emotional insights'
  },
  
  hi: {
    dashboard: 'डैशबोर्ड',
    logout: 'लॉग आउट',
    welcomeBack: 'वापसी पर स्वागत है',
    continueJourney: 'अपनी परिवर्तन यात्रा जारी रखें',
    getStarted: 'शुरू करें',
    login: 'लॉगिन',
    quickActions: 'त्वरित कार्य',
    dailyWisdom: 'दैनिक ज्ञान',
    emergencyCalm: 'आपातकालीन शांति',
    aiChat: 'एआई चैट',
    gratitude: 'कृतज्ञता',
    streaks: 'सिलसिला',
    rituals: 'अनुष्ठान',
    journeys: 'यात्राएं',
    patterns: 'पैटर्न',
    ancientTeachings: 'प्राचीन ज्ञान',
    panicRelief: '90-सेकंड राहत',
    getRitualHelp: 'अनुष्ठान सहायता',
    dailyPractice: 'दैनिक अभ्यास',
    trackConsistency: 'निरंतरता ट्रैक करें',
    yourLibrary: 'आपकी लाइब्रेरी',
    multiDayPaths: 'बहु-दिवसीय पथ',
    emotionalInsights: 'भावनात्मक अंतर्दृष्टि'
  },
  
  te: {
    dashboard: 'డ్యాష్‌బోర్డ్',
    logout: 'లాగ్ అవుట్',
    welcomeBack: 'తిరిగి స్వాగతం',
    continueJourney: 'మీ పరివర్తన ప్రయాణం కొనసాగించండి',
    getStarted: 'ప్రారంభించండి',
    login: 'లాగిన్',
    quickActions: 'త్వరిత చర్యలు',
    dailyWisdom: 'దినచర్య జ్ఞానం',
    emergencyCalm: 'అత్యవసర ప్రశాంతత',
    aiChat: 'ఎఐ చాట్',
    gratitude: 'కృతజ్ఞత',
    streaks: 'పరంపర',
    rituals: 'ఆచారాలు',
    journeys: 'ప్రయాణాలు',
    patterns: 'నమూనాలు',
    ancientTeachings: 'ప్రాచీన జ్ఞానం',
    panicRelief: '90-సెకన్ల ఉపశమనం',
    getRitualHelp: 'ఆచార సహాయం',
    dailyPractice: 'దైనందిన అభ్యాసం',
    trackConsistency: 'స్థిరత్వం ట్రాక్ చేయండి',
    yourLibrary: 'మీ లైబ్రరీ',
    multiDayPaths: 'బహు-రోజుల మార్గాలు',
    emotionalInsights: 'భావోద్వేగ అంతర్దృష్టులు'
  },
  
  kn: {
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    logout: 'ಲಾಗ್ ಔಟ್',
    welcomeBack: 'ಮರಳಿ ಸ್ವಾಗತ',
    continueJourney: 'ನಿಮ್ಮ ಪರಿವರ್ತನೆ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಿ',
    getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
    login: 'ಲಾಗಿನ್',
    quickActions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    dailyWisdom: 'ದೈನಂದಿನ ಜ್ಞಾನ',
    emergencyCalm: 'ತುರ್ತು ಶಾಂತಿ',
    aiChat: 'ಎಐ ಚಾಟ್',
    gratitude: 'ಕೃತಜ್ಞತೆ',
    streaks: 'ಸರಣಿ',
    rituals: 'ಆಚರಣೆಗಳು',
    journeys: 'ಪ್ರಯಾಣಗಳು',
    patterns: 'ಮಾದರಿಗಳು',
    ancientTeachings: 'ಪ್ರಾಚೀನ ಜ್ಞಾನ',
    panicRelief: '90-ಸೆಕೆಂಡ್ ಪರಿಹಾರ',
    getRitualHelp: 'ಆಚರಣೆ ಸಹಾಯ',
    dailyPractice: 'ದೈನಂದಿನ ಅಭ್ಯಾಸ',
    trackConsistency: 'ಸ್ಥಿರತೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    yourLibrary: 'ನಿಮ್ಮ ಲೈಬ್ರರಿ',
    multiDayPaths: 'ಬಹು-ದಿನದ ಮಾರ್ಗಗಳು',
    emotionalInsights: 'ಭಾವನಾತ್ಮಕ ಒಳನೋಟಗಳು'
  },
  
  ta: {
    dashboard: 'டாஷ்போர்டு',
    logout: 'வெளியேறு',
    welcomeBack: 'மீண்டும் வரவேற்கிறோம்',
    continueJourney: 'உங்கள் மாற்றப் பயணத்தைத் தொடரவும்',
    getStarted: 'தொடங்குங்கள்',
    login: 'உள்நுழைக',
    quickActions: 'விரைவு நடவடிக்கைகள்',
    dailyWisdom: 'தினசரி ஞானம்',
    emergencyCalm: 'அவசர அமைதி',
    aiChat: 'ஏஐ அரட்டை',
    gratitude: 'நன்றி',
    streaks: 'தொடர்',
    rituals: 'சடங்குகள்',
    journeys: 'பயணங்கள்',
    patterns: 'வடிவங்கள்',
    ancientTeachings: 'பழமையான ஞானம்',
    panicRelief: '90-விநாடி நிவாரணம்',
    getRitualHelp: 'சடங்கு உதவி',
    dailyPractice: 'தினசரி பயிற்சி',
    trackConsistency: 'நிலைத்தன்மையைக் கண்காணிக்கவும்',
    yourLibrary: 'உங்கள் நூலகம்',
    multiDayPaths: 'பல-நாள் பாதைகள்',
    emotionalInsights: 'உணர்ச்சி நுண்ணறிவுகள்'
  },
  
  ml: {
    dashboard: 'ഡാഷ്ബോർഡ്',
    logout: 'ലോഗ് ഔട്ട്',
    welcomeBack: 'തിരിച്ചു വരവ്',
    continueJourney: 'നിങ്ങളുടെ പരിവർത്തന യാത്ര തുടരുക',
    getStarted: 'ആരംഭിക്കുക',
    login: 'ലോഗിൻ',
    quickActions: 'ദ്രുത പ്രവർത്തനങ്ങൾ',
    dailyWisdom: 'ദൈനംദിന ജ്ഞാനം',
    emergencyCalm: 'അടിയന്തര ശാന്തത',
    aiChat: 'എഐ ചാറ്റ്',
    gratitude: 'കൃതജ്ഞത',
    streaks: 'പരമ്പര',
    rituals: 'ആചാരങ്ങൾ',
    journeys: 'യാത്രകൾ',
    patterns: 'മാതൃകകൾ',
    ancientTeachings: 'പ്രാചീന ജ്ഞാനം',
    panicRelief: '90-സെക്കൻഡ് ആശ്വാസം',
    getRitualHelp: 'ആചാര സഹായം',
    dailyPractice: 'ദൈനംദിന പരിശീലനം',
    trackConsistency: 'സ്ഥിരത ട്രാക്ക് ചെയ്യുക',
    yourLibrary: 'നിങ്ങളുടെ ലൈബ്രറി',
    multiDayPaths: 'ബഹു-ദിന പാതകൾ',
    emotionalInsights: 'വൈകാരിക ഉൾക്കാഴ്ചകൾ'
  },
  
  de: {
    dashboard: 'Dashboard',
    logout: 'Abmelden',
    welcomeBack: 'Willkommen zurück',
    continueJourney: 'Setzen Sie Ihre Transformationsreise fort',
    getStarted: 'Loslegen',
    login: 'Anmelden',
    quickActions: 'Schnellaktionen',
    dailyWisdom: 'Tägliche Weisheit',
    emergencyCalm: 'Notfall-Ruhe',
    aiChat: 'KI-Chat',
    gratitude: 'Dankbarkeit',
    streaks: 'Serien',
    rituals: 'Rituale',
    journeys: 'Reisen',
    patterns: 'Muster',
    ancientTeachings: 'Alte Weisheit',
    panicRelief: '90-Sek. Entlastung',
    getRitualHelp: 'Ritual-Hilfe',
    dailyPractice: 'Tägliche Praxis',
    trackConsistency: 'Konsistenz verfolgen',
    yourLibrary: 'Ihre Bibliothek',
    multiDayPaths: 'Mehrtägige Pfade',
    emotionalInsights: 'Emotionale Einblicke'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('appLanguage') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('appLanguage', language);
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;