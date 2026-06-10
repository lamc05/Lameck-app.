import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "sw";

interface Translations {
  [key: string]: {
    en: string;
    sw: string;
  };
}

// All website translations
export const translations: Translations = {
  // Navigation
  "nav.whatsapp": { en: "WhatsApp", sw: "WhatsApp" },
  "nav.channels": { en: "Channels", sw: "Chaneli" },
  "nav.telegram": { en: "Telegram", sw: "Telegram" },
  "nav.addYours": { en: "Add Yours", sw: "Ongeza Yako" },
  "nav.saved": { en: "Saved", sw: "Zilizohifadhiwa" },
  "nav.recent": { en: "Recent", sw: "Hivi Karibuni" },
  "nav.about": { en: "About", sw: "Kuhusu" },
  
  // Hero Section
  "hero.badge": { en: "The Largest WhatsApp Directory", sw: "Directory Kubwa Zaidi ya WhatsApp" },
  "hero.title": { en: "Find & Join WhatsApp Groups and Channels Worldwide", sw: "Tafuta na Jiunge na Groups na Channels za WhatsApp Duniani Kote" },
  "hero.subtitle": { en: "Discover communities from around the world. Search by category, country, or topic. Join instantly with one click.", sw: "Gundua jamii kutoka duniani kote. Tafuta kwa category, nchi, au mada. Jiunge mara moja kwa kubofya mara moja." },
  "hero.addButton": { en: "Add Your Group/Channel", sw: "Ongeza Group/Channel Yako" },
  "hero.browseButton": { en: "Browse Directory", sw: "Vinjari Directory" },
  "hero.groups": { en: "Groups", sw: "Groups" },
  "hero.channels": { en: "Channels", sw: "Chaneli" },
  "hero.countries": { en: "Countries", sw: "Nchi" },
  
  // Filters
  "filter.filters": { en: "Filters", sw: "Vichujio" },
  "filter.allCategories": { en: "All Categories", sw: "Kategoria Zote" },
  "filter.allCountries": { en: "All Countries", sw: "Nchi Zote" },
  "filter.allLanguages": { en: "All Languages", sw: "Lugha Zote" },
  "filter.verifiedOnly": { en: "Verified Only", sw: "Zilizothibitishwa Tu" },
  "filter.clear": { en: "Clear", sw: "Futa" },
  "filter.newest": { en: "Newest First", sw: "Mpya Kwanza" },
  "filter.oldest": { en: "Oldest First", sw: "Za Zamani Kwanza" },
  "filter.nameAsc": { en: "Name (A-Z)", sw: "Jina (A-Z)" },
  "filter.nameDesc": { en: "Name (Z-A)", sw: "Jina (Z-A)" },
  "filter.members": { en: "Most Members", sw: "Wanachama Wengi" },
  "filter.views": { en: "Most Views", sw: "Views Nyingi" },
  "filter.likes": { en: "Most Liked", sw: "Zilizopendwa Zaidi" },
  "filter.results": { en: "results found", sw: "matokeo yamepatikana" },
  
  // Group Card
  "card.join": { en: "Join", sw: "Jiunge" },
  "card.joinGroup": { en: "Join Group", sw: "Jiunge na Group" },
  "card.joinChannel": { en: "Join Channel", sw: "Jiunge na Channel" },
  "card.members": { en: "members", sw: "wanachama" },
  "card.views": { en: "views", sw: "views" },
  "card.likes": { en: "likes", sw: "likes" },
  "card.verified": { en: "Verified", sw: "Imethibitishwa" },
  "card.featured": { en: "Featured", sw: "Iliyoangaziwa" },
  "card.group": { en: "Group", sw: "Group" },
  "card.channel": { en: "Channel", sw: "Channel" },
  "card.copyLink": { en: "Copy Link", sw: "Nakili Link" },
  "card.share": { en: "Share", sw: "Shiriki" },
  "card.report": { en: "Report", sw: "Ripoti" },
  
  // Submit Form
  "submit.title": { en: "Submit Your Group or Channel", sw: "Wasilisha Group au Channel Yako" },
  "submit.subtitle": { en: "Share your WhatsApp community with people around the world.", sw: "Shiriki jamii yako ya WhatsApp na watu duniani kote." },
  "submit.type": { en: "Type", sw: "Aina" },
  "submit.whatsappGroup": { en: "WhatsApp Group", sw: "WhatsApp Group" },
  "submit.whatsappChannel": { en: "WhatsApp Channel", sw: "WhatsApp Channel" },
  "submit.name": { en: "Name", sw: "Jina" },
  "submit.description": { en: "Description", sw: "Maelezo" },
  "submit.category": { en: "Category", sw: "Kategoria" },
  "submit.country": { en: "Country / Region", sw: "Nchi / Eneo" },
  "submit.language": { en: "Primary Language", sw: "Lugha Kuu" },
  "submit.members": { en: "Approx. Members", sw: "Wanachama Takriban" },
  "submit.inviteLink": { en: "WhatsApp Invite Link", sw: "Link ya Mwaliko wa WhatsApp" },
  "submit.tags": { en: "Tags (optional)", sw: "Tags (si lazima)" },
  "submit.yourInfo": { en: "Your Information (optional)", sw: "Taarifa Zako (si lazima)" },
  "submit.yourName": { en: "Your name", sw: "Jina lako" },
  "submit.yourEmail": { en: "Your email", sw: "Email yako" },
  "submit.submitButton": { en: "Submit for Listing", sw: "Wasilisha kwa Kuorodheshwa" },
  "submit.success": { en: "Submitted successfully! Your group/channel is now live.", sw: "Imewasilishwa! Group/channel yako sasa inaonekana." },
  "submit.error": { en: "Please fill in all required fields.", sw: "Tafadhali jaza sehemu zote zinazohitajika." },
  "submit.invalidLink": { en: "Invalid WhatsApp invite link.", sw: "Link ya mwaliko wa WhatsApp si sahihi." },
  
  // Empty States
  "empty.noResults": { en: "No results found", sw: "Hakuna matokeo" },
  "empty.noResultsDesc": { en: "Try adjusting your search query or filters.", sw: "Jaribu kubadilisha utafutaji wako au vichujio." },
  "empty.noFavorites": { en: "No saved groups yet", sw: "Hakuna groups zilizohifadhiwa bado" },
  "empty.noFavoritesDesc": { en: "Start exploring and save your favorite groups.", sw: "Anza kuvinjari na uhifadhi groups unazozipenda." },
  "empty.noRecent": { en: "No recent activity", sw: "Hakuna shughuli za hivi karibuni" },
  "empty.noRecentDesc": { en: "Groups you view will appear here.", sw: "Groups unazotembelea zitaonekana hapa." },
  "empty.noGroups": { en: "No groups available", sw: "Hakuna groups zinazopatikana" },
  "empty.noGroupsDesc": { en: "Be the first to add a WhatsApp group!", sw: "Kuwa wa kwanza kuongeza WhatsApp group!" },
  "empty.browseGroups": { en: "Browse Groups", sw: "Vinjari Groups" },
  "empty.addGroup": { en: "Add Your Group", sw: "Ongeza Group Yako" },
  
  // Search
  "search.placeholder": { en: "Search groups, channels...", sw: "Tafuta groups, channels..." },
  "search.telegramPlaceholder": { en: "Search Telegram groups, channels...", sw: "Tafuta Telegram groups, channels..." },
  
  // About Page
  "about.title": { en: "About GroupLink", sw: "Kuhusu GroupLink" },
  "about.subtitle": { en: "The world's largest directory for discovering WhatsApp groups and channels.", sw: "Directory kubwa zaidi duniani ya kugundua WhatsApp groups na channels." },
  "about.mission": { en: "Our Mission", sw: "Dhamira Yetu" },
  "about.missionText": { en: "GroupLink was created to help people find and join WhatsApp communities that match their interests, profession, location, or hobbies.", sw: "GroupLink iliundwa kusaidia watu kupata na kujiunga na jamii za WhatsApp zinazofanana na maslahi yao, taaluma, eneo, au hobbies zao." },
  "about.howItWorks": { en: "How It Works", sw: "Inavyofanya Kazi" },
  "about.step1": { en: "Browse or Search", sw: "Vinjari au Tafuta" },
  "about.step1Desc": { en: "Use filters to find groups by category, country, or search for topics.", sw: "Tumia vichujio kupata groups kwa kategoria, nchi, au tafuta mada." },
  "about.step2": { en: "Click Join", sw: "Bofya Jiunge" },
  "about.step2Desc": { en: "Found a group you like? Click Join to open WhatsApp.", sw: "Umepata group unayoipenda? Bofya Jiunge kufungua WhatsApp." },
  "about.step3": { en: "Share Your Own", sw: "Shiriki Yako" },
  "about.step3Desc": { en: "Have a group? Submit it through our form.", sw: "Una group? Iwasilishe kupitia fomu yetu." },
  "about.contact": { en: "Get In Touch", sw: "Wasiliana Nasi" },
  "about.contactDesc": { en: "Have questions or need support?", sw: "Una maswali au unahitaji msaada?" },
  
  // Footer
  "footer.quickLinks": { en: "Quick Links", sw: "Viungo vya Haraka" },
  "footer.categories": { en: "Popular Categories", sw: "Kategoria Maarufu" },
  "footer.contactUs": { en: "Contact Us", sw: "Wasiliana Nasi" },
  "footer.email": { en: "Email", sw: "Barua pepe" },
  "footer.whatsapp": { en: "WhatsApp", sw: "WhatsApp" },
  "footer.location": { en: "Location", sw: "Mahali" },
  "footer.rights": { en: "All rights reserved.", sw: "Haki zote zimehifadhiwa." },
  "footer.madeWith": { en: "Made with", sw: "Imetengenezwa kwa" },
  "footer.inTanzania": { en: "in Tanzania", sw: "Tanzania" },
  
  // Telegram
  "telegram.title": { en: "Search Telegram Groups & Channels", sw: "Tafuta Telegram Groups na Channels" },
  "telegram.subtitle": { en: "Find and join Telegram communities from around the world.", sw: "Tafuta na jiunge na jamii za Telegram kutoka duniani kote." },
  "telegram.search": { en: "Search", sw: "Tafuta" },
  "telegram.openTelegram": { en: "Open Telegram", sw: "Fungua Telegram" },
  "telegram.all": { en: "All", sw: "Zote" },
  "telegram.groups": { en: "Groups", sw: "Groups" },
  "telegram.channels": { en: "Channels", sw: "Channels" },
  "telegram.reset": { en: "Reset", sw: "Weka Upya" },
  "telegram.results": { en: "results", sw: "matokeo" },
  
  // Report Modal
  "report.title": { en: "Report Group", sw: "Ripoti Group" },
  "report.reason": { en: "Reason for report", sw: "Sababu ya ripoti" },
  "report.spam": { en: "Spam or misleading", sw: "Spam au kupotosha" },
  "report.inappropriate": { en: "Inappropriate content", sw: "Maudhui yasiyofaa" },
  "report.hate": { en: "Hate speech", sw: "Hotuba ya chuki" },
  "report.scam": { en: "Scam or fraud", sw: "Ulaghai" },
  "report.expired": { en: "Expired link", sw: "Link imeisha" },
  "report.duplicate": { en: "Duplicate", sw: "Nakala" },
  "report.other": { en: "Other", sw: "Nyingine" },
  "report.details": { en: "Additional details (optional)", sw: "Maelezo zaidi (si lazima)" },
  "report.cancel": { en: "Cancel", sw: "Ghairi" },
  "report.submit": { en: "Submit Report", sw: "Wasilisha Ripoti" },
  "report.success": { en: "Report Submitted", sw: "Ripoti Imewasilishwa" },
  "report.successDesc": { en: "Thank you for helping keep our community safe.", sw: "Asante kwa kusaidia kuweka jamii yetu salama." },
  
  // AI Chatbot
  "ai.title": { en: "LAMC AI", sw: "LAMC AI" },
  "ai.subtitle": { en: "Your Assistant", sw: "Msaidizi Wako" },
  "ai.placeholder": { en: "Type your message...", sw: "Andika ujumbe wako..." },
  "ai.clear": { en: "Clear chat", sw: "Futa mazungumzo" },
  
  // Banner
  "banner.important": { en: "Important", sw: "Muhimu" },
  "banner.message": { en: "These are sample groups. To join real groups, users need to submit their actual WhatsApp invite links.", sw: "Hizi ni groups za mfano. Ili kujoin groups halisi, watumiaji wanahitaji kuwasilisha WhatsApp invite links zao halisi." },
  "banner.addReal": { en: "Add Your Real Group", sw: "Ongeza Group Yako Halisi" },
  "banner.contactWhatsApp": { en: "Contact Us WhatsApp", sw: "Wasiliana Nasi WhatsApp" },
  
  // Common
  "common.loading": { en: "Loading...", sw: "Inapakia..." },
  "common.error": { en: "Error", sw: "Hitilafu" },
  "common.success": { en: "Success", sw: "Imefanikiwa" },
  "common.close": { en: "Close", sw: "Funga" },
  "common.save": { en: "Save", sw: "Hifadhi" },
  "common.delete": { en: "Delete", sw: "Futa" },
  "common.edit": { en: "Edit", sw: "Hariri" },
  "common.next": { en: "Next", sw: "Ifuatayo" },
  "common.previous": { en: "Previous", sw: "Iliyotangulia" },
  "common.selectCategory": { en: "Select category", sw: "Chagua kategoria" },
  "common.selectCountry": { en: "Select country", sw: "Chagua nchi" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
