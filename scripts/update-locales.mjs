import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localesDir = path.resolve(__dirname, "../frontend/src/locales");

const enPath = path.join(localesDir, "en.json");
const hiPath = path.join(localesDir, "hi.json");
const taPath = path.join(localesDir, "ta.json");

const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
const hi = JSON.parse(fs.readFileSync(hiPath, "utf8"));
const ta = JSON.parse(fs.readFileSync(taPath, "utf8"));

// All unified UI strings for SchemeLocal
const translations = {
  // Navigation & Header
  "nav.sahayak": {
    en: "🎙️ Sahayak",
    hi: "🎙️ सहायक",
    ta: "🎙️ சகாயக்"
  },
  "nav.talk": {
    en: "Talk",
    hi: "बात करें",
    ta: "பேசுங்கள்"
  },
  "nav.find": {
    en: "Find",
    hi: "खोजें",
    ta: "தேடு"
  },
  "nav.check": {
    en: "Check",
    hi: "जाँचें",
    ta: "சரிபார்"
  },
  "nav.docs": {
    en: "Documents",
    hi: "दस्तावेज़",
    ta: "ஆவணங்கள்"
  },
  "nav.apply": {
    en: "Apply",
    hi: "आवेदन",
    ta: "விண்ணப்பம்"
  },
  "nav.track": {
    en: "Track",
    hi: "ट्रैक",
    ta: "கண்காணி"
  },
  "nav.admin": {
    en: "Admin",
    hi: "व्यवस्थापक",
    ta: "நிர்வாகி"
  },
  "nav.signIn": {
    en: "Sign in",
    hi: "साइन इन",
    ta: "உள்நுழைக"
  },
  "nav.signOut": {
    en: "Sign out",
    hi: "साइन आउट",
    ta: "வெளியேறு"
  },
  "nav.endGuestSession": {
    en: "End guest session",
    hi: "अतिथि सत्र समाप्त करें",
    ta: "விருந்தினர் அமர்வை முடி"
  },
  "nav.portalBtn": {
    en: "🎙️ Sahayak Portal",
    hi: "🎙️ सहायक पोर्टल",
    ta: "🎙️ சகாயக் போர்டல்"
  },
  "nav.support": {
    en: "Support Queries",
    hi: "सहायता प्रश्न",
    ta: "ஆதரவு கேள்விகள்"
  },
  "nav.tagline": {
    en: "Your Voice. Your Benefits. Your Future.",
    hi: "आपकी आवाज़। आपके लाभ। आपका भविष्य।",
    ta: "உங்கள் குரல். உங்கள் நலன்கள். உங்கள் எதிர்காலம்."
  },
  "nav.brandSubtitle": {
    en: "Government Scheme Assistant",
    hi: "सरकारी योजना सहायक",
    ta: "அரசு திட்ட உதவியாளர்"
  },
  "nav.brandName": {
    en: "Sahayak",
    hi: "सहायक",
    ta: "சகாயக்"
  },
  "nav.backToClassic": {
    en: "Back to Classic SchemeLocal",
    hi: "Classic SchemeLocal पर वापस",
    ta: "Classic SchemeLocal-க்குத் திரும்பு"
  },

  // Hero Section
  "hero.h1": {
    en: "Discover your eligibility in seconds!",
    hi: "अपनी पात्रता सेकंडों में जानें!",
    ta: "உங்கள் தகுதியை நொடியில் கண்டறியுங்கள்!"
  },
  "hero.h2": {
    en: "Discover government schemes through voice or text search",
    hi: "आवाज़ या सवाल लिखकर सरकारी योजनाएं खोजें",
    ta: "குரல் அல்லது கேள்வி மூலம் அரசு திட்டங்களை கண்டறியுங்கள்"
  },
  "hero.mic": {
    en: "Tap here to speak",
    hi: "बोलने के लिए यहाँ दबाएँ",
    ta: "பேச இங்கே அழுத்தவும்"
  },
  "hero.listening": {
    en: "Listening…",
    hi: "सुन रहा हूँ…",
    ta: "கேட்கிறது…"
  },
  "hero.placeholder": {
    en: "Or type your question here…",
    hi: "या अपना सवाल यहाँ लिखें…",
    ta: "அல்லது உங்கள் கேள்வியை தட்டச்சு செய்யவும்…"
  },
  "hero.searchPlaceholder": {
    en: "Search schemes…",
    hi: "योजनाएँ खोजें…",
    ta: "திட்டங்களைத் தேடுங்கள்…"
  },

  // Category Tiles
  "category.farmer": {
    en: "Farmer",
    hi: "किसान",
    ta: "விவசாயி"
  },
  "category.women": {
    en: "Women",
    hi: "महिलाएँ",
    ta: "பெண்கள்"
  },
  "category.seniors": {
    en: "Seniors",
    hi: "वरिष्ठ नागरिक",
    ta: "முதியோர்"
  },
  "category.students": {
    en: "Students",
    hi: "विद्यार्थी",
    ta: "மாணவர்கள்"
  },
  "categorySub.farmer": {
    en: "Agriculture & Rural",
    hi: "कृषि एवं ग्रामीण",
    ta: "விவசாயம் மற்றும் ஊரகம்"
  },
  "categorySub.women": {
    en: "Empowerment & Welfare",
    hi: "सशक्तिकरण एवं कल्याण",
    ta: "மகளிர் உரிமை மற்றும் நலம்"
  },
  "categorySub.seniors": {
    en: "Pension & Healthcare",
    hi: "पेंशन एवं स्वास्थ्य",
    ta: "ஓய்வூதியம் மற்றும் நலம்"
  },
  "categorySub.students": {
    en: "Scholarships & Education",
    hi: "छात्रवृत्ति एवं शिक्षा",
    ta: "கல்வி உதவித்தொகை மற்றும் கல்வி"
  },

  // Featured Schemes & Badges
  "featured.title": {
    en: "Featured Schemes",
    hi: "प्रमुख योजनाएँ",
    ta: "சிறப்புத் திட்டங்கள்"
  },
  "featured.subtitle": {
    en: "(Central & State Govt)",
    hi: "(केंद्र और राज्य सरकार)",
    ta: "(மத்திய & மாநில அரசு)"
  },
  "featured.viewAll": {
    en: "View All",
    hi: "सभी देखें",
    ta: "அனைத்தும்"
  },
  "featured.viewAllInFind": {
    en: "View All in Find",
    hi: "खोज में सभी देखें",
    ta: "அனைத்தையும் காண்க"
  },
  "featured.showFeatured": {
    en: "Show Featured",
    hi: "प्रमुख योजनाएं दिखाएं",
    ta: "சிறப்பு திட்டங்கள்"
  },
  "badges.central": {
    en: "Central Govt",
    hi: "केंद्र सरकार",
    ta: "மத்திய அரசு"
  },
  "badges.state": {
    en: "Tamil Nadu Govt",
    hi: "तमिलनाडु सरकार",
    ta: "தமிழ்நாடு அரசு"
  },

  // Benefit Frequencies
  "frequency.perMonth": {
    en: " / month",
    hi: " / माह",
    ta: " / மாதம்"
  },
  "frequency.perYear": {
    en: " / year",
    hi: " / वर्ष",
    ta: " / ஆண்டு"
  },
  "frequency.oneTime": {
    en: " (one-time financial assistance)",
    hi: " (एकमुश्त वित्तीय सहायता)",
    ta: " (ஒருமுறை நிதி உதவி)"
  },
  "frequency.upTo": {
    en: "Up to ",
    hi: "तक ",
    ta: "வரை "
  },

  // Trust Indicators
  "trust.trusted": {
    en: "100% trusted information",
    hi: "100% भरोसेमंद जानकारी",
    ta: "100% நம்பகமான தகவல்"
  },
  "trust.data": {
    en: "Based on government data",
    hi: "सरकारी डेटा पर आधारित",
    ta: "அரசு தரவுகளின் அடிப்படையில்"
  },
  "trust.fast": {
    en: "Fast service",
    hi: "तेज़ सेवा",
    ta: "வேகமான சேவை"
  },
  "trust.citizens": {
    en: "Made for citizens",
    hi: "नागरिकों के लिए",
    ta: "மக்கள் நலனுக்காக"
  },

  // Chat & AI Assistant
  "chat.title": {
    en: "Sahayak AI",
    hi: "सहायक AI",
    ta: "சகாயக் AI"
  },
  "chat.subtitle": {
    en: "Your government scheme assistant",
    hi: "आपका सरकारी योजना सहायक",
    ta: "உங்கள் அரசு திட்ட உதவியாளர்"
  },
  "chat.welcome": {
    en: "Hello! I'm Sahayak. Speak or type your query to search all government schemes and find matching schemes immediately. How can I help?",
    hi: "नमस्ते! मैं सहायक हूँ। आप बोलकर या लिखकर सभी सरकारी योजनाओं में से अपनी पात्र योजना खोज सकते हैं। मैं कैसे मदद कर सकता हूँ?",
    ta: "வணக்கம்! நான் சகாயக். உங்கள் குரல் அல்லது கேள்வி மூலம் அனைத்து அரசு திட்டங்களையும் தேடி பொருத்தமான திட்டங்களைக் கண்டறியலாம். எப்படி உதவலாம்?"
  },
  "chat.placeholder": {
    en: "Type your question here…",
    hi: "अपना सवाल यहाँ लिखें…",
    ta: "உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யவும்…"
  },
  "chat.searching": {
    en: "Searching all government schemes and checking eligibility...",
    hi: "सभी सरकारी योजनाओं में खोज और पात्रता जाँच जारी है...",
    ta: "அனைத்து அரசு திட்டங்களையும் தேடி தகுதியைச் சரிபார்க்கிறது..."
  },
  "chat.foundHeader": {
    en: "Matching Eligible Schemes Found",
    hi: "उपयुक्त सरकारी योजनाएं",
    ta: "கண்டறியப்பட்ட தகுதியான திட்டங்கள்"
  },
  "chat.noMatch": {
    en: "No exact matching schemes found. Click Find to explore the full scheme registry.",
    hi: "कोई सीधी योजना नहीं मिली। सभी योजनाएं देखने के लिए View All पर क्लिक करें।",
    ta: "பொருத்தமான திட்டங்கள் எதுவும் நேரடியாகக் கிடைக்கவில்லை. பிற திட்டங்களைக் காண Explore Schemes பார்க்கவும்."
  },
  "chat.voiceSearch": {
    en: "Voice search",
    hi: "आवाज़ से खोजें",
    ta: "குரல் மூலம் தேடுங்கள்"
  },
  "chat.viewMore": {
    en: "View More",
    hi: "और देखें",
    ta: "மேலும் காண்க"
  },
  "chat.chipFarmer": {
    en: "Farmer schemes",
    hi: "किसान योजनाएं",
    ta: "விவசாய திட்டங்கள்"
  },
  "chat.chipWomen": {
    en: "Women schemes",
    hi: "महिला योजनाएं",
    ta: "மகளிர் உரிமை தொகை"
  },
  "chat.chipStudent": {
    en: "Student scholarship",
    hi: "छात्रवृत्ति योजना",
    ta: "மாணவர் கல்வி உதவித்தொகை"
  },
  "chat.chipSenior": {
    en: "Senior citizen pension",
    hi: "वृद्धावस्था पेंशन",
    ta: "முதியோர் ஓய்வூதியம்"
  },
  "chat.replyMatch": {
    en: "Found {count} eligible schemes matching \"{query}\":",
    hi: "आपकी खोज ({query}) के लिए {count} उपयुक्त सरकारी योजनाएं मिलीं:",
    ta: "உங்கள் கேள்விக்கு ({query}) பொருத்தமான {count} திட்டங்கள் கண்டறியப்பட்டன:"
  },
  "chat.voiceReply": {
    en: "Found {count} matching schemes.",
    hi: "{count} योजनाएं मिलीं।",
    ta: "{count} திட்டங்கள் கண்டறியப்பட்டன."
  },
  "chat.searchTitle": {
    en: "\"{query}\" - Found Schemes ({count})",
    hi: "\"{query}\" - खोज परिणाम ({count})",
    ta: "\"{query}\" - கண்டறியப்பட்ட திட்டங்கள் ({count})"
  },

  // Disclaimer
  "disclaimer": {
    en: "This is an information guide, not an official government website. Confirm details on the official site before applying.",
    hi: "यह एक सूचना मार्गदर्शिका है, सरकारी वेबसाइट नहीं। आवेदन से पहले आधिकारिक साइट पर जाँच करें।",
    ta: "இது தகவல் வழிகாட்டி மட்டுமே; அரசு இணையதளம் அல்ல. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்."
  },

  // Village Chips (Find Page)
  "village.pmKisan": {
    en: "🚜 PM-KISAN (₹6,000)",
    hi: "🚜 पीएम-किसान (₹6,000)",
    ta: "🚜 பி.எம் கிசான் (₹6,000)"
  },
  "village.cropInsurance": {
    en: "🌾 Crop Insurance",
    hi: "🌾 फसल बीमा",
    ta: "🌾 பயிர் காப்பீடு"
  },
  "village.irrigation": {
    en: "💧 Drip & Irrigation",
    hi: "💧 ड्रिप एवं सिंचाई",
    ta: "💧 சொட்டு நீர் பாசனம்"
  },
  "village.fertilizer": {
    en: "🌱 Fertilizer & Seeds",
    hi: "🌱 उर्वरक एवं बीज",
    ta: "🌱 உரம் & விதை மானியம்"
  },
  "village.ration": {
    en: "🍚 Ration & Food",
    hi: "🍚 राशन एवं खाद्य",
    ta: "🍚 ரேஷன் திட்டம்"
  },
  "village.oldAgePension": {
    en: "👵 Old Age Pension",
    hi: "👵 वृद्धावस्था पेंशन",
    ta: "👵 முதியோர் ஓய்வூதியம்"
  },
  "village.housing": {
    en: "🏠 Housing (PMAY)",
    hi: "🏠 आवास योजना (PMAY)",
    ta: "🏠 வீடு திட்டம் (PMAY)"
  },
  "village.dairy": {
    en: "🐄 Dairy & Animals",
    hi: "🐄 डेयरी एवं पशुपालन",
    ta: "🐄 கால்நடை பராமரிப்பு"
  },

  // WhatsApp Sharing
  "share.btn": {
    en: "Share on WhatsApp",
    hi: "व्हाट्सएप पर साझा करें",
    ta: "வாட்ஸ்அப் பகிர்வு"
  },
  "share.benefits": {
    en: "Benefits",
    hi: "लाभ",
    ta: "பயன்கள்"
  },
  "share.eligibility": {
    en: "Eligibility",
    hi: "पात्रता",
    ta: "தகுதி"
  },
  "share.documents": {
    en: "Documents",
    hi: "दस्तावेज़",
    ta: "ஆவணங்கள்"
  },
  "share.officialLink": {
    en: "Official Link",
    hi: "आधिकारिक लिंक",
    ta: "அரசு வலைத்தளம்"
  },
  "share.sharedVia": {
    en: "Shared via SchemeLocal",
    hi: "SchemeLocal के माध्यम से साझा किया गया",
    ta: "SchemeLocal மூலம் பகிரப்பட்டது"
  },

  // Audio / Speech
  "audio.listen": {
    en: "Listen",
    hi: "सुनें",
    ta: "கேளுங்கள்"
  },
  "audio.stop": {
    en: "Stop",
    hi: "रोकें",
    ta: "நிறுத்து"
  },
  "audio.eligibilityPrefix": {
    en: "Eligibility: ",
    hi: "पात्रता: ",
    ta: "தகுதிகள்: "
  },
  "audio.notSupported": {
    en: "Voice input is supported in Chrome, Edge and WebKit browsers.",
    hi: "वॉइस इनपुट Chrome, Edge और WebKit ब्राउज़र में समर्थित है।",
    ta: "குரல் உள்ளீடு Chrome, Edge மற்றும் WebKit உலாவிகளில் ஆதரிக்கப்படுகிறது."
  },
  "audio.networkError": {
    en: "Unable to reach the scheme registry. Please ensure backend is running.",
    hi: "योजना रजिस्ट्री से संपर्क नहीं हो सका। कृपया जांचें कि बैकएंड चल रहा है।",
    ta: "சேவையகத்தை தொடர்பு கொள்ள முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்."
  },

  // Check Eligibility Form & Results
  "check.checking": {
    en: "Checking your eligibility…",
    hi: "आपकी पात्रता की जाँच हो रही है…",
    ta: "உங்கள் தகுதியைச் சரிபார்க்கிறது…"
  },
  "check.noMatching": {
    en: "No matching schemes found. Try adjusting your details.",
    hi: "कोई मेल खाती योजना नहीं मिली। अपना विवरण बदलकर पुनः प्रयास करें।",
    ta: "பொருத்தமான திட்டங்கள் எதுவும் நேரடியாகக் கிடைக்கவில்லை. உங்கள் விவரங்களை மாற்றி முயற்சிக்கவும்."
  },
  "check.checksMet": {
    en: "checks met (not a probability of approval)",
    hi: "जाँचें पूरी हुईं (स्वीकृति की गारंटी नहीं)",
    ta: "சரிபார்ப்புகள் பொருந்தின (அங்கீகார உறுதி அல்ல)"
  },
  "check.notGovt": {
    en: "Source is not a government website. Confirm on an official source.",
    hi: "स्रोत सरकारी वेबसाइट नहीं है। आधिकारिक स्रोत पर पुष्टि करें।",
    ta: "ஆதாரம் அரசு இணையதளம் அல்ல. அதிகாரப்பூர்வ ஆதாரத்தில் உறுதிப்படுத்தவும்."
  },
  "check.showAll": {
    en: "Show all results (including needs-review) →",
    hi: "सभी परिणाम देखें (समीक्षा बाकी सहित) →",
    ta: "அனைத்து முடிவுகளையும் காட்டு (மதிப்பாய்வு தேவை உட்பட) →"
  },
  "check.loadSample": {
    en: "Load sample profile (synthetic)",
    hi: "नमूना प्रोफ़ाइल लोड करें",
    ta: "மாதிரி விவரங்களை நிரப்பு"
  },
  "check.landUnit": {
    en: "Land unit",
    hi: "भूमि इकाई",
    ta: "நில அலகு"
  },
  "check.hectares": {
    en: "hectares",
    hi: "हेक्टेयर",
    ta: "ஹெக்டேர்"
  },
  "check.acres": {
    en: "acres",
    hi: "एकड़",
    ta: "ஏக்கர்"
  },

  // Occupations
  "occupation.farmer": {
    en: "Farmer",
    hi: "किसान",
    ta: "விவசாயி"
  },
  "occupation.student": {
    en: "Student",
    hi: "विद्यार्थी",
    ta: "மாணவர்"
  },
  "occupation.business": {
    en: "Business / Self-employed",
    hi: "व्यवसाय / स्वरोजगार",
    ta: "வணிகம் / சுயதொழில்"
  },
  "occupation.labour": {
    en: "Daily Labour",
    hi: "दैनिक श्रमिक",
    ta: "தினசரி கூலி"
  },
  "occupation.senior": {
    en: "Senior Citizen / Retired",
    hi: "वरिष्ठ नागरिक / सेवानिवृत्त",
    ta: "முதியோர் / ஓய்வு பெற்றவர்"
  },
  "occupation.woman": {
    en: "Homemaker / Unemployed Woman",
    hi: "गृहिणी / महिला",
    ta: "இல்லத்தரசி / பெண்"
  },
  "occupation.govt": {
    en: "Government Employee",
    hi: "सरकारी कर्मचारी",
    ta: "அரசு ஊழியர்"
  },
  "occupation.other": {
    en: "Other",
    hi: "अन्य",
    ta: "மற்றவை"
  },

  // Apply Page & OTP Verification
  "apply.verifiedBadge": {
    en: "Verified Applicant Identity (+91 {phone}): Mobile Number OTP Verified. Authorized to apply and submit.",
    hi: "सत्यापित आवेदक पहचान (+91 {phone}): मोबाइल नंबर OTP सत्यापित। आवेदन और जमा करने हेतु अधिकृत।",
    ta: "சரிபார்க்கப்பட்ட விண்ணப்பதாரர் அடையாளம் (+91 {phone}): கைபேசி எண் OTP சரிபார்க்கப்பட்டது. விண்ணப்பிக்க அங்கீகரிக்கப்பட்டது."
  },
  "apply.otpCardTitle": {
    en: "Mobile Number OTP Verification Required (No Guest Access)",
    hi: "मोबाइल नंबर OTP सत्यापन आवश्यक (अतिथि पहुंच नहीं)",
    ta: "கைபேசி எண் OTP சரிபார்ப்பு தேவை (விருந்தினர் அனுமதி இல்லை)"
  },
  "apply.otpCardDesc": {
    en: "Government welfare schemes require verification of your mobile number via SMS OTP before applying. Applications cannot be submitted in guest mode.",
    hi: "सरकारी कल्याणकारी योजनाओं में आवेदन करने से पहले SMS OTP के माध्यम से अपने मोबाइल नंबर का सत्यापन आवश्यक है। अतिथि मोड में आवेदन जमा नहीं किए जा सकते।",
    ta: "அரசு நலத்திட்டங்களுக்கு விண்ணப்பிக்கும் முன் SMS OTP மூலம் கைபேசி எண்ணை சரிபார்க்க வேண்டும். விருந்தினர் பயன்முறையில் விண்ணப்பங்களைச் சமர்ப்பிக்க முடியாது."
  },
  "apply.enter10Digit": {
    en: "Please enter a valid 10-digit mobile number",
    hi: "कृपया वैध 10 अंकों का मोबाइल नंबर दर्ज करें",
    ta: "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்"
  },
  "apply.otpSent": {
    en: "OTP sent to +91 {phone}",
    hi: "+91 {phone} पर OTP भेजा गया",
    ta: "OTP அனுப்பப்பட்டது: +91 {phone}"
  },
  "apply.sendOtp": {
    en: "Send OTP",
    hi: "OTP भेजें",
    ta: "OTP அனுப்பு"
  },
  "apply.sendingOtp": {
    en: "Sending OTP...",
    hi: "OTP भेजा जा रहा है...",
    ta: "OTP அனுப்பப்படுகிறது..."
  },
  "apply.enter6Digit": {
    en: "Please enter the 6-digit OTP",
    hi: "कृपया 6 अंकों का OTP दर्ज करें",
    ta: "6 இலக்க OTP ஐ உள்ளிடவும்"
  },
  "apply.verifyOtp": {
    en: "Verify & Unlock Apply",
    hi: "सत्यापित करें और आवेदन खोलें",
    ta: "சரிபார்த்து விண்ணப்பிக்கவும்"
  },
  "apply.verifyingOtp": {
    en: "Verifying...",
    hi: "सत्यापित किया जा रहा है...",
    ta: "சரிபார்க்கிறது..."
  },
  "apply.changeNumber": {
    en: "Change Number",
    hi: "नंबर बदलें",
    ta: "எண்ணை மாற்று"
  },
  "apply.invalidOtp": {
    en: "Invalid or expired OTP",
    hi: "अमान्य या समाप्त OTP",
    ta: "தவறான அல்லது காலாவதியான OTP"
  },
  "apply.serviceError": {
    en: "Unable to reach verification service. Check backend connection.",
    hi: "सत्यापन सेवा से संपर्क नहीं हो सका। बैकएंड कनेक्शन की जाँच करें।",
    ta: "சரிபார்ப்பு சேவையைத் தொடர்பு கொள்ள முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்கவும்."
  },

  // Documents Page & Consent
  "docs.consentError": {
    en: "Tick the consent box first. Nothing is sent to the AI service until you do.",
    hi: "पहले सहमति बॉक्स पर सही का निशान लगाएं। ऐसा करने तक AI सेवा को कुछ भी नहीं भेजा जाता है।",
    ta: "முதலில் ஒப்புதல் பெட்டியைக் குறிக்கவும். நீங்கள் தேர்வு செய்யும் வரை AI சேவைக்கு எதுவும் அனுப்பப்படாது."
  },
  "docs.consentText": {
    en: "I agree that this photo is sent to Google Gemini (an AI service) to read its text. The photo is not stored on our server, and I can remove my saved details any time.",
    hi: "मैं सहमत हूँ कि यह तस्वीर पाठ पढ़ने के लिए Google Gemini (एक AI सेवा) को भेजी जाए। तस्वीर हमारे सर्वर पर संग्रहीत नहीं होती है, और मैं किसी भी समय अपना विवरण हटा सकता हूँ।",
    ta: "இந்தப் படத்தை அதன் உரையைப் படிக்க Google Gemini (AI சேவை)க்கு அனுப்ப ஒப்புக்கொள்கிறேன். படம் சேவையகத்தில் சேமிக்கப்படாது, எனது விவரங்களை எந்த நேரத்திலும் நீக்கலாம்."
  },
  "docs.aadhaarFailed": {
    en: "Aadhaar number failed the checksum – please check each digit.",
    hi: "आधार संख्या चेकसम विफल रहा – कृपया प्रत्येक अंक की जाँच करें।",
    ta: "ஆதார் எண் சரிபார்ப்பு தோல்வியடைந்தது – ஒவ்வொரு இலக்கத்தையும் சரிபார்க்கவும்."
  },
  "docs.reviewValues": {
    en: "Review the values below. Empty or unclear fields are marked. Correct anything that is wrong before you save.",
    hi: "नीचे दिए गए मूल्यों की समीक्षा करें। खाली या अस्पष्ट फ़ील्ड चिह्नित हैं। सहेजने से पहले किसी भी त्रुटि को ठीक करें।",
    ta: "கீழே உள்ள மதிப்புகளைச் சரிபார்க்கவும். வெற்று அல்லது தெளிவற்ற புலங்கள் குறிக்கப்பட்டுள்ளன. சேமிக்கும் முன் பிழைகளைத் திருத்தவும்."
  },
  "docs.notRead": {
    en: "(not read – please fill)",
    hi: "(पढ़ा नहीं गया – कृपया भरें)",
    ta: "(படிக்க முடியவில்லை – தயவுசெய்து நிரப்பவும்)"
  },
  "docs.discard": {
    en: "Discard",
    hi: "खारिज करें",
    ta: "நிராகரி"
  },

  // Guest Limit
  "guest.needsAccount": {
    en: "{feature} needs an account",
    hi: "{feature} के लिए खाते की आवश्यकता है",
    ta: "{feature} பயன்பாட்டிற்கு கணக்கு தேவை"
  },
  "guest.body": {
    en: "You are using SchemeLocal as a guest. Guests can browse schemes, check eligibility and chat. Saved records, uploads and {feature} are only available after signing in with your mobile number.",
    hi: "आप SchemeLocal का उपयोग एक अतिथि के रूप में कर रहे हैं। अतिथि योजनाओं को देख सकते हैं, पात्रता जांच सकते हैं और चैट कर सकते हैं। सहेजे गए रिकॉर्ड, अपलोड और {feature} केवल मोबाइल नंबर से साइन इन करने के बाद ही उपलब्ध हैं।",
    ta: "நீங்கள் SchemeLocal-ஐ விருந்தினராகப் பயன்படுத்துகிறீர்கள். விருந்தினர்கள் திட்டங்களைப் பார்க்கலாம், தகுதியைச் சரிபார்க்கலாம், உரையாடலாம். சேமிக்கப்பட்ட பதிவுகள் மற்றும் {feature} உங்கள் கைபேசி எண் மூலம் உள்நுழைந்த பின்னரே கிடைக்கும்."
  },
  "guest.sessionEnd": {
    en: "Your guest session ends when you close this tab.",
    hi: "इस टैब को बंद करने पर आपका अतिथि सत्र समाप्त हो जाएगा।",
    ta: "இந்த தாவலை மூடும்போது உங்கள் விருந்தினர் அமர்வு முடிவடையும்."
  },

  // Status & Errors
  "status.tryAgain": {
    en: "Try again",
    hi: "पुनः प्रयास करें",
    ta: "மீண்டும் முயற்சி செய்"
  },
  "status.noSchemesFound": {
    en: "No schemes found",
    hi: "कोई योजना नहीं मिली",
    ta: "திட்டங்கள் எதுவும் கிடைக்கவில்லை"
  },
  "status.clearFilters": {
    en: "Clear filters",
    hi: "फ़िल्टर हटाएं",
    ta: "வடிகட்டிகளை அழி"
  },
  "status.pendingVerification": {
    en: "Details pending official verification. Check the official source before applying.",
    hi: "विवरण आधिकारिक सत्यापन के अधीन हैं। आवेदन करने से पहले आधिकारिक स्रोत की जाँच करें।",
    ta: "விவரங்கள் அதிகாரப்பூர்வ சரிபார்ப்பிற்கு உட்பட்டவை. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ ஆதாரத்தில் சரிபார்க்கவும்."
  },

  // App strings from old i18n.ts
  "sahayak": {
    en: "🎙️ Sahayak",
    hi: "🎙️ सहायक",
    ta: "🎙️ சகாயக்"
  },
  "talk": {
    en: "Talk",
    hi: "बात करें",
    ta: "பேசுங்கள்"
  },
  "find": {
    en: "Find",
    hi: "खोजें",
    ta: "தேடு"
  },
  "check": {
    en: "Check",
    hi: "जाँचें",
    ta: "சரிபார்"
  },
  "docs": {
    en: "Documents",
    hi: "दस्तावेज़",
    ta: "ஆவணங்கள்"
  },
  "apply": {
    en: "Apply",
    hi: "आवेदन",
    ta: "விண்ணப்பம்"
  },
  "track": {
    en: "Track",
    hi: "ट्रैक",
    ta: "கண்காணி"
  },
  "tagline": {
    en: "Your Voice. Your Benefits. Your Future.",
    hi: "आपकी आवाज़। आपके लाभ। आपका भविष्य।",
    ta: "உங்கள் குரல். உங்கள் நலன்கள். உங்கள் எதிர்காலம்."
  },
  "askPlaceholder": {
    en: "Ask about any scheme, in your language…",
    hi: "अपनी भाषा में किसी भी योजना के बारे में पूछें…",
    ta: "எந்தத் திட்டத்தைப் பற்றியும் உங்கள் மொழியில் கேளுங்கள்…"
  },
  "send": {
    en: "Send",
    hi: "भेजें",
    ta: "அனுப்பு"
  },
  "mic": {
    en: "Speak",
    hi: "बोलें",
    ta: "பேசு"
  },
  "listening": {
    en: "Listening…",
    hi: "सुन रहे हैं…",
    ta: "கேட்கிறோம்…"
  },
  "searchPlaceholder": {
    en: "Search schemes by name, benefit or department…",
    hi: "नाम, लाभ या विभाग से योजना खोजें…",
    ta: "பெயர், பலன் அல்லது துறை மூலம் தேடுங்கள்…"
  },
  "allCategories": {
    en: "All categories",
    hi: "सभी श्रेणियाँ",
    ta: "அனைத்து வகைகள்"
  },
  "allStates": {
    en: "Central + all states",
    hi: "केंद्र + सभी राज्य",
    ta: "மத்திய + அனைத்து மாநிலங்கள்"
  },
  "results": {
    en: "schemes",
    hi: "योजनाएँ",
    ta: "திட்டங்கள்"
  },
  "bookmark": {
    en: "Save",
    hi: "सहेजें",
    ta: "சேமி"
  },
  "saved": {
    en: "Saved",
    hi: "सहेजा",
    ta: "சேமித்தது"
  },
  "details": {
    en: "Details",
    hi: "विवरण",
    ta: "விவரங்கள்"
  },
  "eligibility": {
    en: "Eligibility",
    hi: "पात्रता",
    ta: "தகுதி"
  },
  "benefits": {
    en: "Benefits",
    hi: "लाभ",
    ta: "பலன்கள்"
  },
  "howToApply": {
    en: "How to apply",
    hi: "आवेदन कैसे करें",
    ta: "எப்படி விண்ணப்பிப்பது"
  },
  "docsNeeded": {
    en: "Documents needed",
    hi: "ज़रूरी दस्तावेज़",
    ta: "தேவையான ஆவணங்கள்"
  },
  "official": {
    en: "Official source",
    hi: "आधिकारिक स्रोत",
    ta: "அதிகாரப்பூர்வ மூலம்"
  },
  "verified": {
    en: "✓ Verified",
    hi: "✓ सत्यापित",
    ta: "✓ சரிபார்க்கப்பட்டது"
  },
  "needs_review": {
    en: "Needs review",
    hi: "समीक्षा बाकी",
    ta: "மதிப்பாய்வு தேவை"
  },
  "unverified": {
    en: "Unverified – check the official site",
    hi: "असत्यापित – आधिकारिक साइट पर जाँचें",
    ta: "சரிபார்க்கப்படவில்லை – அதிகாரப்பூர்வ தளத்தில் பார்க்கவும்"
  },
  "expired": {
    en: "Expired – re-check the official site",
    hi: "समाप्त – आधिकारिक साइट पर दोबारा जाँचें",
    ta: "காலாவதியானது – மீண்டும் சரிபார்க்கவும்"
  },
  "imported": {
    en: "Imported – verify on the official site",
    hi: "आयातित – आधिकारिक साइट पर जाँचें",
    ta: "இறக்குமதி – அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்"
  },
  "lastVerified": {
    en: "Last verified",
    hi: "अंतिम सत्यापन",
    ta: "கடைசி சரிபார்ப்பு"
  },
  "ELIGIBLE": {
    en: "Eligible",
    hi: "पात्र",
    ta: "தகுதி உண்டு"
  },
  "POSSIBLE_MATCH": {
    en: "Possible match",
    hi: "संभावित",
    ta: "பொருந்தலாம்"
  },
  "NEEDS_VERIFICATION": {
    en: "Needs more info",
    hi: "और जानकारी चाहिए",
    ta: "மேலும் தகவல் தேவை"
  },
  "NOT_ELIGIBLE": {
    en: "Not eligible",
    hi: "पात्र नहीं",
    ta: "தகுதி இல்லை"
  },
  "POSSIBLE_HINT": {
    en: "You pass the checks we can run. Read the written eligibility below to confirm.",
    hi: "आप हमारी जाँचें पास करते हैं। पुष्टि के लिए नीचे लिखी पात्रता पढ़ें।",
    ta: "நாங்கள் சரிபார்க்கக்கூடியவற்றில் நீங்கள் தேர்ச்சி பெறுகிறீர்கள். உறுதிசெய்ய கீழே உள்ள தகுதியைப் படியுங்கள்."
  },
  "yourDetails": {
    en: "Your details",
    hi: "आपका विवरण",
    ta: "உங்கள் விவரங்கள்"
  },
  "checkNow": {
    en: "Find my schemes",
    hi: "मेरी योजनाएँ खोजें",
    ta: "என் திட்டங்களைக் கண்டுபிடி"
  },
  "age": {
    en: "Age",
    hi: "आयु",
    ta: "வயது"
  },
  "gender": {
    en: "Gender",
    hi: "लिंग",
    ta: "பாலினம்"
  },
  "occupation": {
    en: "Occupation",
    hi: "व्यवसाय",
    ta: "தொழில்"
  },
  "income": {
    en: "Annual family income (₹)",
    hi: "वार्षिक पारिवारिक आय (₹)",
    ta: "ஆண்டு குடும்ப வருமானம் (₹)"
  },
  "state": {
    en: "State",
    hi: "राज्य",
    ta: "மாநிலம்"
  },
  "category": {
    en: "Category",
    hi: "श्रेणी",
    ta: "பிரிவு"
  },
  "land": {
    en: "Farm land (hectares)",
    hi: "खेती की ज़मीन (हेक्टेयर)",
    ta: "விவசாய நிலம் (ஹெக்டேர்)"
  },
  "fullName": {
    en: "Full name",
    hi: "पूरा नाम",
    ta: "முழுப் பெயர்"
  },
  "dob": {
    en: "Date of birth",
    hi: "जन्म तिथि",
    ta: "பிறந்த தேதி"
  },
  "phone": {
    en: "Mobile",
    hi: "मोबाइल",
    ta: "கைபேசி"
  },
  "address": {
    en: "Address",
    hi: "पता",
    ta: "முகவரி"
  },
  "district": {
    en: "District",
    hi: "ज़िला",
    ta: "மாவட்டம்"
  },
  "pincode": {
    en: "Pincode",
    hi: "पिनकोड",
    ta: "அஞ்சல் குறியீடு"
  },
  "aadhaar": {
    en: "Aadhaar number",
    hi: "आधार नंबर",
    ta: "ஆதார் எண்"
  },
  "bank": {
    en: "Bank account",
    hi: "बैंक खाता",
    ta: "வங்கிக் கணக்கு"
  },
  "ifsc": {
    en: "IFSC",
    hi: "IFSC",
    ta: "IFSC"
  },
  "male": {
    en: "Male",
    hi: "पुरुष",
    ta: "ஆண்"
  },
  "female": {
    en: "Female",
    hi: "महिला",
    ta: "பெண்"
  },
  "other": {
    en: "Other",
    hi: "अन्य",
    ta: "மற்றவை"
  },
  "scanDoc": {
    en: "Scan a document",
    hi: "दस्तावेज़ स्कैन करें",
    ta: "ஆவணத்தை ஸ்கேன் செய்"
  },
  "scanHint": {
    en: "Photo of Aadhaar, PAN, income certificate, passbook… We read it and fill your details.",
    hi: "आधार, पैन, आय प्रमाणपत्र, पासबुक की फ़ोटो… हम पढ़कर आपका विवरण भर देंगे।",
    ta: "ஆதார், பான், வருமானச் சான்று, பாஸ்புக் படம்… நாங்கள் படித்து உங்கள் விவரங்களை நிரப்புவோம்."
  },
  "reading": {
    en: "Reading…",
    hi: "पढ़ रहे हैं…",
    ta: "படிக்கிறோம்…"
  },
  "vaultNote": {
    en: "Your details and document photos are encrypted and stay on this device only.",
    hi: "आपका विवरण और दस्तावेज़ की फ़ोटो एन्क्रिप्टेड हैं और सिर्फ़ इसी डिवाइस पर रहती हैं।",
    ta: "உங்கள் விவரங்களும் ஆவணப் படங்களும் குறியாக்கம் செய்யப்பட்டு இந்தச் சாதனத்திலேயே இருக்கும்."
  },
  "applyUseDetails": {
    en: "Fill from my details",
    hi: "मेरे विवरण से भरें",
    ta: "என் விவரங்களிலிருந்து நிரப்பு"
  },
  "officialForm": {
    en: "Download official form (filled)",
    hi: "आधिकारिक फ़ॉर्म (भरा हुआ) डाउनलोड करें",
    ta: "அதிகாரப்பூர்வ படிவம் (நிரப்பியது) பதிவிறக்கு"
  },
  "summaryPdf": {
    en: "Download my application summary",
    hi: "मेरे आवेदन का सारांश डाउनलोड करें",
    ta: "என் விண்ணப்பச் சுருக்கத்தைப் பதிவிறக்கு"
  },
  "scanOwn": {
    en: "Scan another form",
    hi: "दूसरा फ़ॉर्म स्कैन करें",
    ta: "வேறு படிவத்தை ஸ்கேன் செய்"
  },
  "overlayPdf": {
    en: "Download filled scanned form",
    hi: "भरा हुआ स्कैन फ़ॉर्म डाउनलोड करें",
    ta: "நிரப்பிய ஸ்கேன் படிவத்தைப் பதிவிறக்கு"
  },
  "trackIt": {
    en: "Track this application",
    hi: "इस आवेदन को ट्रैक करें",
    ta: "இந்த விண்ணப்பத்தைக் கண்காணி"
  },
  "status": {
    en: "Status",
    hi: "स्थिति",
    ta: "நிலை"
  },
  "noApps": {
    en: "No applications yet.",
    hi: "अभी कोई आवेदन नहीं।",
    ta: "இன்னும் விண்ணப்பங்கள் இல்லை."
  },
  "notifications": {
    en: "Notifications",
    hi: "सूचनाएँ",
    ta: "அறிவிப்புகள்"
  },
  "markRead": {
    en: "Mark all read",
    hi: "सब पढ़ा हुआ करें",
    ta: "அனைத்தும் படித்தது"
  },
  "followUp": {
    en: "Was this helpful?",
    hi: "क्या यह उपयोगी था?",
    ta: "இது உதவியதா?"
  },
  "confidence": {
    en: "Confidence",
    hi: "भरोसा",
    ta: "நம்பகத்தன்மை"
  },
  "checklist": {
    en: "Documents checklist",
    hi: "दस्तावेज़ सूची",
    ta: "ஆவணப் பட்டியல்"
  },
  "common": {
    en: "Carry for all",
    hi: "सभी के लिए ले जाएँ",
    ta: "அனைத்திற்கும் கொண்டு செல்லவும்"
  },
  "noFormFor": {
    en: "No blank form is bundled for this scheme – use the summary PDF.",
    hi: "इस योजना का खाली फ़ॉर्म उपलब्ध नहीं – सारांश PDF उपयोग करें।",
    ta: "இந்தத் திட்டத்திற்கு வெற்றுப் படிவம் இல்லை – சுருக்க PDF ஐப் பயன்படுத்தவும்."
  },
  "nonLatinNote": {
    en: "Some values aren't in English letters, so they were left out of the official form. Use the summary PDF for those.",
    hi: "कुछ मान अंग्रेज़ी अक्षरों में नहीं हैं, इसलिए आधिकारिक फ़ॉर्म में नहीं भरे गए। उनके लिए सारांश PDF उपयोग करें।",
    ta: "சில மதிப்புகள் ஆங்கில எழுத்தில் இல்லாததால் அதிகாரப்பூர்வ படிவத்தில் சேர்க்கப்படவில்லை. அவற்றுக்கு சுருக்க PDF ஐப் பயன்படுத்தவும்."
  },
  "readAloud": {
    en: "Read aloud",
    hi: "सुनें",
    ta: "வாசி"
  },
  "stop": {
    en: "Stop",
    hi: "रोकें",
    ta: "நிறுத்து"
  },
  "draft": {
    en: "Draft",
    hi: "ड्राफ़्ट",
    ta: "வரைவு"
  },
  "submitted": {
    en: "Submitted",
    hi: "जमा किया",
    ta: "சமர்ப்பித்தது"
  },
  "under_review": {
    en: "Under review",
    hi: "समीक्षा में",
    ta: "பரிசீலனையில்"
  },
  "need_documents": {
    en: "Documents needed",
    hi: "दस्तावेज़ चाहिए",
    ta: "ஆவணங்கள் தேவை"
  },
  "approved": {
    en: "Approved",
    hi: "स्वीकृत",
    ta: "அங்கீகரிக்கப்பட்டது"
  },
  "rejected": {
    en: "Rejected",
    hi: "अस्वीकृत",
    ta: "நிராகரிக்கப்பட்டது"
  },
  "refNo": {
    en: "Reference number",
    hi: "संदर्भ संख्या",
    ta: "குறிப்பு எண்"
  },
  "welcome": {
    en: "Ask by voice or text. We'll find schemes you may qualify for, with official sources.",
    hi: "बोलकर या लिखकर पूछें। हम आपके लिए योजनाएँ आधिकारिक स्रोतों के साथ खोजेंगे।",
    ta: "குரல் அல்லது எழுத்தில் கேளுங்கள். அதிகாரப்பூர்வ ஆதாரங்களுடன் திட்டங்களைக் கண்டுபிடிப்போம்."
  },
  "errBusy": {
    en: "Please try again in a moment.",
    hi: "कृपया थोड़ी देर बाद कोशिश करें।",
    ta: "சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்."
  },
  "clear": {
    en: "Clear my data",
    hi: "मेरा डेटा मिटाएँ",
    ta: "என் தரவை அழி"
  }
};

// Insert translations into each locale object
en.ui = en.ui || {};
hi.ui = hi.ui || {};
ta.ui = ta.ui || {};

for (const [key, val] of Object.entries(translations)) {
  en.ui[key] = val.en;
  hi.ui[key] = val.hi;
  ta.ui[key] = val.ta;

  // Also support top-level access for flat keys if not conflicting with existing namespace object
  if (typeof en[key] !== "object") {
    en[key] = val.en;
  }
  if (typeof hi[key] !== "object") {
    hi[key] = val.hi;
  }
  if (typeof ta[key] !== "object") {
    ta[key] = val.ta;
  }
}

// Make sure category and docType have matching keys in all three
const sharedNamespaces = ["category", "benefit", "docType", "status"];
for (const ns of sharedNamespaces) {
  if (en[ns]) {
    hi[ns] = hi[ns] || {};
    ta[ns] = ta[ns] || {};
    for (const k of Object.keys(en[ns])) {
      if (!hi[ns][k]) hi[ns][k] = en[ns][k];
      if (!ta[ns][k]) ta[ns][k] = en[ns][k];
    }
  }
}

fs.writeFileSync(enPath, JSON.stringify(en, null, 2), "utf8");
fs.writeFileSync(hiPath, JSON.stringify(hi, null, 2), "utf8");
fs.writeFileSync(taPath, JSON.stringify(ta, null, 2), "utf8");

console.log("Locales successfully updated with identical keys!");
