export type SupportedLanguage = 'en' | 'kn' | 'hi';

export interface Translations {
  govtTitle: string;
  smartGP: string;
  tagline: string;
  activeMode: string;
  online: string;
  offline: string;
  gpsActive: string;
  gpsLocating: string;
  login: string;
  logout: string;
  searchPlaceholder: string;
  
  // Navigation
  navHome: string;
  navReport: string;
  navVillageInfo: string;
  navMyIssues: string;
  navProfile: string;

  // Roles
  rolePortal: string;
  roleCitizen: string;
  roleWorker: string;
  roleSecretary: string;
  rolePDO: string;
  roleGPAdmin: string;
  roleTaluk: string;
  roleDistrict: string;
  roleState: string;

  // Hero Section
  heroTitle: string;
  heroSub: string;
  heroDesc: string;
  btnReportNow: string;
  btnVillageProfile: string;
  cardWeather: string;
  cardPopulation: string;
  cardComplaints: string;
  cardSchemes: string;

  // Stats
  statTotal: string;
  statResolved: string;
  statPending: string;
  statInProgress: string;
  viewAll: string;

  // Quick Actions (12 Services)
  quickActionsTitle: string;
  quickAction1: string;
  quickAction2: string;
  quickAction3: string;
  quickAction4: string;
  quickAction5: string;
  quickAction6: string;
  quickAction7: string;
  quickAction8: string;
  quickAction9: string;
  quickAction10: string;
  quickAction11: string;
  quickAction12: string;

  // Notice Board & Complaints
  noticeBoardTitle: string;
  recentComplaintsTitle: string;
  emergencyTitle: string;
  emergencyDesc: string;

  // Form & Tracking
  reportFormTitle: string;
  trackComplaintTitle: string;
  timelineTitle: string;
  assignedOfficer: string;
  callOfficer: string;

  // Notifications
  notificationsTitle: string;
  unread: string;
  markAllRead: string;
  clearAll: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  en: {
    govtTitle: "GRAMIN SMART GP",
    smartGP: "Smart GP",
    tagline: "AI-Powered Smart Village Platform",
    activeMode: "Active Mode",
    online: "Online",
    offline: "Offline",
    gpsActive: "GPS Active",
    gpsLocating: "Locating GPS...",
    login: "Login",
    logout: "Logout",
    searchPlaceholder: "Search Village, GP, Services, Complaints...",
    
    navHome: "Home",
    navReport: "Report",
    navVillageInfo: "Village Info",
    navMyIssues: "My Issues",
    navProfile: "Profile",

    rolePortal: "Portal Mode",
    roleCitizen: "Citizen",
    roleWorker: "Field Worker",
    roleSecretary: "Secretary",
    rolePDO: "PDO",
    roleGPAdmin: "GP Admin",
    roleTaluk: "Taluk Portal",
    roleDistrict: "District Portal",
    roleState: "State Portal",

    heroTitle: "Gramin Smart GP",
    heroSub: "AI-Powered Smart Village & Digital Governance Platform",
    heroDesc: "Empowering rural communities through direct issue reporting, smart water monitoring, infrastructure tracking, and digital village services.",
    btnReportNow: "Report Issue Now",
    btnVillageProfile: "Village Profile",
    cardWeather: "Weather & Air Quality",
    cardPopulation: "Village Population",
    cardComplaints: "Smart GP Complaints",
    cardSchemes: "Welfare Schemes",

    statTotal: "Total Complaints",
    statResolved: "Resolved Work",
    statPending: "Pending Issues",
    statInProgress: "Work In Progress",
    viewAll: "View All",

    quickActionsTitle: "Smart Village Services (12 Actions)",
    quickAction1: "1. Report Issue",
    quickAction2: "2. Track Complaint",
    quickAction3: "3. Village Information",
    quickAction4: "4. Welfare Schemes",
    quickAction5: "5. Emergency Contacts",
    quickAction6: "6. Water Supply",
    quickAction7: "7. Roads & Potholes",
    quickAction8: "8. Street Lights",
    quickAction9: "9. Health Centre",
    quickAction10: "10. Schools & Edu",
    quickAction11: "11. Digital Certificates",
    quickAction12: "12. Contact GP Team",

    noticeBoardTitle: "📢 Gramin Notice Board",
    recentComplaintsTitle: "📂 Recent Community Issues",
    emergencyTitle: "Village Emergency Contacts (24x7)",
    emergencyDesc: "Ambulance (108) | Helpline (112) | Lineman | Fire Station",

    reportFormTitle: "Report New Community Issue",
    trackComplaintTitle: "Track Issue Status",
    timelineTitle: "Resolution Timeline",
    assignedOfficer: "Assigned Representative",
    callOfficer: "Call Representative",

    notificationsTitle: "Notifications",
    unread: "Unread",
    markAllRead: "Mark All Read",
    clearAll: "Clear All"
  },

  kn: {
    govtTitle: "ಗ್ರಾಮೀಣ್ ಸ್ಮಾರ್ಟ್ ಜಿ.ಪಿ",
    smartGP: "ಸ್ಮಾರ್ಟ್ ಜಿ.ಪಿ",
    tagline: "ಎಐ ಸ್ಮಾರ್ಟ್ ಗ್ರಾಮ ಡಿಜಿಟಲ್ ವೇದಿಕೆ",
    activeMode: "ಸಕ್ರಿಯ ಮೋಡ್",
    online: "ಆನ್‌ಲೈನ್",
    offline: "ಆಫ್‌ಲೈನ್",
    gpsActive: "ಜಿಪಿಎಸ್ ಸಕ್ರಿಯ",
    gpsLocating: "ಜಿಪಿಎಸ್ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    login: "ಲಾಗಿನ್",
    logout: "ನಿರ್ಗಮನ",
    searchPlaceholder: "ಗ್ರಾಮ, ಪಂಚಾಯತಿ, ಸೇವೆಗಳು, ದೂರುಗಳನ್ನು ಹುಡುಕಿ...",

    navHome: "ಮುಖ್ಯಪುಟ",
    navReport: "ದೂರು ನೀಡಿ",
    navVillageInfo: "ಗ್ರಾಮದ ಮಾಹಿತಿ",
    navMyIssues: "ನನ್ನ ದೂರುಗಳು",
    navProfile: "ಪ್ರೊಫೈಲ್",

    rolePortal: "ಆಡಳಿತ ಪೋರ್ಟಲ್",
    roleCitizen: "ನಾಗರಿಕ",
    roleWorker: "ಸಿಬ್ಬಂದಿ",
    roleSecretary: "ಕಾರ್ಯದರ್ಶಿ",
    rolePDO: "ಪಿಡಿಒ",
    roleGPAdmin: "ಜಿಪಿ ಅಧ್ಯಕ್ಷರು",
    roleTaluk: "ತಾಲೂಕು",
    roleDistrict: "ಜಿಲ್ಲೆ",
    roleState: "ರಾಜ್ಯ",

    heroTitle: "ಗ್ರಾಮೀಣ್ ಸ್ಮಾರ್ಟ್ ಜಿ.ಪಿ",
    heroSub: "ಎಐ ಆಧಾರಿತ ಸ್ಮಾರ್ಟ್ ಗ್ರಾಮ ಡಿಜಿಟಲ್ ವೇದಿಕೆ",
    heroDesc: "ನಾಗರಿಕರ ದೂರು ಸಲ್ಲಿಕೆ, ನೀರು ಸರಬರಾಜು ಮೇಲ್ವಿಚಾರಣೆ, ಬೀದಿ ದೀಪ ದುರಸ್ತಿ ಮತ್ತು ಗ್ರಾಮದ ಮೂಲಸೌಕರ್ಯ ಸೇವೆಗಳು.",
    btnReportNow: "ಈಗಲೇ ದೂರು ನೀಡಿ",
    btnVillageProfile: "ಗ್ರಾಮದ ಪ್ರೊಫೈಲ್",
    cardWeather: "ಹವಾಮಾನ",
    cardPopulation: "ಜನಸಂಖ್ಯೆ",
    cardComplaints: "ಗ್ರಾಮದ ದೂರುಗಳು",
    cardSchemes: "ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು",

    statTotal: "ಒಟ್ಟು ದೂರುಗಳು",
    statResolved: "ಪರಿಹರಿಸಿದ ಕಾಮಗಾರಿ",
    statPending: "ಬಾಕಿ ಇರುವ ಸಮಸ್ಯೆಗಳು",
    statInProgress: "ಪ್ರಗತಿಯಲ್ಲಿರುವ ಕೆಲಸ",
    viewAll: "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ",

    quickActionsTitle: "ಸ್ಮಾರ್ಟ್ ಗ್ರಾಮ ಸೇವೆಗಳು (12 ಕಾರ್ಯಗಳು)",
    quickAction1: "1. ದೂರು ಸಲ್ಲಿಕೆ",
    quickAction2: "2. ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    quickAction3: "3. ಗ್ರಾಮದ ಮಾಹಿತಿ",
    quickAction4: "4. ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು",
    quickAction5: "5. ತುರ್ತು ಸೇವೆಗಳು",
    quickAction6: "6. ಕುಡಿಯುವ ನೀರು",
    quickAction7: "7. ರಸ್ತೆ ಮತ್ತು ಗುಂಡಿಗಳು",
    quickAction8: "8. ಬೀದಿ ದೀಪಗಳು",
    quickAction9: "9. ಆರೋಗ್ಯ ಕೇಂದ್ರ",
    quickAction10: "10. ಶಾಲೆಗಳು ಮತ್ತು ಶಿಕ್ಷಣ",
    quickAction11: "11. ಡಿಜಿಟಲ್ ಪ್ರಮಾಣಪತ್ರಗಳು",
    quickAction12: "12. ಜಿ.ಪಿ ತಂಡ ಸಂಪರ್ಕಿಸಿ",

    noticeBoardTitle: "📢 ಗ್ರಾಮ ಸೂಚನಾ ಫಲಕ",
    recentComplaintsTitle: "📂 ಗ್ರಾಮದ ಇತ್ತೀಚಿನ ದೂರುಗಳು",
    emergencyTitle: "ಗ್ರಾಮ ತುರ್ತು ಸಂಪರ್ಕಗಳು (24x7)",
    emergencyDesc: "ಆಂಬ್ಯುಲೆನ್ಸ್ (108) | ಹೆಲ್ಪ್‌ಲೈನ್ (112) | ಲೈನ್‌ಮ್ಯಾನ್ | ಅಗ್ನಿಶಾಮಕ",

    reportFormTitle: "ಹೊಸ ದೂರು ಸಲ್ಲಿಸಿ",
    trackComplaintTitle: "ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    timelineTitle: "ದೂರು ಪರಿಹಾರ ಕಾಲಮಿತಿ ಪ್ರಗತಿ",
    assignedOfficer: "ನಿಯೋಜಿತ ಪ್ರತಿನಿಧಿ",
    callOfficer: "ಪ್ರತಿನಿಧಿಗೆ ಕರೆ ಮಾಡಿ",

    notificationsTitle: "ಸೂಚನೆಗಳು",
    unread: "ಓದದಿರುವುದು",
    markAllRead: "ಎಲ್ಲವನ್ನೂ ಓದಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    clearAll: "ಎಲ್ಲವನ್ನೂ ತೆರವುಗೊಳಿಸಿ"
  },

  hi: {
    govtTitle: "ग्रामीण स्मार्ट जी.पी.",
    smartGP: "स्मार्ट जी.पी.",
    tagline: "एआई स्मार्ट विलेज डिजिटल प्लेटफॉर्म",
    activeMode: "सक्रिय मोड",
    online: "ऑनलाइन",
    offline: "ऑफलाइन",
    gpsActive: "जीपीएस सक्रिय",
    gpsLocating: "जीपीएस खोजा जा रहा है...",
    login: "लॉगिन",
    logout: "लॉगआउट",
    searchPlaceholder: "गांव, पंचायत, सेवाएं, शिकायतें खोजें...",

    navHome: "होम",
    navReport: "शिकायत दर्ज करें",
    navVillageInfo: "गांव की जानकारी",
    navMyIssues: "मेरी शिकायतें",
    navProfile: "प्रोफाइल",

    rolePortal: "प्रशासन पोर्टल",
    roleCitizen: "नागरिक",
    roleWorker: "फील्ड वर्कर",
    roleSecretary: "सचिव",
    rolePDO: "पीडीओ (PDO)",
    roleGPAdmin: "जीपी व्यवस्थापक",
    roleTaluk: "तालुका",
    roleDistrict: "जिला",
    roleState: "राज्य",

    heroTitle: "ग्रामीण स्मार्ट जी.पी.",
    heroSub: "एआई-संचालित स्मार्ट विलेज एवं डिजिटल प्लेटफॉर्म",
    heroDesc: "प्रत्यक्ष शिकायत निवारण, जल आपूर्ति निगरानी, सड़क मरम्मत एवं ग्रामीण बुनियादी ढांचा सेवाएं।",
    btnReportNow: "अभी शिकायत दर्ज करें",
    btnVillageProfile: "गांव की प्रोफाइल",
    cardWeather: "मौसम एवं वायु गुणवत्ता",
    cardPopulation: "जनसंख्या",
    cardComplaints: "स्मार्ट शिकायतें",
    cardSchemes: "कल्याणकारी योजनाएं",

    statTotal: "कुल शिकायतें",
    statResolved: "हल किए गए कार्य",
    statPending: "लंबित शिकायतें",
    statInProgress: "प्रगति पर कार्य",
    viewAll: "सभी देखें",

    quickActionsTitle: "स्मार्ट विलेज सेवाएं (12 कार्य)",
    quickAction1: "1. शिकायत दर्ज करें",
    quickAction2: "2. शिकायत ट्रैक करें",
    quickAction3: "3. गांव की जानकारी",
    quickAction4: "4. कल्याणकारी योजनाएं",
    quickAction5: "5. आपातकालीन सेवाएं",
    quickAction6: "6. पेयजल आपूर्ति",
    quickAction7: "7. सड़कें और गड्ढे",
    quickAction8: "8. स्ट्रीट लाइट",
    quickAction9: "9. स्वास्थ्य केंद्र",
    quickAction10: "10. स्कूल और शिक्षा",
    quickAction11: "11. डिजिटल प्रमाण पत्र",
    quickAction12: "12. जी.पी. टीम संपर्क",

    noticeBoardTitle: "📢 ग्रामीण सूचना पट्ट",
    recentComplaintsTitle: "📂 हालिया गांव शिकायतें",
    emergencyTitle: "गांव आपातकालीन संपर्क (24x7)",
    emergencyDesc: "एम्बुलेंस (108) | हेल्पलाइन (112) | लाइनमैन | दमकल केंद्र",

    reportFormTitle: "नई शिकायत दर्ज करें",
    trackComplaintTitle: "शिकायत ट्रैक करें",
    timelineTitle: "शिकायत निवारण समयरेखा",
    assignedOfficer: "आवंटित प्रतिनिधि",
    callOfficer: "प्रतिनिधि को कॉल करें",

    notificationsTitle: "सूचनाएं",
    unread: "अनपढ़ी",
    markAllRead: "सभी पढ़ी हुई मार्क करें",
    clearAll: "सभी हटाएं"
  }
};

export const getTranslation = (lang: string): Translations => {
  const code = (lang as SupportedLanguage) in TRANSLATIONS ? (lang as SupportedLanguage) : 'en';
  return TRANSLATIONS[code];
};
