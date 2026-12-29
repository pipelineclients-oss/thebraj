import { BUNDLED_IMAGES } from '../assets/images';

export interface LocalizedString {
  hi: string;
  en: string;
}

export interface AartiTiming {
  name: LocalizedString;
  time: string;
  description: LocalizedString;
}

export interface FacilitatedService {
  id: string;
  name: LocalizedString;
  type: 'darshan' | 'vip' | 'pooja' | 'itra' | 'phool_bangla' | 'bhog_prasad' | 'aarti';
  serviceFee: number; // Facilitation fee in INR
  approxTempleOffering: number; // Official Temple Trust fee/Dakshina in INR
  duration: LocalizedString;
  description: LocalizedString;
  inclusions: {
    hi: string[];
    en: string[];
  };
  dressCode: LocalizedString;
  idRequirements: LocalizedString;
  cancellationPolicy: LocalizedString;
}

export interface Temple {
  id: string;
  slug: string;
  category: 'shiva' | 'krishna';
  stateCode: 'MP' | 'UP' | 'RJ';
  name: LocalizedString;
  shortName: LocalizedString;
  deity: LocalizedString;
  city: LocalizedString;
  state: LocalizedString;
  tagline: LocalizedString;
  heroImage: string;
  significance: LocalizedString;
  history: LocalizedString;
  architecture: LocalizedString;
  officialTrustName: LocalizedString;
  officialTrustUrl: string;
  aartiSchedule: AartiTiming[];
  services: FacilitatedService[];
  travelGuide: {
    nearestAirport: {
      name: LocalizedString;
      distance: string;
    };
    nearestRailway: {
      name: LocalizedString;
      distance: string;
    };
    roadConnectivity: LocalizedString;
    bestTimeToVisit: LocalizedString;
  };
  dressCodeRules: {
    hi: string[];
    en: string[];
  };
  templeRules: {
    hi: string[];
    en: string[];
  };
  stats: {
    annualPilgrims: LocalizedString;
    ancientOrigin: LocalizedString;
    avgDarshanTime: LocalizedString;
  };
}

export const BOOKING_PHONE_DISPLAY = "+91 9792906832";
export const BOOKING_PHONE_RAW = "919792906832";

export const TEMPLES_DATA: Temple[] = [
  // 1. MAHAKALESHWAR, UJJAIN (MP)
  {
    id: "mahakaleshwar",
    slug: "mahakaleshwar-ujjain",
    category: "shiva",
    stateCode: "MP",
    name: {
      hi: "श्री महाकालेश्वर ज्योतिर्लिंग, उज्जैन (म.प्र.)",
      en: "Shri Mahakaleshwar Jyotirlinga, Ujjain (MP)"
    },
    shortName: {
      hi: "महाकालेश्वर, उज्जैन",
      en: "Mahakaleshwar, Ujjain"
    },
    deity: {
      hi: "भगवान महाकाल (दक्षिणमुखी स्वयंभू ज्योतिर्लिंग)",
      en: "Lord Mahakal (Dakshinabhimukhi Self-manifested Jyotirlinga)"
    },
    city: {
      hi: "उज्जैन",
      en: "Ujjain"
    },
    state: {
      hi: "मध्य प्रदेश",
      en: "Madhya Pradesh"
    },
    tagline: {
      hi: "काल के भी महाकाल — मोक्ष एवं भस्म आरती का पावन धाम",
      en: "Master of Time & Death — Sacred Abode of Bhasma Aarti"
    },
    heroImage: BUNDLED_IMAGES.temples.mahakaleshwar,
    significance: {
      hi: "द्वादश ज्योतिर्लिंगों में महाकालेश्वर एकमात्र दक्षिणमुखी ज्योतिर्लिंग हैं, जो तंत्र साधना और काल-मुक्ति के लिए सर्वाधिक पूजनीय हैं। यहां प्रतिदिन ब्रह्ममुहूर्त में भस्म आरती की अलौकिक परंपरा है।",
      en: "Among the 12 sacred Jyotirlingas, Mahakaleshwar is uniquely south-facing (Dakshinabhimukhi). Highly revered for moksha, spiritual peace, and the legendary pre-dawn Bhasma Aarti."
    },
    history: {
      hi: "स्कंद पुराण के अवंती खंड में उज्जयिनी का विस्तृत वर्णन है। विक्रमादित्य काल से लेकर मराठा काल (राणोजी शिंदे) तक मंदिर का भव्य जीर्णोद्धार हुआ। आधुनिक समय में भव्य 'श्री महाकाल लोक' गलियारा विश्वप्रसिद्ध है।",
      en: "Mentioned extensively in the Skanda Purana. Reconstructed during the Maratha era by Ranoji Shinde. Recently enhanced with the world-renowned 900-meter 'Shri Mahakal Lok' cultural corridor."
    },
    architecture: {
      hi: "भूमिज, चालुक्य एवं मराठा स्थापत्य का अद्भुत संगम। तीन तलों पर ओंकारेश्वर, महाकालेश्वर और नागचंद्रेश्वर (केवल नागपंचमी पर खुलता है) विराजमान हैं।",
      en: "An exquisite blend of Bhumija, Chalukya, and Maratha architectural styles spread across three sanctum levels housing Omkareshwar, Mahakaleshwar, and Nagchandreshwar."
    },
    officialTrustName: {
      hi: "श्री महाकालेश्वर मंदिर प्रबंध समिति (सरकारी ट्रस्ट)",
      en: "Shri Mahakaleshwar Temple Management Committee"
    },
    officialTrustUrl: "https://shrimahakaleshwar.com",
    aartiSchedule: [
      {
        name: { hi: "भस्म आरती (विशेष अनुमति आवश्यक)", en: "Bhasma Aarti (Special Pass Required)" },
        time: "04:00 AM - 06:00 AM",
        description: { hi: "ताजा भस्म से देवाधिदेव का दिव्य अभिषेक एवं शृंगार", en: "Sacred ritual bathing and ornamentation with sanctified ash" }
      },
      {
        name: { hi: "नैवेद्य आरती (दध्योदक आरती)", en: "Naivedya Aarti (Dahyodak Aarti)" },
        time: "10:30 AM - 11:30 AM",
        description: { hi: "भोग अर्पण एवं प्रातःकालीन मुख्य आरती", en: "Morning offering of holy naivedyam and ceremonial lamps" }
      },
      {
        name: { hi: "संध्या आरती", en: "Sandhya Aarti (Evening Aarti)" },
        time: "05:00 PM - 05:45 PM",
        description: { hi: "शाम की दीप व धूप आरती", en: "Dusk incense and multiple-flame lamp adoration" }
      },
      {
        name: { hi: "शयन आरती", en: "Shayan Aarti (Night Rest Aarti)" },
        time: "10:30 PM - 11:00 PM",
        description: { hi: "रात्रि विश्राम से पूर्व अंतिम मंगला आरती", en: "Final closing prayers and lullaby recitation before sanctum closure" }
      }
    ],
    services: [
      {
        id: "mhk-normal-darshan",
        name: { hi: "सामान्य दर्शन सहायता", en: "Normal Darshan Assistance" },
        type: "darshan",
        serviceFee: 350,
        approxTempleOffering: 0,
        duration: { hi: "१.५ से २.५ घंटे", en: "1.5 to 2.5 Hours" },
        description: {
          hi: "महाकाल लोक प्रवेश द्वार से सामान्य कतार में व्यक्तिगत सेवक द्वारा सुगम मार्गदर्शन, जूता स्टैंड व्यवस्था और दर्शन उपरांत सुरक्षित निकास।",
          en: "Dedicated local sevak assistance for general queue navigation from Mahakal Lok entrance, footwear safe deposit, and orderly sanctum exit."
        },
        inclusions: {
          hi: [
            "प्रवेश द्वार (गेट नंबर ४ या मानसरोवर) पर सेवक द्वारा स्वागत",
            "निःशुल्क लॉकर व जूता स्टैंड पर सामान सुरक्षित रखने में सहायता",
            "कतार में वरिष्ठजनों व महिलाओं को निरंतर सहायता",
            "दर्शन उपरांत महाकाल भस्म व चरणामृत प्राप्ति मार्गदर्शन"
          ],
          en: [
            "Meet and greet at designated entry gate (Gate 4 / Manasarovar)",
            "Luggage, phone locker and footwear safe custody support",
            "Queue guidance especially for elderly and families",
            "Guidance to obtain sanctified Bhasma and Charnamrit post-darshan"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय परिधान (कुर्ता-पायजामा, धोती या साड़ी/सलवार-सूट)।",
          en: "Decent Indian attire (Kurta-pajama, dhoti, or saree/salwar suit)."
        },
        idRequirements: {
          hi: "मूल आधार कार्ड / मतदाता पहचान पत्र।",
          en: "Original government photo ID (Aadhaar / Voter ID / Passport)."
        },
        cancellationPolicy: {
          hi: "दर्शन समय से १२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation up to 12 hours prior to scheduled slot."
        }
      },
      {
        id: "mhk-vip-darshan",
        name: { hi: "वीआईपी / शीघ्र दर्शन सहायता (प्रोटोकॉल कतार)", en: "VIP / Fast-Track Protocol Darshan Assistance" },
        type: "vip",
        serviceFee: 650,
        approxTempleOffering: 250,
        duration: { hi: "४५ से ७५ मिनट", en: "45 to 75 Minutes" },
        description: {
          hi: "मंदिर ट्रस्ट के आधिकारिक ₹२५० शीघ्र दर्शन प्रोटोकॉल रसीद काउंटर से टोकन प्राप्ति में सहायता, प्राथमिकता द्वार से प्रवेश और नंदी हॉल तक समर्पित सेवक।",
          en: "Assistance purchasing official ₹250 trust protocol fast-track token, prioritized entry through VIP corridor, and personal escort up to Nandi Hall."
        },
        inclusions: {
          hi: [
            "आधिकारिक शीघ्र दर्शन रसीद काउंटर पर त्वरित सुविधा",
            "समर्पित व्यक्तिगत सेवक द्वारा प्राथमिकता कतार में एस्कॉर्ट",
            "सामान व जूते सुरक्षित रखने का निजी प्रबंध",
            "दर्शन पश्चात सरकारी प्रमाणित महाकाल लड्डू प्रसादम प्राप्ति"
          ],
          en: [
            "Assistance at official protocol fast-track token counter",
            "Personal dedicated sevak escort through VIP barricades",
            "Priority luggage locker and footwear safe-keeping",
            "Facilitation for authentic trust certified Laddu Prasad boxes"
          ]
        },
        dressCode: {
          hi: "पुरुष: धोती-कुर्ता या कुर्ता-पायजामा; महिलाएं: साड़ी या सलवार-सूट।",
          en: "Men: Dhoti-kurta or Kurta-pajama; Women: Saree or Salwar suit."
        },
        idRequirements: {
          hi: "सभी श्रद्धालुओं का मूल सरकारी फोटो पहचान पत्र अनिवार्य।",
          en: "Original government photo ID mandatory for all devotees."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर १००% सेवा शुल्क वापसी।",
          en: "100% service fee refund with 24 hours advance notice."
        }
      },
      {
        id: "mhk-bhasma-guidance",
        name: { hi: "भस्म आरती अनुरोध व ब्रह्ममुहूर्त ३ AM सहायता", en: "Bhasma Aarti Request & Pre-Dawn 3 AM Escort" },
        type: "aarti",
        serviceFee: 1200,
        approxTempleOffering: 200,
        duration: { hi: "३ घंटे (प्रातः ३:०० से ६:००)", en: "3 Hours (Pre-dawn 3:00 to 6:00 AM)" },
        description: {
          hi: "विश्वप्रसिद्ध भस्म आरती के आधिकारिक ट्रस्ट स्लॉट हेतु ऑनलाइन/ऑफलाइन आवेदन मार्गदर्शन, रात्रि ३:०० बजे होटल से मंदिर तक सेवक समन्वय और सोला धोती नियम पालन में सहायता।",
          en: "Guidance on official trust Bhasma Aarti slots, 3:00 AM reporting coordination at Gate 4, traditional unstitched Sola Dhoti inspection, and inner hall access support."
        },
        inclusions: {
          hi: [
            "ट्रस्ट की अधिकृत वेबसाइट पर स्लॉट पंजीकरण में विशेषज्ञ मार्गदर्शन",
            "रात्रि ३:०० बजे निर्धारित द्वार पर समर्पित सेवक की उपस्थिति",
            "सूतक एवं शुद्ध सोला धोती परिधान में आवश्यक सहायता",
            "आरती उपरांत पवित्र भस्म एवं चरणामृत वितरण व्यवस्था"
          ],
          en: [
            "Step-by-step guidance for official trust quota allocation",
            "Dedicated Sevak stationed at Gate 4 at 3:00 AM pre-dawn",
            "Traditional unstitched cotton Sola Dhoti fitting support",
            "Post-aarti consecrated Bhasma and Charnamrit collection"
          ]
        },
        dressCode: {
          hi: "पुरुष: बिना सिली हुई सूती सोला धोती (गर्भगृह/नंदी हॉल); महिलाएं: सूती साड़ी।",
          en: "Men: Pure unstitched cotton Sola Dhoti; Women: Traditional cotton Saree."
        },
        idRequirements: {
          hi: "अनुमति पत्र (ट्रस्ट टोकन) के साथ मूल आधार कार्ड।",
          en: "Approved trust slip printout + original Aadhaar card mandatory."
        },
        cancellationPolicy: {
          hi: "४८ घंटे पूर्व रद्दीकरण पर पूर्ण सेवा शुल्क वापसी।",
          en: "Full service fee refund up to 48 hours prior to scheduled date."
        }
      },
      {
        id: "mhk-rudrabhishek",
        name: { hi: "पूजन बुकिंग: वैदिक रुद्राभिषेक एवं अभिषेक", en: "Pooja Booking: Vedic Rudrabhishek & Abhishek" },
        type: "pooja",
        serviceFee: 2100,
        approxTempleOffering: 1500,
        duration: { hi: "२ घंटे", en: "2 Hours" },
        description: {
          hi: "उज्जैन के सिद्ध वैदिक विद्वानों द्वारा यजमान के नाम एवं गोत्र से विधिवत रुद्राभिषेक, पंचामृत स्नान, भस्म अर्पण एवं महामृत्युंजय संपुट संकल्प।",
          en: "Complete Vedic Rudrabhishek chanted by learned Sanskrit Acharyas with devotee gotra sankalp, sacred panchamrit, bilva patra, and sacred ash adoration."
        },
        inclusions: {
          hi: [
            "विद्वान ब्राह्मण आचार्य द्वारा नाम-गोत्र से संकल्प व मंत्रोच्चार",
            "संपूर्ण शुद्ध वैदिक पूजन सामग्री (पंचामृत, भस्म, बिल्वपत्र, धतूरा, इत्र)",
            "पूजन पश्चात सिद्ध रक्षा सूत्र एवं महाकाल रुद्राक्ष",
            "यजमान के लिए महाकाल प्रसाद पेटी"
          ],
          en: [
            "Vedic Sanskrit scholar recitation with personal family gotra",
            "All organic sacred puja samagri (Panchamrit, Bilva, Bhasma, Dhatura)",
            "Blessed Raksha Sutra and sanctified Rudraksha bead",
            "Curated Mahakal dry-fruit and laddu prasad box"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय परिधान (धोती-कुर्ता या शुद्ध पीताम्बर)।",
          en: "Traditional Indian attire (Dhoti-kurta or sacred yellow/white dress)."
        },
        idRequirements: {
          hi: "यजमान का आधार कार्ड / पहचान पत्र।",
          en: "Primary devotee photo ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर पूर्ण सेवा शुल्क वापसी।",
          en: "Full service fee refund with 24 hours advance notice."
        }
      },
      {
        id: "mhk-itra-seva",
        name: { hi: "इत्र सेवा बुकिंग (उज्जैन महाकाल दिव्य इत्र अर्पण)", en: "Itra (Attar) Seva Booking (Pure Sacred Fragrance)" },
        type: "itra",
        serviceFee: 750,
        approxTempleOffering: 350,
        duration: { hi: "४५ मिनट", en: "45 Minutes" },
        description: {
          hi: "उज्जैन के पारंपरिक प्राकृतिक चंदन, गुलाब एवं खस इत्र का ज्योतिर्लिंग के श्रीचरणों में अर्पण एवं विशेष सुगंध सेवा संकल्प।",
          en: "Offering of pure organic sandalwood, rose, and khus attar at the lotus feet of the Jyotirlinga with personal fragrance seva sankalp."
        },
        inclusions: {
          hi: [
            "प्रमाणित प्राकृतिक कन्नौज/उज्जैन इत्र शीशी अर्पण",
            "पुजारी द्वारा यजमान के नाम से सुगंध संकल्प",
            "महाकाल का प्रसादी इत्र शीशी यजमान को भेंट",
            "चंदन व भस्म प्रसादम"
          ],
          en: [
            "Procurement of certified pure organic devotional attar",
            "Personalized fragrance sankalp chanted by temple priest",
            "Blessed sanctified attar phial gifted back to devotee family",
            "Consecrated sandalwood paste and Bhasma souvenir"
          ]
        },
        dressCode: {
          hi: "सात्विक पारंपरिक वस्त्र।",
          en: "Modest traditional dress."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee government ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation up to 12 hours prior."
        }
      },
      {
        id: "mhk-bhog-prasad",
        name: { hi: "आरती, भोग, प्रसाद सेवा (महाकाल नैवेद्य महाप्रसाद)", en: "Aarti, Bhog, Prasad Seva (Mahakal Grand Naivedya)" },
        type: "bhog_prasad",
        serviceFee: 950,
        approxTempleOffering: 650,
        duration: { hi: "१ घंटा", en: "1 Hour" },
        description: {
          hi: "मध्याह्न नैवेद्य आरती अथवा संध्या आरती के समय भगवान महाकाल को शुद्ध देशी घी का भोग अर्पण एवं सरकारी काउंटर से प्रमाणित लड्डू प्रसाद पेटी का समन्वय।",
          en: "Ceremonial midday or evening Naivedya bhog offering in pure desi ghee, accompanied by certified fresh trust Mahaprasad box collection."
        },
        inclusions: {
          hi: [
            "शुद्ध देशी घी से निर्मित विशेष भोग अर्पण समन्वय",
            "यजमान के नाम से भोग संकल्प",
            "१ किग्रा सरकारी प्रमाणित महाकाल लड्डू प्रसाद पेटी",
            "होम डिलीवरी अथवा होटल तक सुरक्षित पहुंचाने की सुविधा"
          ],
          en: [
            "Coordination of pure ghee sacred bhog offering during aarti",
            "Personal sankalp in devotee family's name",
            "1 KG official certified Mahakal Besan Laddu prasad box",
            "Delivery to your local Ujjain hotel or safe packaging for travel"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय परिधान।",
          en: "Traditional Indian clothing."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee photo ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व पूर्ण वापसी।",
          en: "Full refund up to 24 hours prior."
        }
      }
    ],
    travelGuide: {
      nearestAirport: {
        name: { hi: "देवी अहिल्याबाई होल्कर हवाई अड्डा, इंदौर", en: "Devi Ahilyabai Holkar Airport, Indore" },
        distance: "55 km (~1.2 घंटे / hrs)"
      },
      nearestRailway: {
        name: { hi: "उज्जैन जंक्शन रेलवे स्टेशन (UJN)", en: "Ujjain Junction Railway Station (UJN)" },
        distance: "1.8 km (~8 मिनट / mins)"
      },
      roadConnectivity: {
        hi: "इंदौर-उज्जैन 4-लेन सुपर कॉरिडोर से सीधे जुड़ा हुआ।",
        en: "Seamlessly connected via 4-lane Indore-Ujjain Super Corridor."
      },
      bestTimeToVisit: {
        hi: "अक्टूबर से मार्च (शीतकाल) एवं सावन मास।",
        en: "October to March (Pleasant winter) & Shravan month."
      }
    },
    dressCodeRules: {
      hi: [
        "गर्भगृह या नंदी हॉल में प्रवेश हेतु पुरुषों को धोती-कुर्ता या सोला धोती पहनना अनिवार्य है।",
        "महिलाओं के लिए पारंपरिक साड़ी या सलवार-सूट अनुशंसित है। जींस, टी-शर्ट, शॉर्ट्स वर्जित हैं।",
        "मंदिर परिसर में चमड़े की बेल्ट, पर्स और जूते-चप्पल ले जाना प्रतिबंधित है।"
      ],
      en: [
        "Traditional Dhoti-Kurta or unstitched Sola Dhoti mandatory for sanctum entry for men.",
        "Saree or decent Salwar-Kameez mandatory for women. Jeans, shorts, skirts are prohibited.",
        "Leather belts, wallets, bags, and shoes must be deposited at official cloakrooms."
      ]
    },
    templeRules: {
      hi: [
        "गर्भगृह के भीतर मोबाइल फोन और कैमरा ले जाना पूरी तरह प्रतिबंधित है।",
        "वरिष्ठ नागरिकों व दिव्यांगों के लिए गेट नंबर ४ पर निःशुल्क व्हीलचेयर उपलब्ध है।",
        "ट्रस्ट काउंटर से ही अधिकृत लड्डू प्रसादम रसीद प्राप्त करें।"
      ],
      en: [
        "Mobile phones and digital cameras are strictly prohibited inside the inner sanctum.",
        "Complimentary wheelchairs and battery carts available at Gate No. 4 for seniors.",
        "Procure official certified Laddu Prasad only from designated trust counters."
      ]
    },
    stats: {
      annualPilgrims: { hi: "२ करोड़+ वार्षिक भक्त", en: "20 Million+ Annual Pilgrims" },
      ancientOrigin: { hi: "अनादि काल (द्वापर/त्रेता)", en: "Time immemorial (Vedic Era)" },
      avgDarshanTime: { hi: "४५ से ९० मिनट", en: "45 to 90 Minutes (Facilitated)" }
    }
  },

  // 2. BANKE BIHARI TEMPLE, VRINDAVAN (UP)
  {
    id: "bankebihari",
    slug: "banke-bihari-vrindavan",
    category: "krishna",
    stateCode: "UP",
    name: {
      hi: "श्री बांके बिहारी मंदिर, वृंदावन (उ.प्र.)",
      en: "Shri Banke Bihari Temple, Vrindavan (UP)"
    },
    shortName: {
      hi: "बांके बिहारी, वृंदावन",
      en: "Banke Bihari, Vrindavan"
    },
    deity: {
      hi: "भगवान श्री कृष्ण (त्रिभंग मुद्रा में श्यामसुंदर)",
      en: "Lord Krishna (Shyamasundara in enchanting Tribhanga Posture)"
    },
    city: {
      hi: "वृंदावन (मथुरा)",
      en: "Vrindavan (Mathura)"
    },
    state: {
      hi: "उत्तर प्रदेश",
      en: "Uttar Pradesh"
    },
    tagline: {
      hi: "प्रेम भक्ति की चरम पराकाष्ठा — जहां न घंटी बजती है, न शंख",
      en: "The Pinnacle of Divine Love — Where Neither Bell Nor Conch Rings"
    },
    heroImage: BUNDLED_IMAGES.temples.bankebihari,
    significance: {
      hi: "स्वामी हरिदास जी की निधिवन संगीत साधना से प्रकट हुए बांके बिहारी जी प्रेम के प्रतीक हैं। यहां भगवान बालक रूप में विराजते हैं, इसलिए उन्हें चौंकाने से बचाने के लिए घंटी नहीं बजाई जाती और पर्दे को बार-बार डाला जाता है।",
      en: "Manifested through the mystic musical devotion of Swami Haridas at Nidhivan. Shri Banke Bihari is adored as a beloved child; no loud bells or conch are blown so as not to startle Him."
    },
    history: {
      hi: "सन् १८६४ में गोस्वामी समाज और भक्तों द्वारा वर्तमान राजस्थानी हवेली शैली के भव्य मंदिर का निर्माण कराया गया। वृंदावन के कुंज-गलियों के हृदय में स्थित यह धाम ब्रज का प्राण है।",
      en: "Constructed in 1864 in grand Rajasthani haveli architecture by the Goswami lineage. Situated in the sanctified maze of historic alleys, it is the beating heart of Braj culture."
    },
    architecture: {
      hi: "विशाल राजस्थानी हवेली स्थापत्य, मेहराबदार झरोखे, सुंदर नक्काशीदार संगमरमर के खंभे और भव्य चौक।",
      en: "Opulent Rajasthani Haveli style featuring high arched jharokhas, carved marble pillars, and an open festive courtyard."
    },
    officialTrustName: {
      hi: "श्री बांके बिहारी मंदिर प्रबंध एवं सेवायत समाज",
      en: "Shri Banke Bihari Temple Management & Sevayat Society"
    },
    officialTrustUrl: "https://shribankebihari.com",
    aartiSchedule: [
      {
        name: { hi: "शृंगार आरती", en: "Shringar Aarti" },
        time: "07:45 AM (ग्रीष्म) / 08:45 AM (शीत)",
        description: { hi: "ठाकुर जी का मनमोहक रूप शृंगार एवं दर्शन उद्घोष", en: "First morning darshan with divine floral and jewel ornamentation" }
      },
      {
        name: { hi: "राजभोग आरती", en: "Rajbhog Aarti" },
        time: "11:55 AM (ग्रीष्म) / 12:55 PM (शीत)",
        description: { hi: "दोपहर के छप्पन भोग उपरांत भव्य आरती", en: "Midday feast offering and adoration before afternoon rest" }
      },
      {
        name: { hi: "उत्थापन दर्शन", en: "Utthapan Evening Darshan" },
        time: "05:30 PM (ग्रीष्म) / 04:30 PM (शीत)",
        description: { hi: "संध्या दर्शन का प्रारंभ", en: "Evening awakening and floral darshan opening" }
      },
      {
        name: { hi: "शयन आरती", en: "Shayan Aarti" },
        time: "09:25 PM (ग्रीष्म) / 08:25 PM (शीत)",
        description: { hi: "रात्रि विश्राम से पूर्व ठाकुर जी की आरती", en: "Night repose prayers before sanctum curtains close" }
      }
    ],
    services: [
      {
        id: "bb-normal-darshan",
        name: { hi: "सामान्य दर्शन सहायता", en: "Normal Darshan Assistance" },
        type: "darshan",
        serviceFee: 450,
        approxTempleOffering: 0,
        duration: { hi: "१ से २ घंटे", en: "1 to 2 Hours" },
        description: {
          hi: "वृंदावन विद्यापीठ/गांधी चौक से मंदिर तक पैदल मार्ग पर मार्गदर्शन, बंदरों से चश्मे व मोबाइल की सुरक्षा एवं कतार में व्यवस्थित दर्शन सहायता।",
          en: "Local sevak escort through Vrindavan's historic alleys from Vidyapeeth square, monkey-safe protective pouches, and general queue entry support."
        },
        inclusions: {
          hi: [
            "पार्किंग स्थल अथवा मुख्य चौक पर सेवक द्वारा स्वागत",
            "चश्मे व मोबाइल बंदरों से सुरक्षित रखने हेतु विशेष ज़िपर बैग",
            "कतार में वृद्धजनों व बच्चों को सहारा",
            "दर्शन उपरांत वृंदावन पेड़े व चरणामृत का प्रबंध"
          ],
          en: [
            "Reception at main arrival square or parking point",
            "Monkey-proof protective storage for spectacles & phones",
            "Gentle queue guidance especially for children and seniors",
            "Help securing fresh Vrindavan peda and holy charnamrit"
          ]
        },
        dressCode: {
          hi: "शालीन एवं सात्विक भारतीय परिधान।",
          en: "Modest and respectful Indian clothing."
        },
        idRequirements: {
          hi: "वैध फोटो पहचान पत्र।",
          en: "Valid photo identity document."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation up to 12 hours prior."
        }
      },
      {
        id: "bb-vip-darshan",
        name: { hi: "वीआईपी दर्शन व सेवक सुरक्षा एस्कॉर्ट (भीड़ नियंत्रण)", en: "VIP / Priority Crowd Escort Darshan Assistance" },
        type: "vip",
        serviceFee: 750,
        approxTempleOffering: 200,
        duration: { hi: "४५ से ९० मिनट", en: "45 to 90 Minutes" },
        description: {
          hi: "मंदिर द्वार १ अथवा द्वार २ से भारी भीड़ के समय समर्पित सेवक द्वारा सुरक्षा घेरा, वरिष्ठ नागरिकों के लिए सुगम प्रवेश और ठाकुर जी के सम्मुख सुरक्षित दर्शन।",
          en: "Dedicated Sevak crowd-buffer escort through priority entrance lanes (Gate 1 or 2), protecting family members from heavy surges, and comfortable viewing."
        },
        inclusions: {
          hi: [
            "निजी सेवक द्वारा मंदिर द्वार से सुरक्षा घेरा",
            "संकरी गलियों से सुरक्षित आवागमन हेतु ई-रिक्शा समन्वय",
            "जूता-चप्पल व मोबाइल की सुरक्षित निगरानी",
            "ठाकुर जी के सामने शांत दर्शन कराने का प्रयास"
          ],
          en: [
            "Personal Sevak crowd-buffering escort from entry to sanctum",
            "Reserved e-rickshaw transit from VIP parking point",
            "Safe custody for footwear and essential items",
            "Coordinated calm viewing window in front of deity"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय वस्त्र (कुर्ता-पायजामा, धोती या साड़ी)।",
          en: "Traditional Indian attire (Kurta-pajama, dhoti, or saree)."
        },
        idRequirements: {
          hi: "मूल आधार कार्ड / वोटर पहचान पत्र।",
          en: "Original government ID card."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर १००% सेवा शुल्क वापसी।",
          en: "100% service fee refund with 24 hours advance notice."
        }
      },
      {
        id: "bb-phool-bangla",
        name: { hi: "फूल बंगला सेवा बुकिंग (बांके बिहारी विशेष)", en: "Phool Bangla Seva Booking (Banke Bihari Exclusive)" },
        type: "phool_bangla",
        serviceFee: 3500,
        approxTempleOffering: 15000,
        duration: { hi: "विशेष पर्व तिथि", en: "Special Festive Slot" },
        description: {
          hi: "चैत्र एकादशी से हरियाली तीज तक मंदिर में लाखों सुगंधित बेला, चमेली और गुलाब के फूलों से ठाकुर जी का बंगला सजाया जाता है। सेवायतों के साथ अग्रिम समन्वय एवं पुष्प संकल्प।",
          en: "Advance planning and coordination with authorized Sevayats for traditional Phool Bangla floral architecture crafted from fresh mogra, jasmine, and roses."
        },
        inclusions: {
          hi: [
            "अधिकृत सेवायत परिवार से तिथि समन्वय",
            "यजमान के नाम से पुष्प संकल्प एवं विशेष दर्शन",
            "परिवार के सदस्यों हेतु विशेष दर्शन व्यवस्था",
            "विशेष पुष्प प्रसाद एवं इत्र प्रसादी भेंट"
          ],
          en: [
            "Advance slot coordination with authorized Sevayat lineage",
            "Personalized floral sankalp in your family's name",
            "Organized viewing access for family members",
            "Special sanctified flower garland & attar souvenir"
          ]
        },
        dressCode: {
          hi: "पीत/श्वेत पारंपरिक धोती या साड़ी।",
          en: "Yellow/white traditional Indian attire."
        },
        idRequirements: {
          hi: "परिवार के मुखिया का आधार कार्ड।",
          en: "Primary devotee photo ID."
        },
        cancellationPolicy: {
          hi: "विशेष कारीगर आरक्षण के कारण ७ दिन पूर्व सूचना आवश्यक।",
          en: "7-day advance notice required due to bespoke floral booking."
        }
      },
      {
        id: "bb-itra-seva",
        name: { hi: "इत्र सेवा बुकिंग (वृंदावन प्राकृतिक इत्र अर्पण)", en: "Itra (Attar) Seva Booking (Natural Braj Fragrance)" },
        type: "itra",
        serviceFee: 900,
        approxTempleOffering: 500,
        duration: { hi: "४५ मिनट", en: "45 Minutes" },
        description: {
          hi: "प्राकृतिक चंदन, गुलाब व खस के पारंपरिक शुद्ध इत्र का ठाकुर जी के श्रीचरणों में अर्पण एवं माखन-मिश्री भोग संकल्प।",
          en: "Offering of pure natural sandalwood, gulab, and khus attar at the lotus feet of Bihari Ji along with fresh Makhan-Mishri bhog."
        },
        inclusions: {
          hi: [
            "प्रमाणित प्राकृतिक वृंदावन इत्र शीशी अर्पण",
            "माखन-मिश्री भोग की शुद्ध व्यवस्था",
            "ठाकुर जी के प्रसादी इत्र की शीशी यजमान को भेंट",
            "चरणामृत पात्र प्राप्ति"
          ],
          en: [
            "Procurement of certified natural organic Braj attar",
            "Fresh Makhan-Mishri sacred bhog coordination",
            "Blessed attar phial gifted back to devotee family",
            "Consecrated charnamrit facilitation"
          ]
        },
        dressCode: {
          hi: "पारंपरिक सात्विक परिधान।",
          en: "Modest traditional dress."
        },
        idRequirements: {
          hi: "आईडी प्रमाण।",
          en: "Devotee government ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation 24 hours prior."
        }
      },
      {
        id: "bb-pooja-booking",
        name: { hi: "पूजन बुकिंग: बाल गोपाल अर्चना एवं नाम-गोत्र संकल्प", en: "Pooja Booking: Bal Gopal Archana & Gotra Sankalp" },
        type: "pooja",
        serviceFee: 1800,
        approxTempleOffering: 1100,
        duration: { hi: "१.५ घंटे", en: "1.5 Hours" },
        description: {
          hi: "वृंदावन के प्रतिष्ठित गोस्वामी आचार्यों द्वारा यजमान के परिवार के कल्याण हेतु बाल गोपाल विशेष अर्चना, तुलसी दल अर्पण एवं मंगल कामना संकल्प।",
          en: "Traditional Bal Gopal devotional archana performed by venerable Vrindavan Goswami acharyas with family gotra sankalp, sacred tulsi leaves, and blessings."
        },
        inclusions: {
          hi: [
            "गोस्वामी आचार्य द्वारा विधिवत नाम-गोत्र संकल्प",
            "पवित्र तुलसी माला व ठाकुर जी की पीताम्बरी का स्पर्श",
            "विशेष चरणामृत व प्रसाद पैकेट",
            "यजमान के नाम से पाठ संस्मरण"
          ],
          en: [
            "Ceremonial family sankalp by verified Goswami scholar",
            "Sacred Tulsi mala and pitambari blessing touch",
            "Consecrated charnamrit and special prasad packet",
            "Devotional prayer souvenir in devotee's name"
          ]
        },
        dressCode: {
          hi: "धोती-कुर्ता या सात्विक साड़ी।",
          en: "Dhoti-kurta or traditional saree."
        },
        idRequirements: {
          hi: "यजमान का पहचान पत्र।",
          en: "Devotee photo ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व पूर्ण वापसी।",
          en: "Full refund up to 24 hours prior."
        }
      },
      {
        id: "bb-bhog-prasad",
        name: { hi: "आरती, भोग, प्रसाद सेवा (राजभोग व मथुरा पेड़ा प्रसादम)", en: "Aarti, Bhog, Prasad Seva (Rajbhog & Mathura Peda)" },
        type: "bhog_prasad",
        serviceFee: 850,
        approxTempleOffering: 450,
        duration: { hi: "१ घंटा", en: "1 Hour" },
        description: {
          hi: "दोपहर की राजभोग आरती अथवा शृंगार आरती के समय ठाकुर जी को माखन, मिश्री व शुद्ध खोये के पेड़े का भोग एवं विशेष प्रसादम डिब्बा व्यवस्था।",
          en: "Coordinating fresh Makhan, Mishri, and pure khoya Peda sacred bhog during Rajbhog or Shringar Aarti, with packaged prasadam distribution."
        },
        inclusions: {
          hi: [
            "शुद्ध माखन-मिश्री व पेड़ा भोग संकल्प",
            "१ किग्रा प्रामाणिक मथुरा/वृंदावन पेड़ा प्रसाद पेटी",
            "ठाकुर जी का चरणामृत शीशी",
            "सुरक्षित पैकिंग व्यवस्था"
          ],
          en: [
            "Authentic Makhan-Mishri and traditional Peda offering",
            "1 KG authentic Vrindavan peda certified prasad box",
            "Bottled sanctified charnamrit",
            "Travel-safe hygienic packaging"
          ]
        },
        dressCode: {
          hi: "सात्विक भारतीय वस्त्र।",
          en: "Respectful Indian attire."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व पूर्ण वापसी।",
          en: "Full refund 24 hours before."
        }
      }
    ],
    travelGuide: {
      nearestAirport: {
        name: { hi: "इंदिरा गांधी अंतरराष्ट्रीय हवाई अड्डा, नई दिल्ली", en: "Indira Gandhi International Airport, New Delhi" },
        distance: "160 km (~2.5 घंटे via यमुना एक्सप्रेसवे)"
      },
      nearestRailway: {
        name: { hi: "मथुरा जंक्शन (MTJ)", en: "Mathura Junction (MTJ)" },
        distance: "12 km (~25 मिनट / mins)"
      },
      roadConnectivity: {
        hi: "यमुना एक्सप्रेसवे से सीधे जुड़ा, दिल्ली/नोएडा से मात्र २ घंटे।",
        en: "Directly connected via 6-lane Yamuna Expressway (2 hrs from Delhi/NCR)."
      },
      bestTimeToVisit: {
        hi: "अक्टूबर से मार्च, जन्माष्टमी, होली एवं शरद पूर्णिमा।",
        en: "October to March, Janmashtami, Holi, and Sharad Purnima."
      }
    },
    dressCodeRules: {
      hi: [
        "मंदिर में सात्विक एवं शालीन भारतीय परिधान पहनें।",
        "आंखों के चश्मे और मोबाइल फोन को बंदरों से सुरक्षित रखने हेतु विशेष सावधानी रखें।",
        "मंदिर के भीतर जूते, चप्पल एवं चमड़े की वस्तुएं वर्जित हैं।"
      ],
      en: [
        "Modest, respectful Indian clothing recommended.",
        "Crucial: Vrindavan monkeys are notorious for snatching spectacles and phones. Keep them securely inside pockets or bags.",
        "Footwear and leather articles must be safely deposited."
      ]
    },
    templeRules: {
      hi: [
        "भगवान के सामने पर्दा बार-बार डाला जाता है ताकि उनकी नजर किसी भक्त पर न बंध जाए; धैर्य रखें।",
        "भीड़ के समय बच्चों और वृद्धों का हाथ थामे रखें।",
        "मंदिर परिसर में घंटी या शंख बजाना परंपरा अनुसार वर्जित है।"
      ],
      en: [
        "Curtains are intermittently drawn to prevent unceasing gaze on the deity; please remain patient in the courtyard.",
        "Hold hands with elderly and young children during peak darshan hours.",
        "Bells and conches are traditionally forbidden in this temple."
      ]
    },
    stats: {
      annualPilgrims: { hi: "१.५ करोड़+ वार्षिक भक्त", en: "15 Million+ Annual Pilgrims" },
      ancientOrigin: { hi: "सोलहवीं शताब्दी (स्वामी हरिदास)", en: "16th Century (Swami Haridas)" },
      avgDarshanTime: { hi: "३० से ६० मिनट", en: "30 to 60 Minutes (Facilitated)" }
    }
  },

  // 3. KHATU SHYAM JI, KHATU (RAJASTHAN)
  {
    id: "khatushyam",
    slug: "khatu-shyam-ji-rajasthan",
    category: "krishna",
    stateCode: "RJ",
    name: {
      hi: "श्री खाटू श्याम जी मंदिर, खाटू धाम (राजस्थान)",
      en: "Shri Khatu Shyam Ji Temple, Khatu (Rajasthan)"
    },
    shortName: {
      hi: "खाटू श्याम जी, राजस्थान",
      en: "Khatu Shyam Ji, Rajasthan"
    },
    deity: {
      hi: "बर्बरीक — 'हारे का सहारा, बाबा श्याम हमारा'",
      en: "Barbarika — 'Sheesh Ke Dani' (Supreme Divine Sustainer)"
    },
    city: {
      hi: "खाटू, सीकर",
      en: "Khatu, Sikar"
    },
    state: {
      hi: "राजस्थान",
      en: "Rajasthan"
    },
    tagline: {
      hi: "कलियुग के साक्षात देव — शीश के दानी एवं लखदातार",
      en: "Living Deity of Kaliyuga — Giver of Millions to the Deserving"
    },
    heroImage: BUNDLED_IMAGES.temples.khatushyam,
    significance: {
      hi: "महाभारत युद्ध में भगवान श्री कृष्ण को अपना शीश दान करने वाले वीर बर्बरीक को श्री कृष्ण ने अपने ही नाम 'श्याम' से कलियुग में पूजे जाने का वरदान दिया था। जो भी श्रद्धा से यहां आता है, उसकी हर विपत्ति दूर होती है।",
      en: "Warrior Barbarika donated his head to Lord Krishna before the Kurukshetra war. Pleased by his sacrifice, Krishna bestowed His own name 'Shyam' to be worshiped in Kaliyuga as 'Haare Ka Sahara'."
    },
    history: {
      hi: "सन् १७२० में मारवाड़ के राजा रूपसिंह चौहान और उनकी महारानी द्वारा वर्तमान भव्य मंदिर की नींव रखी गई। सफेद मकराना संगमरमर का यह मंदिर श्याम भक्तों का सबसे बड़ा तीर्थ है।",
      en: "Constructed in 1720 CE by King Roop Singh Chauhan of Marwar. Built with pristine Makrana white marble, it hosts millions of devotees during the annual Phalguna Lakhi Mela."
    },
    architecture: {
      hi: "शुद्ध मकराना संगमरमर, स्वर्ण कलश, नक्काशीदार चांदी के कपाट और विशाल प्रार्थना प्रांगण।",
      en: "Pristine white Makrana marble architecture, intricately embossed silver doors, ornate gold kalash, and expansive covered queues."
    },
    officialTrustName: {
      hi: "श्री श्याम मंदिर कमेटी, खाटू धाम",
      en: "Shri Shyam Mandir Committee, Khatu Dham"
    },
    officialTrustUrl: "https://shrishyamdarbar.org",
    aartiSchedule: [
      {
        name: { hi: "मंगला आरती", en: "Mangala Aarti" },
        time: "04:30 AM (ग्रीष्म) / 05:30 AM (शीत)",
        description: { hi: "प्रथम प्रभात आरती एवं श्याम कुंड स्नान", en: "First auspicious dawn prayer and awakening ceremony" }
      },
      {
        name: { hi: "शृंगार आरती", en: "Shringar Aarti" },
        time: "08:00 AM",
        description: { hi: "बाबा श्याम का दिव्य गजरा व इत्र शृंगार", en: "Grand ornamentation with fresh floral garlands and silver crowns" }
      },
      {
        name: { hi: "भोग आरती", en: "Bhog Aarti" },
        time: "12:30 PM",
        description: { hi: "खीर-चूरमा एवं मावे के पेड़े का भोग", en: "Traditional Rajasthani Churma, Kheer, and Peda offering" }
      },
      {
        name: { hi: "संध्या आरती", en: "Sandhya Aarti" },
        time: "06:30 PM",
        description: { hi: "दीपोत्सव एवं सामूहिक भजन संकीर्तन", en: "Evening prayer accompanied by traditional nagada and cymbals" }
      },
      {
        name: { hi: "शयन आरती", en: "Shayan Aarti" },
        time: "09:00 PM",
        description: { hi: "रात्रि विश्राम से पूर्व आरती", en: "Final night prayer before sanctum gates close" }
      }
    ],
    services: [
      {
        id: "ks-normal-darshan",
        name: { hi: "सामान्य दर्शन सहायता", en: "Normal Darshan Assistance" },
        type: "darshan",
        serviceFee: 350,
        approxTempleOffering: 0,
        duration: { hi: "१ से २ घंटे", en: "1 to 2 Hours" },
        description: {
          hi: "तोरण द्वार या पार्किंग क्षेत्र से सामान्य कतार में व्यक्तिगत सेवक द्वारा मार्गदर्शन, श्याम कुंड दर्शन एवं सुगम निकासी।",
          en: "Personal sevak assistance through covered queue zig-zags from Toran Dwar, footwear safe-keeping, and organized exit."
        },
        inclusions: {
          hi: [
            "तोरण द्वार पर सेवक द्वारा स्वागत",
            "जूता स्टैंड व लॉकर में सामान सुरक्षा",
            "कतार में निरंतर मार्गदर्शन",
            "बाबा श्याम के पवित्र जल व प्रसाद प्राप्ति"
          ],
          en: [
            "Meet and greet at Toran Dwar or arrival bay",
            "Safe custody for footwear and luggage",
            "Orderly transit through covered queues",
            "Assistance with Shyam Kund holy water and prasad"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय परिधान।",
          en: "Modest Indian clothing."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee government ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation up to 12 hours prior."
        }
      },
      {
        id: "ks-vip-darshan",
        name: { hi: "वीआईपी / विशेष दर्शन सहायता", en: "VIP / Priority Darshan Assistance" },
        type: "vip",
        serviceFee: 750,
        approxTempleOffering: 200,
        duration: { hi: "३० से ५० मिनट", en: "30 to 50 Minutes" },
        description: {
          hi: "कमेटी द्वारा निर्धारित प्राथमिकता कतार में समर्पित सेवक द्वारा एस्कॉर्ट, वरिष्ठ नागरिकों के लिए बैटरी कार्ट व्यवस्था और बाबा श्याम के मुख्य कपाट तक सहज दर्शन।",
          en: "Dedicated Sevak escort through designated prioritized lanes, battery cart coordination for elders, and calm darshan at sanctum threshold."
        },
        inclusions: {
          hi: [
            "समर्पित व्यक्तिगत सेवक द्वारा प्राथमिकता कतार में एस्कॉर्ट",
            "वरिष्ठ नागरिकों हेतु गोल्फ कार्ट सहायता",
            "जूते-चप्पल व मोबाइल की सुरक्षित निगरानी",
            "बाबा श्याम का मोरछड़ी आशीर्वाद एवं प्रसाद"
          ],
          en: [
            "Dedicated Sevak escort through prioritized corridors",
            "Golf cart coordination from parking for seniors",
            "Luggage and phone safe-keeping",
            "Sacred Morchhari feather blessing and prasad pack"
          ]
        },
        dressCode: {
          hi: "कुर्ता-पायजामा, धोती या साड़ी/सूट।",
          en: "Kurta-pajama, dhoti, or saree/salwar suit."
        },
        idRequirements: {
          hi: "मूल आधार कार्ड / पहचान पत्र।",
          en: "Original government ID card."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर १००% सेवा शुल्क वापसी।",
          en: "100% service fee refund with 24 hours advance notice."
        }
      },
      {
        id: "ks-nishan-pooja",
        name: { hi: "पूजन बुकिंग: निशान यात्रा व विशेष पूजन", en: "Pooja Booking: Sacred Nishan Yatra & Pooja" },
        type: "pooja",
        serviceFee: 850,
        approxTempleOffering: 250,
        duration: { hi: "१.५ घंटे", en: "1.5 Hours" },
        description: {
          hi: "रींगस या तोरण द्वार से बाबा श्याम के पावन अभिमंत्रित ध्वज (निशान) की विधिवत व्यवस्था, यजमान के नाम से संकल्प और बाबा के श्रीचरणों में निशान अर्पण।",
          en: "Procurement of authentic consecrated Nishan flag, family gotra sankalp chanting, dedicated escort, and ceremonial flag offering at the altar."
        },
        inclusions: {
          hi: [
            "पवित्र अभिमंत्रित श्याम निशान (ध्वज) का प्रबंध",
            "पुजारी द्वारा यजमान के नाम-गोत्र से संकल्प",
            "कतार में व्यक्तिगत सेवक द्वारा मार्गदर्शन",
            "बाबा श्याम का चरणामृत व प्रसाद पैकेट"
          ],
          en: [
            "Consecrated devotional Shyam Nishan flag",
            "Priest-led Vedic sankalp with family gotra",
            "Dedicated Sevak guidance through queue",
            "Blessed Shyam Charnamrit and Churma prasad package"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय परिधान।",
          en: "Traditional Indian clothing."
        },
        idRequirements: {
          hi: "मूल आधार कार्ड / पहचान पत्र।",
          en: "Original government identity proof."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व पूर्ण वापसी।",
          en: "100% refund up to 24 hours prior."
        }
      },
      {
        id: "ks-itra-seva",
        name: { hi: "इत्र सेवा बुकिंग (बाबा श्याम विशेष गुलाब व केवड़ा इत्र)", en: "Itra (Attar) Seva Booking (Gulab & Kewda Attar)" },
        type: "itra",
        serviceFee: 800,
        approxTempleOffering: 400,
        duration: { hi: "४५ मिनट", en: "45 Minutes" },
        description: {
          hi: "खाटू नरेश को अतिप्रिय शुद्ध गुलाब, केवड़ा और कस्तूरी इत्र का अर्पण एवं मोरछड़ी स्पर्श के साथ यजमान परिवार हेतु सुगंध आशीष।",
          en: "Offering of Lord Shyam's favorite pure Rose, Kewda, and Kasturi natural attar at the holy altar with Morchhari blessings."
        },
        inclusions: {
          hi: [
            "शुद्ध प्राकृतिक इत्र शीशी अर्पण",
            "पुजारी द्वारा सुगंध संकल्प",
            "प्रसादी इत्र शीशी यजमान को भेंट",
            "गुलाब जल व केसर तिलक प्रसादम"
          ],
          en: [
            "Pure natural attar phials offering",
            "Devotional fragrance prayer by temple priest",
            "Blessed attar phial gifted back for home altar",
            "Consecrated rose water and saffron tilak"
          ]
        },
        dressCode: {
          hi: "सात्विक परिधान।",
          en: "Modest dress."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation 12h before."
        }
      },
      {
        id: "ks-phool-shringar",
        name: { hi: "फूल बंगला व दिव्य पुष्प शृंगार सेवा", en: "Phool Bangla & Divine Floral Shringar Seva" },
        type: "phool_bangla",
        serviceFee: 2800,
        approxTempleOffering: 6500,
        duration: { hi: "विशेष तिथि", en: "Special Slot" },
        description: {
          hi: "बाबा श्याम के शीश का विदेशी व देशी सुगंधित गुलाब, मोगरा और गेंदे के फूलों से भव्य शृंगार एवं विशेष पुष्प बंगला अर्पण समन्वय।",
          en: "Grand floral ornamentation of Baba Shyam's divine head with fragrant exotic roses, mogra, and marigold garlands."
        },
        inclusions: {
          hi: [
            "विशाल सुगंधित पुष्प माला व शृंगार प्रबंध",
            "यजमान के नाम से पुष्प संकल्प",
            "परिवार के सदस्यों हेतु सुगम दर्शन व्यवस्था",
            "बाबा का प्रसादी पुष्प व गजरा भेंट"
          ],
          en: [
            "Coordination of grand fresh floral ornamentation",
            "Bespoke family sankalp recitation",
            "Organized viewing access for family",
            "Blessed floral garland and prasad souvenir"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय वस्त्र।",
          en: "Indian traditional dress."
        },
        idRequirements: {
          hi: "यजमान का पहचान पत्र।",
          en: "Primary devotee ID."
        },
        cancellationPolicy: {
          hi: "४८ घंटे पूर्व रद्दीकरण नियम।",
          en: "48-hour advance cancellation notice."
        }
      },
      {
        id: "ks-chhappan-bhog",
        name: { hi: "आरती, भोग, प्रसाद सेवा (छप्पन भोग व देशी घी चूरमा)", en: "Aarti, Bhog, Prasad Seva (Chhappan Bhog & Churma)" },
        type: "bhog_prasad",
        serviceFee: 2500,
        approxTempleOffering: 5100,
        duration: { hi: "२ घंटे", en: "2 Hours" },
        description: {
          hi: "खाटू धाम में बाबा श्याम को ५६ प्रकार के देशी घी के मिष्ठान्न, सूखे मेवे और चूरमे का पारंपरिक भोग अर्पण एवं नाम-गोत्र से संकल्प।",
          en: "Offering the grand 56-delicacy feast prepared in pure desi ghee, including traditional Churma, Rabdi, and dry fruits with personal family sankalp."
        },
        inclusions: {
          hi: [
            "शुद्ध देशी घी से निर्मित ५६ भोग थाली प्रबंध",
            "पुजारी द्वारा यजमान के नाम से विधिवत संकल्प",
            "विशेष प्रसादी पेटी यजमान के परिवार हेतु",
            "बाबा श्याम का मोरछड़ी आशीर्वाद"
          ],
          en: [
            "Coordination of traditional 56-delicacy offering in pure ghee",
            "Bespoke Sanskrit sankalp by head priest",
            "Packed consecrated Mahaprasad box for home",
            "Sacred Morchhari feather blessing facilitation"
          ]
        },
        dressCode: {
          hi: "कुर्ता-पायजामा या पारंपरिक साड़ी।",
          en: "Traditional Indian attire."
        },
        idRequirements: {
          hi: "यजमान का पहचान पत्र।",
          en: "Primary devotee photo ID."
        },
        cancellationPolicy: {
          hi: "४८ घंटे पूर्व रद्दीकरण नियम।",
          en: "48-hour advance notice."
        }
      }
    ],
    travelGuide: {
      nearestAirport: {
        name: { hi: "जयपुर अंतरराष्ट्रीय हवाई अड्डा (JAI)", en: "Jaipur International Airport (JAI)" },
        distance: "95 km (~1.8 घंटे / hrs via NH 52)"
      },
      nearestRailway: {
        name: { hi: "रींगस जंक्शन (RGS)", en: "Ringas Junction (RGS)" },
        distance: "17 km (~20 मिनट / mins)"
      },
      roadConnectivity: {
        hi: "जयपुर-बीकानेर राष्ट्रीय राजमार्ग (NH 52) पर उत्कृष्ट 4-लेन सड़क।",
        en: "Superb 4-lane highway via Jaipur-Bikaner NH 52."
      },
      bestTimeToVisit: {
        hi: "अक्टूबर से मार्च एवं फाल्गुन मास का लक्खी मेला।",
        en: "October to March, and the auspicious Phalguna Lakhi Mela."
      }
    },
    dressCodeRules: {
      hi: [
        "मंदिर में सादगीपूर्ण एवं शालीन वस्त्र पहनना अनिवार्य है।",
        "निशान यात्रा के दौरान नंगे पैर चलने वाले भक्तों के लिए विशेष कतार है।",
        "प्लास्टिक की थैलियां मंदिर क्षेत्र में प्रतिबंधित हैं।"
      ],
      en: [
        "Modest attire is required. Traditional clothing preferred.",
        "Designated covered pathways for barefoot Nishan carriers.",
        "Single-use plastic bags strictly prohibited around temple zone."
      ]
    },
    templeRules: {
      hi: [
        "दर्शन कतार में निरंतर आगे बढ़ते रहें; मुख्य वेदी पर अनावश्यक न रुकें।",
        "श्याम कुंड में स्नान करते समय निर्धारित घाटों का ही उपयोग करें।",
        "वरिष्ठ नागरिकों के लिए गोल्फ कार्ट / ई-रिक्शा सहायता उपलब्ध है।"
      ],
      en: [
        "Maintain continuous orderly movement in queue; do not halt at sanctum.",
        "Use authorized ghats when visiting the sacred Shyam Kund.",
        "Electric golf carts available from entry points for elderly devotees."
      ]
    },
    stats: {
      annualPilgrims: { hi: "१ करोड़+ वार्षिक भक्त", en: "10 Million+ Annual Devotees" },
      ancientOrigin: { hi: "महाभारत काल / १७२० ई.", en: "Mahabharata era / 1720 CE" },
      avgDarshanTime: { hi: "४० से ७० मिनट", en: "40 to 70 Minutes (Facilitated)" }
    }
  },

  // 4. SANWARIYA SETH TEMPLE, MANDAPHIA (CHITTORGARH, RAJASTHAN)
  {
    id: "sanwariyaseth",
    slug: "sanwariya-seth-mandaphia",
    category: "krishna",
    stateCode: "RJ",
    name: {
      hi: "श्री सांवलिया सेठ मंदिर, मंडफिया (चित्तौड़गढ़, राजस्थान)",
      en: "Shri Sanwariya Seth Temple, Mandaphia (Chittorgarh, RJ)"
    },
    shortName: {
      hi: "सांवलिया सेठ, मंडफिया",
      en: "Sanwariya Seth, Mandaphia"
    },
    deity: {
      hi: "भगवान श्री सांवलिया सेठ (व्यापार एवं समृद्धि के ईश्वरीय साझेदार)",
      en: "Lord Sanwariya Seth (Divine Custodian & Partner in Prosperity)"
    },
    city: {
      hi: "मंडफिया, चित्तौड़गढ़",
      en: "Mandaphia, Chittorgarh"
    },
    state: {
      hi: "राजस्थान",
      en: "Rajasthan"
    },
    tagline: {
      hi: "भक्तों के व्यापार एवं जीवन के साझेदार — मेवाड़ का परम वैभवशाली धाम",
      en: "The Divine Partner in Trade & Life — Grand Pride of Mewar"
    },
    heroImage: BUNDLED_IMAGES.temples.sanwariyaseth,
    significance: {
      hi: "मेवाड़ अंचल में सांवलिया सेठ को व्यापारी वर्ग अपने व्यापार का सक्रिय 'पार्टनर' (साझेदार) मानता है। वर्ष १८४० में बागुंड गांव के एक ग्वाले भोलाराम गुर्जर के स्वप्न उपरांत भूमि से तीन दिव्य प्रतिमाएं प्रकट हुई थीं।",
      en: "Unique across India, business devotees consider Sanwariya Seth their business partner, pledging a share of profits. In 1840 CE, three self-manifested idols were unearthed following a sacred dream."
    },
    history: {
      hi: "वर्तमान मंदिर चित्तौड़गढ़-उदयपुर मार्ग पर मंडफिया में स्थित है। अक्षरधाम की तर्ज पर गुलाबी बलुआ पत्थर और संगमरमर से निर्मित यह मंदिर आधुनिक राजस्थान के सबसे वैभवशाली और भव्य मंदिरों में गिना जाता है।",
      en: "Constructed on the lines of magnificent temple palaces using pink Bansi Paharpur stone and Makrana marble. One of Rajasthan's wealthiest and most beautifully maintained modern pilgrimage centers."
    },
    architecture: {
      hi: "नागर एवं आधुनिक राजस्थानी स्थापत्य, सैकड़ों नक्काशीदार खंभे, विशाल शिखर, भव्य परिक्रमा मार्ग और उद्यान।",
      en: "Opulent Nagara style architecture with carved pillars, high sanctum spire, spacious marble parikrama, and manicured gardens."
    },
    officialTrustName: {
      hi: "श्री सांवलिया जी मंदिर मंडल, मंडफिया",
      en: "Shri Sanwaliyaji Mandir Mandal, Mandaphia"
    },
    officialTrustUrl: "https://sanwariyaseth.org",
    aartiSchedule: [
      {
        name: { hi: "मंगला आरती", en: "Mangala Aarti" },
        time: "05:15 AM",
        description: { hi: "प्रभात वेला में प्रथम दर्शन", en: "Dawn awakening and first auspicious darshan" }
      },
      {
        name: { hi: "शृंगार आरती", en: "Shringar Aarti" },
        time: "10:00 AM",
        description: { hi: "स्वर्ण व हीरों से अलंकृत राजसी शृंगार", en: "Royal ornamentation with gold jewelry and fragrant garlands" }
      },
      {
        name: { hi: "राजभोग आरती", en: "Rajbhog Aarti" },
        time: "12:00 PM",
        description: { hi: "दोपहर का महाभोग एवं दर्शन", en: "Midday royal feast offering" }
      },
      {
        name: { hi: "संध्या आरती", en: "Sandhya Aarti" },
        time: "06:00 PM",
        description: { hi: "सायंकालीन दीप आरती", en: "Evening grand multi-tiered lamp adoration" }
      },
      {
        name: { hi: "शयन आरती", en: "Shayan Aarti" },
        time: "10:00 PM",
        description: { hi: "रात्रि विश्राम आरती", en: "Night repose prayers before sanctum closes" }
      }
    ],
    services: [
      {
        id: "ss-normal-darshan",
        name: { hi: "सामान्य दर्शन सहायता", en: "Normal Darshan Assistance" },
        type: "darshan",
        serviceFee: 300,
        approxTempleOffering: 0,
        duration: { hi: "१ घंटा", en: "1 Hour" },
        description: {
          hi: "मंडफिया में वाहन पार्किंग से मुख्य मंदिर तक मार्गदर्शन, विशाल कतारों में सहज आवागमन, भेंट अर्पण में सहायता और प्रसिद्ध प्रसादी प्राप्ति।",
          en: "Hassle-free parking to temple escort, smooth navigation through expansive marble corridors, offering coordination, and certified prasad collection."
        },
        inclusions: {
          hi: [
            "पार्किंग स्थल पर स्थानीय सेवक द्वारा स्वागत",
            "जूता स्टैंड व लॉकर में सामान सुरक्षा",
            "कतार में वरिष्ठजनों को बैठने की सुविधा सहायता",
            "तुलसी दल एवं चरणामृत व्यवस्था"
          ],
          en: [
            "Meet and greet at parking zone",
            "Footwear and baggage safe deposit",
            "Rest seating assistance during queue transit",
            "Consecrated Tulsi leaves and charnamrit"
          ]
        },
        dressCode: {
          hi: "सात्विक परिधान (धोती, कुर्ता-पायजामा या साड़ी)।",
          en: "Traditional respectful dress."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation 12h before."
        }
      },
      {
        id: "ss-vip-darshan",
        name: { hi: "वीआईपी / विशेष दर्शन सहायता", en: "VIP / Priority Darshan Assistance" },
        type: "vip",
        serviceFee: 600,
        approxTempleOffering: 100,
        duration: { hi: "३० से ४५ मिनट", en: "30 to 45 Minutes" },
        description: {
          hi: "विशेष प्रवेश द्वार से सीधा प्रवेश, मुख्य प्रांगण में समर्पित सेवक द्वारा सुरक्षित स्थान एवं बाबा सांवलिया सेठ के सम्मुख शांतिपूर्ण दर्शन।",
          en: "Priority corridor entry escorted by dedicated local sevak, safe custody for belongings, and unobstructed peaceful darshan in front of the sanctum."
        },
        inclusions: {
          hi: [
            "समर्पित स्थानीय सेवक द्वारा सीधा प्राथमिकता प्रवेश",
            "वरिष्ठ नागरिकों हेतु व्हीलचेयर समन्वय",
            "प्रसाद व तुलसी माला अर्पण सहायता",
            "विशाल मंदिर परिसर का दर्शनीय भ्रमण"
          ],
          en: [
            "Dedicated local Sevak priority escort",
            "Wheelchair coordination for seniors",
            "Assistance offering sacred Tulsi mala & peda",
            "Guided walk through the magnificent stone pavilion"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय वस्त्र।",
          en: "Traditional Indian clothing."
        },
        idRequirements: {
          hi: "आधार कार्ड / पहचान पत्र।",
          en: "Devotee photo ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर १००% सेवा शुल्क वापसी।",
          en: "100% service fee refund with 24 hours advance notice."
        }
      },
      {
        id: "ss-vyapar-sankalp",
        name: { hi: "पूजन बुकिंग: व्यापार वृद्धि एवं समृद्धि संकल्प पूजन", en: "Pooja Booking: Business Prosperity & Partnership Sankalp" },
        type: "pooja",
        serviceFee: 1800,
        approxTempleOffering: 1100,
        duration: { hi: "१.५ घंटे", en: "1.5 Hours" },
        description: {
          hi: "व्यापार में सांवलिया सेठ को साझेदार बनाकर नए वित्तीय वर्ष या प्रतिष्ठान हेतु नाम, फर्म व गोत्र से विशेष संकल्प एवं चरणामृत विधान।",
          en: "Traditional commercial partnership sankalp dedicated to Sanwariya Seth for business abundance, new ventures, or annual prosperity."
        },
        inclusions: {
          hi: [
            "व्यापारिक प्रतिष्ठान एवं परिवार का विधिवत संकल्प",
            "विशेष केसरिया तुलसी माला व चांदी का सिक्का पूजन",
            "प्रतिष्ठान हेतु सिद्ध सांवलिया सेठ का पावन चित्र",
            "महाप्रसाद पेटी"
          ],
          en: [
            "Ceremonial Vedic sankalp with firm name and gotra",
            "Sacred saffron-treated Tulsi garland & silver coin sanctification",
            "Blessed framed icon of Sanwariya Seth for your workplace",
            "Box of consecrated pure ghee Mahaprasad"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय वस्त्र।",
          en: "Indian traditional dress."
        },
        idRequirements: {
          hi: "फर्म स्वामी का पहचान पत्र।",
          en: "Firm owner ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर पूर्ण वापसी।",
          en: "Full refund up to 24 hours prior."
        }
      },
      {
        id: "ss-itra-seva",
        name: { hi: "इत्र सेवा बुकिंग (केसर, कस्तूरी व चंदन इत्र अर्पण)", en: "Itra (Attar) Seva Booking (Kesar & Sandalwood Attar)" },
        type: "itra",
        serviceFee: 700,
        approxTempleOffering: 350,
        duration: { hi: "४० मिनट", en: "40 Minutes" },
        description: {
          hi: "सांवलिया सेठ के राजसी स्वरूप हेतु शुद्ध केसर, चंदन एवं केवड़ा इत्र का अर्पण एवं व्यापारी यजमान के बही-खाते/लॉकर हेतु प्रसादी इत्र प्राप्ति।",
          en: "Offering of pure saffron, sandalwood, and kewda attar to the deity with sanctified attar phial gifted for your business locker/altar."
        },
        inclusions: {
          hi: [
            "शुद्ध प्राकृतिक सुगंधित इत्र शीशी अर्पण",
            "पुजारी द्वारा समृद्धि संकल्प",
            "प्रसादी इत्र शीशी यजमान को भेंट",
            "केसर युक्त चरणामृत"
          ],
          en: [
            "Pure natural attar phial offering",
            "Prosperity sankalp chanted by priest",
            "Blessed attar phial for office or home safe",
            "Consecrated saffron charnamrit"
          ]
        },
        dressCode: {
          hi: "सात्विक वस्त्र।",
          en: "Modest dress."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation 12h before."
        }
      },
      {
        id: "ss-phool-shringar",
        name: { hi: "फूल बंगला व स्वर्ण-रजत पुष्प शृंगार सेवा", en: "Phool Bangla & Grand Gold-Silver Floral Seva" },
        type: "phool_bangla",
        serviceFee: 2600,
        approxTempleOffering: 5500,
        duration: { hi: "विशेष तिथि", en: "Special Slot" },
        description: {
          hi: "सांवलिया सेठ के विशाल गर्भगृह को गुलाब, बेला और विदेशी आर्किड फूलों से सुसज्जित भव्य पुष्प बंगला सेवा एवं यजमान हेतु विशेष दर्शन।",
          en: "Grand floral pavilion styling inside the pink sandstone sanctum with roses, jasmine, and exotic orchids with reserved viewing."
        },
        inclusions: {
          hi: [
            "पुष्प बंगला शृंगार की व्यवस्था",
            "यजमान के नाम से पुष्प संकल्प",
            "परिवार के सदस्यों का विशेष दर्शन",
            "प्रसादी पुष्प माला व प्रसाद"
          ],
          en: [
            "Floral pavilion coordination with temple artisans",
            "Bespoke family sankalp recitation",
            "Organized viewing access for family",
            "Blessed floral garland and prasad souvenir"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय परिधान।",
          en: "Traditional Indian attire."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee photo ID."
        },
        cancellationPolicy: {
          hi: "४८ घंटे पूर्व रद्दीकरण नियम।",
          en: "48 hours advance notice."
        }
      },
      {
        id: "ss-bhog-prasad",
        name: { hi: "आरती, भोग, प्रसाद सेवा (शुद्ध देशी घी पेड़ा व राजभोग)", en: "Aarti, Bhog, Prasad Seva (Pure Ghee Peda & Rajbhog)" },
        type: "bhog_prasad",
        serviceFee: 800,
        approxTempleOffering: 500,
        duration: { hi: "१ घंटा", en: "1 Hour" },
        description: {
          hi: "सांवलिया सेठ के राजभोग अथवा संध्या आरती के समय शुद्ध देशी घी की मिठाई व मावे के पेड़े का भोग अर्पण एवं प्रमाणित प्रसादी पेटी प्राप्ति।",
          en: "Offering authentic pure desi ghee sweets and famous Mandaphia khoya peda during Rajbhog or Sandhya Aarti with packaged prasad delivery."
        },
        inclusions: {
          hi: [
            "शुद्ध देशी घी भोग अर्पण संकल्प",
            "१ किग्रा प्रामाणिक सांवलिया जी पेड़ा प्रसाद पेटी",
            "तुलसी दल एवं चरणामृत",
            "होटल या यात्रा हेतु सुरक्षित पैकिंग"
          ],
          en: [
            "Pure desi ghee bhog sankalp offering",
            "1 KG authentic Mandaphia Peda prasad box",
            "Sacred Tulsi leaves and charnamrit",
            "Safe travel-proof packaging"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय परिधान।",
          en: "Modest Indian clothing."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व पूर्ण वापसी।",
          en: "Full refund 24 hours before."
        }
      }
    ],
    travelGuide: {
      nearestAirport: {
        name: { hi: "महाराणा प्रताप हवाई अड्डा, उदयपुर (UDR)", en: "Maharana Pratap Airport, Udaipur (UDR)" },
        distance: "65 km (~1 घंटा / hr)"
      },
      nearestRailway: {
        name: { hi: "चित्तौड़गढ़ जंक्शन (COR)", en: "Chittorgarh Junction (COR)" },
        distance: "35 km (~35 मिनट / mins)"
      },
      roadConnectivity: {
        hi: "उदयपुर-चित्तौड़गढ़ 6-लेन राष्ट्रीय राजमार्ग (NH 48) के अत्यंत समीप।",
        en: "Situated right off Udaipur-Chittorgarh 6-lane National Highway 48."
      },
      bestTimeToVisit: {
        hi: "वर्ष भर सुहावना, विशेषकर शरद ऋतु एवं जलझूलनी एकादशी।",
        en: "Year-round pilgrimage, especially autumn and Jal-Jhulani Ekadashi."
      }
    },
    dressCodeRules: {
      hi: [
        "मंदिर प्रांगण में शालीन वस्त्र अनिवार्य हैं।",
        "परिक्रमा मार्ग में जूते ले जाना वर्जित है।",
        "दान-पात्र में ही अधिकृत भेंट डालें या ट्रस्ट कार्यालय से रसीद लें।"
      ],
      en: [
        "Modest attire required inside sanctum grounds.",
        "Footwear must be deposited at the outer marble cloakroom.",
        "Deposit donations strictly into official Hundis or obtain receipt at trust desk."
      ]
    },
    templeRules: {
      hi: [
        "गर्भगृह के अंदर फोटोग्राफी की अनुमति नहीं है।",
        "ट्रस्ट द्वारा संचालित अन्नक्षेत्र में प्रतिदिन निःशुल्क सात्विक भोजन उपलब्ध है।",
        "दिव्यांगों के लिए रैंप व व्हीलचेयर उपलब्ध हैं।"
      ],
      en: [
        "Photography strictly prohibited inside inner sanctum.",
        "Complimentary clean satvik meal served daily at trust Annakshetra.",
        "Wheelchair ramps and assist carts available."
      ]
    },
    stats: {
      annualPilgrims: { hi: "७० लाख+ वार्षिक भक्त", en: "7 Million+ Annual Pilgrims" },
      ancientOrigin: { hi: "१८४० ई. (प्राकट्य काल)", en: "1840 CE (Manifestation)" },
      avgDarshanTime: { hi: "३० से ५० मिनट", en: "30 to 50 Minutes (Facilitated)" }
    }
  },

  // 5. KASHI VISHWANATH TEMPLE, VARANASI (UP)
  {
    id: "kashivishwanath",
    slug: "kashi-vishwanath-varanasi",
    category: "shiva",
    stateCode: "UP",
    name: {
      hi: "श्री काशी विश्वनाथ मंदिर, वाराणसी (उ.प्र.)",
      en: "Shri Kashi Vishwanath Temple, Varanasi (UP)"
    },
    shortName: {
      hi: "काशी विश्वनाथ, वाराणसी",
      en: "Kashi Vishwanath, Varanasi"
    },
    deity: {
      hi: "भगवान शिव — देवाधिदेव विश्वनाथ (द्वादश ज्योतिर्लिंग)",
      en: "Lord Shiva — Vishwanatha, Lord of the Universe (Supreme Jyotirlinga)"
    },
    city: {
      hi: "वाराणसी (काशी)",
      en: "Varanasi (Kashi)"
    },
    state: {
      hi: "उत्तर प्रदेश",
      en: "Uttar Pradesh"
    },
    tagline: {
      hi: "मोक्ष की शाश्वत नगरी — गंगा के पावन तट पर स्थित आदि विशेश्वर धाम",
      en: "Eternal City of Liberation — Ancient Vishweshwara on the Holy Ganges"
    },
    heroImage: BUNDLED_IMAGES.temples.kashivishwanath,
    significance: {
      hi: "काशी तीनों लोकों से न्यारी मानी जाती है जो भगवान शिव के त्रिशूल पर टिकी है। काशी विश्वनाथ ज्योतिर्लिंग के दर्शन मात्र से जीव जन्म-मरण के बंधन से मुक्त हो जाता है। नव-निर्मित 'काशी विश्वनाथ धाम' गलियारा सीधे गंगा घाट से मंदिर को जोड़ता है।",
      en: "Varanasi is celebrated as the timeless city resting on Shiva's trident. A darshan of Vishwanath Jyotirlinga is revered as the ultimate liberator (Moksha-dayini). The modern Dham corridor directly links Lalita Ghat on Mother Ganga to the sanctum."
    },
    history: {
      hi: "स्कंद पुराण के काशी खंड में मंदिर की महिमा वर्णित है। वर्तमान मंदिर का निर्माण सन् १७८० में इंदौर की महारानी पुण्यश्लोक अहिल्याबाई होल्कर ने कराया था। महाराजा रणजीत सिंह ने शिखर पर १ टन सोना मढ़वाया था।",
      en: "Venerated in ancient Vedic hymns. The historic sanctum was reconstructed in 1780 CE by Maharani Ahilyabai Holkar of Indore. Maharaja Ranjit Singh donated 1 ton of pure gold to crown the temple shikhara."
    },
    architecture: {
      hi: "प्राचीन नागर शैली का स्वर्णिम शिखर, विशाल चुनार बलुआ पत्थर का भव्य धाम गलियारा, गंगा तट तक फैला विहंगम प्रांगण।",
      en: "Gilded shikhara atop classic Nagara sanctum, surrounded by the state-of-the-art 50,000 sq. meter Chunar sandstone Dham corridor leading to the river ghats."
    },
    officialTrustName: {
      hi: "श्री काशी विश्वनाथ विशिष्ट क्षेत्र विकास परिषद / मंदिर न्यास",
      en: "Shri Kashi Vishwanath Special Area Development Board / Temple Trust"
    },
    officialTrustUrl: "https://shrikashivishwanath.org",
    aartiSchedule: [
      {
        name: { hi: "मंगला आरती", en: "Mangala Aarti" },
        time: "03:00 AM - 04:00 AM",
        description: { hi: "प्रथम प्रभात में गंगाजल व दूध से दिव्य अभिषेक", en: "Dawn ritual bathing with holy Ganga water and sacred milk" }
      },
      {
        name: { hi: "मध्याह्न भोग आरती", en: "Midday Bhog Aarti" },
        time: "11:15 AM - 12:20 PM",
        description: { hi: "राजसी महाभोग एवं शृंगार", en: "Royal noon feast offering and incense adoration" }
      },
      {
        name: { hi: "सप्तर्षि आरती", en: "Saptarishi Aarti (Most Sacred)" },
        time: "07:00 PM - 08:30 PM",
        description: { hi: "सात वैदिक ब्राह्मणों द्वारा एक साथ की जाने वाली अलौकिक आरती", en: "Profound twilight aarti performed simultaneously by 7 Vedic priests" }
      },
      {
        name: { hi: "शृंगार / रात्रि आरती", en: "Night Shringar Aarti" },
        time: "09:00 PM - 10:15 PM",
        description: { hi: "पुष्प व चंदन से भव्य शृंगार", en: "Elaborate ornamentation with fragrant flowers and sandalwood" }
      },
      {
        name: { hi: "शयन आरती", en: "Shayan Aarti" },
        time: "10:30 PM - 11:00 PM",
        description: { hi: "कपूर आरती एवं विश्राम विधान", en: "Camphor aarti and lullaby before night closure" }
      }
    ],
    services: [
      {
        id: "kv-normal-darshan",
        name: { hi: "सामान्य दर्शन सहायता", en: "Normal Darshan Assistance" },
        type: "darshan",
        serviceFee: 350,
        approxTempleOffering: 0,
        duration: { hi: "१.५ से २.५ घंटे", en: "1.5 to 2.5 Hours" },
        description: {
          hi: "काशी विश्वनाथ धाम के गोदौलिया अथवा ललिता घाट प्रवेश द्वार से सामान्य कतार में मार्गदर्शन, लॉकर में मोबाइल जमा सहायता और सुरक्षित दर्शन।",
          en: "Assistance from Godowlia or Lalita Ghat Dham corridor entrance through general queues, digital locker deposit, and smooth sanctum transit."
        },
        inclusions: {
          hi: [
            "कॉरिडोर प्रवेश द्वार पर सेवक द्वारा स्वागत",
            "सुरक्षा जांच एवं इलेक्ट्रॉनिक लॉकर में सामान जमा सहायता",
            "कतार में वरिष्ठजनों व महिलाओं को निरंतर सहारा",
            "गंगाजल पात्र एवं बेलपत्र अर्पण व्यवस्था"
          ],
          en: [
            "Meet and greet at Dham corridor entry gate",
            "Security clearance and locker deposit guidance",
            "Queue assistance especially for seniors and families",
            "Procurement of holy Gangajal urn and bilva patra"
          ]
        },
        dressCode: {
          hi: "सभ्य भारतीय परिधान।",
          en: "Modest Indian clothing."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation 12h before."
        }
      },
      {
        id: "kv-vip-darshan",
        name: { hi: "वीआईपी व सुगम दर्शन सहायता (ट्रस्ट प्रोटोकॉल पास)", en: "VIP / Sugam Darshan Assistance (Trust Protocol)" },
        type: "vip",
        serviceFee: 750,
        approxTempleOffering: 300,
        duration: { hi: "४५ से ७५ मिनट", en: "45 to 75 Minutes" },
        description: {
          hi: "काशी विश्वनाथ मंदिर न्यास के अधिकृत ₹३०० सुगम दर्शन पास प्राप्ति में पूर्ण मार्गदर्शन, ललिता घाट/गोदौलिया द्वार से प्राथमिकता प्रवेश और गर्भगृह तक समर्पित सेवक।",
          en: "Guidance obtaining official trust ₹300 Sugam Darshan passes, priority entrance from Lalita Ghat or Gate 4, and personal sevak escort to the sanctum."
        },
        inclusions: {
          hi: [
            "ट्रस्ट सुगम दर्शन पास काउंटर पर त्वरित सहायता",
            "समर्पित व्यक्तिगत सेवक द्वारा प्राथमिकता कतार में एस्कॉर्ट",
            "जूता स्टैंड व लॉकर में सुरक्षित सामान जमा",
            "गंगाजल पात्र एवं बाबा का बेलपत्र प्रसादम"
          ],
          en: [
            "Assistance with official trust Sugam Darshan token counter",
            "Dedicated Sevak escort from corridor entry to sanctum",
            "Hassle-free baggage and footwear custody",
            "Consecrated Gangajal urn and sanctified Bilva prasad"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय परिधान (धोती-कुर्ता / साड़ी)।",
          en: "Traditional Indian modest dress (Kurta-pajama / Saree)."
        },
        idRequirements: {
          hi: "मूल आधार कार्ड / पासपोर्ट अनिवार्य।",
          en: "Original government photo ID mandatory."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व १००% सेवा शुल्क वापसी।",
          en: "100% service fee refund 24 hours prior."
        }
      },
      {
        id: "kv-rudrabhishek",
        name: { hi: "पूजन बुकिंग: काशी विश्वनाथ गंगा-रुद्राभिषेक", en: "Pooja Booking: Kashi Vishwanath Ganga-Rudrabhishek" },
        type: "pooja",
        serviceFee: 2500,
        approxTempleOffering: 2100,
        duration: { hi: "२ घंटे", en: "2 Hours" },
        description: {
          hi: "काशी के प्रकांड वैदिक आचार्यों द्वारा यजमान के नाम-गोत्र से संपूर्ण रुद्राष्टाध्यायी पाठ, मां गंगा के जल व पंचामृत से अभिषेक एवं विशेष रुद्राक्ष संकल्प।",
          en: "Authentic Rudrashtadhyayi recitation by traditional Kashi scholars with gotra sankalp, sacred Ganga water abhishek, and personalized blessings."
        },
        inclusions: {
          hi: [
            "प्रकांड विद्वान आचार्यों द्वारा विधिवत संकल्प",
            "शुद्ध पूजन सामग्री (भस्म, रुद्राक्ष, बेलपत्र, गंगाजल)",
            "पूजन उपरांत रुद्राक्ष माला एवं काशी रक्षा सूत्र",
            "काशी पेड़ा एवं चरणामृत"
          ],
          en: [
            "Learned Kashi Sanskrit scholars with family gotra sankalp",
            "Complete organic Vedic samagri",
            "Blessed Rudraksha mala and Kashi Raksha Sutra",
            "Box of sacred Kashi peda and sanctified charnamrit"
          ]
        },
        dressCode: {
          hi: "पुरुष: धोती-कुर्ता; महिलाएं: साड़ी।",
          en: "Men: Dhoti-kurta; Women: Saree."
        },
        idRequirements: {
          hi: "यजमान का पहचान पत्र।",
          en: "Primary devotee photo ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व सूचना पर पूर्ण वापसी।",
          en: "Full refund with 24 hours notice."
        }
      },
      {
        id: "kv-itra-seva",
        name: { hi: "इत्र सेवा बुकिंग (काशी बाबा विश्वनाथ दिव्य इत्र अर्पण)", en: "Itra (Attar) Seva Booking (Sacred Kashi Attar)" },
        type: "itra",
        serviceFee: 750,
        approxTempleOffering: 350,
        duration: { hi: "४५ मिनट", en: "45 Minutes" },
        description: {
          hi: "काशी विश्वनाथ ज्योतिर्लिंग पर पारंपरिक प्राकृतिक चंदन, गुलाब और खस इत्र का अर्पण एवं यजमान परिवार हेतु सुगंधित प्रसादी शीशी व्यवस्था।",
          en: "Offering of pure natural sandalwood and rose attar onto the sacred Jyotirlinga with sanctified attar souvenir for devotee family."
        },
        inclusions: {
          hi: [
            "प्राकृतिक इत्र शीशी अर्पण",
            "पुजारी द्वारा यजमान के नाम से सुगंध संकल्प",
            "प्रसादी इत्र शीशी यजमान को भेंट",
            "भस्म एवं काशी रक्षा सूत्र"
          ],
          en: [
            "Pure natural attar phial offering",
            "Fragrance sankalp chanted by temple priest",
            "Blessed attar phial gifted back for home",
            "Consecrated Bhasma and sacred thread"
          ]
        },
        dressCode: {
          hi: "सात्विक वस्त्र।",
          en: "Modest dress."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "१२ घंटे पूर्व निःशुल्क रद्दीकरण।",
          en: "Free cancellation 12h before."
        }
      },
      {
        id: "kv-phool-shringar",
        name: { hi: "फूल बंगला व स्वर्णिम शिखर पुष्प शृंगार सेवा", en: "Phool Bangla & Golden Shikhara Floral Seva" },
        type: "phool_bangla",
        serviceFee: 2900,
        approxTempleOffering: 7000,
        duration: { hi: "विशेष तिथि", en: "Special Slot" },
        description: {
          hi: "भगवान विश्वनाथ के गर्भगृह एवं रजत जलाधारी को नीलकमल, चमेली और गुलाब के दिव्य फूलों से सजाने की भव्य पुष्प बंगला सेवा।",
          en: "Grand floral pavilion decoration of the sanctum sanctorum and silver jaladhari using sacred blue lotuses, jasmine, and roses."
        },
        inclusions: {
          hi: [
            "भव्य पुष्प शृंगार प्रबंध",
            "यजमान के नाम से पुष्प संकल्प",
            "परिवार के सदस्यों का विशेष दर्शन",
            "प्रसादी पुष्प माला व प्रसाद"
          ],
          en: [
            "Floral pavilion coordination with temple sevayats",
            "Bespoke family sankalp recitation",
            "Organized viewing access for family",
            "Blessed floral garland and prasad souvenir"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय परिधान।",
          en: "Traditional Indian attire."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee photo ID."
        },
        cancellationPolicy: {
          hi: "४८ घंटे पूर्व रद्दीकरण नियम।",
          en: "48 hours advance notice."
        }
      },
      {
        id: "kv-aarti-bhog",
        name: { hi: "आरती, भोग, प्रसाद सेवा (सप्तर्षि आरती व काशी पेड़ा प्रसादम)", en: "Aarti, Bhog, Prasad Seva (Saptarishi Aarti & Kashi Peda)" },
        type: "bhog_prasad",
        serviceFee: 1100,
        approxTempleOffering: 600,
        duration: { hi: "१.५ घंटे", en: "1.5 Hours" },
        description: {
          hi: "सप्तर्षि आरती अथवा मध्याह्न भोग आरती के समय बाबा विश्वनाथ को विशेष मिष्ठान्न भोग अर्पण एवं सीलबंद गंगाजल व काशी पेड़ा प्रसादम डिब्बा व्यवस्था।",
          en: "Coordination of sacred bhog during Saptarishi Aarti or Midday Bhog Aarti, accompanied by sealed Gangajal container and authentic Kashi peda box."
        },
        inclusions: {
          hi: [
            "भोग अर्पण संकल्प",
            "१ किग्रा प्रामाणिक काशी पेड़ा प्रसाद पेटी",
            "पवित्र गंगाजल सीलबंद पात्र",
            "सुरक्षित पैकिंग व्यवस्था"
          ],
          en: [
            "Bhog sankalp coordination during aarti",
            "1 KG authentic Kashi peda certified prasad box",
            "Sealed holy Gangajal container",
            "Hygienic travel-safe packaging"
          ]
        },
        dressCode: {
          hi: "पारंपरिक भारतीय परिधान।",
          en: "Traditional Indian dress."
        },
        idRequirements: {
          hi: "पहचान पत्र।",
          en: "Devotee ID."
        },
        cancellationPolicy: {
          hi: "२४ घंटे पूर्व पूर्ण वापसी।",
          en: "Full refund 24 hours prior."
        }
      }
    ],
    travelGuide: {
      nearestAirport: {
        name: { hi: "लाल बहादुर शास्त्री अंतरराष्ट्रीय हवाई अड्डा, बाबतपुर (VNS)", en: "Lal Bahadur Shastri International Airport, Babatpur (VNS)" },
        distance: "24 km (~45 मिनट / mins)"
      },
      nearestRailway: {
        name: { hi: "वाराणसी जंक्शन (BSB) / बनारस स्टेशन (BSBS)", en: "Varanasi Junction (BSB) / Banaras (BSBS)" },
        distance: "4.5 km (~18 मिनट / mins)"
      },
      roadConnectivity: {
        hi: "पूर्वांचल एक्सप्रेसवे एवं राष्ट्रीय राजमार्ग १९ (NH 19) से उत्कृष्ट जुड़ाव।",
        en: "Seamlessly connected via NH 19 and Purvanchal Expressway."
      },
      bestTimeToVisit: {
        hi: "अक्टूबर से मार्च (देव दीपावली एवं महाशिवरात्रि विशेष)।",
        en: "October to March (Special: Dev Deepawali & Mahashivratri)."
      }
    },
    dressCodeRules: {
      hi: [
        "गर्भगृह में स्पर्श दर्शन हेतु पुरुषों के लिए धोती-कुर्ता और महिलाओं के लिए साड़ी अनिवार्य है।",
        "मंदिर परिसर में मोबाइल फोन, पेन ड्राइव, इलेक्ट्रॉनिक उपकरण व चमड़े का सामान वर्जित है।",
        "गंगा स्नान उपरांत गीले वस्त्रों में सीधा प्रवेश वर्जित है; सूखे वस्त्र पहनना आवश्यक है।"
      ],
      en: [
        "Dhoti-kurta for men and Saree for women mandatory for Sparsh Darshan in inner sanctum.",
        "Mobile phones, electronics, earphones, and leather belts are prohibited inside.",
        "Dry clothes required after taking a holy dip in the Ganges before entering the Dham."
      ]
    },
    templeRules: {
      hi: [
        "धाम परिसर में प्लास्टिक व पॉलीथीन का उपयोग पूर्णतः वर्जित है।",
        "वरिष्ठ नागरिकों के लिए गंगा घाट से मंदिर तक एस्केलेटर एवं व्हीलचेयर उपलब्ध हैं।",
        "आरती के समय निर्धारित स्थान पर ही बैठें।"
      ],
      en: [
        "Single-use plastic strictly banned across the entire 50,000 sq m Dham complex.",
        "Escalators and wheelchair ramps available from Manikarnika/Lalita Ghats for seniors.",
        "Remain seated in designated enclosures during solemn Aarti recitations."
      ]
    },
    stats: {
      annualPilgrims: { hi: "३ करोड़+ वार्षिक श्रद्धालु", en: "30 Million+ Annual Pilgrims" },
      ancientOrigin: { hi: "अनादि काल / १७८० ई. (अहिल्याबाई होल्कर)", en: "Vedic Era / 1780 CE (Ahilyabai)" },
      avgDarshanTime: { hi: "४५ से ९० मिनट", en: "45 to 90 Minutes (Facilitated)" }
    }
  }
];
