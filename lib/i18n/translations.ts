export type Locale = "en" | "hi";

export const translations: Record<
  Locale,
  {
    nav: {
      brand: string;
      brandAi: string;
      dashboard: string;
      schemes: string;
      incubators: string;
      aiMentor: string;
      logOut: string;
      language: string;
    };
    home: {
      badge: string;
      title: string;
      titleHighlight: string;
      titleSuffix: string;
      subtitle: string;
      startAssessment: string;
      tryMentor: string;
      startupScore: string;
    };
    footer: {
      tagline: string;
      product: string;
      assessment: string;
      funding: string;
      schemes: string;
      incubators: string;
      resources: string;
      documentation: string;
      blog: string;
      caseStudies: string;
      faq: string;
      legal: string;
      privacy: string;
      terms: string;
      contact: string;
      getInTouch: string;
      poweredBy: string;
      copyright: string;
    };
    schemes: {
      title: string;
      subtitle: string;
      subtitleMatched: string;
      subtitleNoProfile: string;
      fundingSupport: string;
      targetAudience: string;
      applyPortal: string;
      match: string;
    };
    incubators: {
      title: string;
      subtitle: string;
      subtitleMatched: string;
      subtitleNoProfile: string;
      focusIndustries: string;
      keyPerks: string;
      visitCenter: string;
      match: string;
      trust: string;
    };
    assessment: {
      title: string;
      subtitle: string;
      retake: string;
    };
    aiMentor: {
      title: string;
      greeting: string;
      coachingFor: string;
      poweredBy: string;
      placeholder: string;
      speakHint: string;
    };
    dashboard: {
      title: string;
      subtitle: string;
      newIdea: string;
      noIdeasTitle: string;
      noIdeasSubtitle: string;
      startFirst: string;
      viewMap: string;
      generateMap: string;
      readinessScore: string;
    };
    common: {
      loading: string;
    };
  }
> = {
  en: {
    nav: {
      brand: "SheLaunch",
      brandAi: "AI",
      dashboard: "Dashboard",
      schemes: "Schemes",
      incubators: "Incubators",
      aiMentor: "AI Mentor",
      logOut: "Log Out",
      language: "Language",
    },
    home: {
      badge: "Powered by AI · Built for Founders",
      title: "Your AI-Powered ",
      titleHighlight: "Startup Growth",
      titleSuffix: " Advisor",
      subtitle:
        "Transform fragmented startup ecosystems into intelligent growth pathways. Get personalized readiness scores, funding roadmaps, scheme discovery, and AI mentorship — all in one place.",
      startAssessment: "Start Readiness Assessment",
      tryMentor: "Try AI Mentor",
      startupScore: "Startup Readiness Score",
    },
    footer: {
      tagline: "AI-Powered Startup Platform for Women Entrepreneurs",
      product: "Product",
      assessment: "Assessment",
      funding: "Funding",
      schemes: "Schemes",
      incubators: "Incubators",
      resources: "Resources",
      documentation: "Documentation",
      blog: "Blog",
      caseStudies: "Case Studies",
      faq: "FAQ",
      legal: "Legal",
      privacy: "Privacy",
      terms: "Terms",
      contact: "Contact",
      getInTouch: "Get in touch",
      poweredBy: "Powered by Gemini AI · Built for Women Founders",
      copyright: "© 2025 SheLaunch AI. All rights reserved.",
    },
    schemes: {
      title: "Government Schemes & Grants",
      subtitle: "Relevance-ranked for your startup. Complete an assessment to improve matching.",
      subtitleMatched: "Relevance-ranked for your startup. Complete an assessment to improve matching.",
      subtitleNoProfile:
        "Explore financial assistance, incubation support, and collateral-free loans. Complete a Readiness Assessment to see schemes matched to your startup.",
      fundingSupport: "Funding Support",
      targetAudience: "Target Audience",
      applyPortal: "Apply on Official Portal",
      match: "Match",
    },
    incubators: {
      title: "Top Incubators & Accelerators",
      subtitle: "Relevance-ranked for your startup. Complete an assessment to improve matching.",
      subtitleMatched: "Relevance-ranked for your startup. Complete an assessment to improve matching.",
      subtitleNoProfile:
        "Find verified workspaces, mentorship, and early-stage funding. Complete a Readiness Assessment to see incubators matched to your startup.",
      focusIndustries: "Focus Industries",
      keyPerks: "Key Perks",
      visitCenter: "Visit Official Center",
      match: "Match",
      trust: "Trust",
    },
    assessment: {
      title: "Startup Readiness Assessment",
      subtitle:
        "Tell us about your idea. Our AI will evaluate your readiness, identify risks, and suggest the right funding path.",
      retake: "Retake Assessment",
    },
    aiMentor: {
      title: "AI Startup Mentor",
      greeting: "Hello! I'm your AI Startup Mentor. How can I help you navigate your entrepreneurial journey today?",
      coachingFor: "Coaching for",
      poweredBy: "Powered by Gemini",
      placeholder: "Ask about your startup idea, funding, or strategy...",
      speakHint: "Use the mic for speech-to-text (native browser)",
    },
    dashboard: {
      title: "Startup Dashboard",
      subtitle: "Manage your startup ideas, view AI readiness assessments, and track your personalized implementation roadmaps.",
      newIdea: "New Idea",
      noIdeasTitle: "No ideas saved yet",
      noIdeasSubtitle:
        "Take the AI Readiness Assessment to evaluate your first startup concept, get an instant score, and generate your business roadmap!",
      startFirst: "Start First Assessment",
      viewMap: "View Saved Map",
      generateMap: "Generate Map",
      readinessScore: "Readiness Score",
    },
    common: {
      loading: "Loading...",
    },
  },
  hi: {
    nav: {
      brand: "SheLaunch",
      brandAi: "AI",
      dashboard: "डैशबोर्ड",
      schemes: "योजनाएं",
      incubators: "इनक्यूबेटर",
      aiMentor: "AI मेंटर",
      logOut: "लॉग आउट",
      language: "भाषा",
    },
    home: {
      badge: "AI द्वारा संचालित · संस्थापकों के लिए",
      title: "आपका AI-संचालित ",
      titleHighlight: "स्टार्टअप विकास",
      titleSuffix: " सलाहकार",
      subtitle:
        "खंडित स्टार्टअप इकोसिस्टम को बुद्धिमान विकास मार्गों में बदलें। व्यक्तिगत तैयारी स्कोर, फंडिंग रोडमैप, योजना खोज और AI मेंटरशिप — एक ही जगह।",
      startAssessment: "तैयारी मूल्यांकन शुरू करें",
      tryMentor: "AI मेंटर आज़माएं",
      startupScore: "स्टार्टअप तैयारी स्कोर",
    },
    footer: {
      tagline: "महिला उद्यमियों के लिए AI-संचालित स्टार्टअप प्लेटफॉर्म",
      product: "उत्पाद",
      assessment: "मूल्यांकन",
      funding: "फंडिंग",
      schemes: "योजनाएं",
      incubators: "इनक्यूबेटर",
      resources: "संसाधन",
      documentation: "दस्तावेज़",
      blog: "ब्लॉग",
      caseStudies: "केस स्टडी",
      faq: "सामान्य प्रश्न",
      legal: "कानूनी",
      privacy: "गोपनीयता",
      terms: "नियम",
      contact: "संपर्क",
      getInTouch: "संपर्क करें",
      poweredBy: "Gemini AI द्वारा संचालित · महिला संस्थापकों के लिए",
      copyright: "© 2025 SheLaunch AI. सर्वाधिकार सुरक्षित।",
    },
    schemes: {
      title: "सरकारी योजनाएं और अनुदान",
      subtitle: "आपके स्टार्टअप के लिए प्रासंगिकता के अनुसार। मिलान बेहतर करने के लिए मूल्यांकन पूरा करें।",
      subtitleMatched: "आपके स्टार्टअप के लिए प्रासंगिकता के अनुसार।",
      subtitleNoProfile:
        "वित्तीय सहायता, इनक्यूबेशन सहायता और कोलैटरल-मुक्त ऋण देखें। अपने स्टार्टअप से मेल खाती योजनाएं देखने के लिए तैयारी मूल्यांकन पूरा करें।",
      fundingSupport: "फंडिंग सहायता",
      targetAudience: "लक्षित दर्शक",
      applyPortal: "आधिकारिक पोर्टल पर आवेदन करें",
      match: "मिलान",
    },
    incubators: {
      title: "शीर्ष इनक्यूबेटर और एक्सीलरेटर",
      subtitle: "आपके स्टार्टअप के लिए प्रासंगिकता के अनुसार।",
      subtitleMatched: "आपके स्टार्टअप के लिए प्रासंगिकता के अनुसार।",
      subtitleNoProfile:
        "सत्यापित वर्कस्पेस, मेंटरशिप और अर्ली-स्टेज फंडिंग खोजें। अपने स्टार्टअप से मेल खाते इनक्यूबेटर देखने के लिए तैयारी मूल्यांकन पूरा करें।",
      focusIndustries: "फोकस उद्योग",
      keyPerks: "मुख्य लाभ",
      visitCenter: "आधिकारिक केंद्र पर जाएं",
      match: "मिलान",
      trust: "ट्रस्ट",
    },
    assessment: {
      title: "स्टार्टअप तैयारी मूल्यांकन",
      subtitle:
        "अपने आइडिया के बारे में बताएं। हमारा AI आपकी तैयारी का मूल्यांकन करेगा, जोखिम पहचानेगा और सही फंडिंग रास्ता सुझाएगा।",
      retake: "मूल्यांकन दोबारा करें",
    },
    aiMentor: {
      title: "AI स्टार्टअप मेंटर",
      greeting: "नमस्ते! मैं आपका AI स्टार्टअप मेंटर हूं। आज मैं आपकी उद्यमिता यात्रा में कैसे मदद कर सकता हूं?",
      coachingFor: "कोचिंग",
      poweredBy: "Gemini द्वारा संचालित",
      placeholder: "अपने स्टार्टअप आइडिया, फंडिंग या रणनीति के बारे में पूछें...",
      speakHint: "स्पीच-टू-टेक्स्ट के लिए माइक का उपयोग करें (ब्राउज़र)",
    },
    dashboard: {
      title: "स्टार्टअप डैशबोर्ड",
      subtitle: "अपने स्टार्टअप आइडिया प्रबंधित करें, AI तैयारी मूल्यांकन देखें और अपने रोडमैप ट्रैक करें।",
      newIdea: "नया आइडिया",
      noIdeasTitle: "अभी कोई आइडिया सेव नहीं",
      noIdeasSubtitle:
        "पहले स्टार्टअप कॉन्सेप्ट का मूल्यांकन करने, तत्काल स्कोर पाने और बिजनेस रोडमैप बनाने के लिए AI तैयारी मूल्यांकन लें!",
      startFirst: "पहला मूल्यांकन शुरू करें",
      viewMap: "सेव्ड मैप देखें",
      generateMap: "मैप जनरेट करें",
      readinessScore: "तैयारी स्कोर",
    },
    common: {
      loading: "लोड हो रहा है...",
    },
  },
};

function getNested(obj: Record<string, unknown>, path: string): string | undefined {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === "string" ? current : undefined;
}

export function t(locale: Locale, key: string): string {
  const value = getNested(translations[locale] as Record<string, unknown>, key);
  if (value !== undefined) return value;
  return getNested(translations.en as Record<string, unknown>, key) ?? key;
}
