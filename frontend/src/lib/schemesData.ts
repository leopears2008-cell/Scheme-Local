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
  verification_status: "verified" | "needs_review" | "unverified";
  verification?: string;
  last_checked: string;
  last_verified?: string;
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
  verification_status: "verified" | "needs_review" | "unverified";
  verification?: string;
  last_checked: string;
  last_verified?: string;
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
    verification_status: "verified",
    last_checked: "2026-12-01",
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
    verification_status: "verified",
    last_checked: "2026-12-01",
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
    verification_status: "verified",
    last_checked: "2026-12-01",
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
    verification_status: "verified",
    last_checked: "2026-12-01",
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
    verification_status: "verified",
    last_checked: "2026-12-01",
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
  },
  {
    scheme_id: "pmjay",
    level: "central",
    category: "health",
    source_url: "https://pmjay.gov.in/",
    verification_status: "verified",
    last_checked: "2026-12-01",
    ta: {
      name: "ஆயுஷ்மான் பாரத் பிரதம மந்திரி மக்கள் ஆரோக்கிய திட்டம்",
      shortDescription: "தகுதியான குடும்பங்களுக்கு ஆண்டுக்கு ₹5 லட்சம் வரை இலவச மருத்துவக் காப்பீடு.",
      eligibility: [
        "SECC 2011 பட்டியலில் உள்ள தகுதியான குடும்பங்கள்",
        "அரசு மற்றும் இணைக்கப்பட்ட தனியார் மருத்துவமனைகளில் சிகிச்சை"
      ],
      benefitAmount: 500000,
      benefitFrequency: "perYear",
      documents: ["ஆதார் அட்டை", "குடும்ப அட்டை", "PM-JAY மின் அட்டை"],
      applySteps: [
        "அருகிலுள்ள பொது சேவை மையம் அல்லது pmjay.gov.in மூலம் தகுதியைச் சரிபார்க்கவும்",
        "ஆதார் மற்றும் குடும்ப அட்டை மூலம் e-KYC முடிக்கவும்"
      ]
    },
    en: {
      name: "Ayushman Bharat PM-JAY",
      shortDescription: "Cashless secondary and tertiary hospitalization cover up to ₹5,00,000 per family per year.",
      eligibility: [
        "Eligible vulnerable households listed under SECC 2011 or state-linked health registries",
        "Covers inpatient hospitalization at empaneled public and private hospitals"
      ],
      benefitAmount: 500000,
      benefitFrequency: "perYear",
      documents: ["Aadhaar Card", "Ration Card", "Ayushman Card"],
      applySteps: [
        "Check household eligibility at pmjay.gov.in or an empaneled hospital Ayushman Mitra desk",
        "Complete Aadhaar e-KYC to download your Ayushman Card"
      ]
    },
    hi: {
      name: "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना",
      shortDescription: "पात्र परिवारों को प्रति वर्ष ₹5 लाख तक का कैशलेस अस्पताल उपचार कवरेज।",
      eligibility: [
        "SECC 2011 या संबद्ध राज्य सूची में शामिल पात्र परिवार",
        "पंजीकृत सरकारी और निजी अस्पतालों में भर्ती उपचार"
      ],
      benefitAmount: 500000,
      benefitFrequency: "perYear",
      documents: ["आधार कार्ड", "राशन कार्ड", "आयुष्मान कार्ड"],
      applySteps: [
        "pmjay.gov.in या नजदीकी अस्पताल के आयुष्मान मित्र डेस्क पर पात्रता जांचें",
        "आधार e-KYC पूरा करके आयुष्मान कार्ड प्राप्त करें"
      ]
    }
  },
  {
    scheme_id: "tn_cmchis",
    level: "state",
    state: "Tamil Nadu",
    category: "health",
    source_url: "https://www.tn.gov.in/",
    verification_status: "verified",
    last_checked: "2026-12-01",
    ta: {
      name: "முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்",
      shortDescription: "தமிழ்நாடு குடும்பங்களுக்கு ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா சிறப்பு மருத்துவ சிகிச்சை.",
      eligibility: [
        "ஆண்டு குடும்ப வருமானம் ₹1.20 லட்சத்திற்குள் உள்ள தமிழ்நாடு குடும்பங்கள்",
        "அரசு மற்றும் அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் சிகிச்சை"
      ],
      benefitAmount: 500000,
      benefitFrequency: "perYear",
      documents: ["குடும்ப அட்டை", "வருமானச் சான்றிதழ்", "ஆதார் அட்டை"],
      applySteps: [
        "மாவட்ட ஆட்சியர் அலுவலகம் அல்லது இ-சேவை மையத்தில் வருமானச் சான்றிதழுடன் விண்ணப்பிக்கவும்",
        "காப்பீட்டு அடையாள அட்டை பெற்ற பின் அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் சிகிச்சை பெறலாம்"
      ]
    },
    en: {
      name: "Chief Minister's Comprehensive Health Insurance Scheme (TN)",
      shortDescription: "Cashless specialized medical and surgical treatment up to ₹5,00,000 per family per year in Tamil Nadu.",
      eligibility: [
        "Families residing in Tamil Nadu with annual income below ₹1,20,000",
        "Valid family ration card holders"
      ],
      benefitAmount: 500000,
      benefitFrequency: "perYear",
      documents: ["Family Ration Card", "Income Certificate", "Aadhaar Card"],
      applySteps: [
        "Obtain income certificate from VAO/Tahsildar and apply at the District Collectorate kiosk or e-Sevai center",
        "Use the issued smart card at empaneled hospitals"
      ]
    },
    hi: {
      name: "मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना (तमिलनाडु)",
      shortDescription: "तमिलनाडु के पात्र परिवारों को प्रति वर्ष ₹5 लाख तक का निःशुल्क विशेष चिकित्सा उपचार।",
      eligibility: [
        "तमिलनाडु निवासी परिवार जिनकी वार्षिक आय ₹1,20,000 से कम है",
        "वैध पारिवारिक राशन कार्ड धारक"
      ],
      benefitAmount: 500000,
      benefitFrequency: "perYear",
      documents: ["राशन कार्ड", "आय प्रमाण पत्र", "आधार कार्ड"],
      applySteps: [
        "जिला कलेक्टरेट कियोस्क या ई-सेवा केंद्र पर आय प्रमाण पत्र के साथ पंजीकरण करें",
        "स्मार्ट कार्ड प्राप्त होने पर सूचीबद्ध अस्पतालों में कैशलेस उपचार प्राप्त करें"
      ]
    }
  },
  {
    scheme_id: "pmayg",
    level: "central",
    category: "housing",
    source_url: "https://pmayg.nic.in/",
    verification_status: "verified",
    last_checked: "2026-12-01",
    ta: {
      name: "பிரதம மந்திரி கிராமப்புற வீட்டு வசதித் திட்டம்",
      shortDescription: "வீடற்ற கிராமப்புற குடும்பங்களுக்கு கான்கிரீட் வீடு கட்ட ₹1,20,000 நிதி உதவி.",
      eligibility: [
        "SECC 2011 பட்டியலில் உள்ள வீடற்ற அல்லது குடிசை வீட்டில் வசிக்கும் கிராமப்புற குடும்பங்கள்",
        "பக்கா வீடு இல்லாத குடும்பங்கள்"
      ],
      benefitAmount: 120000,
      benefitFrequency: "oneTime",
      documents: ["ஆதார் அட்டை", "வங்கி பாஸ்புக்", "மகாத்மா காந்தி ஊரக வேலை உறுதி அட்டை"],
      applySteps: [
        "கிராம சபை பட்டியலில் பெயர் உள்ளதா என pmayg.nic.in-ல் சரிபார்க்கவும்",
        "வட்டார வளர்ச்சி அலுவலகம் (BDO) மூலம் தவணைத் தொகை பெறவும்"
      ]
    },
    en: {
      name: "Pradhan Mantri Awaas Yojana – Gramin",
      shortDescription: "Financial assistance of ₹1,20,000 for rural houseless families to build a pucca house.",
      eligibility: [
        "Rural households listed in SECC 2011 housing deprivation data",
        "Houseless families or those living in zero/one/two-room kutcha houses"
      ],
      benefitAmount: 120000,
      benefitFrequency: "oneTime",
      documents: ["Aadhaar Card", "Bank Passbook", "MGNREGA Job Card"],
      applySteps: [
        "Verify beneficiary inclusion on pmayg.nic.in or Gram Sabha list",
        "Submit Aadhaar consent and bank details at the Block Development Office"
      ]
    },
    hi: {
      name: "प्रधानमंत्री आवास योजना - ग्रामीण",
      shortDescription: "बेघर ग्रामीण परिवारों को पक्का मकान बनाने के लिए ₹1,20,000 की वित्तीय सहायता।",
      eligibility: [
        "SECC 2011 आवास वंचित सूची में शामिल ग्रामीण परिवार",
        "बेघर या कच्चे मकान में रहने वाले पात्र परिवार"
      ],
      benefitAmount: 120000,
      benefitFrequency: "oneTime",
      documents: ["आधार कार्ड", "बैंक पासबुक", "मनरेगा जॉब कार्ड"],
      applySteps: [
        "pmayg.nic.in या ग्राम सभा सूची में नाम की पुष्टि करें",
        "प्रखंड विकास कार्यालय में आधार सहमति और बैंक विवरण जमा करें"
      ]
    }
  },
  {
    scheme_id: "tn_pudhumai_penn",
    level: "state",
    state: "Tamil Nadu",
    category: "students",
    source_url: "https://www.pudhumaipenn.tn.gov.in/",
    verification_status: "verified",
    last_checked: "2026-12-01",
    ta: {
      name: "மூவலூர் ராமாமிர்தம் அம்மையார் புதுமைப் பெண் திட்டம்",
      shortDescription: "அரசுப் பள்ளிகளில் படித்து உயர்கல்வி பயிலும் மாணவிகளுக்கு மாதந்தோறும் ₹1,000.",
      eligibility: [
        "6 முதல் 12-ம் வகுப்பு வரை தமிழ்நாடு அரசுப் பள்ளிகளில் படித்த மாணவிகள்",
        "அங்கீகரிக்கப்பட்ட கல்லூரிகளில் உயர்கல்வி பயிலும் மாணவிகள்"
      ],
      benefitAmount: 1000,
      benefitFrequency: "perMonth",
      documents: ["ஆதார் அட்டை", "பள்ளி மாற்றுச் சான்றிதழ்", "கல்லூரி சேர்க்கைச் சான்று", "வங்கி பாஸ்புக்"],
      applySteps: [
        "கல்லூரி நோடல் அதிகாரி மூலம் pudhumaipenn.tn.gov.in போர்டலில் பதிவு செய்யவும்",
        "EMIS சரிபார்ப்பிற்குப் பின் வங்கிக் கணக்கில் மாதம் ₹1,000 வரவு வைக்கப்படும்"
      ]
    },
    en: {
      name: "Moovalur Ramamirtham Ammaiyar Pudhumai Penn Scheme",
      shortDescription: "Monthly ₹1,000 assistance for girl students who studied in TN government schools and pursue higher education.",
      eligibility: [
        "Girl students who studied Classes 6–12 in Tamil Nadu government schools",
        "Enrolled in recognized undergraduate, diploma, or ITI courses"
      ],
      benefitAmount: 1000,
      benefitFrequency: "perMonth",
      documents: ["Aadhaar Card", "School Transfer Certificate", "College Bonafide", "Bank Passbook"],
      applySteps: [
        "Apply through your college nodal officer on pudhumaipenn.tn.gov.in",
        "Monthly DBT credit starts after EMIS school verification"
      ]
    },
    hi: {
      name: "मूवलूर रामामिरथम अम्मैयार पुधुमई पेन योजना",
      shortDescription: "सरकारी स्कूलों से पढ़कर उच्च शिक्षा लेने वाली छात्राओं को ₹1,000 प्रति माह सहायता।",
      eligibility: [
        "तमिलनाडु के सरकारी स्कूलों में कक्षा 6 से 12 तक पढ़ी छात्राएं",
        "मान्यता प्राप्त कॉलेज, डिप्लोमा या ITI पाठ्यक्रम में नामांकित"
      ],
      benefitAmount: 1000,
      benefitFrequency: "perMonth",
      documents: ["आधार कार्ड", "स्कूल स्थानांतरण प्रमाण पत्र", "कॉलेज प्रवेश प्रमाण", "बैंक पासबुक"],
      applySteps: [
        "अपने कॉलेज नोडल अधिकारी के माध्यम से pudhumaipenn.tn.gov.in पर पंजीकरण करें",
        "EMIS सत्यापन के बाद बैंक खाते में मासिक राशि प्राप्त होती है"
      ]
    }
  },
  {
    scheme_id: "pm_mudra",
    level: "central",
    category: "employment_skill",
    source_url: "https://www.jansamarth.in/",
    verification_status: "needs_review",
    last_checked: "2026-12-01",
    ta: {
      name: "பிரதம மந்திரி முத்ரா கடன் திட்டம்",
      shortDescription: "சிறு வணிகர்கள் மற்றும் தொழில்முனைவோருக்கு பிணையில்லா கடன் உதவி.",
      eligibility: [
        "சிறு தொழில், கடை, கைவினை மற்றும் சேவைத் தொழில் தொடங்கும் இந்திய குடிமக்கள்",
        "விவசாயம் சாராத வருமானம் ஈட்டும் தொழில்கள்"
      ],
      benefitAmount: 1000000,
      benefitFrequency: "oneTime",
      documents: ["ஆதார் அட்டை", "பான் அட்டை", "தொழில் திட்ட விவரம்", "வங்கி கணக்கு அறிக்கை"],
      applySteps: [
        "அருகிலுள்ள அரசு/தனியார் வங்கி அல்லது jansamarth.in போர்டலில் விண்ணப்பிக்கவும்",
        "வங்கி சரிபார்ப்பிற்குப் பின் கடன் அனுமதிக்கப்படும்"
      ]
    },
    en: {
      name: "Pradhan Mantri MUDRA Yojana",
      shortDescription: "Collateral-free micro-credit up to ₹10,00,000 for small shops, artisans, and micro-enterprises.",
      eligibility: [
        "Indian citizens with a business plan for non-farm income-generating activities",
        "Micro-enterprises in manufacturing, trading, or services"
      ],
      benefitAmount: 1000000,
      benefitFrequency: "oneTime",
      documents: ["Aadhaar Card", "PAN Card", "Business Address Proof", "Bank Statement"],
      applySteps: [
        "Apply online via jansamarth.in or visit a participating bank branch",
        "Submit business profile under Shishu, Kishore, or Tarun category"
      ]
    },
    hi: {
      name: "प्रधानमंत्री मुद्रा योजना",
      shortDescription: "छोटे व्यापारियों, कारीगरों और सूक्ष्म उद्यमियों को ₹10 लाख तक का बिना गारंटी ऋण।",
      eligibility: [
        "गैर-कृषि आय सृजन व्यवसाय शुरू करने वाले भारतीय नागरिक",
        "विनिर्माण, व्यापार या सेवा क्षेत्र के सूक्ष्म उद्यम"
      ],
      benefitAmount: 1000000,
      benefitFrequency: "oneTime",
      documents: ["आधार कार्ड", "पैन कार्ड", "व्यवसाय पता प्रमाण", "बैंक स्टेटमेंट"],
      applySteps: [
        "jansamarth.in पोर्टल या नजदीकी बैंक शाखा के माध्यम से आवेदन करें",
        "शिशु, किशोर या तरुण श्रेणी के अंतर्गत व्यवसाय विवरण जमा करें"
      ]
    }
  },
  {
    scheme_id: "tn_needs",
    level: "state",
    state: "Tamil Nadu",
    category: "employment_skill",
    source_url: "https://www.msmeonline.tn.gov.in/",
    verification_status: "verified",
    last_checked: "2026-12-01",
    ta: {
      name: "தமிழ்நாடு புதிய தொழில்முனைவோர் மற்றும் தொழில் மேம்பாட்டுத் திட்டம்",
      shortDescription: "படித்த இளைஞர்களுக்கு புதிய தொழில் தொடங்க 25% மூலதன மானியம்.",
      eligibility: [
        "21 முதல் 45 வயதுக்குட்பட்ட பட்டதாரி அல்லது டிப்ளோமா படித்த தமிழ்நாடு இளைஞர்கள்",
        "முதல் தலைமுறை தொழில்முனைவோர்கள்"
      ],
      benefitAmount: 250000,
      benefitFrequency: "oneTime",
      documents: ["கல்விச் சான்றிதழ்", "ஆதார் அட்டை", "திட்ட அறிக்கை", "சாதி சான்றிதழ்"],
      applySteps: [
        "msmeonline.tn.gov.in இணையதளத்தில் விண்ணப்பிக்கவும்",
        "மாவட்ட தொழில் மையம் (DIC) நேர்முகத் தேர்விற்குப் பின் மானியம் அனுமதிக்கப்படும்"
      ]
    },
    en: {
      name: "Tamil Nadu NEEDS Entrepreneurship Scheme",
      shortDescription: "25% capital subsidy for educated first-generation entrepreneurs setting up new micro/small ventures.",
      eligibility: [
        "Educated youth (Degree/Diploma/ITI) aged 21–45 residing in Tamil Nadu",
        "First-generation entrepreneurs starting manufacturing or service enterprises"
      ],
      benefitAmount: 250000,
      benefitFrequency: "oneTime",
      documents: ["Degree/Diploma Certificate", "Aadhaar Card", "Detailed Project Report", "Community Certificate"],
      applySteps: [
        "Register and submit project proposal on msmeonline.tn.gov.in",
        "Attend District Industries Centre (DIC) task force interview for subsidy sanction"
      ]
    },
    hi: {
      name: "तमिलनाडु NEEDS उद्यमिता योजना",
      shortDescription: "नए उद्यम शुरू करने वाले शिक्षित प्रथम-पीढ़ी उद्यमियों को 25% पूंजी सब्सिडी।",
      eligibility: [
        "तमिलनाडु के 21–45 वर्ष आयु के स्नातक/डिप्लोमा/ITI धारक युवा",
        "विनिर्माण या सेवा क्षेत्र के प्रथम-पीढ़ी उद्यमी"
      ],
      benefitAmount: 250000,
      benefitFrequency: "oneTime",
      documents: ["शैक्षणिक प्रमाण पत्र", "आधार कार्ड", "विस्तृत परियोजना रिपोर्ट", "जाति प्रमाण पत्र"],
      applySteps: [
        "msmeonline.tn.gov.in पोर्टल पर परियोजना प्रस्ताव जमा करें",
        "जिला उद्योग केंद्र (DIC) साक्षात्कार के बाद सब्सिडी स्वीकृत होती है"
      ]
    }
  },
  {
    scheme_id: "tn_horticulture",
    level: "state",
    state: "Tamil Nadu",
    category: "farmer",
    source_url: "https://tnhorticulture.tn.gov.in/",
    verification_status: "verified",
    last_checked: "2026-12-01",
    ta: {
      name: "தமிழ்நாடு நுண்ணீர் பாசன மானியத் திட்டம்",
      shortDescription: "சிறு மற்றும் குறு விவசாயிகளுக்கு சொட்டு நீர் பாசன அமைக்க 100% வரை மானியம்.",
      eligibility: [
        "தமிழ்நாட்டில் விவசாய நிலம் வைத்துள்ள சிறு மற்றும் குறு விவசாயிகள்",
        "சொட்டு நீர் அல்லது தெளிப்பு நீர் பாசனம் அமைக்கும் விவசாயிகள்"
      ],
      benefitAmount: 50000,
      benefitFrequency: "oneTime",
      documents: ["ஆதார் அட்டை", "சிட்டா மற்றும் அடங்கல்", "வங்கி பாஸ்புக்", "நில வரைபடம்"],
      applySteps: [
        "tnhorticulture.tn.gov.in அல்லது வட்டார தோட்டக்கலை அலுவலகத்தில் பதிவு செய்யவும்",
        "கள ஆய்விற்குப் பின் மானியம் அனுமதிக்கப்படும்"
      ]
    },
    en: {
      name: "Tamil Nadu Micro-Irrigation Subsidy Scheme",
      shortDescription: "Up to 100% subsidy for small and marginal farmers installing drip or sprinkler irrigation.",
      eligibility: [
        "Small and marginal farmers owning agricultural land in Tamil Nadu",
        "Installing approved drip or sprinkler irrigation systems"
      ],
      benefitAmount: 50000,
      benefitFrequency: "oneTime",
      documents: ["Aadhaar Card", "Chitta & Adangal", "Bank Passbook", "Field Map (FMB)"],
      applySteps: [
        "Register on tnhorticulture.tn.gov.in or at the Block Horticulture Office",
        "Subsidy is released after field inspection and installation"
      ]
    },
    hi: {
      name: "तमिलनाडु सूक्ष्म सिंचाई सब्सिडी योजना",
      shortDescription: "छोटे और सीमांत किसानों को ड्रिप या स्प्रिंकलर सिंचाई लगाने पर 100% तक सब्सिडी।",
      eligibility: [
        "तमिलनाडु में कृषि भूमि वाले छोटे और सीमांत किसान",
        "स्वीकृत ड्रिप या स्प्रिंकलर सिंचाई प्रणाली स्थापित करने वाले किसान"
      ],
      benefitAmount: 50000,
      benefitFrequency: "oneTime",
      documents: ["आधार कार्ड", "भूमि अभिलेख (चिट्टा/अडंगल)", "बैंक पासबुक", "खेत मानचित्र"],
      applySteps: [
        "tnhorticulture.tn.gov.in या प्रखंड उद्यानिकी कार्यालय में पंजीकरण करें",
        "क्षेत्रीय निरीक्षण के बाद सब्सिडी स्वीकृत की जाती है"
      ]
    }
  }
];

export const DEMO_CURATED_COUNT = SCHEMES_DATABASE.length;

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
    verification_status: scheme.verification_status,
    last_checked: scheme.last_checked,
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
