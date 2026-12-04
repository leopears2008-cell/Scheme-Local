export interface SchemeLocale {
  name: string;
  shortDescription: string;
  eligibility: string[];
  benefitAmount: number;
  benefitFrequency: "perMonth" | "perYear" | "oneTime";
  documents: string[];
  applySteps: string[];
}

export interface SchemeDefinition {
  scheme_id: string;
  level: "central" | "state";
  state?: string;
  category: string;
  source_url?: string;
  ta: SchemeLocale;
  en: SchemeLocale;
  hi: SchemeLocale;
}

export interface LocalizedSchemeView {
  scheme_id: string;
  level: "central" | "state";
  state?: string;
  category: string;
  source_url?: string;
  name: string;
  shortDescription: string;
  eligibility: string[];
  benefitAmount: number;
  benefitFrequency: "perMonth" | "perYear" | "oneTime";
  formattedBenefit: string;
  documents: string[];
  applySteps: string[];
  // Compatibility with SchemeItem interface used in SahayakHome
  benefit: string;
  eligibility_rules: string[];
  documents_required: string[];
}

export const SCHEMES_DATABASE: SchemeDefinition[] = [
  {
    scheme_id: "tn_kmur",
    level: "state",
    state: "Tamil Nadu",
    category: "women",
    source_url: "https://kmut.tn.gov.in/",
    ta: {
      name: "கலைஞர் மகளிர் உரிமைத் திட்டம்",
      shortDescription: "தகுதியான குடும்பத் தலைவிகளுக்கு மாதந்தோறும் ₹1,000 உரிமைத் தொகை வழங்கும் திட்டம்.",
      eligibility: [
        "21 வயது மற்றும் அதற்கு மேற்பட்ட குடும்பத் தலைவிகள்",
        "குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள் இருக்க வேண்டும்",
        "ஆதார் மற்றும் குடும்ப அட்டை அவசியம்"
      ],
      benefitAmount: 1000,
      benefitFrequency: "perMonth",
      documents: ["குடும்ப அட்டை (Ration Card)", "ஆதார் அட்டை", "வங்கி கணக்கு பாஸ்புக்"],
      applySteps: [
        "அருகிலுள்ள இ-சேவை மையத்திற்குச் செல்லவும்",
        "விண்ணப்பப் படிவத்தை நிரப்பவும்",
        "குடும்ப அட்டை மற்றும் ஆதாரை சமர்ப்பிக்கவும்"
      ]
    },
    en: {
      name: "Kalaignar Magalir Urimai Thittam",
      shortDescription: "Monthly financial assistance of ₹1,000 directly transferred to eligible women heads of households.",
      eligibility: [
        "Women heads of households aged 21 years and above",
        "Annual family income within ₹2.5 Lakhs",
        "Valid Ration Card and Aadhaar mandatory"
      ],
      benefitAmount: 1000,
      benefitFrequency: "perMonth",
      documents: ["Ration Card", "Aadhaar Card", "Bank Passbook"],
      applySteps: [
        "Visit your nearest e-Seva centre",
        "Fill the application form with biometric authentication",
        "Submit ration card and Aadhaar details"
      ]
    },
    hi: {
      name: "कलैंजर महिला अधिकार योजना",
      shortDescription: "पात्र महिला मुखियाओं को प्रतिमाह ₹1,000 की वित्तीय सहायता सीधे बैंक खाते में।",
      eligibility: [
        "21 वर्ष और उससे अधिक आयु की महिला मुखिया",
        "पारिवारिक वार्षिक आय ₹2.5 लाख से कम",
        "वैध राशन कार्ड और आधार कार्ड अनिवार्य"
      ],
      benefitAmount: 1000,
      benefitFrequency: "perMonth",
      documents: ["राशन कार्ड", "आधार कार्ड", "बैंक पासबुक"],
      applySteps: [
        "नजदीकी ई-सेवा केंद्र पर जाएं",
        "आवेदन पत्र भरें और बायोमेट्रिक सत्यापन करें",
        "राशन कार्ड और आधार कार्ड जमा करें"
      ]
    }
  },
  {
    scheme_id: "pm_kisan",
    level: "central",
    category: "farmer",
    source_url: "https://pmkisan.gov.in/",
    ta: {
      name: "பிரதம மந்திரி கிசான் சம்மான் நிதி",
      shortDescription: "சிறு மற்றும் குறு விவசாயிகளுக்கு ஆண்டுக்கு ₹6,000 நேரடி வருமான ஆதரவு.",
      eligibility: [
        "சாகுபடி செய்யக்கூடிய நிலம் வைத்துள்ள விவசாயக் குடும்பங்கள்",
        "நில உரிமை ஆவணங்கள் விவசாயி பெயரில் இருக்க வேண்டும்",
        "ஆதார் மற்றும் வங்கிக் கணக்கு இணைக்கப்பட்டிருக்க வேண்டும்"
      ],
      benefitAmount: 6000,
      benefitFrequency: "perYear",
      documents: ["நில உரிமை ஆவணம் (பட்டா)", "ஆதார் அட்டை", "வங்கி கணக்கு விவரம்"],
      applySteps: [
        "pmkisan.gov.in போர்ட்டலில் ஆன்லைனில் பதிவு செய்யவும்",
        "அல்லது அருகிலுள்ள பொது சேவை மையத்தை (CSC) அணுகவும்",
        "ஆதார் மற்றும் நில ஆவணங்களை உள்ளிட்டு சரிபார்க்கவும்"
      ]
    },
    en: {
      name: "PM Kisan Samman Nidhi",
      shortDescription: "Direct income support of ₹6,000 per year in three installments for landholding farmer families.",
      eligibility: [
        "Landholding farmer families with cultivable landholding",
        "Land ownership records in the name of the farmer",
        "Aadhaar linked with active bank account"
      ],
      benefitAmount: 6000,
      benefitFrequency: "perYear",
      documents: ["Land ownership records (Patta/Passbook)", "Aadhaar Card", "Bank Account Details"],
      applySteps: [
        "Register online at the official pmkisan.gov.in portal",
        "Or visit your nearest Common Service Centre (CSC)",
        "Provide Aadhaar and land record details for e-KYC"
      ]
    },
    hi: {
      name: "प्रधानमंत्री किसान सम्मान निधि",
      shortDescription: "भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष वित्तीय आय सहायता।",
      eligibility: [
        "कृषि योग्य भूमि वाले किसान परिवार",
        "किसान के नाम पर भूमि स्वामित्व रिकॉर्ड",
        "आधार से जुड़ा सक्रिय बैंक खाता"
      ],
      benefitAmount: 6000,
      benefitFrequency: "perYear",
      documents: ["भूमि स्वामित्व रिकॉर्ड (खतौनी/पट्टा)", "आधार कार्ड", "बैंक खाता विवरण"],
      applySteps: [
        "pmkisan.gov.in पोर्टल पर ऑनलाइन पंजीकरण करें",
        "या नजदीकी कॉमन सर्विस सेंटर (CSC) पर जाएं",
        "आधार और भूमि विवरण दर्ज कर e-KYC पूरा करें"
      ]
    }
  },
  {
    scheme_id: "cm_housing",
    level: "state",
    state: "Tamil Nadu",
    category: "seniors",
    source_url: "https://www.tn.gov.in/",
    ta: {
      name: "முதல்வரின் வீடு கட்டும் திட்டம்",
      shortDescription: "குடிசை இல்லங்களில் வாழும் ஏழை குடும்பங்களுக்கு கான்கிரீட் வீடு கட்ட நிதியுதவி.",
      eligibility: [
        "குடிசை அல்லது தற்காலிக வீடுகளில் வசிக்கும் ஏழைக் குடும்பங்கள்",
        "குடும்ப ஆண்டு வருமானம் வரம்பிற்குள் இருக்க வேண்டும்",
        "சொந்த வீட்டு மனை உரிமை ஆவணம் பெற்றிருக்க வேண்டும்"
      ],
      benefitAmount: 300000,
      benefitFrequency: "oneTime",
      documents: ["வருமானச் சான்றிதழ்", "ஆதார் அட்டை", "மனைப் பட்டா / நில ஆவணம்", "வங்கி பாஸ்புக்"],
      applySteps: [
        "கிராம ஊராட்சி அல்லது நகராட்சி அலுவலகத்தில் விண்ணப்பிக்கவும்",
        "வருமான மற்றும் குடியிருப்பு சான்றிதழ்களை சமர்ப்பிக்கவும்",
        "கள ஆய்வுக்குப் பிறகு கட்டம் கட்டமாக வங்கி கணக்கில் நிதி பெறவும்"
      ]
    },
    en: {
      name: "Chief Minister Housing Scheme",
      shortDescription: "Financial assistance up to ₹3,00,000 for constructing durable concrete homes for hut dwellers.",
      eligibility: [
        "Economically weaker families residing in kutcha huts or temporary shelters",
        "Annual family income within prescribed welfare limits",
        "Valid land patta or house site ownership document"
      ],
      benefitAmount: 300000,
      benefitFrequency: "oneTime",
      documents: ["Income Certificate", "Aadhaar Card", "House Site Patta", "Bank Passbook"],
      applySteps: [
        "Submit application at the Village Panchayat or Block Development Office",
        "Provide income certificate and residence verification documents",
        "Receive construction grant in milestone-based direct bank transfers"
      ]
    },
    hi: {
      name: "मुख्यमंत्री आवास योजना",
      shortDescription: "झोपड़ियों में रहने वाले गरीब परिवारों को पक्का मकान बनाने हेतु ₹3,00,000 तक की वित्तीय सहायता।",
      eligibility: [
        "कच्चे मकानों या झोपड़ियों में रहने वाले आर्थिक रूप से कमजोर परिवार",
        "पारिवारिक वार्षिक आय निर्धारित सीमा के भीतर",
        "वैध भूमि पट्टा या आवासीय भूखंड स्वामित्व"
      ],
      benefitAmount: 300000,
      benefitFrequency: "oneTime",
      documents: ["आय प्रमाण पत्र", "आधार कार्ड", "भूमि पट्टा", "बैंक पासबुक"],
      applySteps: [
        "ग्राम पंचायत या ब्लॉक विकास कार्यालय में आवेदन करें",
        "आय प्रमाण पत्र और निवास सत्यापन दस्तावेज जमा करें",
        "सत्यापन के बाद किस्तों में डीबीटी द्वारा सहायता राशि प्राप्त करें"
      ]
    }
  },
  {
    scheme_id: "pmfby",
    level: "central",
    category: "farmer",
    source_url: "https://pmfby.gov.in/",
    ta: {
      name: "பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டம்",
      shortDescription: "இயற்கை பேரிடர்களால் ஏற்படும் பயிர் இழப்புகளுக்கு விரிவான காப்பீட்டு பாதுகாப்பு.",
      eligibility: [
        "அறிவிக்கப்பட்ட பகுதியில் பயிர் செய்யும் விவசாயிகள்",
        "குத்தகை விவசாயிகள் மற்றும் நில உரிமையாளர்கள் தகுதியுடையவர்கள்",
        "பருவத்திற்கு முன் பிரீமியம் செலுத்தப்பட வேண்டும்"
      ],
      benefitAmount: 50000,
      benefitFrequency: "oneTime",
      documents: ["நில உரிமை ஆவணம் (அடங்கல்/சிட்டா)", "ஆதார் அட்டை", "வங்கி பாஸ்புக்", "விதைப்பு சான்றிதழ்"],
      applySteps: [
        "pmfby.gov.in அல்லது வங்கி கிளையை அணுகவும்",
        "பயிர் மற்றும் நில விவரங்களை சமர்ப்பிக்கவும்",
        "குறைந்தபட்ச பிரீமியம் செலுத்தி காப்பீட்டு ரசீது பெறவும்"
      ]
    },
    en: {
      name: "PM Fasal Bima Yojana",
      shortDescription: "Comprehensive crop insurance cover against unavoidable natural risks from sowing to harvest.",
      eligibility: [
        "All farmers growing notified crops in notified areas",
        "Both loanee and non-loanee farmers are eligible",
        "Enrollment before seasonal cut-off date"
      ],
      benefitAmount: 50000,
      benefitFrequency: "oneTime",
      documents: ["Land Possession Document (Adangal/Chitta)", "Aadhaar Card", "Bank Passbook", "Sowing Certificate"],
      applySteps: [
        "Apply through pmfby.gov.in portal or commercial bank branch",
        "Submit land and sowing certificates",
        "Pay subsidized premium to obtain crop insurance certificate"
      ]
    },
    hi: {
      name: "प्रधानमंत्री फसल बीमा योजना",
      shortDescription: "प्राकृतिक आपदाओं से फसल नुकसान पर किसानों को व्यापक बीमा सुरक्षा और मुआवजा।",
      eligibility: [
        "अधिसूचित क्षेत्रों में अधिसूचित फसल उगाने वाले किसान",
        "बटाईदार और भूस्वामी किसान दोनों पात्र",
        "अधिसूचित समय सीमा से पहले प्रीमियम भुगतान"
      ],
      benefitAmount: 50000,
      benefitFrequency: "oneTime",
      documents: ["भूमि स्वामित्व रिकॉर्ड (खसरा/खतौनी)", "आधार कार्ड", "बैंक पासबुक", "बुवाई प्रमाण पत्र"],
      applySteps: [
        "pmfby.gov.in या नजदीकी बैंक शाखा में आवेदन करें",
        "बुवाई और भूमि दस्तावेज जमा करें",
        "सब्सिडाइज्ड प्रीमियम जमा कर बीमा रसीद प्राप्त करें"
      ]
    }
  },
  {
    scheme_id: "student_scholarship",
    level: "central",
    category: "students",
    source_url: "https://scholarships.gov.in/",
    ta: {
      name: "மத்திய துறை மாணவர் கல்வி உதவித்தொகை திட்டம்",
      shortDescription: "உயர்கல்வி பயிலும் ஏழை மற்றும் திறமையான மாணவர்களுக்கு ஆண்டுதோறும் கல்வி உதவித்தொகை.",
      eligibility: [
        "12-ஆம் வகுப்பு தேர்வில் 80% மேல் மதிப்பெண் பெற்ற மாணவர்கள்",
        "குடும்ப ஆண்டு வருமானம் ₹4.5 லட்சத்திற்குள் இருக்க வேண்டும்",
        "அங்கீகரிக்கப்பட்ட கல்லூரியில் வழக்கமான படிப்பில் சேர்ந்திருக்க வேண்டும்"
      ],
      benefitAmount: 12000,
      benefitFrequency: "perYear",
      documents: ["12-ஆம் வகுப்பு மதிப்பெண் பட்டியல்", "வருமானச் சான்றிதழ்", "கல்லூரி சேர்க்கை ரசீது", "ஆதார் அட்டை"],
      applySteps: [
        "scholarships.gov.in போர்ட்டலில் பதிவு செய்யவும்",
        "கல்வி மற்றும் வருமான சான்றிதழ்களை பதிவேற்றவும்",
        "கல்லூரி நிர்வாக சரிபார்ப்புக்குப் பிறகு நேரடி நிதியுதவி பெறவும்"
      ]
    },
    en: {
      name: "Central Sector Student Scholarship Scheme",
      shortDescription: "Financial assistance of ₹12,000 per year for meritorious students from low-income families pursuing higher education.",
      eligibility: [
        "Students above 80th percentile in relevant stream in Class 12th board exams",
        "Annual family income less than ₹4.5 Lakhs",
        "Pursuing regular higher education degree courses in recognized institutions"
      ],
      benefitAmount: 12000,
      benefitFrequency: "perYear",
      documents: ["Class 12 Marksheet", "Income Certificate", "College Admission Proof", "Aadhaar Card"],
      applySteps: [
        "Register on the National Scholarship Portal (scholarships.gov.in)",
        "Upload marksheets and income certificates",
        "Institute verification followed by DBT credit to student account"
      ]
    },
    hi: {
      name: "केंद्रीय क्षेत्र छात्रवृत्ति योजना",
      shortDescription: "उच्च शिक्षा प्राप्त कर रहे मेधावी और निर्धन विद्यार्थियों को प्रति वर्ष ₹12,000 की वित्तीय सहायता।",
      eligibility: [
        "12वीं बोर्ड परीक्षा में 80% से अधिक अंक प्राप्त छात्र",
        "पारिवारिक वार्षिक आय ₹4.5 लाख से कम",
        "मान्यता प्राप्त संस्थान में नियमित स्नातक पाठ्यक्रम में अध्ययनरत"
      ],
      benefitAmount: 12000,
      benefitFrequency: "perYear",
      documents: ["12वीं की अंकतालिका", "आय प्रमाण पत्र", "कॉलेज प्रवेश रसीद", "आधार कार्ड"],
      applySteps: [
        "राष्ट्रीय छात्रवृत्ति पोर्टल (scholarships.gov.in) पर पंजीकरण करें",
        "आवश्यक शैक्षणिक और आय दस्तावेज अपलोड करें",
        "कॉलेज स्तर पर सत्यापन के बाद सीधे बैंक खाते में राशि प्राप्त करें"
      ]
    }
  }
];

export function formatBenefit(
  amount: number | null | undefined,
  frequency: "perMonth" | "perYear" | "oneTime" | string | null | undefined,
  locale: string,
  t: (key: string) => string
): string {
  if (amount == null || isNaN(amount)) return "";

  const langTag = locale === "ta" ? "ta-IN" : locale === "hi" ? "hi-IN" : "en-IN";
  const formattedAmount = new Intl.NumberFormat(langTag, {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

  const freqKey = `frequency.${frequency}`;
  const freqLabel = frequency ? t(freqKey) : "";
  const cleanFreq = freqLabel && !freqLabel.startsWith("frequency.") ? freqLabel : "";

  return `${formattedAmount}${cleanFreq}`;
}

function resolveSchemeLocale(scheme: SchemeDefinition, locale: string): SchemeLocale | undefined {
  if (locale === "ta" || locale === "en" || locale === "hi") {
    return scheme[locale];
  }
  return undefined;
}

export function getLocalizedScheme(
  scheme: SchemeDefinition,
  locale: string,
  t: (key: string) => string
): LocalizedSchemeView {
  const isDev = Boolean(import.meta.env?.DEV);

  let data = resolveSchemeLocale(scheme, locale);

  if (!data) {
    if (isDev) {
      console.warn(`[i18n] Missing translation for scheme "${scheme.scheme_id}" in locale "${locale}". Falling back to English.`);
    }
    // Fall back to English (NEVER fall back to Tamil unless selected)
    data = scheme.en;
  }

  const formattedBenefit = formatBenefit(data.benefitAmount, data.benefitFrequency, locale, t);

  return {
    scheme_id: scheme.scheme_id,
    level: scheme.level,
    state: scheme.state,
    category: scheme.category,
    source_url: scheme.source_url,
    name: data.name,
    shortDescription: data.shortDescription,
    eligibility: data.eligibility,
    benefitAmount: data.benefitAmount,
    benefitFrequency: data.benefitFrequency,
    formattedBenefit,
    documents: data.documents,
    applySteps: data.applySteps,
    // SchemeItem compatibility
    benefit: formattedBenefit,
    eligibility_rules: data.eligibility,
    documents_required: data.documents,
  };
}

export function getFeaturedSchemes(locale: string, t: (key: string) => string): LocalizedSchemeView[] {
  return SCHEMES_DATABASE.slice(0, 3).map((s) => getLocalizedScheme(s, locale, t));
}

export function getAllLocalizedSchemes(locale: string, t: (key: string) => string): LocalizedSchemeView[] {
  return SCHEMES_DATABASE.map((s) => getLocalizedScheme(s, locale, t));
}
