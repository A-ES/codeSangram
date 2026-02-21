export type Locale = "en" | "hi" | "kn";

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
    pathway: {
      title: string;
      subtitle: string;
      signInRequired: string;
      signInDesc: string;
      generating: string;
      errorTitle: string;
      recalculate: string;
      waypoint: string;
      exploreSchemesTitle: string;
      exploreSchemesDesc: string;
      viewSchemesBtn: string;
      modifying: string;
      actionsRequired: string;
      previous: string;
      nextWaypoint: string;
    };
    schemeList: {
      sisfs: { title: string; desc: string; funding: string; target: string; };
      pmmy: { title: string; desc: string; funding: string; target: string; };
      aspire: { title: string; desc: string; funding: string; target: string; };
      cgtmse: { title: string; desc: string; funding: string; target: string; };
      standup: { title: string; desc: string; funding: string; target: string; };
      mgs: { title: string; desc: string; funding: string; target: string; };
    };
    incubatorList: {
      thub: { name: string; location: string; focus: string; perks: string; };
      nasscom: { name: string; location: string; focus: string; perks: string; };
      ciba: { name: string; location: string; focus: string; perks: string; };
      villgro: { name: string; location: string; focus: string; perks: string; };
      sine: { name: string; location: string; focus: string; perks: string; };
      venture: { name: string; location: string; focus: string; perks: string; };
    };
    features: {
      heading: string;
      headingHighlight: string;
      subtitle: string;
      mentorTitle: string;
      mentorDesc: string;
      mentorTag1: string;
      mentorTag2: string;
      mentorTag3: string;
      mentorCta: string;
      assessmentTitle: string;
      assessmentDesc: string;
      assessmentTag1: string;
      assessmentTag2: string;
      assessmentTag3: string;
      assessmentCta: string;
      pathwayTitle: string;
      pathwayDesc: string;
      pathwayTag1: string;
      pathwayTag2: string;
      pathwayTag3: string;
      pathwayCta: string;
      schemesTitle: string;
      schemesDesc: string;
      schemesTag1: string;
      schemesTag2: string;
      schemesTag3: string;
      schemesCta: string;
      incubatorTitle: string;
      incubatorDesc: string;
      incubatorTag1: string;
      incubatorTag2: string;
      incubatorTag3: string;
      incubatorCta: string;
      launchTitle: string;
      launchDesc: string;
      launchCta: string;
    };
    howItWorks: {
      heading: string;
      headingHighlight: string;
      headingSuffix: string;
      subtitle: string;
      step1Title: string;
      step1Desc: string;
      step2Title: string;
      step2Desc: string;
      step3Title: string;
      step3Desc: string;
      step4Title: string;
      step4Desc: string;
    };
    cta: {
      badge: string;
      title: string;
      subtitle: string;
      btnPrimary: string;
      btnSecondary: string;
    };

    womenFounders: {
      sectionBadge: string;
      heading: string;
      headingHighlight: string;
      subtitle: string;
      stat1Value: string;
      stat1Label: string;
      stat2Value: string;
      stat2Label: string;
      stat3Value: string;
      stat3Label: string;
      stat4Value: string;
      stat4Label: string;
      spotlightHeading: string;
      t1Name: string;
      t1Role: string;
      t1Quote: string;
      t2Name: string;
      t2Role: string;
      t2Quote: string;
      t3Name: string;
      t3Role: string;
      t3Quote: string;
      empowerLine: string;
    };
    sdgGoals: {
      heading: string;
      headingHighlight: string;
      subtitle: string;
      goal5Title: string;
      goal5Desc: string;
      goal8Title: string;
      goal8Desc: string;
      goal9Title: string;
      goal9Desc: string;
      goal10Title: string;
      goal10Desc: string;
    };
    common: {
      loading: string;
      aiModules: string;
      sdgAligned: string;
      stage: string;
      target: string;
      sector: string;
      mvp: string;
      finTech: string;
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
    pathway: {
      title: "Your Implementation Map",
      subtitle: "A turn-by-turn navigation route uniquely generated for your specific idea by your AI Mentor.",
      signInRequired: "Sign in required",
      signInDesc: "Please log in to generate and view your custom AI map.",
      generating: "Map is generating...",
      errorTitle: "Error mapping route",
      recalculate: "Recalculate Route",
      waypoint: "Waypoint",
      exploreSchemesTitle: "Explore Funding & Schemes",
      exploreSchemesDesc: "Once your implementation plan is set, discover government grants and financial assistance tailored for Indian startups.",
      viewSchemesBtn: "View Government Schemes",
      modifying: "📍 You are modifying:",
      actionsRequired: "Key Navigation Actions required to proceed to the next waypoint.",
      previous: "Previous",
      nextWaypoint: "Next Waypoint",
    },
    schemeList: {
      sisfs: { title: "Startup India Seed Fund Scheme (SISFS)", desc: "Provides financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.", funding: "Up to ₹50 Lakhs", target: "DPIIT-recognized early-stage startups" },
      pmmy: { title: "Pradhan Mantri Mudra Yojana (PMMY)", desc: "Loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises. Classified into three categories: Shishu, Kishore, and Tarun.", funding: "Up to ₹10 Lakhs", target: "Micro and small enterprises, traders, vendors" },
      aspire: { title: "ASPIRE", desc: "A Scheme for Promotion of Innovation, Rural Industries and Entrepreneurship. Sets up a network of technology centers and incubation centers.", funding: "Varies (Infrastructure & Setup Support)", target: "Agro-rural sector enterprises" },
      cgtmse: { title: "CGTMSE", desc: "Credit Guarantee Fund Trust for Micro and Small Enterprises. Provides collateral-free credit to the micro and small enterprise sector.", funding: "Up to ₹200 Lakhs guarantee coverage", target: "New and existing Micro and Small Enterprises (MSEs)" },
      standup: { title: "Stand-Up India Scheme", desc: "Facilitates bank loans between ₹10 lakh and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch.", funding: "₹10 Lakhs to ₹1 Crore", target: "SC/ST and Women Entrepreneurs" },
      mgs: { title: "Multiplier Grants Scheme (MGS)", desc: "Encourages collaborative R&D between industry and academics/R&D institutions for development of products and packages.", funding: "Up to ₹2 Crores per project", target: "IT, Electronics, and related industries collaborating with academic institutions" },
    },
    incubatorList: {
      thub: { name: "T-Hub Hyderabad", location: "Hyderabad, Telangana", focus: "Technology, Innovation, Hardware", perks: "State-of-the-art facility, Corporate partnerships, Global market access" },
      nasscom: { name: "NASSCOM 10,000 Startups", location: "Multiple Cities", focus: "IT, Software, Deep Tech", perks: "Mentorship, Investor connect, Enterprise connect" },
      ciba: { name: "CIBA Goa", location: "Verna & Assagao, Goa", focus: "IT, Clean Tech, Food Tech", perks: "Seed funding, Workspaces, Industry mentoring" },
      villgro: { name: "Villgro", location: "Chennai (Pan-India presence)", focus: "Social Enterprise, Healthcare, Agri-tech", perks: "Social impact focus, Mentorship, Seed funding" },
      sine: { name: "SINE IIT Bombay", location: "Mumbai, Maharashtra", focus: "Deep Tech, Medtech, Cleantech", perks: "Technical infrastructure, IIT network, Early stage funding" },
      venture: { name: "Venture Center (NCL Pune)", location: "Pune, Maharashtra", focus: "Chemicals, Materials, Bio-sciences", perks: "Specialized labs, Analytical facilities, Grant facilitation" },
    },
    features: {
      heading: "Everything You Need to",
      headingHighlight: "Launch & Grow",
      subtitle: "One unified AI platform replacing five different portals, advisors, and directories.",
      mentorTitle: "AI Mentor",
      mentorDesc: "Conversational AI mentor powered by advanced models. Get pitch analysis, business model validation, and strategic guidance.",
      mentorTag1: "Pitch Analysis",
      mentorTag2: "PDF Upload",
      mentorTag3: "Strategic AI",
      mentorCta: "Start Mentoring",
      assessmentTitle: "Readiness Assessment",
      assessmentDesc: "AI-powered startup maturity scoring. Get your 0-100 readiness score with actionable 30-60 day roadmap.",
      assessmentTag1: "0-100 Score",
      assessmentTag2: "AI Scoring",
      assessmentTag3: "Roadmap",
      assessmentCta: "Assess Now",
      pathwayTitle: "Funding Pathway Advisor",
      pathwayDesc: "RAG-powered funding strategy generation. Get sequenced grant → incubator → angel → VC roadmap.",
      pathwayTag1: "RAG Architecture",
      pathwayTag2: "Funding Roadmap",
      pathwayTag3: "Timeline",
      pathwayCta: "Plan Funding",
      schemesTitle: "Govt Scheme Aggregator",
      schemesDesc: "12+ curated, verified government schemes for women entrepreneurs. Filter by sector, stage, and funding type.",
      schemesTag1: "12+ Schemes",
      schemesTag2: "Verified Data",
      schemesTag3: "Smart Filter",
      schemesCta: "Explore Schemes",
      incubatorTitle: "Incubator Aggregator",
      incubatorDesc: "AI-powered incubator matching. Discover 12+ top incubators with match scores, equity details, and application guidance.",
      incubatorTag1: "AI Matching",
      incubatorTag2: "12+ Incubators",
      incubatorTag3: "Match Score",
      incubatorCta: "Find Incubators",
      launchTitle: "Ready to Launch?",
      launchDesc: "Start your comprehensive startup assessment and get your personalized growth plan.",
      launchCta: "Begin Assessment",
    },
    cta: {
      badge: "⭐ Ready to Launch Your Startup?",
      title: "Join thousands of women entrepreneurs",
      subtitle: "Leveraging AI to accelerate their startup journey.",
      btnPrimary: "Start Free Assessment",
      btnSecondary: "Talk to AI Mentor",
    },
    womenFounders: {
      sectionBadge: "♀️ Built for Women Founders",
      heading: "The Funding Gap Is Real.",
      headingHighlight: "We're Closing It.",
      subtitle: "Women-led startups generate more revenue, create more jobs, and build more resilient companies. Yet the system wasn't built for them — until now.",
      stat1Value: "2%",
      stat1Label: "of VC funding reaches women-led startups",
      stat2Value: "10%",
      stat2Label: "more revenue generated by women-founded companies",
      stat3Value: "500+",
      stat3Label: "women matched to schemes & incubators via AI",
      stat4Value: "4 SDGs",
      stat4Label: "directly impacted by our platform",
      spotlightHeading: "Voices of Women Who Launched",
      t1Name: "Priya S.",
      t1Role: "AgriTech Founder, Pune",
      t1Quote: "SheLaunch helped me find a ₹25L government seed grant I never knew existed. Within 3 months, I had my first prototype funded.",
      t2Name: "Raza K.",
      t2Role: "HealthTech Founder, Hyderabad",
      t2Quote: "The AI mentor reviewed my pitch deck at midnight and gave me feedback that my investors appreciated. It's like having a co-founder who never sleeps.",
      t3Name: "Meena D.",
      t3Role: "EdTech Founder, Bengaluru",
      t3Quote: "I was matched with T-Hub Hyderabad through the incubator finder. The match score was 87% — and they accepted me within 2 weeks.",
      empowerLine: "Your idea is valid. Your ambition is real. Now you have the tools to match.",
    },
    sdgGoals: {
      heading: "Aligned with ",
      headingHighlight: "UN SDG Goals",
      subtitle: "Launch drives measurable impact across four Sustainable Development Goals",
      goal5Title: "Gender Equality",
      goal5Desc: "Empowering women through AI mentorship & funding access",
      goal8Title: "Decent Work & Growth",
      goal8Desc: "Accelerating startup sustainability and economic impact",
      goal9Title: "Industry & Innovation",
      goal9Desc: "AI-powered digital infrastructure for innovation access",
      goal10Title: "Reduced Inequalities",
      goal10Desc: "Democratizing access to schemes, mentors, and capital",
    },
    howItWorks: {
      heading: "How ",
      headingHighlight: "SheLaunch AI",
      headingSuffix: " Works",
      subtitle: "From registration to funded startup in structured steps",
      step1Title: "Assessment",
      step1Desc: "Complete startup readiness form. AI scores your maturity across 6 dimensions.",
      step2Title: "Funding Plan",
      step2Desc: "AI generates your personalized funding roadmap with schemes & incubators.",
      step3Title: "Discover & Apply",
      step3Desc: "Explore matched schemes and incubators, apply with AI-prepared checklists.",
      step4Title: "Get Mentored",
      step4Desc: "Chat with AI Mentor for pitch refinement, compliance, and growth strategy.",
    },
    common: {
      loading: "Loading...",
      aiModules: "AI Modules",
      sdgAligned: "SDG Aligned",
      stage: "Stage",
      target: "Target",
      sector: "Sector",
      mvp: "MVP",
      finTech: "FinTech",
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
      badge: "AI द्वारा संचालित · महिला संस्थापकों के लिए",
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
        "वित्तीय सहायता, इनक्यूबेशन सहायता और कोलैटरल-मुक्त ऋण खोजें। अपने स्टार्टअप से मेल खाती योजनाएं देखने के लिए तैयारी मूल्यांकन पूरा करें।",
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
        "सत्यापित वर्कस्पेस, मेंटरशिप और शुरुआती फंडिंग खोजें। अपने स्टार्टअप से मेल खाते इनक्यूबेटर देखने के लिए तैयारी मूल्यांकन पूरा करें।",
      focusIndustries: "मुख्य उद्योग",
      keyPerks: "मुख्य लाभ",
      visitCenter: "आधिकारिक केंद्र पर जाएं",
      match: "मिलान",
      trust: "विश्वसनीयता",
    },
    assessment: {
      title: "स्टार्टअप तैयारी मूल्यांकन",
      subtitle:
        "अपने आइडिया के बारे में बताएं। हमारा AI आपकी तैयारी का मूल्यांकन करेगा, जोखिमों को पहचानेगा और सही फंडिंग का रास्ता सुझाएगा।",
      retake: "मूल्यांकन दोबारा करें",
    },
    aiMentor: {
      title: "AI स्टार्टअप मेंटर",
      greeting: "नमस्ते! मैं आपका AI स्टार्टअप मेंटर हूं। आज मैं आपकी उद्यमशीलता की यात्रा में कैसे मदद कर सकता हूं?",
      coachingFor: "कोचिंग विषय",
      poweredBy: "Gemini द्वारा संचालित",
      placeholder: "अपने स्टार्टअप आइडिया, फंडिंग या रणनीति के बारे में पूछें...",
      speakHint: "बोलकर टाइप करने के लिए माइक का उपयोग करें (ब्राउज़र सुविधा)",
    },
    dashboard: {
      title: "स्टार्टअप डैशबोर्ड",
      subtitle: "अपने स्टार्टअप विचारों को प्रबंधित करें, AI तैयारी मूल्यांकन देखें और अपने व्यक्तिगत रोडमैप ट्रैक करें।",
      newIdea: "नया आइडिया",
      noIdeasTitle: "अभी कोई आइडिया सेव नहीं किया गया",
      noIdeasSubtitle:
        "अपने पहले स्टार्टअप कॉन्सेप्ट का मूल्यांकन करने, तत्काल स्कोर प्राप्त करने और अपना व्यवसाय रोडमैप बनाने के लिए AI तैयारी मूल्यांकन लें!",
      startFirst: "पहला मूल्यांकन शुरू करें",
      viewMap: "सेव किया गया मैप देखें",
      generateMap: "मैप जनरेट करें",
      readinessScore: "तैयारी स्कोर",
    },
    pathway: {
      title: "आपका कार्यान्वयन मानचित्र",
      subtitle: "आपके AI मेंटर द्वारा आपके विशिष्ट विचार के लिए विशिष्ट रूप से तैयार किया गया एक टर्न-बाय-टर्न नेविगेशन मार्ग।",
      signInRequired: "साइन इन आवश्यक है",
      signInDesc: "अपना कस्टम AI मैप जेनरेट करने और देखने के लिए कृपया लॉग इन करें।",
      generating: "मैप जनरेट हो रहा है...",
      errorTitle: "मार्ग मैप करने में त्रुटि",
      recalculate: "मार्ग की पुनर्गणना करें",
      waypoint: "वेपॉइंट",
      exploreSchemesTitle: "फंडिंग और योजनाएं खोजें",
      exploreSchemesDesc: "एक बार आपकी कार्यान्वयन योजना सेट हो जाने के बाद, भारतीय स्टार्टअप के लिए तैयार सरकारी अनुदान और वित्तीय सहायता खोजें।",
      viewSchemesBtn: "सरकारी योजनाएं देखें",
      modifying: "📍 आप संशोधन कर रहे हैं:",
      actionsRequired: "अगले वेपॉइंट पर जाने के लिए आवश्यक प्रमुख नेविगेशन कार्य।",
      previous: "पिछला",
      nextWaypoint: "अगला वेपॉइंट",
    },
    schemeList: {
      sisfs: { title: "स्टार्टअप इंडिया सीड फंड योजना (SISFS)", desc: "स्टार्टअप्स को कॉन्सेप्ट के प्रमाण, प्रोटोटाइप विकास, उत्पाद परीक्षण, बाजार में प्रवेश और व्यावसायीकरण के लिए वित्तीय सहायता प्रदान करता है।", funding: "₹50 लाख तक", target: "DPIIT-मान्यता प्राप्त शुरुआती चरण के स्टार्टअप" },
      pmmy: { title: "प्रधानमंत्री मुद्रा योजना (PMMY)", desc: "गैर-कॉर्पोरेट, गैर-कृषि लघु/सूक्ष्म उद्यमों को ₹10 लाख तक का ऋण। तीन श्रेणियों में वर्गीकृत: शिशु, किशोर, और तरुण।", funding: "₹10 लाख तक", target: "सूक्ष्म और लघु उद्यम, व्यापारी, विक्रेता" },
      aspire: { title: "एस्पायर (ASPIRE)", desc: "नवाचार, ग्रामीण उद्योग और उद्यमिता को बढ़ावा देने की योजना। प्रौद्योगिकी केंद्रों और ऊष्मायन केंद्रों का नेटवर्क स्थापित करता है।", funding: "भिन्न-भिन्न (बुनियादी ढांचा और सेटअप सहायता)", target: "कृषि-ग्रामीण क्षेत्र के उद्यम" },
      cgtmse: { title: "सीजीटीएमएसई (CGTMSE)", desc: "सूक्ष्म और लघु उद्यमों के लिए क्रेडिट गारंटी फंड ट्रस्ट। सूक्ष्म और लघु उद्यम क्षेत्र को संपार्श्विक-मुक्त (बिना गारंटी) ऋण प्रदान करता है।", funding: "₹200 लाख तक की गारंटी कवरेज", target: "नए और मौजूदा सूक्ष्म और लघु उद्यम (MSEs)" },
      standup: { title: "स्टैंड-अप इंडिया योजना", desc: "प्रति बैंक शाखा कम से कम एक अनुसूचित जाति (SC) या अनुसूचित जनजाति (ST) उधारकर्ता और कम से कम एक महिला उधारकर्ता को ₹10 लाख से ₹1 करोड़ के बीच बैंक ऋण की सुविधा प्रदान करता है।", funding: "₹10 लाख से ₹1 करोड़ तक", target: "SC/ST और महिला उद्यमी" },
      mgs: { title: "मल्टीप्लायर अनुदान योजना (MGS)", desc: "उत्पादों और पैकेजों के विकास के लिए उद्योग और शिक्षाविदों/आर एंड डी संस्थानों के बीच सहयोगी अनुसंधान और विकास को प्रोत्साहित करता है।", funding: "प्रति परियोजना ₹2 करोड़ तक", target: "आईटी, इलेक्ट्रॉनिक्स, और शैक्षणिक संस्थानों के साथ सहयोग करने वाले संबंधित उद्योग" },
    },
    incubatorList: {
      thub: { name: "टी-हब हैदराबाद", location: "हैदराबाद, तेलंगाना", focus: "प्रौद्योगिकी, नवाचार, हार्डवेयर", perks: "अत्याधुनिक सुविधा, कॉर्पोरेट भागीदारी, वैश्विक बाजार तक पहुंच" },
      nasscom: { name: "नैसकॉम 10,000 स्टार्टअप्स", location: "कई शहर", focus: "आईटी, सॉफ्टवेयर, डीप टेक", perks: "मेंटरशिप, निवेशक संपर्क, उद्यम संपर्क" },
      ciba: { name: "CIBA गोवा", location: "वेरना और असगाओ, गोवा", focus: "आईटी, क्लीन टेक, फूड टेक", perks: "सीड फंडिंग, वर्कस्पेस, उद्योग मेंटरिंग" },
      villgro: { name: "विल्ग्रो", location: "चेन्नई (अखिल भारतीय उपस्थिति)", focus: "सामाजिक उद्यम, स्वास्थ्य सेवा, कृषि-तकनीक", perks: "सामाजिक प्रभाव पर ध्यान, मेंटरशिप, सीड फंडिंग" },
      sine: { name: "SINE IIT बॉम्बे", location: "मुंबई, महाराष्ट्र", focus: "डीप टेक, मेडटेक, क्लीनटेक", perks: "तकनीकी बुनियादी ढांचा, आईआईटी नेटवर्क, प्रारंभिक चरण की फंडिंग" },
      venture: { name: "वेंचर सेंटर (NCL पुणे)", location: "पुणे, महाराष्ट्र", focus: "रसायन, सामग्री, जैव-विज्ञान", perks: "विशिष्ट प्रयोगशालाएं, विश्लेषणात्मक सुविधाएं, अनुदान सुविधा" },
    },
    features: {
      heading: "लॉन्च और विकास के लिए आपको",
      headingHighlight: "जो कुछ भी चाहिए",
      subtitle: "पाँच अलग-अलग पोर्टल्स, सलाहकारों और निर्देशिकाओं की जगह लेने वाला एक एकीकृत एआई (AI) प्लेटफॉर्म।",
      mentorTitle: "AI मेंटर",
      mentorDesc: "उन्नत मॉडल द्वारा संचालित संवादात्मक AI मेंटर। पिच विश्लेषण, बिजनेस मॉडल सत्यापन और रणनीतिक मार्गदर्शन प्राप्त करें।",
      mentorTag1: "पिच विश्लेषण",
      mentorTag2: "पीडीएफ अपलोड",
      mentorTag3: "रणनीतिक AI",
      mentorCta: "मेंटरिंग शुरू करें",
      assessmentTitle: "तैयारी मूल्यांकन",
      assessmentDesc: "AI-संचालित स्टार्टअप परिपक्वता स्कोरिंग। कार्रवाई योग्य 30-60 दिन के रोडमैप के साथ अपना 0-100 तैयारी स्कोर प्राप्त करें।",
      assessmentTag1: "0-100 स्कोर",
      assessmentTag2: "AI स्कोरिंग",
      assessmentTag3: "रोडमैप",
      assessmentCta: "अभी मूल्यांकन करें",
      pathwayTitle: "फंडिंग मार्ग सलाहकार",
      pathwayDesc: "RAG-संचालित फंडिंग रणनीति निर्माण। अनुक्रमित अनुदान → इनक्यूबेटर → एंजेल → VC रोडमैप प्राप्त करें।",
      pathwayTag1: "RAG आर्किटेक्चर",
      pathwayTag2: "फंडिंग रोडमैप",
      pathwayTag3: "समयरेखा",
      pathwayCta: "फंडिंग की योजना बनाएं",
      schemesTitle: "सरकारी योजना एग्रीगेटर",
      schemesDesc: "महिला उद्यमियों के लिए 12+ क्यूरेटेड, सत्यापित सरकारी योजनाएं। क्षेत्र, चरण और फंडिंग के प्रकार के आधार पर फ़िल्टर करें।",
      schemesTag1: "12+ योजनाएं",
      schemesTag2: "सत्यापित डेटा",
      schemesTag3: "स्मार्ट फ़िल्टर",
      schemesCta: "योजनाएं खोजें",
      incubatorTitle: "इनक्यूबेटर एग्रीगेटर",
      incubatorDesc: "AI-संचालित इनक्यूबेटर मिलान। मैच स्कोर, इक्विटी विवरण और आवेदन मार्गदर्शन के साथ 12+ शीर्ष इनक्यूबेटर खोजें।",
      incubatorTag1: "AI मिलान",
      incubatorTag2: "12+ इनक्यूबेटर",
      incubatorTag3: "मैच स्कोर",
      incubatorCta: "इनक्यूबेटर खोजें",
      launchTitle: "लॉन्च के लिए तैयार हैं?",
      launchDesc: "अपना व्यापक स्टार्टअप मूल्यांकन शुरू करें और अपनी व्यक्तिगत विकास योजना प्राप्त करें।",
      launchCta: "मूल्यांकन शुरू करें",
    },
    cta: {
      badge: "⭐ क्या आप अपना स्टार्टअप लॉन्च करने के लिए तैयार हैं?",
      title: "हजारों महिला उद्यमियों से जुड़ें",
      subtitle: "अपनी स्टार्टअप यात्रा को गति देने के लिए AI का लाभ उठाएं।",
      btnPrimary: "मुफ्त मूल्यांकन शुरू करें",
      btnSecondary: "AI मेंटर से बात करें",
    },
    womenFounders: {
      sectionBadge: "♀️ महिला संस्थापकों के लिए बनाया गया",
      heading: "फंडिंग अंतर वास्तविक है।",
      headingHighlight: "हम इसे बंद कर रहे हैं।",
      subtitle: "महिलाओं के नेतृत्व वाले स्टार्टअप बेहतर राजस्व, अधिक नौकरियां और मज़बूत व्यवसाय बनाते हैं। फिर भी पुरानी व्यवस्था उनके लिए नहीं बनाई गई थी — अब तक।",
      stat1Value: "2%",
      stat1Label: "वेंचर कैपिटल महिला नेतृत्व वाले स्टार्टअप तक पहुंचता है",
      stat2Value: "10%",
      stat2Label: "अधिक राजस्व महिला संस्थापकों की कंपनियों द्वारा",
      stat3Value: "500+",
      stat3Label: "AI के जरिए महिलाओं को योजनाओं और इनक्यूबेटरों से जोड़ा गया",
      stat4Value: "4 SDGs",
      stat4Label: "हमारे प्लेटफॉर्म द्वारा सीधे प्रभावित",
      spotlightHeading: "लॉन्च करने वाली महिलाओं की आवाज़ें",
      t1Name: "प्रिया एस.",
      t1Role: "एग्रीटेक संस्थापक, पुणे",
      t1Quote: "SheLaunch ने मुझे एक सरकारी सीड ग्रांट खोजने में मदद की जिसके बारे मुझे पता नहीं था। 3 महीनों में मेरा पहला प्रोटोटाइप फंडेड हो गया।",
      t2Name: "रज़ा के.",
      t2Role: "हेल्थटेक संस्थापक, हैदराबाद",
      t2Quote: "AI मेंटर ने रात को मेरी पिच डेक देखी और फीडबैक दिया जो मेरे निवेशकों ने सराहा। यह ऐसा है जैसे हर वक्त के लिए एक व्यापारिक साथी हो।",
      t3Name: "मीना डी.",
      t3Role: "एडटेक संस्थापक, बेंगलुरु",
      t3Quote: "AI इनक्यूबेटर मोच्छक से T-Hub हैदराबाद से ळाय 87% मैच स्कोर मिला — और उन्होंने 2 हफ़्तों में मुझे स्वीकार किया।",
      empowerLine: "आपका विचार सही है। आपकी महत्वाकांक्षा वास्तविक है। अब आपके पास सही उपकरण हैं।",
    },
    sdgGoals: {
      heading: "संयुक्त राष्ट्र ",
      headingHighlight: "SDG लक्ष्यों के साथ संरेखित",
      subtitle: "लॉन्च चार सतत विकास लक्ष्यों पर मापने योग्य प्रभाव डालता है",
      goal5Title: "लैंगिक समानता",
      goal5Desc: "AI मेंटरशिप और फंडिंग तक पहुंच के माध्यम से महिलाओं को सशक्त बनाना",
      goal8Title: "उत्कृष्ट कार्य और आर्थिक विकास",
      goal8Desc: "स्टार्टअप स्थिरता और आर्थिक प्रभाव को तेज करना",
      goal9Title: "उद्योग, नवाचार और बुनियादी ढांचा",
      goal9Desc: "नवाचार पहुंच के लिए AI-संचालित डिजिटल बुनियादी ढांचा",
      goal10Title: "असमानताओं में कमी",
      goal10Desc: "योजनाओं, मेंटर और पूंजी तक पहुंच का लोकतंत्रीकरण करना",
    },
    howItWorks: {
      heading: "यह कैसे ",
      headingHighlight: "काम करता है",
      headingSuffix: "",
      subtitle: "पंजीकरण से लेकर वित्त पोषित (funded) स्टार्टअप तक संरचित चरणों में",
      step1Title: "मूल्यांकन",
      step1Desc: "स्टार्टअप तैयारी फॉर्म पूरा करें। AI 6 आयामों में आपकी परिपक्वता को स्कोर करता है।",
      step2Title: "फंडिंग योजना",
      step2Desc: "AI योजनाओं और इनक्यूबेटरों के साथ आपका व्यक्तिगत फंडिंग रोडमैप तैयार करता है।",
      step3Title: "खोजें और आवेदन करें",
      step3Desc: "मिलान की गई योजनाओं और इनक्यूबेटरों का अन्वेषण करें, एआई-तैयार चेकलिस्ट के साथ आवेदन करें।",
      step4Title: "मेंटरशिप प्राप्त करें",
      step4Desc: "पिच सुधार, अनुपालन और विकास रणनीति के लिए AI मेंटर से चैट करें।",
    },
    common: {
      loading: "लोड हो रहा है...",
      aiModules: "AI मॉड्यूल",
      sdgAligned: "SDG संरेखित",
      stage: "चरण",
      target: "लक्ष्य",
      sector: "क्षेत्र",
      mvp: "MVP",
      finTech: "फिनटेक (FinTech)",
    },
  },
  kn: {
    nav: {
      brand: "SheLaunch",
      brandAi: "AI",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      schemes: "ಯೋಜನೆಗಳು",
      incubators: "ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳು",
      aiMentor: "AI ಮಾರ್ಗದರ್ಶಕ",
      logOut: "ಲಾಗ್ ಔಟ್",
      language: "ಭಾಷೆ",
    },
    home: {
      badge: "AI ಚಾಲಿತ · ಮಹಿಳಾ ಸ್ಥಾಪಕರಿಗಾಗಿ ರಚಿಸಲಾಗಿದೆ",
      title: "ನಿಮ್ಮ AI-ಚಾಲಿತ ",
      titleHighlight: "ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಬೆಳವಣಿಗೆಯ",
      titleSuffix: " ಸಲಹೆಗಾರ",
      subtitle:
        "ಛಿದ್ರಗೊಂಡ ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಪರಿಸರ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಬುದ್ಧಿವಂತ ಬೆಳವಣಿಗೆಯ ಮಾರ್ಗಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ. ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಸಿದ್ಧತೆಯ ಅಂಕಗಳು, ನಿಧಿ ಮಾರ್ಗಸೂಚಿಗಳು, ಯೋಜನೆಗಳ ಅನ್ವೇಷಣೆ ಮತ್ತು AI-ಮಾರ್ಗದರ್ಶನ — ಎಲ್ಲವೂ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ.",
      startAssessment: "ಸಿದ್ಧತೆಯ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಿ",
      tryMentor: "AI ಮಾರ್ಗದರ್ಶಕವನ್ನು ಪ್ರಯತ್ನಿಸಿ",
      startupScore: "ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಸಿದ್ಧತೆಯ ಅಂಕ",
    },
    footer: {
      tagline: "ಮಹಿಳಾ ಉದ್ಯಮಿಗಳಿಗಾಗಿ AI-ಚಾಲಿತ ಸ್ಟಾರ್ಟ್‌ಅಪ್ ವೇದಿಕೆ",
      product: "ಉತ್ಪನ್ನ",
      assessment: "ಮೌಲ್ಯಮಾಪನ",
      funding: "ನಿಧಿ",
      schemes: "ಯೋಜನೆಗಳು",
      incubators: "ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳು",
      resources: "ಸಂಪನ್ಮೂಲಗಳು",
      documentation: "ದಾಖಲೀಕರಣ",
      blog: "ಬ್ಲಾಗ್",
      caseStudies: "ಕೇಸ್ ಸ್ಟಡೀಸ್",
      faq: "FAQ",
      legal: "ಕಾನೂನು",
      privacy: "ಗೌಪ್ಯತೆ",
      terms: "ನಿಯಮಗಳು",
      contact: "ಸಂಪರ್ಕ",
      getInTouch: "ಸಂಪರ್ಕದಲ್ಲಿರಿ",
      poweredBy: "Gemini AI ಚಾಲಿತ · ಮಹಿಳಾ ಸ್ಥಾಪಕರಿಗಾಗಿ ರಚಿಸಲಾಗಿದೆ",
      copyright: "© 2025 SheLaunch AI. ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    },
    schemes: {
      title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಅನುದಾನಗಳು",
      subtitle: "ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಪ್ರಸ್ತುತತೆಯನ್ನು ಆಧರಿಸಿ ಶ್ರೇಯಾಂಕ. ಹೊಂದಾಣಿಕೆಯನ್ನು ಸುಧಾರಿಸಲು ಮೌಲ್ಯಮಾಪನವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
      subtitleMatched: "ನಿಮ್ಮ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗೆ ಹೆಚ್ಚು ಪ್ರಸ್ತುತವಾದ ಯೋಜನೆಗಳು.",
      subtitleNoProfile:
        "ಹಣಕಾಸಿನ ನೆರವು, ಇನ್ಕ್ಯುಬೇಶನ್ ಬೆಂಬಲ ಮತ್ತು ಅಡಮಾನ-ಮುಕ್ತ ಸಾಲಗಳನ್ನು ಅನ್ವೇಷಿಸಿ. ನಿಮ್ಮ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯೋಜನೆಗಳನ್ನು ನೋಡಲು ವರದಿ ಪೂರ್ಣಗೊಳಿಸಿ.",
      fundingSupport: "ಆರ್ಥಿಕ ಬೆಂಬಲ",
      targetAudience: "ಗುರಿ ಪ್ರೇಕ್ಷಕರು",
      applyPortal: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
      match: "ಹೊಂದಾಣಿಕೆ",
    },
    incubators: {
      title: "ಉನ್ನತ ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳು ಮತ್ತು ಆಕ್ಸಿಲರೇಟರ್‌ಗಳು",
      subtitle: "ನಿಮ್ಮ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗೆ ಅತ್ಯುತ್ತಮ ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳು.",
      subtitleMatched: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದುವ ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳು.",
      subtitleNoProfile:
        "ಪಾಲುದಾರಿಕೆ, ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಆರಂಭಿಕ ಹಂತದ ಬಂಡವಾಳವನ್ನು ಹುಡುಕಿ. ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಸರಿಹೊಂದುವ ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ವರದಿ ಪೂರ್ಣಗೊಳಿಸಿ.",
      focusIndustries: "ಗಮನಹರಿಸುವ ಕೈಗಾರಿಕೆಗಳು",
      keyPerks: "ಪ್ರಮುಖ ಮುಖ್ಯಾಂಶಗಳು",
      visitCenter: "ಅಧಿಕೃತ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ",
      match: "ಹೊಂದಾಣಿಕೆ",
      trust: "ವಿಶ್ವಾಸಾರ್ಹತೆ",
    },
    assessment: {
      title: "ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಸಿದ್ಧತೆಯ ಮೌಲ್ಯಮಾಪನ",
      subtitle:
        "ನಿಮ್ಮ ಆಲೋಚನೆಯ ಬಗ್ಗೆ ನಮಗೆ ತಿಳಿಸಿ. ನಮ್ಮ AI ನಿಮ್ಮ ಸಿದ್ಧತೆಯನ್ನು ನಿರ್ಣಯಿಸುತ್ತದೆ, ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ ಮತ್ತು ಸರಿಯಾದ ಬಂಡವಾಳದ ಮಾರ್ಗವನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
      retake: "ಮೌಲ್ಯಮಾಪನವನ್ನು ಮರು-ತೆಗೆದುಕೊಳ್ಳಿ",
    },
    aiMentor: {
      title: "AI ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಮಾರ್ಗದರ್ಶಕ",
      greeting: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಮಾರ್ಗದರ್ಶಕ. ಇಂದು ನಿಮ್ಮ ಉದ್ಯಮಶೀಲತೆಯ ಪಯಣದಲ್ಲಿ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      coachingFor: "ಇದಕ್ಕಾಗಿ ತರಬೇತಿ",
      poweredBy: "Gemini ಚಾಲಿತ",
      placeholder: "ನಿಮ್ಮ ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಐಡಿಯಾ, ಫಂಡಿಂಗ್ ಅಥವಾ ತಂತ್ರದ ಬಗ್ಗೆ ಕೇಳಿ...",
      speakHint: "ಧ್ವನಿ-ಇಂದ-ಪಠ್ಯಕ್ಕಾಗಿ ಮೈಕ್ ಬಳಸಿ (ಬ್ರೌಸರ್ ವೈಶಿಷ್ಟ್ಯ)",
    },
    dashboard: {
      title: "ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      subtitle: "ನಿಮ್ಮ ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಆಲೋಚನೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ, AI ಸಿದ್ಧತೆಯ ಮೌಲ್ಯಮಾಪನಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು ನಿಮ್ಮ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ರಸ್ತೆ-ನಕ್ಷೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
      newIdea: "ಹೊಸ ಐಡಿಯಾ",
      noIdeasTitle: "ಇಲ್ಲಿಯವರೆಗೆ ಯಾವುದೇ ಐಡಿಯಾಗಳನ್ನು ಉಳಿಸಿಲ್ಲ",
      noIdeasSubtitle:
        "ನಿಮ್ಮ ಮೊದಲ ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಪರಿಕಲ್ಪನೆಯನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲು, ತ್ವರಿತ ಅಂಕವನ್ನು ಪಡೆಯಲು ಮತ್ತು ನಿಮ್ಮ ವ್ಯಾಪಾರದ ನಕ್ಷೆಯನ್ನು ರಚಿಸಲು AI ಸಿದ್ಧತೆಯ ಮೌಲ್ಯಮಾಪನವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ!",
      startFirst: "ಮೊದಲ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಿ",
      viewMap: "ಉಳಿಸಿದ ನಕ್ಷೆಯನ್ನು ವೀಕ್ಷಿಸಿ",
      generateMap: "ನಕ್ಷೆಯನ್ನು ರಚಿಸಿ",
      readinessScore: "ಸಿದ್ಧತೆಯ ಅಂಕ",
    },
    pathway: {
      title: "ನಿಮ್ಮ ಅನುಷ್ಠಾನ ನಕ್ಷೆ",
      subtitle: "ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಆಲೋಚನೆಗಾಗಿ ನಿಮ್ಮ AI ಮಾರ್ಗದರ್ಶಕರಿಂದ ಅನನ್ಯವಾಗಿ ರಚಿಸಲಾದ ಟರ್ನ್-ಬೈ-ಟರ್ನ್ ನ್ಯಾವಿಗೇಷನ್ ಮಾರ್ಗ.",
      signInRequired: "ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ",
      signInDesc: "ನಿಮ್ಮ ಕಸ್ಟಮ್ AI ನಕ್ಷೆಯನ್ನು ರಚಿಸಲು ಮತ್ತು ವೀಕ್ಷಿಸಲು ದಯವಿಟ್ಟು ಲಾಗ್ ಇನ್ ಮಾಡಿ.",
      generating: "ನಕ್ಷೆಯನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ...",
      errorTitle: "ಮಾರ್ಗವನ್ನು ನಕ್ಷೆ ಮಾಡುವಲ್ಲಿ ದೋಷ",
      recalculate: "ಮಾರ್ಗವನ್ನು ಮರು ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ",
      waypoint: "ವೇಪಾಯಿಂಟ್",
      exploreSchemesTitle: "ನಿಧಿ ಮತ್ತು ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      exploreSchemesDesc: "ನಿಮ್ಮ ಅನುಷ್ಠಾನ ಯೋಜನೆ ಸಿದ್ಧವಾದ ನಂತರ, ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳಿಗಾಗಿ ಸರ್ಕಾರದ ಅನುದಾನ ಮತ್ತು ಆರ್ಥಿಕ ಸಹಾಯವನ್ನು ಅನ್ವೇಷಿಸಿ.",
      viewSchemesBtn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
      modifying: "📍 ನೀವು ಮಾರ್ಪಡಿಸುತ್ತಿದ್ದೀರಿ:",
      actionsRequired: "ಮುಂದಿನ ವೇಪಾಯಿಂಟ್‌ಗೆ ಮುಂದುವರಿಯಲು ಪ್ರಮುಖ ನ್ಯಾವಿಗೇಷನ್ ಕ್ರಿಯೆಗಳ ಅಗತ್ಯವಿದೆ.",
      previous: "ಹಿಂದಿನದು",
      nextWaypoint: "ಮುಂದಿನ ವೇಪಾಯಿಂಟ್",
    },
    schemeList: {
      sisfs: { title: "ಸ್ಟಾರ್ಟ್ಅಪ್ ಇಂಡಿಯಾ ಸೀಡ್ ಫಂಡ್ ಸ್ಕೀಮ್ (SISFS)", desc: "ಪರಿಕಲ್ಪನೆಯ ಪುರಾವೆ, ಮೂಲಮಾದರಿ ಅಭಿವೃದ್ಧಿ, ಉತ್ಪನ್ನ ಪ್ರಯೋಗಗಳು, ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶೀಸುವಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯೀಕರಣಕ್ಕಾಗಿ ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತದೆ.", funding: "₹50 ಲಕ್ಷಗಳವರೆಗೆ", target: "DPIIT-ಮಾನ್ಯತೆ ಪಡೆದ ಆರಂಭಿಕ ಹಂತದ ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು" },
      pmmy: { title: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ (PMMY)", desc: "ಕಾರ್ಪೊರೇಟ್-ಅಲ್ಲದ, ಕೃಷಿ-ಅಲ್ಲದ ಸಣ್ಣ/ಸೂಕ್ಷ್ಮ ಉದ್ಯಮಗಳಿಗೆ ₹10 ಲಕ್ಷದವರೆಗೆ ಸಾಲ. ಮೂರು ವರ್ಗಗಳಾಗಿ ವಿಂಗಡಿಸಲಾಗಿದೆ: ಶಿಶು, ಕಿಶೋರ, ಮತ್ತು ತರುಣ್.", funding: "₹10 ಲಕ್ಷಗಳವರೆಗೆ", target: "ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳು, ವ್ಯಾಪಾರಿಗಳು, ಮಾರಾಟಗಾರರು" },
      aspire: { title: "ಅಸ್ಪೈರ್ (ASPIRE)", desc: "ನಾವೀನ್ಯತೆ, ಗ್ರಾಮೀಣ ಕೈಗಾರಿಕೆಗಳು ಮತ್ತು ಉದ್ಯಮಶೀಲತೆಯ ಉತ್ತೇಜನಕ್ಕಾಗಿ ಯೋಜನೆ. ತಂತ್ರಜ್ಞಾನ ಕೇಂದ್ರಗಳು ಮತ್ತು ಕಾವು(ಇನ್ಕ್ಯುಬೇಶನ್) ಕೇಂದ್ರಗಳ ಜಾಲವನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.", funding: "ಬದಲಾಗುತ್ತದೆ (ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಸೆಟಪ್ ಬೆಂಬಲ)", target: "ಕೃಷಿ-ಗ್ರಾಮೀಣ ವಲಯದ ಉದ್ಯಮಗಳು" },
      cgtmse: { title: "ಸಿಜಿಟಿಎಂಎಸ್ಇ (CGTMSE)", desc: "ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಕ್ರೆಡಿಟ್ ಗ್ಯಾರಂಟಿ ಫಂಡ್ ಟ್ರಸ್ಟ್. ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮ ವಲಯಕ್ಕೆ ಮೇಲಾಧಾರ ರಹಿತ(ಗ್ಯಾರಂಟಿ ರಹಿತ) ಸಾಲವನ್ನು ಒದಗಿಸುತ್ತದೆ.", funding: "₹200 ಲಕ್ಷಗಳವರೆಗೆ ಗ್ಯಾರಂಟಿ ಕವರೇಜ್", target: "ಹೊಸ ಮತ್ತು ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳು (MSEs)" },
      standup: { title: "ಸ್ಟ್ಯಾಂಡ್-ಅಪ್ ಇಂಡಿಯಾ ಯೋಜನೆ", desc: "ಕನಿಷ್ಠ ಒಬ್ಬ ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಅಥವಾ ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST) ಸಾಲಗಾರರಿಗೆ ಮತ್ತು ಪ್ರತಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಕನಿಷ್ಠ ಒಬ್ಬ ಮಹಿಳಾ ಸಾಲಗಾರರಿಗೆ ₹10 ಲಕ್ಷದಿಂದ ₹1 ಕೋಟಿ ನಡುವಿನ ಬ್ಯಾಂಕ್ ಸಾಲವನ್ನು ಸುಗಮಗೊಳಿಸುತ್ತದೆ.", funding: "₹10 ಲಕ್ಷದಿಂದ ₹1 ಕೋಟಿವರೆಗೆ", target: "SC/ST ಮತ್ತು ಮಹಿಳಾ ಉದ್ಯಮಿಗಳು" },
      mgs: { title: "ಮಲ್ಟಿಪ್ಲೈಯರ್ ಗ್ರ್ಯಾಂಟ್ಸ್ ಯೋಜನೆ (MGS)", desc: "ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಪ್ಯಾಕೇಜ್‌ಗಳ ಅಭಿವೃದ್ಧಿಗಾಗಿ ಉದ್ಯಮ ಮತ್ತು ಶಿಕ್ಷಣ ತಜ್ಞರು/ಆರ್ & ಡಿ ಸಂಸ್ಥೆಗಳ ನಡುವೆ ಸಹಯೋಗದ ಸಂಶೋಧನೆ ಮತ್ತು ಅಭಿವೃದ್ಧಿಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.", funding: "ಪ್ರತಿ ಯೋಜನೆಗೆ ₹2 ಕೋಟಿವರೆಗೆ", target: "ಐಟಿ, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಂಸ್ಥೆಗಳೊಂದಿಗೆ ಸಹಯೋಗ ಹೊಂದಿರುವ ಸಂಬಂಧಿತ ಕೈಗಾರಿಕೆಗಳು" },
    },
    incubatorList: {
      thub: { name: "ಟಿ-ಹಬ್ ಹೈದರಾಬಾದ್", location: "ಹೈದರಾಬಾದ್, ತೆಲಂಗಾಣ", focus: "ತಂತ್ರಜ್ಞಾನ, ನಾವೀನ್ಯತೆ, ಹಾರ್ಡ್‌ವೇರ್", perks: "ಅತ್ಯಾಧುನಿಕ ಸೌಲಭ್ಯ, ಕಾರ್ಪೊರೇಟ್ ಪಾಲುದಾರಿಕೆ, ಜಾಗತಿಕ ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶ" },
      nasscom: { name: "ನಾಸ್ಕಾಮ್ 10,000 ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು", location: "ಬಹು ನಗರಗಳು", focus: "ಐಟಿ, ಸಾಫ್ಟ್‌ವೇರ್, ಡೀಪ್ ಟೆಕ್", perks: "ಮಾರ್ಗದರ್ಶನ, ಹೂಡಿಕೆದಾರರ ಸಂಪರ್ಕ, ಎಂಟರ್‌ಪ್ರೈಸ್ ಸಂಪರ್ಕ" },
      ciba: { name: "CIBA ಗೋವಾ", location: "ವೆರ್ನಾ ಮತ್ತು ಅಸ್ಸಾಗಾವೊ, ಗೋವಾ", focus: "ಐಟಿ, ಕ್ಲೀನ್ ಟೆಕ್, ಫುಡ್ ಟೆಕ್", perks: "ಸೀಡ್ ಫಂಡಿಂಗ್, ಕಾರ್ಯಕ್ಷೇತ್ರಗಳು, ಕೈಗಾರಿಕಾ ಮಾರ್ಗದರ್ಶನ" },
      villgro: { name: "ವಿಲ್ಗ್ರೋ", location: "ಚೆನ್ನೈ (ಪ್ಯಾನ್-ಇಂಡಿಯಾ ಉಪಸ್ಥಿತಿ)", focus: "ಸಾಮಾಜಿಕ ಉದ್ಯಮ, ಆರೋಗ್ಯ, ಕೃಷಿ-ತಂತ್ರಜ್ಞಾನ", perks: "ಸಾಮಾಜಿಕ ಪರಿಣಾಮದ ಗಮನ, ಮಾರ್ಗದರ್ಶನ, ಸೀಡ್ ಫಂಡಿಂಗ್" },
      sine: { name: "SINE ಐಐಟಿ ಬಾಂಬೆ", location: "ಮುಂಬೈ, ಮಹಾರಾಷ್ಟ್ರ", focus: "ಡೀಪ್ ಟೆಕ್, ಮೆಡ್‌ಟೆಕ್, ಕ್ಲೀನ್‌ಟೆಕ್", perks: "ತಾಂತ್ರಿಕ ಮೂಲಸೌಕರ್ಯ, ಐಐಟಿ ನೆಟ್‌ವರ್ಕ್, ಆರಂಭಿಕ ಹಂತದ ನಿಧಿ" },
      venture: { name: "ವೆಂಚರ್ ಸೆಂಟರ್ (NCL ಪುಣೆ)", location: "ಪುಣೆ, ಮಹಾರಾಷ್ಟ್ರ", focus: "ರಾಸಾಯನಿಕಗಳು, ವಸ್ತುಗಳು, ಜೈವಿಕ-ವಿಜ್ಞಾನಗಳು", perks: "ವಿಶೇಷ ಪ್ರಯೋಗಾಲಯಗಳು, ವಿಶ್ಲೇಷಣಾತ್ಮಕ ಸೌಲಭ್ಯಗಳು, ಅನುದಾನ ಸೌಲಭ್ಯ" },
    },
    features: {
      heading: "ಪ್ರಾರಂಭಿಸಲು ಮತ್ತು ಬೆಳೆಯಲು ನಿಮಗೆ",
      headingHighlight: "ಬೇಕಾದ ಎಲ್ಲವೂ ಇಲ್ಲಿದೆ",
      subtitle: "ಐದು ವಿಭಿನ್ನ ಪೋರ್ಟಲ್‌ಗಳು, ಸಲಹೆಗಾರರು ಮತ್ತು ಡೈರೆಕ್ಟರಿಗಳನ್ನು ಬದಲಾಯಿಸುವ ಒಂದು ಏಕೀಕೃತ AI ವೇದಿಕೆ.",
      mentorTitle: "AI ಮಾರ್ಗದರ್ಶಕ",
      mentorDesc: "ಸುಧಾರಿತ ಮಾದರಿಗಳಿಂದ ನಡೆಸಲ್ಪಡುವ ಸಂವಾದಾತ್ಮಕ AI ಮಾರ್ಗದರ್ಶಕ. ಪಿಚ್ ವಿಶ್ಲೇಷಣೆ, ವ್ಯವಹಾರ ಮಾದರಿ ಮೌಲ್ಯೀಕರಣ ಮತ್ತು ಕಾರ್ಯತಂತ್ರದ ಮಾರ್ಗದರ್ಶನವನ್ನು ಪಡೆಯಿರಿ.",
      mentorTag1: "ಪಿಚ್ ವಿಶ್ಲೇಷಣೆ",
      mentorTag2: "ಪಿಡಿಎಫ್ ಅಪ್‌ಲೋಡ್",
      mentorTag3: "ಕಾರ್ಯತಂತ್ರದ AI",
      mentorCta: "ಮಾರ್ಗದರ್ಶನ ಪ್ರಾರಂಭಿಸಿ",
      assessmentTitle: "ಸಿದ್ಧತೆಯ ಮೌಲ್ಯಮಾಪನ",
      assessmentDesc: "AI-ಚಾಲಿತ ಸ್ಟಾರ್ಟ್ಅಪ್ ಪ್ರಬುದ್ಧತೆಯ ಸ್ಕೋರಿಂಗ್. ಕ್ರಿಯಾಶೀಲ 30-60 ದಿನಗಳ ಮಾರ್ಗಸೂಚಿಯೊಂದಿಗೆ ನಿಮ್ಮ 0-100 ಸಿದ್ಧತೆಯ ಸ್ಕೋರ್ ಪಡೆಯಿರಿ.",
      assessmentTag1: "0-100 ಸ್ಕೋರ್",
      assessmentTag2: "AI ಸ್ಕೋರಿಂಗ್",
      assessmentTag3: "ಮಾರ್ಗಸೂಚಿ",
      assessmentCta: "ಈಗ ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ",
      pathwayTitle: "ನಿಧಿ ಮಾರ್ಗ ಸಲಹೆಗಾರ",
      pathwayDesc: "RAG-ಚಾಲಿತ ನಿಧಿ ತಂತ್ರ ರಚನೆ. ಅನುಕ್ರಮಿತ ಅನುದಾನ → ಇನ್ಕ್ಯುಬೇಟರ್ → ಏಂಜೆಲ್ → ವಿಸಿ ಮಾರ್ಗಸೂಚಿಯನ್ನು ಪಡೆಯಿರಿ.",
      pathwayTag1: "ಆರ್ಎಜಿ(RAG) ಆರ್ಕಿಟೆಕ್ಚರ್",
      pathwayTag2: "ನಿಧಿ ಮಾರ್ಗಸೂಚಿ",
      pathwayTag3: "ಸಮಯರೇಖೆ",
      pathwayCta: "ನಿಧಿಯನ್ನು ಯೋಜಿಸಿ",
      schemesTitle: "ಸರ್ಕಾರಿ ಯೋಜನಾ ಅಗ್ರಿಗೇಟರ್",
      schemesDesc: "ಮಹಿಳಾ ಉದ್ಯಮಿಗಳಿಗಾಗಿ 12+ ಕ್ಯುರೇಟೆಡ್, ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು. ವಲಯ, ಹಂತ ಮತ್ತು ನಿಧಿಯ ಪ್ರಕಾರದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ.",
      schemesTag1: "12+ ಯೋಜನೆಗಳು",
      schemesTag2: "ಪರಿಶೀಲಿಸಿದ ಡೇಟಾ",
      schemesTag3: "ಸ್ಮಾರ್ಟ್ ಫಿಲ್ಟರ್",
      schemesCta: "ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      incubatorTitle: "ಇನ್ಕ್ಯುಬೇಟರ್ ಅಗ್ರಿಗೇಟರ್",
      incubatorDesc: "AI-ಚಾಲಿತ ಇನ್ಕ್ಯುಬೇಟರ್ ಹೊಂದಾಣಿಕೆ. ಮ್ಯಾಚ್ ಸ್ಕೋರ್‌ಗಳು, ಇಕ್ವಿಟಿ ವಿವರಗಳು ಮತ್ತು ಅಪ್ಲಿಕೇಶನ್ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ 12+ ಉನ್ನತ ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
      incubatorTag1: "AI ಹೊಂದಾಣಿಕೆ",
      incubatorTag2: "12+ ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳು",
      incubatorTag3: "ಮ್ಯಾಚ್ ಸ್ಕೋರ್",
      incubatorCta: "ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳನ್ನು ಹುಡುಕಿ",
      launchTitle: "ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      launchDesc: "ನಿಮ್ಮ ಸಮಗ್ರ ಸ್ಟಾರ್ಟ್ಅಪ್ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಿ ಮತ್ತು ನಿಮ್ಮ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಬೆಳವಣಿಗೆಯ ಯೋಜನೆಯನ್ನು ಪಡೆಯಿರಿ.",
      launchCta: "ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಿ",
    },
    cta: {
      badge: "⭐ ನಿಮ್ಮ ಸ್ಟಾರ್ಟ್ಅಪ್ ಅನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      title: "ಸಾವಿರಾರು ಮಹಿಳಾ ಉದ್ಯಮಿಗಳೊಂದಿಗೆ ಸೇರಿ",
      subtitle: "ತಮ್ಮ ಸ್ಟಾರ್ಟ್ಅಪ್ ಪ್ರಯಾಣವನ್ನು ವೇಗಗೊಳಿಸಲು AI ಅನ್ನು ಬಳಸಿಕೊಳ್ಳುತ್ತಿದ್ದಾರೆ.",
      btnPrimary: "ಉಚಿತ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಿ",
      btnSecondary: "AI ಮಾರ್ಗದರ್ಶಕರೊಂದಿಗೆ ಮಾತನಾಡಿ",
    },
    womenFounders: {
      sectionBadge: "♀️ ಮಹಿಳಾ ಸ್ಥಾಪಕರಿಗಾಗಿ ರಚಿಸಲಾಗಿದೆ",
      heading: "ನಿಧಿಯ ಅಂತರ ನಿಜವಾಗಿದೆ.",
      headingHighlight: "ನಾವು ಅದನ್ನು ಮುಚ್ಚುತ್ತಿದ್ದೇವೆ.",
      subtitle: "ಮಹಿಳಾ ನೇತೃತ್ವದ ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು ಹೆಚ್ಚಿನ ಆದಾಯ, ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಗಳು ಮತ್ತು ಗಟ್ಟಿ ವ್ಯವಹಾರ ನಿರ್ಮಿಸುತ್ತವೆ. ಆದರೂ ಹಣ್ಣಿನ ವ್ಯವಸ್ಥೆ ಅವರಿಗಾಗಿ ರಚಿತ್ತು ಇರಲಿಲ್ಲ — ಈಗ ರಚಿಸಲಾಗಿದೆ.",
      stat1Value: "2%",
      stat1Label: "ಮಹಿಳಾ ನೇತೃತ್ವದ ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳಿಗೆ ವೆಂಚರ್ ಬಂಡವಾಳ ತಲುಪುತ್ತದೆ",
      stat2Value: "10%",
      stat2Label: "ಮಹಿಳಾ ಸ್ಥಾಪಕರ ಕಂಪನಿಗಳಿಂದ ಹೆಚ್ಚಿನ ಆದಾಯ",
      stat3Value: "500+",
      stat3Label: "AI ಮೂಲಕ ಮಹಿಳೆಯರನ್ನು ಯೋಜನೆ ಮತ್ತು ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳೊಂದಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ",
      stat4Value: "4 SDGs",
      stat4Label: "ನಮ್ಮ ವೇದಿಕೆಯಿಂದ ನೇರವಾಗಿ ಪರಿಣಾಮಾಗುತ್ತದೆ",
      spotlightHeading: "ಪ್ರಾರಂಭಿಸಿದ ಮಹಿಳೆಯರ ಧ್ವನಿಗಳು",
      t1Name: "ಪ್ರಿಯಾ ಎಸ್.",
      t1Role: "ಆಗ್ರಿಟೆಕ್ ಸ್ಥಾಪಕರು, ಪುಣೆ",
      t1Quote: "SheLaunch ಎನಗೆ ತिಳಿಯಾದಿದ್ದ ಸರ್ಕಾರಿ ಬೀಜ ಅನುದಾನ ₹25 ಲಕ್ಷ ಕನ್ಡುಹಿಡಲು ಸಹಾಯ ಮಾಡಿತು. 3 ತಿಂಗಳಲ್ಲಿ ನನ್ನ ಮೊದಲನೇ ಪ್ರೋಟೋಟ್ಯಾಪ್ ನಿಧಿ ಪಡೆಯಿತು.",
      t2Name: "ರಜ಼ಾ ಕೆ.",
      t2Role: "ಹೆಲ್ತ್ಟೆಕ್ ಸ್ಥಾಪಕರು, ಹೈದರಾಬಾದ್",
      t2Quote: "AI ಮಾರ್ಗದರ್ಶಕರು ರಾತ್ರಿ ನನ್ನ ಪಿಚ್ ಡೆಕ್‌ ನೋಡಿ ಫೀಡ್ಬ್ಯಾಕ್ ನೀಡಿದರು. ಿದು ಎಲ್ಲಾ ವೇಳೆಯೂ ಎಚ್ಚರಿಕೆಯಿರುವ ವ್ಯಾಪಾರ ಪಿೆಜ಼್‌ನಂತೆ ಇದೆ.",
      t3Name: "ಮೀನಾ ಡಿ.",
      t3Role: "ಎಡ್ಟೆಕ್ ಸ್ಥಾಪಕರು, ಬೆಂಗಳೂರು",
      t3Quote: "ಇನ್ಕ್ಯುಬೇಟರ್ ಫೋರ್ಡ್ಡರಿಂದ T-Hub ಹೈದರಾಬಾದ್ನಲ್ಲಿ 87% ಮ್ಯಾಚ್ ಸ್ಕೋರ್ ಸಿಕ್ಕಿತು — 2 ವಾರದಲ್ಲಿ ಅವರು ನನ್ನನ್ನು ಸ್ವೀಕರಿಸಿದರು.",
      empowerLine: "ನಿಮ್ಮ ಆಲೋಚನೆ ಸರಿಯಾದದು. ನಿಮ್ಮ ಆಕಾಂಕ್ಷೆ ನಿಜವಾದದು. ನಿ೮ಮಗೆ ಇದನ್ನು ಹೊಂದಿಸಲು ಸಾಧನಗಳಿವೆ.",
    },
    sdgGoals: {
      heading: "ವಿಶ್ವಸಂಸ್ಥೆಯ ",
      headingHighlight: "SDG ಗುರಿಗಳೊಂದಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ",
      subtitle: "ಲಾಂಚ್ ನಾಲ್ಕು ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿ ಗುರಿಗಳಲ್ಲಿ ಅಳೆಯಬಹುದಾದ ಪರಿಣಾಮವನ್ನು ಬೀರುತ್ತದೆ",
      goal5Title: "ಲಿಂಗ ಸಮಾನತೆ",
      goal5Desc: "AI ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ನಿಧಿ ಪ್ರವೇಶದ ಮೂಲಕ ಮಹಿಳೆಯರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು",
      goal8Title: "ಯೋಗ್ಯ ಕೆಲಸ ಮತ್ತು ಆರ್ಥಿಕ ಬೆಳವಣಿಗೆ",
      goal8Desc: "ಸ್ಟಾರ್ಟ್ಅಪ್ ಸುಸ್ಥಿರತೆ ಮತ್ತು ಆರ್ಥಿಕ ಪ್ರಭಾವವನ್ನು ವೇಗಗೊಳಿಸುವುದು",
      goal9Title: "ಉದ್ಯಮ, ನಾವೀನ್ಯತೆ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ",
      goal9Desc: "ನಾವೀನ್ಯತೆ ಪ್ರವೇಶಕ್ಕಾಗಿ AI ಚಾಲಿತ ಡಿಜಿಟಲ್ ಮೂಲಸೌಕರ್ಯ",
      goal10Title: "ಅಸಮಾನತೆಗಳ ಕಡಿತ",
      goal10Desc: "ಯೋಜನೆಗಳು, ಮಾರ್ಗದರ್ಶಕರು ಮತ್ತು ಬಂಡವಾಳದ ಪ್ರವೇಶವನ್ನು ಪ್ರಜಾಪ್ರಭುತ್ವೀಕರಣಗೊಳಿಸುವುದು",
    },
    howItWorks: {
      heading: "ಇದು ಹೇಗೆ ",
      headingHighlight: "ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      headingSuffix: "",
      subtitle: "ನೋಂದಣಿಯಿಂದ ಹಿಡಿದು ಹಣ ಪಡೆಯುವ(funded) ಸ್ಟಾರ್ಟ್ಅಪ್ ವರೆಗೆ ರಚನಾತ್ಮಕ ಹಂತಗಳಲ್ಲಿ",
      step1Title: "ಮೌಲ್ಯಮಾಪನ",
      step1Desc: "ಸ್ಟಾರ್ಟ್ಅಪ್ ಸಿದ್ಧತೆಯ ಫಾರ್ಮ್ ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ. AI 6 ಆಯಾಮಗಳಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಬುದ್ಧತೆಯನ್ನು ಸ್ಕೋರ್ ಮಾಡುತ್ತದೆ.",
      step2Title: "ನಿಧಿ ಯೋಜನೆ",
      step2Desc: "AI ಯೋಜನೆಗಳು ಮತ್ತು ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳೊಂದಿಗೆ ನಿಮ್ಮ ವೈಯಕ್ತೀಕರಿಸಿದ ನಿಧಿ ಮಾರ್ಗಸೂಚಿಯನ್ನು ರಚಿಸುತ್ತದೆ.",
      step3Title: "ಅನ್ವೇಷಿಸಿ ಮತ್ತು ಅನ್ವಯಿಸಿ",
      step3Desc: "ಹೊಂದಾಣಿಕೆಯಾದ ಯೋಜನೆಗಳು ಮತ್ತು ಇನ್ಕ್ಯುಬೇಟರ್‌ಗಳನ್ನು ಅನ್ವೇಷಿಸಿ, AI-ಸಿದ್ಧಪಡಿಸಿದ ಪರಿಶೀಲನಾಪಟ್ಟಿಗಳೊಂದಿಗೆ ಅನ್ವಯಿಸಿ.",
      step4Title: "ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ",
      step4Desc: "ಪಿಚ್ ಪರಿಷ್ಕರಣೆ, ಅನುಸರಣೆ ಮತ್ತು ಬೆಳವಣಿಗೆಯ ಕಾರ್ಯತಂತ್ರಕ್ಕಾಗಿ AI ಮಾರ್ಗದರ್ಶಕರೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ.",
    },
    common: {
      loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
      aiModules: "AI ಮಾಡ್ಯೂಲ್‌ಗಳು",
      sdgAligned: "SDG ಜೋಡಿಸಲಾಗಿದೆ",
      stage: "ಹಂತ",
      target: "ಗುರಿ",
      sector: "ವಲಯ",
      mvp: "MVP",
      finTech: "ಫಿನ್‌ಟೆಕ್ (FinTech)",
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
