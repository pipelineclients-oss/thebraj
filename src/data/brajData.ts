export interface LocalizedText {
  en: string;
  hi: string;
}

export interface DarshanTimingItem {
  name: LocalizedText;
  summerTime: string;
  winterTime: string;
  description: LocalizedText;
}

export interface BrajDestination {
  id: string;
  slug: string;
  category: 'vrindavan' | 'mathura' | 'govardhan' | 'barsana';
  name: LocalizedText;
  deity: LocalizedText;
  location: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  spiritualSignificance: LocalizedText;
  historyAndOrigin: LocalizedText;
  architecture: LocalizedText;
  image: string;
  gallery: string[];
  establishedYear: string;
  officialTrustName: LocalizedText;
  officialTrustUrl: string;
  dressCode: LocalizedText;
  visitorGuidelines: {
    en: string[];
    hi: string[];
  };
  aartiTimings: DarshanTimingItem[];
  travelInfo: {
    nearestStation: string;
    distanceFromVrindavanCenter: string;
    localTransit: LocalizedText;
  };
}

export interface HistoryMilestone {
  era: string;
  yearDisplay: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  significance: LocalizedText;
  badge: LocalizedText;
}

export interface FestivalEvent {
  id: string;
  name: LocalizedText;
  hinduMonth: LocalizedText;
  typicalSeason: LocalizedText;
  duration: LocalizedText;
  description: LocalizedText;
  rituals: LocalizedText;
  locationsCelebrated: LocalizedText;
  image: string;
  date2026: string;
}

export interface GalleryPhoto {
  id: string;
  title: LocalizedText;
  category: 'temple' | 'architecture' | 'festival' | 'ghat' | 'ritual';
  location: LocalizedText;
  imageUrl: string;
  caption: LocalizedText;
}

export interface CinematicVideo {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  duration: string;
  thumbnailUrl: string;
  description: LocalizedText;
  directorNote: LocalizedText;
}

export interface NewsAnnouncement {
  id: string;
  title: LocalizedText;
  date: string;
  category: 'advisory' | 'announcement' | 'heritage';
  summary: LocalizedText;
  fullContent: LocalizedText;
}

export interface PilgrimTestimonial {
  id: string;
  author: LocalizedText;
  origin: LocalizedText;
  role: LocalizedText;
  quote: LocalizedText;
  visitContext: LocalizedText;
  rating: number;
}

export const BRAJ_DESTINATIONS: BrajDestination[] = [
  {
    id: 'banke-bihari',
    slug: 'shri-banke-bihari-temple',
    category: 'vrindavan',
    name: {
      en: 'Shri Banke Bihari Temple',
      hi: 'श्री बांके बिहारी मंदिर'
    },
    deity: {
      en: 'Lord Krishna in enchanting Tribhanga Posture',
      hi: 'त्रिभंग मुद्रा में मनमोहन श्यामसुंदर'
    },
    location: {
      en: 'Bihari Pura, Vrindavan',
      hi: 'बिहारी पुरा, वृंदावन'
    },
    shortDesc: {
      en: 'The beating heart of Vrindavan devotion, celebrated for its unique non-ringing sanctum and mesmerizing curtain darshan.',
      hi: 'वृंदावन की प्रेम-भक्ति का केंद्र, जहां ठाकुर जी को रीझाने के लिए घंटी नहीं बजाई जाती और पर्दा बार-बार डाला जाता है।'
    },
    fullDesc: {
      en: 'Shri Banke Bihari Temple is one of the seven historic Thakurji shrines of Vrindavan. The deity was manifested from the sacred groves of Nidhivan by the music and intense meditation of Swami Haridas, guru of the legendary Tansen. Inside, Thakurji is worshipped in the mood of a tender child; sudden loud noises such as bells or conches are never sounded, and the curtain is repeatedly opened and closed so that devotees do not become transfixed by the deity’s enchanting black eyes.',
      hi: 'श्री बांके बिहारी मंदिर वृंदावन के सात प्राचीन ठाकुर जी मंदिरों में मूर्धन्य है। यह विग्रह स्वामी हरिदास जी की निधिवन संगीत साधना से प्रकट हुआ था। मंदिर में ठाकुर जी को बाल-भाव से लाड़ लड़ाया जाता है, इसलिए यहां घंटी या शंख की ध्वनि नहीं होती और भक्तों की एकटक दृष्टि से बचाने हेतु पर्दा बार-बार खोला और खींचा जाता है।'
    },
    spiritualSignificance: {
      en: 'Pilgrims believe a sincere glance at Banke Bihari dissolves the burdens of mundane existence and awakens pure spiritual affection (Prema Bhakti).',
      hi: 'भक्तों का विश्वास है कि बांके बिहारी जी के नयनों के दर्शन मात्र से जीव के समस्त क्लेश शांत होते हैं और अलौकिक प्रेम-भक्ति का प्राकट्य होता है।'
    },
    historyAndOrigin: {
      en: 'Originally worshipped at Nidhivan, the deity was moved to the present opulent temple building erected in 1864 CE with contributions from royal patrons of Rajasthan and the Goswami lineage.',
      hi: 'प्रारंभ में यह विग्रह निधिवन में सेवित था। सन् १८६४ में गोस्वामी समाज और राजस्थान के राजाओं के सहयोग से वर्तमान भव्य राजस्थani हवेली मंदिर का निर्माण हुआ।'
    },
    architecture: {
      en: 'Classic 19th-century Rajasthani haveli architecture with carved arched pavilions, sandstone filigree, ornate marble flooring, and an expansive open prayer courtyard.',
      hi: 'विशाल राजस्थानी हवेली स्थापत्य, नक्काशीदार मेहराबदार झरोखे, संगमरमर का अलंकृत फर्श और उत्सवमय खुला प्रार्थना प्रांगण।'
    },
    image: '/src/assets/images/temple_bankebihari_1793587891230.jpg',
    gallery: [
      '/src/assets/images/temple_bankebihari_1793587891230.jpg',
      '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg'
    ],
    establishedYear: '1864 CE (Idol: 16th Century)',
    officialTrustName: {
      en: 'Shri Banke Bihari Ji Mandir Sevayat Committee',
      hi: 'श्री बांके बिहारी मंदिर प्रबंध एवं सेवायत समाज'
    },
    officialTrustUrl: 'https://shribankebihari.com',
    dressCode: {
      en: 'Modest traditional Indian attire recommended (Kurta-pajama, Saree, Salwar kameez). Sleeveless shirts and short pants are discouraged.',
      hi: 'शालीन एवं सात्विक पारंपरिक परिधान (कुर्ता-पायजामा, धोती, साड़ी, सलवार सूट)। पश्चिमी छोटे वस्त्र वर्जित हैं।'
    },
    visitorGuidelines: {
      en: [
        'Beware of local monkeys who snatch eyeglasses, phones, and prasad bags. Keep spectacles safely inside pockets.',
        'No cameras or videography permitted inside the sanctum area.',
        'Deposit footwear at the authorized municipal cloakrooms before entering the narrow alleys.',
        'Senior citizens are advised to utilize early morning hours or reserve wheelchair support.'
      ],
      hi: [
        'वृंदावन के चंचल बंदरों से चश्मे, मोबाइल व प्रसाद की थैली सुरक्षित रखें। चश्मा जेब में रखें।',
        'गर्भगृह के भीतर वीडियोग्राफी एवं फोटोग्राफी पूर्णतः वर्जित है।',
        'गलियों में प्रवेश से पूर्व अधिकृत जूता स्टैंड पर जूते-चप्पल सुरक्षित रखें।',
        'वरिष्ठ नागरिकों को प्रातःकालीन शांतिपूर्ण समय में दर्शन करने का परामर्श दिया जाता है।'
      ]
    },
    aartiTimings: [
      {
        name: { en: 'Shringar Aarti', hi: 'शृंगार आरती' },
        summerTime: '07:45 AM',
        winterTime: '08:45 AM',
        description: {
          en: 'First morning darshan after Thakurji is adorned with fragrant flowers and jewels.',
          hi: 'ठाकुर जी के मनमोहक पुष्प व आभूषण शृंगार के उपरांत प्रथम प्रभात दर्शन।'
        }
      },
      {
        name: { en: 'Rajbhog Aarti', hi: 'राजभोग आरती' },
        summerTime: '11:55 AM',
        winterTime: '12:55 PM',
        description: {
          en: 'Grand midday feast offering followed by afternoon repose (sanctum closes).',
          hi: 'दोपहर का महाभोग अर्पण जिसके उपरांत ठाकुर जी के विश्राम हेतु कपाट बंद होते हैं।'
        }
      },
      {
        name: { en: 'Utthapan Darshan', hi: 'उत्थापन दर्शन' },
        summerTime: '05:30 PM',
        winterTime: '04:30 PM',
        description: {
          en: 'Evening sanctum opening as Thakurji awakens from afternoon rest.',
          hi: 'संध्याकालीन दर्शन प्रारंभ जब ठाकुर जी विश्राम से जागते हैं।'
        }
      },
      {
        name: { en: 'Shayan Aarti', hi: 'शयन आरती' },
        summerTime: '09:25 PM',
        winterTime: '08:25 PM',
        description: {
          en: 'Final twilight lullaby and prayers before night rest begins.',
          hi: 'रात्रि विश्राम से पूर्व अंतिम आरती एवं पावन प्रार्थना।'
        }
      }
    ],
    travelInfo: {
      nearestStation: 'Mathura Junction (12 km)',
      distanceFromVrindavanCenter: '0.8 km from Vrindavan bus stand',
      localTransit: {
        en: 'Battery e-rickshaws available from parking bays directly to VIP gate lane.',
        hi: 'पार्किंग क्षेत्र से मंदिर तक सुलभ ई-रिक्शा सेवा उपलब्ध।'
      }
    }
  },
  {
    id: 'radha-raman',
    slug: 'shri-radha-raman-temple',
    category: 'vrindavan',
    name: {
      en: 'Shri Radha Raman Temple',
      hi: 'श्री राधा रमण मंदिर'
    },
    deity: {
      en: 'Self-manifested Shaligram deity of Lord Krishna',
      hi: 'शालिग्राम शिला से स्वयंभू प्रकट श्री राधा रमण जी'
    },
    location: {
      en: 'Near Nidhivan, Vrindavan',
      hi: 'निधिवन के समीप, वृंदावन'
    },
    shortDesc: {
      en: 'A 500-year-old untouched Gaudiya Vaishnava heritage shrine with an unbroken sacred kitchen fire burning since 1542 CE.',
      hi: '५०० वर्षों से निरंतर प्रज्वलित अखंड रसोई अग्नि और शुद्ध वैदिक परंपराओं से युक्त पावन गौड़ीय वैष्णव धाम।'
    },
    fullDesc: {
      en: 'Established in 1542 CE by Srila Gopala Bhatta Goswami, one of the revered Six Goswamis of Vrindavan. The deity self-manifested from a Damodara Shaligram Shila on the auspicious Vaishakha Purnima day. Uniquely, the deity of Radha Rani is not physically carved alongside Him; instead, Her presence is venerated through a sacred silver crown placed to His left. The cooking fire in the temple kitchen has burned continuously for over 480 years without ever being extinguished or reignited with matches.',
      hi: 'इस पावन धाम की स्थापना १५४२ ई. में षड्गोस्वामियों में पूज्य श्रील गोपाल भट्ट गोस्वामी जी ने की थी। वैशाख पूर्णिमा को दामोदर शालिग्राम शिला से श्री राधा रमण जी स्वयंभू प्रकट हुए थे। यहां श्री राधा रानी की मूर्ति नहीं है, अपितु उनके वाम भाग में स्वर्ण-मुकुट रखकर उनकी नित्य उपस्थिति की पूजा होती है। मंदिर की रसोई में पिछले ४८० वर्षों से अखंड वैदिक अग्नि जल रही है।'
    },
    spiritualSignificance: {
      en: 'Revered as the highest embodiment of aesthetic purity, uncompromised Vedic seva protocols, and intimate spontaneous devotion.',
      hi: 'वैदिक सेवा मर्यादा, शास्त्रीय संगीत एवं सात्विक शुद्धता का सर्वोच्च आध्यात्मिक केंद्र।'
    },
    historyAndOrigin: {
      en: 'Surviving through historical turmoils because of its modest, unassuming stone courtyard, it houses sacred relics of Gopala Bhatta Goswami including his original wooden seat and rosary.',
      hi: '५०० वर्षों के इतिहास में यह मंदिर अपनी प्राचीन मर्यादा में अक्षुण्ण रहा। यहां गोपाल भट्ट गोस्वामी जी की पवित्र गद्दी व काष्ठ माला सुरक्षित है।'
    },
    architecture: {
      en: 'Historic carved red sandstone courtyard with delicate floral friezes, open-air sanctum vista, and tranquil traditional Gaudiya cloister design.',
      hi: 'प्राचीन लाल बलुआ पत्थर की नक्काशीदार मेहराबें, पारंपरिक खुला प्रांगण और प्रशांत आश्रम स्थापत्य।'
    },
    image: '/src/assets/images/temple_radharaman_1793632396400.jpg',
    gallery: [
      '/src/assets/images/temple_radharaman_1793632396400.jpg',
      '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg'
    ],
    establishedYear: '1542 CE',
    officialTrustName: {
      en: 'Shri Radha Raman Mandir Goswami Trust',
      hi: 'श्री राधा रमण मंदिर गोस्वामी न्यास'
    },
    officialTrustUrl: 'https://radharaman.org',
    dressCode: {
      en: 'Traditional Indian clothing. Western clothes strictly discouraged during aarti.',
      hi: 'पारंपरिक भारतीय परिधान। सात्विक धोती-कुर्ता या साड़ी।'
    },
    visitorGuidelines: {
      en: [
        'The sacred kitchen is strictly private; no unauthorized entry allowed.',
        'Devotees should sit peacefully in the courtyard to absorb the melodious classical padavali singing.',
        'Silence mobile phones to preserve the contemplative sanctuary atmosphere.'
      ],
      hi: [
        'अखंड रसोई अत्यंत पवित्र है; वहां किसी बाहरी व्यक्ति का प्रवेश वर्जित है।',
        'प्रांगण में शांतिपूर्वक बैठकर शास्त्रीय पदावली संकीर्तन का रसास्वादन करें।',
        'मंदिर की आध्यात्मिक शांति बनाए रखने हेतु मोबाइल मौन रखें।'
      ]
    },
    aartiTimings: [
      {
        name: { en: 'Mangala Aarti', hi: 'मंगला आरती' },
        summerTime: '04:00 AM',
        winterTime: '05:30 AM',
        description: {
          en: 'Sublime early-morning prayers with ancient Sanskrit verses and conch sounds.',
          hi: 'ब्रह्ममुहूर्त में पावन संस्कृत स्तोत्र एवं शंख ध्वनि के साथ प्रथम आरती।'
        }
      },
      {
        name: { en: 'Shringar & Darshan', hi: 'शृंगार एवं दर्शन' },
        summerTime: '08:30 AM',
        winterTime: '09:00 AM',
        description: {
          en: 'Elaborate morning ornamentation with pure fragrant tulsi and silver crowns.',
          hi: 'पवित्र तुलसी दल, इत्र एवं रजत मुकुट से अलौकिक शृंगार दर्शन।'
        }
      },
      {
        name: { en: 'Rajbhog Aarti', hi: 'राजभोग आरती' },
        summerTime: '12:15 PM',
        winterTime: '12:45 PM',
        description: {
          en: 'Bhog cooked exclusively on the 480-year-old unbroken sacred fire.',
          hi: 'अखंड पवित्र अग्नि पर निर्मित शुद्ध महाप्रसाद का भोग अर्पण।'
        }
      },
      {
        name: { en: 'Sandhya & Shayan Aarti', hi: 'संध्या व शयन आरती' },
        summerTime: '09:00 PM',
        winterTime: '08:00 PM',
        description: {
          en: 'Evening camphor offering and lullaby singing before sanctum closure.',
          hi: 'कपूर आरती एवं ठाकुर जी के रात्रि विश्राम की पावन पदावली।'
        }
      }
    ],
    travelInfo: {
      nearestStation: 'Mathura Junction (11 km)',
      distanceFromVrindavanCenter: '1.2 km from main market',
      localTransit: {
        en: 'Accessible by foot or cycle-rickshaw through the historic heritage alleyways.',
        hi: 'ऐतिहासिक धरोहर कुंज-गलियों से पैदल अथवा साइकिल रिक्शा द्वारा सुलभ।'
      }
    }
  },
  {
    id: 'prem-mandir',
    slug: 'prem-mandir-vrindavan',
    category: 'vrindavan',
    name: {
      en: 'Prem Mandir (Temple of Divine Love)',
      hi: 'प्रेम मंदिर (दिव्य प्रेम का मंदिर)'
    },
    deity: {
      en: 'Shri Radha Krishna & Shri Sita Rama',
      hi: 'श्री राधा कृष्ण एवं श्री सीता राम'
    },
    location: {
      en: 'Chhatikara Road, Raman Reti, Vrindavan',
      hi: 'छटीकरा मार्ग, रमण रेती, वृंदावन'
    },
    shortDesc: {
      en: 'A modern architectural wonder sculpted in pure Italian Carrara marble, renowned for illuminated musical fountains and life-sized dioramas.',
      hi: 'इटालियन करारा संगमरमर से निर्मित आधुनिक स्थापत्य का चमत्कार, जो संगीतमय फव्वारे और जीवंत झांकियों के लिए विख्यात है।'
    },
    fullDesc: {
      en: 'Inaugurated in 2012 by spiritual master Jagadguru Shri Kripalu Ji Maharaj, Prem Mandir stands on 54 pristine acres. Constructed entirely of 30,000 tons of pure Italian white Carrara marble by 1,000 skilled Rajasthani artisans over 11 years. The temple features 80 exquisitely carved panels depicting the pastimes of Radha Krishna on the first floor and Sita Rama on the upper level. At twilight, dynamic color-changing LED lighting transforms the marble facade into a radiant jewel.',
      hi: 'जगद्गुरु श्री कृपालु जी महाराज द्वारा २०१२ में लोकार्पित यह मंदिर ५४ एकड़ में फैला है। १,००० कुशल शिल्पकारों द्वारा ११ वर्षों में ३०,००० टन इटालियन श्वेत संगमरमर से इसका निर्माण हुआ। प्रथम तल पर श्री राधा-कृष्ण और द्वितीय तल पर श्री सीता-राम के भव्य दर्शन हैं। संध्या वेला में बहुरंगी प्रकाश से यह संगमरमरी मंदिर जगमगा उठता है।'
    },
    spiritualSignificance: {
      en: 'Celebrates the philosophy of unconditional divine love (Nishkam Prema) accessible to all souls irrespective of background.',
      hi: 'बिना किसी भेद के समस्त मानवता के लिए निष्काम दिव्य प्रेम का संदेश देने वाला पावन केंद्र।'
    },
    historyAndOrigin: {
      en: 'Foundation stone laid in 2001; opened to the public in February 2012 after more than a decade of meticulous stone masonry.',
      hi: 'वर्ष २००१ में शिलान्यास और फरवरी २०१२ में जनता हेतु भव्य लोकार्पण हुआ।'
    },
    architecture: {
      en: 'Grand Nagara-style marble structure measuring 125 ft high, 122 ft wide, and 190 ft long, adorned with intricate floral inlays, carved peacocks, and sprawling gardens.',
      hi: '१२५ फीट ऊंचा भव्य नागर शैली का संगमरमरी शिखर, अलंकृत नक्काशी, मोर आकृतियां और मनोरम हरित उद्यान।'
    },
    image: '/src/assets/images/temple_prem_mandir_1793632396011.jpg',
    gallery: [
      '/src/assets/images/temple_prem_mandir_1793632396011.jpg',
      '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg'
    ],
    establishedYear: '2012 CE',
    officialTrustName: {
      en: 'Jagadguru Kripalu Parishat (JKP)',
      hi: 'जगद्गुरु कृपालु परिषत्'
    },
    officialTrustUrl: 'https://www.jkp.org.in',
    dressCode: {
      en: 'Modest dignified attire required. Shorts and sleeveless tops strictly prohibited.',
      hi: 'शालीन परिधान अनिवार्य। शॉर्ट्स एवं स्लीवलेस वस्त्रों पर प्रवेश निषेध है।'
    },
    visitorGuidelines: {
      en: [
        'Musical fountain light show operates every evening from 07:30 PM to 08:00 PM.',
        'Spacious free parking facility and golf carts available for senior citizens.',
        'No cameras or drone photography permitted inside the sanctum hall.',
        'Clean satvik food court and canteen available on premises.'
      ],
      hi: [
        'संगीतमय फव्वारा लाइट शो प्रतिदिन सायं ०७:३० से ०८:०० बजे तक आयोजित होता है।',
        'वरिष्ठ नागरिकों हेतु गोल्फ कार्ट एवं विशाल वाहन पार्किंग सुविधा उपलब्ध है।',
        'गर्भगृह के अंदर फोटोग्राफी प्रतिबंधित है।',
        'परिसर में स्वच्छ सात्विक जलपान गृह उपलब्ध है।'
      ]
    },
    aartiTimings: [
      {
        name: { en: 'Morning Aarti & Parikrama', hi: 'प्रातः आरती व परिक्रमा' },
        summerTime: '05:30 AM',
        winterTime: '05:30 AM',
        description: {
          en: 'Dawn prayers as the temple gardens awaken with spiritual chants.',
          hi: 'प्रभात वेला में दिव्य संकीर्तन एवं मंदिर परिक्रमा।'
        }
      },
      {
        name: { en: 'Bhog Aarti', hi: 'भोग आरती' },
        summerTime: '12:00 PM',
        winterTime: '12:00 PM',
        description: {
          en: 'Midday sanctum offering followed by afternoon closure.',
          hi: 'दोपहर का पावन भोग जिसके उपरांत कपाट बंद होते हैं।'
        }
      },
      {
        name: { en: 'Evening Darshan & Illumination', hi: 'सायं दर्शन व दीपोत्सव' },
        summerTime: '04:30 PM',
        winterTime: '04:30 PM',
        description: {
          en: 'Evening gates open; spectacular dynamic architectural LED lighting begins at sunset.',
          hi: 'संध्याकालीन दर्शन प्रारंभ; सूर्यास्त पर मंदिर की भव्य रंग-बिरंगी रोशनी प्रारंभ होती है।'
        }
      },
      {
        name: { en: 'Shayan Aarti', hi: 'शयन आरती' },
        summerTime: '08:30 PM',
        winterTime: '08:30 PM',
        description: {
          en: 'Final adoration prayer before the main gates close for the night.',
          hi: 'रात्रि विश्राम से पूर्व अंतिम मंगला आरती।'
        }
      }
    ],
    travelInfo: {
      nearestStation: 'Mathura Junction (13 km)',
      distanceFromVrindavanCenter: '2 km on Chhatikara-Vrindavan main road',
      localTransit: {
        en: 'Directly on the main arterial road, accessible by car, cab, and auto.',
        hi: 'मुख्य मार्ग पर स्थित, कार, टैक्सी व ई-रिक्शा द्वारा सीधा सुलभ।'
      }
    }
  },
  {
    id: 'govardhan-hill',
    slug: 'sacred-govardhan-hill-mansi-ganga',
    category: 'govardhan',
    name: {
      en: 'Govardhan Hill, Mansi Ganga & Radha Kund',
      hi: 'श्री गिरिराज गोवर्धन, मानसी गंगा एवं राधा कुंड'
    },
    deity: {
      en: 'Giriraj Ji (Lord Krishna as the Sacred Hill)',
      hi: 'गिरिराज महाराज (स्वयं श्री कृष्ण का स्वरूप)'
    },
    location: {
      en: 'Govardhan, Mathura District',
      hi: 'गोवर्धन, मथुरा जिला'
    },
    shortDesc: {
      en: 'The celebrated 21 km sacred circumambulation circuit that Lord Krishna lifted on His little finger to shelter Braj devotees.',
      hi: '२१ किलोमीटर की पावन परिक्रमा परिपथ, जिसे भगवान श्री कृष्ण ने इंद्र के कोप से ब्रजवासियों की रक्षा हेतु कनिष्ठिका पर उठाया था।'
    },
    fullDesc: {
      en: 'Govardhan (meaning "nourisher of the cows") is revered across India as non-different from Lord Krishna Himself. According to Shrimad Bhagavatam, a young seven-year-old Krishna lifted this mighty sandstone hill on the tip of His little finger for seven days and seven nights to protect the inhabitants of Braj from the devastating storm unleashed by Indra. Millions of pilgrims undertake the 21 km barefoot parikrama around Govardhan, bathing in the sacred waters of Mansi Ganga and offering deep reverence at Radha Kund and Shyam Kund.',
      hi: 'गोवर्धन पर्वत को साक्षात श्री कृष्ण का स्वरूप माना जाता है। श्रीमद्भागवत के अनुसार सात वर्ष के बालक कृष्ण ने इंद्र के प्रलयंकारी तूफान से ब्रज की रक्षा हेतु इस पर्वत को सात दिन और सात रात तक अपनी कनिष्ठिका अंगुली पर उठाए रखा था। लाखों श्रद्धालु प्रतिवर्ष २१ किमी की नंगे पांव गिरिराज परिक्रमा करते हैं और मानसी गंगा, राधा कुंड व श्याम कुंड के पावन जल का स्पर्श करते हैं।'
    },
    spiritualSignificance: {
      en: 'Completing the Govardhan Parikrama is believed to bestow supreme spiritual merit and fulfill all heartfelt noble desires.',
      hi: 'गिरिराज जी की परिक्रमा से समस्त मनोकामनाएं पूर्ण होती हैं और जीवन में भक्ति का प्रकाश फैलता है।'
    },
    historyAndOrigin: {
      en: 'Described in ancient Puranas; popularized by Chaitanya Mahaprabhu and Vallabhacharya in the 16th century who instituted the grand Annakut festival.',
      hi: 'प्राचीन पुराणों में वर्णित; १६वीं शताब्दी में महाप्रभु और वल्लभाचार्य जी ने यहां भव्य अन्नकूट महोत्सव की परंपरा स्थापित की।'
    },
    architecture: {
      en: 'Natural sandstone ridge adorned with ancient stepwells (kunds), historical stone chhatris of Bharatpur kings at Kusum Sarovar, and historic ashrams.',
      hi: 'प्राकृतिक बलुआ पत्थर की पर्वतमाला, कुसुम सरोवर की भरतपुर राजघराने की नक्काशीदार छतरियां और प्राचीन कुंड।'
    },
    image: '/src/assets/images/braj_govardhan_hill_1793632396628.jpg',
    gallery: [
      '/src/assets/images/braj_govardhan_hill_1793632396628.jpg',
      '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg'
    ],
    establishedYear: 'Vedic Antiquity',
    officialTrustName: {
      en: 'Govardhan Temple Trust & UP Braj Teerth Vikas Parishad',
      hi: 'गोवर्धन मंदिर ट्रस्ट एवं उप्र ब्रज तीर्थ विकास परिषद'
    },
    officialTrustUrl: 'https://brajteerth.up.gov.in',
    dressCode: {
      en: 'Simple comfortable walking clothes. Traditional dress preferred.',
      hi: 'परिक्रमा हेतु आरामदायक सात्विक परिधान।'
    },
    visitorGuidelines: {
      en: [
        'Total walking distance of 7 Kos (~21 km); takes 5-7 hours on foot.',
        'Battery golf carts and e-rickshaws available for senior citizens and disabled pilgrims.',
        'Begin parikrama clockwise at Mansi Ganga, Dan Ghati, or Jatipura.',
        'Night parikrama is popular in summer months to avoid extreme daytime heat.'
      ],
      hi: [
        'संपूर्ण परिक्रमा ७ कोस (~२१ किमी) की है, जिसमें पैदल ५ से ७ घंटे का समय लगता है।',
        'वरिष्ठ नागरिकों हेतु अधिकृत गोल्फ कार्ट एवं ई-रिक्शा की सुविधा उपलब्ध है।',
        'परिक्रमा की शुरुआत मानसी गंगा, दानघाटी या जतीपुरा से दक्षिणावर्त की जाती है।',
        'ग्रीष्मकाल में धूप से बचने हेतु रात्रि परिक्रमा अत्यंत लोकप्रिय है।'
      ]
    },
    aartiTimings: [
      {
        name: { en: 'Dan Ghati Mangala Aarti', hi: 'दानघाटी मंगला आरती' },
        summerTime: '05:00 AM',
        winterTime: '05:30 AM',
        description: {
          en: 'Bathing of the sacred rock with pure cow milk and saffron.',
          hi: 'शुद्ध गोदुग्ध एवं केसर से गिरिराज शिला का महाअभिषेक।'
        }
      },
      {
        name: { en: 'Doodh Dhara Offering', hi: 'दूध धारा अर्पण' },
        summerTime: 'All Day',
        winterTime: 'All Day',
        description: {
          en: 'Continuous milk stream poured during circumambulation by devotees.',
          hi: 'श्रद्धालुओं द्वारा परिक्रमा मार्ग में निरंतर दूध की धारा अर्पण।'
        }
      },
      {
        name: { en: 'Sandhya Maha Aarti', hi: 'संध्या महाआरती' },
        summerTime: '07:30 PM',
        winterTime: '07:00 PM',
        description: {
          en: 'Evening lamp ceremony at Dan Ghati & Mansi Ganga with 108 lamps.',
          hi: 'दानघाटी व मानसी गंगा तट पर १०८ दीपकों से भव्य संध्या महाआरती।'
        }
      }
    ],
    travelInfo: {
      nearestStation: 'Mathura Junction (24 km)',
      distanceFromVrindavanCenter: '22 km via Govardhan-Vrindavan Road',
      localTransit: {
        en: 'Regular buses, private cabs, and shared autos connect Vrindavan to Govardhan.',
        hi: 'वृंदावन से गोवर्धन हेतु नियमित बसें, निजी टैक्सी एवं ऑटो उपलब्ध।'
      }
    }
  },
  {
    id: 'barsana-radha-rani',
    slug: 'shri-radha-rani-temple-barsana',
    category: 'barsana',
    name: {
      en: 'Shri Radha Rani Temple (Ladli Ji Mandir)',
      hi: 'श्री राधा रानी मंदिर (लाडली जी मंदिर), बरसाना'
    },
    deity: {
      en: 'Shri Radha Rani (Vrishabhanu Dulari)',
      hi: 'श्री राधा रानी (वृषभानु नंदिनी लाडली जी)'
    },
    location: {
      en: 'Bhanugarh Hill, Barsana',
      hi: 'भानुगढ़ पहाड़ी, बरसाना'
    },
    shortDesc: {
      en: 'The eternal hilltop abode of Shri Radha overlooking the verdant Braj plains, home to the world-famous Lathmar Holi.',
      hi: 'भानुगढ़ पर्वत पर स्थित श्री राधा रानी का पावन महल-मंदिर, जो विश्वप्रसिद्ध लट्ठमार होली का उद्गम स्थल है।'
    },
    fullDesc: {
      en: 'Perched atop Bhanugarh peak, Shri Radha Rani Temple (affectionately known as Ladli Ji Mandir) is the spiritual epicenter of worship dedicated to Shri Radha, the eternal divine consort of Krishna. Built around 1675 CE by Raja Veer Singh of Orchha using hand-chiseled red and yellow sandstone. To reach the sanctum, pilgrims climb approximately 250 stone stairs or utilize the modern ropeway cable car. Barsana is internationally renowned for its colorful Lathmar Holi where women playfully beat men\'s shields with wooden staves.',
      hi: 'भानुगढ़ पहाड़ी के शिखर पर स्थित लाडली जी मंदिर श्री राधा रानी की भक्ति का परम धाम है। ओरछा के राजा वीर सिंह देव ने १६७५ ई. के आसपास लाल व पीले बलुआ पत्थर से इस महल-शैली के मंदिर का निर्माण कराया था। यहां पहुंचने हेतु लगभग २५० सीढ़ियां अथवा आधुनिक रोपवे की सुविधा है। बरसाना अपनी ऐतिहासिक लट्ठमार होली के लिए विश्वविख्यात है।'
    },
    spiritualSignificance: {
      en: 'Devotees believe one cannot enter the innermost mysteries of Krishna\'s grace without first taking shelter of Shri Radha at Barsana.',
      hi: 'मान्यता है कि बिना श्री राधा रानी की कृपा के श्री कृष्ण का सान्निध्य प्राप्त नहीं हो सकता; बरसाना भक्ति का उद्गम है।'
    },
    historyAndOrigin: {
      en: 'Reconstructed during the Bundela renaissance; historically preserved by local Goswamis and celebrated in the devotional poetry of Surdas and Hariram Vyas.',
      hi: 'बुंदेला काल में भव्य निर्माण; सूरदास व हरिराम व्यास के पदों में बरसाना की पावन महिमा गाई गई है।'
    },
    architecture: {
      en: 'Palatial Rajput-Mughal fusion architecture with soaring sandstone domes, arched pillared verandas, and a 360-degree panoramic view of Braj Bhumi.',
      hi: 'राजपूत स्थापत्य शैली के भव्य गुंबद, अलंकृत स्तंभ, विस्तृत परिक्रमा बालकनी और संपूर्ण ब्रज भूमि का विहंगम दृश्य।'
    },
    image: '/src/assets/images/hero_divya_yatra_1793587889227.jpg',
    gallery: [
      '/src/assets/images/hero_divya_yatra_1793587889227.jpg',
      '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg'
    ],
    establishedYear: '1675 CE',
    officialTrustName: {
      en: 'Shri Ladli Ji Mandir Trust, Barsana',
      hi: 'श्री लाडली जी मंदिर प्रबंध न्यास, बरसाना'
    },
    officialTrustUrl: 'https://brajteerth.up.gov.in/barsana',
    dressCode: {
      en: 'Traditional Indian clothing. Respectful attire mandatory.',
      hi: 'पारंपरिक भारतीय पोशाक। सात्विक शालीन वस्त्र अनिवार्य।'
    },
    visitorGuidelines: {
      en: [
        'Modern passenger ropeway (cable car) operates daily for elderly devotees.',
        'Radhashtami and Lathmar Holi witness immense crowds; plan visit well in advance.',
        'Enjoy scenic sunrise or sunset vistas over the Braj countryside from the terrace.'
      ],
      hi: [
        'वरिष्ठ नागरिकों हेतु आधुनिक पैसेंजर रोपवे (केबल कार) की सुविधा प्रतिदिन उपलब्ध है।',
        'राधाष्टमी एवं लट्ठमार होली पर भारी भीड़ रहती है; अग्रिम योजना बनाएं।',
        'मंदिर की छत से प्रातःकाल एवं संध्याकाल का मनोरम दृश्य अवश्य देखें।'
      ]
    },
    aartiTimings: [
      {
        name: { en: 'Mangala Aarti', hi: 'मंगला आरती' },
        summerTime: '05:00 AM',
        winterTime: '05:30 AM',
        description: {
          en: 'Bhakti awakening prayers atop the hill as the valley echoes with Radhe Radhe.',
          hi: 'पहाड़ी पर प्रभात बेला में राधे-राधे की पावन ध्वनि के साथ प्रथम आरती।'
        }
      },
      {
        name: { en: 'Rajbhog Aarti', hi: 'राजभोग आरती' },
        summerTime: '12:00 PM',
        winterTime: '12:00 PM',
        description: {
          en: 'Royal feast offering featuring traditional Braj delicacies.',
          hi: 'लाडली जी को पारंपरिक ब्रज व्यंजनों का राजसी भोग।'
        }
      },
      {
        name: { en: 'Sandhya Aarti', hi: 'संध्या आरती' },
        summerTime: '07:30 PM',
        winterTime: '07:00 PM',
        description: {
          en: 'Twilight lamp offering with resonant bell rhythms.',
          hi: 'दीप प्रज्वलन एवं घंटे-घड़ियाल के साथ संध्या वंदन।'
        }
      }
    ],
    travelInfo: {
      nearestStation: 'Mathura Junction (45 km) / Kosi Kalan (20 km)',
      distanceFromVrindavanCenter: '42 km via Chhatikara-Barsana Road',
      localTransit: {
        en: 'Cabs and buses ply regularly from Mathura and Vrindavan.',
        hi: 'मथुरा और वृंदावन से नियमित टैक्सी एवं रोडवेज बसें उपलब्ध।'
      }
    }
  },
  {
    id: 'krishna-janmabhoomi',
    slug: 'shri-krishna-janmabhoomi-mathura',
    category: 'mathura',
    name: {
      en: 'Shri Krishna Janmabhoomi Temple',
      hi: 'श्री कृष्ण जन्मभूमि मंदिर, मथुरा'
    },
    deity: {
      en: 'Lord Krishna (Birthplace Sanctum)',
      hi: 'भगवान श्री कृष्ण (कारागार गर्भ-गृह)'
    },
    location: {
      en: 'Deeg Gate, Mathura',
      hi: 'डीग गेट, मथुरा'
    },
    shortDesc: {
      en: 'The sacred prison cell where Lord Krishna manifested over 5,000 years ago at midnight in ancient Mathura.',
      hi: 'वह पावन कारागार जहां ५,००० वर्ष पूर्व मध्यरात्रि में कंस के बंदीगृह में भगवान श्री कृष्ण का प्राकट्य हुआ था।'
    },
    fullDesc: {
      en: 'The Shri Krishna Janmabhoomi complex is built around the historic stone prison cell (Garbha Griha) where Devaki and Vasudeva were imprisoned by the tyrant king Kamsa. Archaeological excavations at the site have unearthed antiquities dating back to the 6th century BCE and the Kushana Empire. The modern complex houses the Keshavdeva Temple, the ornate Bhagavat Bhavan, and the sacred Potra Kund stepwell where the infant Lord’s clothes were washed.',
      hi: 'श्री कृष्ण जन्मभूमि वह पावन स्थल है जहां कंस के कारागार में माता देवकी और वासुदेव के यहां भगवान श्री कृष्ण का जन्म हुआ था। यहां हुए पुरातात्विक उत्खनन में ईसा पूर्व छठी शताब्दी और कुषाण काल के अवशेष प्राप्त हुए हैं। वर्तमान विशाल परिसर में प्राचीन कारागार गर्भगृह, भव्य भागवत भवन, केशवदेव मंदिर और पोतरा कुंड स्थित हैं।'
    },
    spiritualSignificance: {
      en: 'The epicenter of global Krishna consciousness; circumambulating the birth cell is considered a life-transforming act of piety.',
      hi: 'भगवान के प्राकट्य का मूल केंद्र; इस पावन धरा के दर्शन से जीवन धन्य हो जाता है।'
    },
    historyAndOrigin: {
      en: 'First temple built by Krishna’s great-grandson Vajranabha; rebuilt by Gupta rulers, Chandragupta II, and modernized by the Dalmia and Birla trusts in the 1950s.',
      hi: 'प्रथम मंदिर का निर्माण श्री कृष्ण के प्रपौत्र वज्रनाभ ने कराया था; आधुनिक समय में बिड़ला व डालमिया ट्रस्टों द्वारा इसका भव्य पुनरुद्धार हुआ।'
    },
    architecture: {
      en: 'Imposing classical stone temple architecture with lofty spires, marble murals of the Bhagavad Gita, and carved red sandstone gateways.',
      hi: 'भव्य नागर शैली का विशाल मंदिर, संगमरमर पर उत्कीर्ण संपूर्ण श्रीमद्भगवद्गीता के १८ अध्याय और नक्काशीदार द्वार।'
    },
    image: '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg',
    gallery: [
      '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg',
      '/src/assets/images/temple_prem_mandir_1793632396011.jpg'
    ],
    establishedYear: 'Ancient Antiquity (Rebuilt 1965 CE)',
    officialTrustName: {
      en: 'Shri Krishna Janmasthan Seva Sansthan',
      hi: 'श्री कृष्ण जन्मस्थान सेवा संस्थान, मथुरा'
    },
    officialTrustUrl: 'https://brajteerth.up.gov.in/mathura',
    dressCode: {
      en: 'Modest Indian clothing. Strict security checks at entry.',
      hi: 'सभ्य एवं शालीन परिधान। प्रवेश द्वार पर गहन सुरक्षा जांच होती है।'
    },
    visitorGuidelines: {
      en: [
        'Strict security regulations: Mobile phones, smart watches, bags, and electronic items are strictly prohibited inside.',
        'Free secure electronic lockers provided at the main entrance gate.',
        'Carry a physical government identity proof (Aadhaar or Passport).'
      ],
      hi: [
        'कड़ी सुरक्षा व्यवस्था: मोबाइल फोन, स्मार्ट वॉच, पर्स, कैमरा आदि अंदर ले जाना पूर्णतः प्रतिबंधित है।',
        'मुख्य द्वार पर निःशुल्क सुरक्षित डिजिटल लॉकर उपलब्ध हैं।',
        'मूल सरकारी पहचान पत्र (आधार कार्ड आदि) साथ रखें।'
      ]
    },
    aartiTimings: [
      {
        name: { en: 'Mangala Aarti', hi: 'मंगला आरती' },
        summerTime: '05:00 AM',
        winterTime: '05:30 AM',
        description: {
          en: 'First morning prayer in the sacred birth sanctum.',
          hi: 'पवित्र गर्भ-गृह में भोर की प्रथम आरती।'
        }
      },
      {
        name: { en: 'Makhan Bhog Aarti', hi: 'माखन भोग आरती' },
        summerTime: '08:00 AM',
        winterTime: '08:30 AM',
        description: {
          en: 'Fresh butter and sugar candy offering to Baby Krishna.',
          hi: 'बाल कृष्ण को ताजा माखन-मिश्री का पावन भोग।'
        }
      },
      {
        name: { en: 'Sandhya Aarti', hi: 'संध्या आरती' },
        summerTime: '07:00 PM',
        winterTime: '06:30 PM',
        description: {
          en: 'Evening temple adoration with full choral accompaniment.',
          hi: 'सामूहिक संकीर्तन के साथ भव्य संध्या आरती।'
        }
      }
    ],
    travelInfo: {
      nearestStation: 'Mathura Junction (3 km)',
      distanceFromVrindavanCenter: '11 km via Mathura-Vrindavan Road',
      localTransit: {
        en: 'City autos, e-rickshaws, and app-based cabs available 24/7.',
        hi: 'शहर के ऑटो, ई-रिक्शा और कैब चौबीसों घंटे उपलब्ध।'
      }
    }
  }
];

export const BRAJ_HISTORY_TIMELINE: HistoryMilestone[] = [
  {
    era: 'Dvapara Yuga',
    yearDisplay: { en: 'Circa 3100 BCE', hi: 'लगभग ३१०० ईसा पूर्व' },
    title: {
      en: 'The Divine Leelas of Shri Krishna in Braj',
      hi: 'श्री कृष्ण की बाल-लीलाएं एवं ब्रज-महिमा'
    },
    description: {
      en: 'Shri Krishna spent His blessed childhood and youth in the lush forests of Vrindavan, grazing calves at Govardhan, dancing the celestial Maha Raas by the moonlit Yamuna, and lifting Govardhan Hill to shatter Indra’s pride.',
      hi: 'भगवान श्री कृष्ण ने अपनी पावन बाल लीलाएं वृंदावन के वनों, गोवर्धन की तलहटी और यमुना के पुलिनों पर कीं। यहीं महारास की अमृतमयी लीला और इंद्र के मान-मर्दन हेतु गोवर्धन धारण का अलौकिक इतिहास रचा गया।'
    },
    significance: {
      en: 'Established Braj Mandala as the eternal realm of divine love (Goloka manifested on Earth).',
      hi: 'ब्रज मंडल को भूतल पर वैकुंठ के सर्वोच्च धाम के रूप में प्रतिष्ठित किया।'
    },
    badge: { en: 'Vedic Antiquity', hi: 'वैदिक काल' }
  },
  {
    era: '1515 CE',
    yearDisplay: { en: '1515 CE', hi: '१५१५ ई.' },
    title: {
      en: 'Rediscovery by Chaitanya Mahaprabhu',
      hi: 'श्री चैतन्य महाप्रभु का ब्रज आगमन व तीर्थ प्राकट्य'
    },
    description: {
      en: 'After centuries where the holy groves of Vrindavan had fallen into obscurity, Sri Chaitanya Mahaprabhu arrived in Braj. Guided by divine intuition, He rediscovered Radha Kund, Shyam Kund, and the lost pastime sites along the Yamuna.',
      hi: 'शताब्दियों के अंतराल के उपरांत श्री चैतन्य महाप्रभु ने कार्तिक पूर्णिमा को ब्रज में पदार्पण किया और अपनी अलौकिक अंतर्दृष्टि से राधा कुंड, श्याम कुंड एवं लुप्त तीर्थ स्थलों का पुनः प्राकट्य किया।'
    },
    significance: {
      en: 'Sparked the global spiritual renaissance of Vrindavan and Gaudiya Vaishnavism.',
      hi: 'वृंदावन के पुनरुद्धार और गौड़ीय वैष्णव भक्ति आंदोलन का स्वर्णिम सूत्रपात हुआ।'
    },
    badge: { en: 'Renaissance', hi: 'पुनर्जागरण' }
  },
  {
    era: '16th Century',
    yearDisplay: { en: '1530 – 1590 CE', hi: '१५३० – १५९० ई.' },
    title: {
      en: 'The Era of the Six Goswamis of Vrindavan',
      hi: 'षड्गोस्वामियों की साधना एवं शास्त्रीय ग्रंथों की रचना'
    },
    description: {
      en: 'Sanatana, Rupa, Raghunatha Bhatta, Jiva, Gopala Bhatta, and Raghunatha Dasa Goswami systematized Vaishnava theology, composed monumental Sanskrit literature, and excavated the deities of Govind Dev, Madan Mohan, and Radha Raman.',
      hi: 'श्रील रूप, सनातन, जीव, गोपाल भट्ट, रघुनाथ दास और रघुनाथ भट्ट गोस्वामियों ने विपुल संस्कृत भक्ति साहित्य रचा और गोविंद देव, मदन मोहन व राधा रमण जैसे पावन विग्रहों की सेवा स्थापित की।'
    },
    significance: {
      en: 'Built architectural masterworks and codified the philosophy of Prema Bhakti.',
      hi: 'स्थापत्य कला के बेजोड़ मंदिरों का निर्माण और प्रेम-भक्ति दर्शन का शास्त्रीय निरूपण किया।'
    },
    badge: { en: 'Golden Era', hi: 'स्वर्ण युग' }
  },
  {
    era: '16th Century',
    yearDisplay: { en: 'Circa 1560 CE', hi: 'लगभग १५६० ई.' },
    title: {
      en: 'Swami Haridas & The Manifestation of Banke Bihari',
      hi: 'स्वामी हरिदास की संगीत साधना व बांके बिहारी प्राकट्य'
    },
    description: {
      en: 'Renowned saint-musician Swami Haridas composed sublime Dhrupad melodies in the secluded bowers of Nidhivan. Pleased by his selfless devotion, the divine couple united into the self-manifested form of Shri Banke Bihari.',
      hi: 'महान संगीत शिरोमणि स्वामी हरिदास जी ने निधिवन की कुंजों में तानपुरा साधकर ध्रुपद गायन किया, जिससे प्रसन्न होकर युगल सरकार ने श्री बांके बिहारी जी के रूप में दर्शन दिए।'
    },
    significance: {
      en: 'Gifted Vrindavan its most beloved and frequently visited living temple.',
      hi: 'वृंदावन को उनका सर्वाधिक पूज्य एवं लाड़ला विग्रह प्रदान किया।'
    },
    badge: { en: 'Divine Manifestation', hi: 'विग्रह प्राकट्य' }
  },
  {
    era: 'Modern Era',
    yearDisplay: { en: '1970 – Present', hi: '१९७० – वर्तमान' },
    title: {
      en: 'Global Pilgrimage & Heritage Conservation',
      hi: 'वैश्विक तीर्थ स्वरूप एवं धरोहर संरक्षण'
    },
    description: {
      en: 'A.C. Bhaktivedanta Swami Prabhupada established ISKCON Krishna Balaram Temple in 1975, welcoming international devotees. Later, monumental architectural landmarks like Prem Mandir and modern heritage conservation corridors by the Braj Teerth Vikas Parishad transformed the sacred city.',
      hi: '१९७५ में इस्कॉन कृष्ण-बलराम मंदिर की स्थापना से वृंदावन विश्वपटल पर छाया। इसके बाद प्रेम मंदिर, चंद्रोदय मंदिर और ब्रज तीर्थ विकास परिषद के संरक्षण कार्यों ने इस पावन धरा को अंतरराष्ट्रीय गरिमा प्रदान की।'
    },
    significance: {
      en: 'Millions of seekers from over 100 nations now visit Braj annually for peace and devotion.',
      hi: 'विश्व के १०० से अधिक देशों से लाखों श्रद्धालु प्रतिवर्ष आध्यात्मिक शांति हेतु यहां आते हैं।'
    },
    badge: { en: 'Global Era', hi: 'वैश्विक युग' }
  }
];

export const FESTIVALS_CALENDAR: FestivalEvent[] = [
  {
    id: 'janmashtami',
    name: {
      en: 'Shri Krishna Janmashtami',
      hi: 'श्री कृष्ण जन्माष्टमी महामहोत्सव'
    },
    hinduMonth: { en: 'Bhadrapada Krishna Ashtami', hi: 'भाद्रपद कृष्ण अष्टमी' },
    typicalSeason: { en: 'August / September', hi: 'अगस्त / सितंबर' },
    duration: { en: '3 Days', hi: '३ दिवसीय' },
    description: {
      en: 'The grandest celebration in Braj. Midnight abhishek ceremonies with panchamrit, continuous 24-hour Harinam Sankirtan, and thousands of fasting devotees welcoming the Lord’s appearance.',
      hi: 'ब्रज का सबसे बड़ा पावन पर्व। मध्यरात्रि १२ बजे शंख, घंटा-घड़ियाल के साथ पंचामृत से भगवान का महाअभिषेक और लाखों भक्तों का सामूहिक जन्मोत्सव उल्लास।'
    },
    rituals: {
      en: 'Midnight Panchamrit Maha-abhishek, 56 Bhog offering, dynamic Jhulan jhula swinging.',
      hi: 'मध्यरात्रि महाअभिषेक, ५६ भोग, छटी पूजन एवं पालना झुलाना।'
    },
    locationsCelebrated: {
      en: 'Shri Krishna Janmabhoomi (Mathura), Banke Bihari, ISKCON, Radha Raman',
      hi: 'श्री कृष्ण जन्मस्थान, बांके बिहारी, इस्कॉन, राधा रमण'
    },
    image: '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg',
    date2026: 'September 3, 2026'
  },
  {
    id: 'radhashtami',
    name: {
      en: 'Radhashtami (Barsana Mahotsav)',
      hi: 'राधाष्टमी महामहोत्सव (बरसाना)'
    },
    hinduMonth: { en: 'Bhadrapada Shukla Ashtami', hi: 'भाद्रपद शुक्ल अष्टमी' },
    typicalSeason: { en: 'September', hi: 'सितंबर' },
    duration: { en: '2 Days', hi: '२ दिवसीय' },
    description: {
      en: 'The divine appearance day of Shri Radha Rani celebrated with ecstatic fervor at Barsana and Rawal. The hilltop Ladli Ji temple is draped in golden brocade and fragrant jasmines.',
      hi: 'श्री राधा रानी का प्राकट्य दिवस, जो बरसाना और रावल में अत्यंत उल्लास से मनाया जाता है। भानुगढ़ पहाड़ी पर बधाई गीतों और पुष्प वर्षा की अलौकिक छटा होती है।'
    },
    rituals: {
      en: 'Dawn Abhishek with milk, honey and lotus petals; Samaj Gayan chanting.',
      hi: 'भोर में दूध, मधु और कमल पुष्पों से अभिषेक; पारम्परिक समाज गायन।'
    },
    locationsCelebrated: {
      en: 'Barsana Ladli Ji Mandir, Radha Vallabh, Radha Damodar',
      hi: 'बरसाना लाडली जी मंदिर, श्री राधा वल्लभ, राधा दामोदर'
    },
    image: '/src/assets/images/temple_bankebihari_1793587891230.jpg',
    date2026: 'September 18, 2026'
  },
  {
    id: 'lathmar-holi',
    name: {
      en: 'World-Famous Lathmar Holi of Barsana & Nandgaon',
      hi: 'विश्वप्रसिद्ध लट्ठमार होली (बरसाना व नंदगांव)'
    },
    hinduMonth: { en: 'Phalguna Shukla Navami & Dashami', hi: 'फाल्गुन शुक्ल नवमी व दशमी' },
    typicalSeason: { en: 'March', hi: 'मार्च' },
    duration: { en: '4 Days', hi: '४ दिवसीय' },
    description: {
      en: 'A world-unique spiritual cultural spectacle reenacting Krishna’s playful teasing of Radha. Men from Nandgaon come to Barsana where gopis playfully beat their leather shields with colorful wooden staves amid clouds of organic gulal.',
      hi: 'विश्वविख्यात प्रेम-युद्ध की होली, जिसमें नंदगांव के हुरियारे बरसाना आते हैं और बरसाने की गोपियां ढालों पर प्रेमपूर्वक लाठियां बरसाती हैं। अबीर-गुलाल से संपूर्ण आकाश रंगीन हो उठता है।'
    },
    rituals: {
      en: 'Hori Gayan in temple courtyard, organic Tesu flower dye showers, shield defense.',
      hi: 'टेसू के फूलों का प्राकृतिक रंग, समाज गायन और ढाल-लाठी का सजीव दृश्य।'
    },
    locationsCelebrated: {
      en: 'Barsana Rangili Gali, Nandgaon Temple, Vrindavan Ghats',
      hi: 'बरसाना रंगीली गली, नंदगांव नंदभवन, वृंदावन'
    },
    image: '/src/assets/images/hero_divya_yatra_1793587889227.jpg',
    date2026: 'March 24, 2026'
  },
  {
    id: 'govardhan-annakut',
    name: {
      en: 'Govardhan Pooja & Annakut Mahotsav',
      hi: 'गोवर्धन पूजा एवं छप्पन भोग अन्नकूट'
    },
    hinduMonth: { en: 'Kartik Shukla Pratipada (Day after Diwali)', hi: 'कार्तिक शुक्ल प्रतिपदा (दीपावली का अगला दिन)' },
    typicalSeason: { en: 'October / November', hi: 'अक्टूबर / नवंबर' },
    duration: { en: '1 Day', hi: '१ दिवसीय' },
    description: {
      en: 'Commemorates Krishna lifting Govardhan Hill. Heaps of hundreds of sweet and savory dishes (a "mountain of food") are offered to Giriraj Maharaj, followed by a ceremonial parikrama.',
      hi: 'श्री कृष्ण द्वारा गोवर्धन धारण करने की स्मृति में पर्वत रूपी अन्नकूट और छप्पन भोग का अर्पण। हजारों श्रद्धालु गिरिराज जी का अभिषेक कर २१ किमी परिक्रमा करते हैं।'
    },
    rituals: {
      en: 'Making Govardhan deity out of cow dung, Annakut mountain feast, circumambulation.',
      hi: 'गोमय से गोवर्धन निर्माण, अन्नकूट पर्वत भोग और गिरिराज परिक्रमा।'
    },
    locationsCelebrated: {
      en: 'Govardhan (Dan Ghati, Jatipura, Mansi Ganga), All Vrindavan Temples',
      hi: 'गोवर्धन (दानघाटी, जतीपुरा), समस्त वृंदावन मंदिर'
    },
    image: '/src/assets/images/braj_govardhan_hill_1793632396628.jpg',
    date2026: 'November 10, 2026'
  },
  {
    id: 'kartik-niyam-seva',
    name: {
      en: 'Kartik Niyam Seva & Deep Daan',
      hi: 'कार्तिक नियम सेवा एवं दीपदान महोत्सव'
    },
    hinduMonth: { en: 'Entire Kartik Month', hi: 'संपूर्ण कार्तिक मास' },
    typicalSeason: { en: 'October – November', hi: 'अक्टूबर – नवंबर' },
    duration: { en: '30 Days', hi: '३० दिवसीय' },
    description: {
      en: 'The holiest month in Braj. Devotees take vows of satvik living, sing Damodarashtakam daily, and float thousands of earthen oil lamps on the holy Yamuna at Keshi Ghat and Cheer Ghat.',
      hi: 'ब्रज का सर्वाधिक पुण्यकारी मास। श्रद्धालु नियम सेवा का संकल्प लेते हैं, प्रतिदिन दामोदराष्टकम का गान करते हैं और यमुना जी के पावन तट पर हजारों दीपकों का दीपदान करते हैं।'
    },
    rituals: {
      en: 'Offering ghee lamps to Lord Damodara, early morning Yamuna snan, 84 Kos Yatra.',
      hi: 'दामोदर जी को घृत दीप दान, प्रातःकालीन यमुना स्नान और चौरासी कोस परिक्रमा।'
    },
    locationsCelebrated: {
      en: 'Keshi Ghat, Radha Damodar Mandir, Radha Kund, Banke Bihari',
      hi: 'केशी घाट, राधा दामोदर मंदिर, राधा कुंड'
    },
    image: '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg',
    date2026: 'Oct 26 – Nov 24, 2026'
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: { en: 'Yamuna Twilight Deep Daan at Keshi Ghat', hi: 'केशी घाट पर संध्या दीपदान' },
    category: 'ghat',
    location: { en: 'Keshi Ghat, Vrindavan', hi: 'केशी घाट, वृंदावन' },
    imageUrl: '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg',
    caption: {
      en: 'Hundreds of earthen diya lamps illuminate the ancient sandstone riverfront at dusk.',
      hi: 'संध्या वेला में प्राचीन बलुआ पत्थर के घाटों पर तैरते सैकड़ों पवित्र मिट्टी के दीये।'
    }
  },
  {
    id: 'g2',
    title: { en: 'Prem Mandir Pure Marble Splendor', hi: 'प्रेम मंदिर का संगमरमरी वैभव' },
    category: 'architecture',
    location: { en: 'Raman Reti, Vrindavan', hi: 'रमण रेती, वृंदावन' },
    imageUrl: '/src/assets/images/temple_prem_mandir_1793632396011.jpg',
    caption: {
      en: 'Intricate Italian Carrara marble hand-carved pillars and illuminated central dome.',
      hi: 'इटालियन करारा संगमरमर से नक्काशीदार भव्य शिखर और प्रांगण।'
    }
  },
  {
    id: 'g3',
    title: { en: '500-Year-Old Radha Raman Sanctum Courtyard', hi: 'राधा रमण मंदिर का ५०० वर्षीय प्राचीन प्रांगण' },
    category: 'temple',
    location: { en: 'Nidhivan Marg, Vrindavan', hi: 'निधिवन मार्ग, वृंदावन' },
    imageUrl: '/src/assets/images/temple_radharaman_1793632396400.jpg',
    caption: {
      en: 'Carved sandstone arches where the unbroken sacred fire has burned since 1542 CE.',
      hi: 'प्राचीन लाल पत्थरों की मेहराबें जहां १५४२ ई. से अखंड वैदिक अग्नि प्रज्वलित है।'
    }
  },
  {
    id: 'g4',
    title: { en: 'Govardhan Hill & Ancient Chhatris at Mansi Ganga', hi: 'गोवर्धन परिक्रमा व मानसी गंगा तट' },
    category: 'architecture',
    location: { en: 'Govardhan, Braj', hi: 'गोवर्धन, ब्रज' },
    imageUrl: '/src/assets/images/braj_govardhan_hill_1793632396628.jpg',
    caption: {
      en: 'Historic sandstone cenotaphs mirrored in the holy waters during golden hour parikrama.',
      hi: 'सूर्यास्त के समय पावन सरोवर में प्रतिबिंबित ऐतिहासिक राजसी छतरियां।'
    }
  },
  {
    id: 'g5',
    title: { en: 'Shri Banke Bihari Phool Bangla Seva', hi: 'बांके बिहारी जी का पुष्प बंगला' },
    category: 'festival',
    location: { en: 'Bihari Pura, Vrindavan', hi: 'बिहारी पुरा, वृंदावन' },
    imageUrl: '/src/assets/images/temple_bankebihari_1793587891230.jpg',
    caption: {
      en: 'Lakhs of fragrant jasmine, marigold and rose blossoms adorning the sanctum.',
      hi: 'ग्रीष्मकाल में लाखों सुगंधित बेला, चमेली और गुलाब के फूलों से सुसज्जित पावन बंगला।'
    }
  },
  {
    id: 'g6',
    title: { en: 'Vedic Sanctum Oil Lamp Illumination', hi: 'प्राचीन मंदिर दीप प्रज्वलन' },
    category: 'ritual',
    location: { en: 'Vrindavan Heritage Corridor', hi: 'वृंदावन धरोहर गलियारा' },
    imageUrl: '/src/assets/images/hero_divya_yatra_1793587889227.jpg',
    caption: {
      en: 'Traditional evening aarti lamps casting golden reflections across sacred stone floors.',
      hi: 'संध्या आरती के समय पीतल के दीपकों से प्रकाशित पावन मंदिर गलियारा।'
    }
  }
];

export const CINEMATIC_VIDEOS: CinematicVideo[] = [
  {
    id: 'v1',
    title: {
      en: 'The Braj: Eternal Heart of Devotion (Short Film)',
      hi: 'द ब्रज: प्रेम-भक्ति की अमर धरा (लघु वृत्तचित्र)'
    },
    category: { en: 'Cinematic Documentary', hi: 'सिनेमैटिक वृत्तचित्र' },
    duration: '4:20 min',
    thumbnailUrl: '/src/assets/images/hero_braj_vrindavan_1793632395172.jpg',
    description: {
      en: 'An immersive cinematic journey exploring the ghats of Vrindavan, the chhatris of Govardhan, and the historic temples where devotion lives as a daily art.',
      hi: 'वृंदावन के घाटों, गोवर्धन की छतरियों और ऐतिहासिक मंदिरों की जीवंत भक्ति का एक विहंगम और भावपूर्ण सिनेमाई सफर।'
    },
    directorNote: {
      en: 'Filmed at dawn and twilight across 84-Kos Braj Mandala with ambient tanpura resonance.',
      hi: '८४ कोस ब्रज मंडल में ब्रह्ममुहूर्त और गोधूलि वेला में तानपुरा संगीत के साथ फिल्मांकन।'
    }
  },
  {
    id: 'v2',
    title: {
      en: 'Yamuna Maha Aarti at Keshi Ghat',
      hi: 'केशी घाट पर यमुना जी की संध्या महाआरती'
    },
    category: { en: 'Sacred Ritual', hi: 'पावन अनुष्ठान' },
    duration: '2:45 min',
    thumbnailUrl: '/src/assets/images/hero_divya_yatra_1793587889227.jpg',
    description: {
      en: 'Witness the grand river adoration with multi-tiered brass lamps, ringing bells, and hymns dedicated to Shri Yamuna Maharani.',
      hi: 'श्री यमुना महारानी की स्तुति में प्रज्वलित विशाल पीतल के दीपकों और सामूहिक संकीर्तन का दिव्य दृश्य।'
    },
    directorNote: {
      en: 'Captured from wooden boats on the sacred river as twilight descended.',
      hi: 'संध्या वेला में नदी में नौका से सीधे फिल्माया गया अलौकिक अनुभव।'
    }
  },
  {
    id: 'v3',
    title: {
      en: 'Architecture of Light: Prem Mandir by Night',
      hi: 'प्रकाश और संगमरमर का चमत्कार: प्रेम मंदिर'
    },
    category: { en: 'Architectural Heritage', hi: 'स्थापत्य धरोहर' },
    duration: '3:15 min',
    thumbnailUrl: '/src/assets/images/temple_prem_mandir_1793632396011.jpg',
    description: {
      en: 'A visual celebration of 30,000 tons of Italian Carrara marble glowing under changing twilight hues, with soft flute melodies.',
      hi: '३०,००० टन इटालियन श्वेत संगमरमर पर बहुरंगी प्रकाश और मधुर बांसुरी की तान का अद्भुत संगम।'
    },
    directorNote: {
      en: 'Includes 4K slow pans of hand-chiseled Radha Krishna panels.',
      hi: 'हाथ से तराशे गए राधा-कृष्ण के शिल्प फलकों के अति-सूक्ष्म दृश्य।'
    }
  }
];

export const NEWS_ANNOUNCEMENTS: NewsAnnouncement[] = [
  {
    id: 'n1',
    title: {
      en: 'Vrindavan Heritage Corridor: Safe Pedestrian Zones & Green Battery Cart Transit Announced',
      hi: 'वृंदावन धरोहर गलियारा: सुरक्षित पैदल मार्ग एवं हरित बैटरी कार्ट सेवा प्रारंभ'
    },
    date: 'October 28, 2026',
    category: 'advisory',
    summary: {
      en: 'District administration establishes dedicated pedestrianized avenues around Banke Bihari and Radha Raman to ensure senior citizen safety and crowd comfort.',
      hi: 'बांके बिहारी व राधा रमण के आसपास वरिष्ठ नागरिकों एवं परिवारों की सुविधा हेतु प्रदूषण-मुक्त गोल्फ कार्ट व सुगम पैदल पथ का प्रबंध।'
    },
    fullContent: {
      en: 'To preserve the sacred ambiance of Vrindavan’s ancient alleyways, dedicated drop-off points with complimentary electric carts have been opened near the outer parikrama ring. Dedicated luggage cloakrooms and drinking water kiosks have been established along all major approaches.',
      hi: 'वृंदावन की ऐतिहासिक कुंज-गलियों में भीड़ प्रबंधन और स्वच्छता बनाए रखने हेतु बाह्य परिक्रमा मार्ग से मंदिर तक निःशुल्क ई-रिक्शा और विश्राम गृहों की व्यवस्था की गई है।'
    }
  },
  {
    id: 'n2',
    title: {
      en: 'Kartik Deepotsav Preparations at Keshi Ghat Underway',
      hi: 'केशी घाट पर भव्य कार्तिक दीपोत्सव की तैयारियां पूर्ण'
    },
    date: 'October 20, 2026',
    category: 'heritage',
    summary: {
      en: 'Over 100,000 earthen oil lamps will be illuminated along the Yamuna riverfront during the auspicious Kartik Purnima celebrations.',
      hi: 'कार्तिक पूर्णिमा के पावन अवसर पर यमुना तट पर १ लाख से अधिक दीयों का महादीपदान आयोजित होगा।'
    },
    fullContent: {
      en: 'Devotees from around the world are gathering for the sacred month of Kartik. Special boat safety protocols and life-jacket regulations have been reinforced across all 24 historic ghats of Vrindavan and Mathura.',
      hi: 'देश-विदेश से आ रहे श्रद्धालुओं हेतु २४ घाटों पर सुरक्षा नौकाएं, लाइफ जैकेट और सुगम दीपदान मंच तैयार किए गए हैं।'
    }
  },
  {
    id: 'n3',
    title: {
      en: 'Winter Darshan Schedules to Take Effect from November 1st',
      hi: '१ नवंबर से शीतकालीन दर्शन एवं आरती समय सारणी लागू'
    },
    date: 'October 15, 2026',
    category: 'announcement',
    summary: {
      en: 'In accordance with tradition, temple sanctum opening and shringar aarti hours are being shifted to accommodate the changing seasonal daylight.',
      hi: 'ऋतु परिवर्तन की सनातनी परंपरा के अनुसार बांके बिहारी, राधा रमण एवं इस्कॉन में प्रातःकालीन दर्शन समय में संशोधन।'
    },
    fullContent: {
      en: 'Devotees are advised to check updated morning Shringar Aarti timings (08:45 AM for Banke Bihari) and afternoon closing hours before commencing their daily parikrama.',
      hi: 'श्रद्धालु प्रातः ८:४५ बजे की बांके बिहारी शृंगार आरती एवं दोपहर के राजभोग समय की पुष्टि करके ही यात्रा की योजना बनाएं।'
    }
  }
];

export const PILGRIM_TESTIMONIALS: PilgrimTestimonial[] = [
  {
    id: 't1',
    author: { en: 'Prof. Arvind K. Shastry', hi: 'प्रो. अरविंद कुमार शास्त्री' },
    origin: { en: 'Varanasi, Uttar Pradesh', hi: 'वाराणसी, उत्तर प्रदेश' },
    role: { en: 'Cultural Historian & Devotee', hi: 'संस्कृति इतिहासकार एवं कृष्ण भक्त' },
    quote: {
      en: 'The Braj platform is a breath of fresh air in the digital spiritual landscape. It treats the 5,000-year-old living heritage of Vrindavan with scholarly dignity, aesthetic reverence, and unmatched clarity.',
      hi: 'द ब्रज वेबसाइट भारतीय तीर्थ स्थलों के लिए एक नया मानदंड स्थापित करती है। वृंदावन के ५,००० वर्ष पुराने इतिहास और सेवा मर्यादा का ऐसा भव्य और प्रमाणिक प्रस्तुतीकरण दुर्लभ है।'
    },
    visitContext: { en: 'Pilgrim since 1988', hi: '१९८८ से नियमित तीर्थयात्री' },
    rating: 5
  },
  {
    id: 't2',
    author: { en: 'Meera & Devashish Sen', hi: 'मीरा एवं देवाशीष सेन' },
    origin: { en: 'Bengaluru, Karnataka', hi: 'बेंगलुरु, कर्नाटक' },
    role: { en: 'Family Pilgrims', hi: 'सपरिवार तीर्थयात्री' },
    quote: {
      en: 'Planning our 84-Kos Yatra with my elderly mother used to feel overwhelming due to crowd rumors. The clear travel guide, wheelchair guidance, and authentic aarti timetables made our entire pilgrimage seamless and deeply joyful.',
      hi: '८० वर्षीय माताजी के साथ गोवर्धन परिक्रमा और बांके बिहारी दर्शन की योजना बनाने में इस पोर्टल के सटीक मार्गदर्शन व ई-रिक्शा जानकारी ने बहुत सहायता की। यात्रा अत्यंत सुखद रही।'
    },
    visitContext: { en: 'Kartik Month Parikrama 2026', hi: 'कार्तिक मास परिक्रमा २०२६' },
    rating: 5
  },
  {
    id: 't3',
    author: { en: 'Elena Rostova & David Miller', hi: 'एलेना रोस्तोवा एवं डेविड मिलर' },
    origin: { en: 'Geneva, Switzerland', hi: 'जिनेवा, स्विट्जरलैंड' },
    role: { en: 'International Heritage Researchers', hi: 'अंतरराष्ट्रीय धरोहर शोधकर्ता' },
    quote: {
      en: 'The architectural breakdowns of Radha Raman and the documented timeline of the Six Goswamis are world-class. It bridges ancient Vedic poetry and contemporary travel logistics with absolute elegance.',
      hi: 'राधा रमण मंदिर का स्थापत्य और षड्गोस्वामियों का ऐतिहासिक कालक्रम अंतरराष्ट्रीय स्तर का है। यह प्राचीन दर्शन और आधुनिक यात्रा का एक अनूठा संगम है।'
    },
    visitContext: { en: 'Heritage Research Visit', hi: 'धरोहर शोध यात्रा' },
    rating: 5
  }
];

export const TRAVEL_GUIDE_DATA = {
  airports: [
    {
      name: { en: 'Indira Gandhi International Airport, New Delhi (DEL)', hi: 'इंदिरा गांधी अंतरराष्ट्रीय हवाई अड्डा, नई दिल्ली (DEL)' },
      distance: '155 km (~2.5 hours via Yamuna Expressway)',
      description: {
        en: 'Primary international gateway with seamless 6-lane toll expressway connectivity to Vrindavan.',
        hi: 'प्रमुख अंतरराष्ट्रीय प्रवेश द्वार; यमुना एक्सप्रेसवे से मात्र २.५ घंटे का सुगम सफर।'
      }
    },
    {
      name: { en: 'Kheria Airport, Agra (AGR)', hi: 'खेरिया हवाई अड्डा, आगरा (AGR)' },
      distance: '65 km (~1 hour via NH 19)',
      description: {
        en: 'Nearest operational domestic airport with direct flights to Mumbai, Bengaluru, and Jaipur.',
        hi: 'निकटतम घरेलू हवाई अड्डा; मुंबई, बेंगलुरु व जयपुर से नियमित उड़ानें।'
      }
    },
    {
      name: { en: 'Upcoming Noida International Airport, Jewar (DXN)', hi: 'नोएडा अंतरराष्ट्रीय हवाई अड्डा, जेवर (प्रस्तावित)' },
      distance: '95 km (~1.2 hours)',
      description: {
        en: 'Rapidly emerging mega aviation hub directly on the Yamuna Expressway corridor.',
        hi: 'यमुना एक्सप्रेसवे पर स्थित आधुनिकतम अंतरराष्ट्रीय विमानपत्तन।'
      }
    }
  ],
  railways: [
    {
      name: { en: 'Mathura Junction (MTJ)', hi: 'मथुरा जंक्शन (MTJ)' },
      distance: '12 km from Vrindavan',
      description: {
        en: 'Major national railway junction on the Delhi-Mumbai and Delhi-Chennai main line; over 150 express and superfast trains halt daily.',
        hi: 'उत्तर-मध्य रेलवे का प्रमुख जंक्शन जहां राजधानी, शताब्दी व वंदे भारत सहित १५०+ गाड़ियां रुकती हैं।'
      }
    },
    {
      name: { en: 'Vrindavan Railway Station (BDB)', hi: 'वृंदावन रेलवे स्टेशन (BDB)' },
      distance: 'Inside Vrindavan town',
      description: {
        en: 'Connected via the newly modernized heritage broad-gauge railbus shuttle from Mathura Junction.',
        hi: 'मथुरा जंक्शन से वृंदावन के बीच चलने वाली धरोहर रेल-बस सेवा।'
      }
    }
  ],
  roadways: {
    en: 'Superbly connected via the 6-lane Yamuna Expressway from Delhi/Noida (Exit at Vrindavan/Raya interchange) and National Highway 19 (Delhi-Agra highway). Driving time from Central Delhi is approximately 2.5 to 3 hours.',
    hi: 'ग्रेटर नोएडा से ६-लेन यमुना एक्सप्रेसवे द्वारा वृंदावन कट से सीधा जुड़ाव। दिल्ली-आगरा राष्ट्रीय राजमार्ग १९ से भी उत्कृष्ट संपर्क। दिल्ली से यात्रा समय मात्र २.५ से ३ घंटे।'
  },
  satvikDining: [
    {
      item: { en: 'Authentic Mathura Peda', hi: 'प्रामाणिक मथुरा पेड़ा' },
      desc: {
        en: 'Made of slow-caramelized mawa (khoya) with cardamom and boora sugar, offering an iconic earthy flavor.',
        hi: 'शुद्ध खोया और इलायची से निर्मित पारंपरिक ब्रज का विश्वप्रसिद्ध प्रसाद।'
      }
    },
    {
      item: { en: 'Makhan Mishri Prasad', hi: 'माखन-मिश्री भोग' },
      desc: {
        en: 'Fresh churned white butter lightly mixed with crystallized rock sugar, favored by Child Krishna.',
        hi: 'ताजा मथा हुआ सफेद माखन और मिश्री, जो बाल-गोपाल का प्रिय भोग है।'
      }
    },
    {
      item: { en: 'Braj Bedmi Puri & Dubki Wale Aloo', hi: 'ब्रज की बेड़मी पूड़ी व डुबकी वाले आलू' },
      desc: {
        en: 'Crispy lentil-stuffed wheat puris served with fiery hing-tempered potato curry without onion or garlic.',
        hi: 'उड़द दाल की खस्ता पूड़ी और बिना प्याज-लहसुन की हींग वाली तीखी आलू की सब्जी।'
      }
    }
  ]
};

export const SACRED_KUNDS_COORDINATES = [
  { id: 'k1', name: { en: 'Radha Kund', hi: 'श्री राधा कुंड' }, type: 'Most Sacred Kund', lat: '27.5273', lng: '77.4947', desc: { en: 'Filled by holy waters of all pilgrimage rivers.', hi: 'समस्त पावन तीर्थों के जल से परिपूर्ण पावन कुंड।' } },
  { id: 'k2', name: { en: 'Shyam Kund', hi: 'श्री श्याम कुंड' }, type: 'Krishna Kund', lat: '27.5265', lng: '77.4939', desc: { en: 'Created by Lord Krishna striking His heel to earth.', hi: 'भगवान श्री कृष्ण द्वारा प्रकट किया गया कुंड।' } },
  { id: 'k3', name: { en: 'Mansi Ganga', hi: 'मानसी गंगा, गोवर्धन' }, type: 'Govardhan Lake', lat: '27.5015', lng: '77.4665', desc: { en: 'The mental manifestation of Mother Ganga in Braj.', hi: 'श्री कृष्ण के मन से प्रकट मां गंगा का पावन स्वरूप।' } },
  { id: 'k4', name: { en: 'Kusum Sarovar', hi: 'कुसुम सरोवर' }, type: 'Heritage Stepped Kund', lat: '27.5140', lng: '77.4780', desc: { en: 'Surrounded by stunning 18th-century Bharatpur chhatris.', hi: 'भरतपुर नरेशों द्वारा निर्मित नक्काशीदार छतरियां।' } },
  { id: 'k5', name: { en: 'Keshi Ghat', hi: 'केशी घाट, वृंदावन' }, type: 'Yamuna Riverfront', lat: '27.5850', lng: '77.7020', desc: { en: 'Ancient ghat where Krishna washed His hands after slaying Keshi demon.', hi: 'केशी दैत्य वध के उपरांत भगवान द्वारा विश्राम स्थल।' } }
];
