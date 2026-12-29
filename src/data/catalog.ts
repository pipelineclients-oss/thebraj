import type { LocalizedString } from '../data/temples';

export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type PaymentMethod = 'razorpay' | 'upi_utr' | 'pay_later';
export type PaymentStatus = 'pending' | 'awaiting_verification' | 'deposit_paid' | 'refunded';

export interface TempleSlotOption {
  id: string;
  label: LocalizedString;
  timeRange: string;
  quota: number;
  note?: LocalizedString;
}

export interface StayListing {
  id: string;
  templeId: string;
  tier: 'budget' | 'comfort' | 'luxury' | 'vip';
  name: LocalizedString;
  distanceText: LocalizedString;
  pricePerNight: number;
  satvikDining: boolean;
  amenities: { hi: string[]; en: string[] };
  active: boolean;
}

export interface CabListing {
  id: string;
  name: LocalizedString;
  vehicleType: 'sedan' | 'suv' | 'tempo' | 'luxury';
  maxPassengers: number;
  flatRate: number;
  highlights: LocalizedString;
  active: boolean;
}

export interface PackageListing {
  id: string;
  name: LocalizedString;
  summary: LocalizedString;
  templeIds: string[];
  daysCount: number;
  basePricePerPerson: number;
  inclusions: { hi: string[]; en: string[] };
  active: boolean;
}

export interface NoticeItem {
  id: string;
  templeId?: string;
  category: 'advisory' | 'festival' | 'slot' | 'heritage';
  title: LocalizedString;
  body: LocalizedString;
  dateLabel: string;
  active: boolean;
}

export interface SiteSettingsConfig {
  helplineDisplay: string;
  helplineRaw: string;
  upiId: string;
  upiPayeeName: string;
  defaultDepositPercent: number;
  whatsappTemplateHi: string;
  whatsappTemplateEn: string;
  smsTemplateHi: string;
  smsTemplateEn: string;
}

export interface BookingRecord {
  bookingRef: string;
  ownerUid?: string;
  templeId: string;
  templeNameHi: string;
  templeNameEn: string;
  serviceId?: string;
  serviceNameHi: string;
  serviceNameEn: string;
  bookingType: 'service' | 'package';
  packageId?: string;
  packageTempleIds?: string[];
  stayId?: string;
  stayName?: string;
  nightsCount?: number;
  cabId?: string;
  cabName?: string;
  yatraDate: string;
  timeSlot: string;
  devoteesCount: number;
  addonsSummary?: string;
  devoteeName: string;
  devoteePhone: string;
  devoteeEmail?: string;
  devoteeCity?: string;
  gotraNotes?: string;
  language: 'hi' | 'en';
  serviceFeeTotal: number;
  templeOfferingEst: number;
  stayTotal: number;
  cabTotal: number;
  addonsTotal: number;
  grandTotal: number;
  depositAmount: number;
  balanceDue: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  status: BookingStatus;
  assignedSevak?: string;
  assignedSevakPhone?: string;
  adminNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BookingLookupRecord {
  bookingRef: string;
  templeId: string;
  templeNameHi: string;
  templeNameEn: string;
  serviceNameHi: string;
  serviceNameEn: string;
  yatraDate: string;
  timeSlot: string;
  devoteesCount: number;
  maskedPhone: string;
  stayName?: string;
  cabName?: string;
  addonsSummary?: string;
  grandTotal: number;
  depositAmount: number;
  balanceDue: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  assignedSevak?: string;
  assignedSevakPhone?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const INITIAL_ADMIN_EMAIL = 'pipelineclients@gmail.com';

export const DEFAULT_SITE_SETTINGS: SiteSettingsConfig = {
  helplineDisplay: '+91 9792906832',
  helplineRaw: '919792906832',
  upiId: 'thebraj@upi',
  upiPayeeName: 'The Braj Pilgrimage Facilitation',
  defaultDepositPercent: 30,
  whatsappTemplateHi:
    'राधे राधे / हर हर महादेव! 🙏\nद ब्रज (The Braj) बुकिंग संदर्भ: {{bookingRef}}\n• मंदिर: {{templeName}}\n• सेवा / पैकेज: {{serviceName}}\n• तिथि व समय: {{yatraDate}} ({{timeSlot}})\n• श्रद्धालु: {{devoteesCount}} व्यक्ति\n• ठहराव / वाहन: {{stayCab}}\n• यजमान: {{devoteeName}} ({{devoteePhone}})\n• कुल अनुमान: ₹{{grandTotal}} | अग्रिम जमा: ₹{{depositAmount}} | शेष: ₹{{balanceDue}}\n• भुगतान माध्यम: {{paymentMethod}} ({{paymentRef}})\n\nकृपया सेवक आवंटन व दर्शन पुष्टि साझा करें।',
  whatsappTemplateEn:
    'Radhe Radhe / Namaste! 🙏\nThe Braj Booking Ref: {{bookingRef}}\n• Temple: {{templeName}}\n• Service / Package: {{serviceName}}\n• Date & Slot: {{yatraDate}} ({{timeSlot}})\n• Devotees: {{devoteesCount}} Persons\n• Stay / Cab: {{stayCab}}\n• Devotee: {{devoteeName}} ({{devoteePhone}})\n• Est. Total: INR {{grandTotal}} | Deposit: INR {{depositAmount}} | Balance: INR {{balanceDue}}\n• Payment: {{paymentMethod}} ({{paymentRef}})\n\nPlease confirm slot availability and assigned sevak details.',
  smsTemplateHi:
    'The Braj: बुकिंग {{bookingRef}} प्राप्त हुई। {{templeName}}, तिथि {{yatraDate}}, कुल ₹{{grandTotal}}, अग्रिम ₹{{depositAmount}}। सहायता: +91 9792906832',
  smsTemplateEn:
    'The Braj: Booking {{bookingRef}} logged for {{templeName}} on {{yatraDate}}. Est. INR {{grandTotal}}, Deposit INR {{depositAmount}}. Desk: +91 9792906832',
};

export const TEMPLE_SPECIFIC_SLOTS: Record<string, TempleSlotOption[]> = {
  mahakaleshwar: [
    {
      id: 'mhk-bhasma-3am',
      label: { hi: 'भस्म आरती ब्रह्ममुहूर्त स्लॉट', en: 'Bhasma Aarti Pre-Dawn Window' },
      timeRange: '03:00 AM – 06:00 AM',
      quota: 12,
      note: { hi: 'सूती सोला धोती / साड़ी अनिवार्य', en: 'Unstitched Sola Dhoti / Saree mandatory' },
    },
    {
      id: 'mhk-morning',
      label: { hi: 'प्रातःकाल व नैवेद्य आरती', en: 'Morning & Naivedya Aarti' },
      timeRange: '07:00 AM – 11:30 AM',
      quota: 40,
    },
    {
      id: 'mhk-afternoon',
      label: { hi: 'मध्याह्न दर्शन स्लॉट', en: 'Midday Protocol Slot' },
      timeRange: '12:00 PM – 04:00 PM',
      quota: 45,
    },
    {
      id: 'mhk-evening',
      label: { hi: 'संध्या एवं शयन आरती', en: 'Sandhya & Shayan Aarti' },
      timeRange: '05:00 PM – 10:30 PM',
      quota: 35,
    },
  ],
  bankebihari: [
    {
      id: 'bb-shringar',
      label: { hi: 'शृंगार आरती दर्शन', en: 'Shringar Aarti Darshan' },
      timeRange: '07:45 AM – 09:30 AM',
      quota: 30,
      note: { hi: 'शीतकाल में ०८:४५ AM से', en: 'Starts 08:45 AM in winter' },
    },
    {
      id: 'bb-rajbhog',
      label: { hi: 'राजभोग दर्शन (मध्य दिवस)', en: 'Rajbhog Midday Darshan' },
      timeRange: '10:30 AM – 12:30 PM',
      quota: 35,
    },
    {
      id: 'bb-utthapan',
      label: { hi: 'उत्थापन संध्या व फूल बंगला', en: 'Utthapan & Phool Bangla Window' },
      timeRange: '04:30 PM – 07:30 PM',
      quota: 25,
      note: { hi: 'फूल बंगला चैत्र से हरियाली तीज तक', en: 'Phool Bangla runs Chaitra to Hariyali Teej' },
    },
    {
      id: 'bb-shayan',
      label: { hi: 'शयन आरती दर्शन', en: 'Shayan Aarti Darshan' },
      timeRange: '07:30 PM – 09:25 PM',
      quota: 30,
    },
  ],
  khatushyam: [
    {
      id: 'ks-mangala',
      label: { hi: 'मंगला आरती दर्शन', en: 'Mangala Aarti Window' },
      timeRange: '04:30 AM – 06:30 AM',
      quota: 35,
    },
    {
      id: 'ks-shringar',
      label: { hi: 'शृंगार एवं निशान यात्रा', en: 'Shringar & Nishan Yatra' },
      timeRange: '07:30 AM – 11:30 AM',
      quota: 40,
    },
    {
      id: 'ks-bhog',
      label: { hi: 'भोग आरती स्लॉट', en: 'Bhog Aarti Slot' },
      timeRange: '12:00 PM – 02:30 PM',
      quota: 35,
    },
    {
      id: 'ks-sandhya',
      label: { hi: 'संध्या व शयन आरती', en: 'Sandhya & Shayan Aarti' },
      timeRange: '05:30 PM – 09:00 PM',
      quota: 35,
    },
  ],
  sanwariyaseth: [
    {
      id: 'ss-mangala',
      label: { hi: 'मंगला आरती दर्शन', en: 'Mangala Aarti Window' },
      timeRange: '05:15 AM – 07:30 AM',
      quota: 35,
    },
    {
      id: 'ss-shringar',
      label: { hi: 'राजसी शृंगार व संकल्प पूजन', en: 'Royal Shringar & Sankalp Pooja' },
      timeRange: '09:30 AM – 12:30 PM',
      quota: 30,
    },
    {
      id: 'ss-afternoon',
      label: { hi: 'मध्याह्न दर्शन स्लॉट', en: 'Afternoon Darshan Slot' },
      timeRange: '02:00 PM – 05:30 PM',
      quota: 40,
    },
    {
      id: 'ss-sandhya',
      label: { hi: 'संध्या व शयन आरती', en: 'Sandhya & Shayan Aarti' },
      timeRange: '06:00 PM – 09:30 PM',
      quota: 35,
    },
  ],
  kashivishwanath: [
    {
      id: 'kv-mangala',
      label: { hi: 'मंगला आरती ब्रह्ममुहूर्त', en: 'Mangala Aarti Pre-Dawn' },
      timeRange: '03:00 AM – 04:30 AM',
      quota: 15,
      note: { hi: 'सीमित ट्रस्ट पास उपलब्धता', en: 'Limited trust quota passes' },
    },
    {
      id: 'kv-morning',
      label: { hi: 'प्रातः सुगम दर्शन व रुद्राभिषेक', en: 'Morning Sugam & Rudrabhishek' },
      timeRange: '06:00 AM – 11:30 AM',
      quota: 35,
    },
    {
      id: 'kv-afternoon',
      label: { hi: 'मध्याह्न भोग व कॉरिडोर दर्शन', en: 'Midday Bhog & Dham Corridor' },
      timeRange: '12:00 PM – 05:00 PM',
      quota: 40,
    },
    {
      id: 'kv-saptarishi',
      label: { hi: 'सप्तर्षि एवं रात्रि शृंगार आरती', en: 'Saptarishi & Night Shringar Aarti' },
      timeRange: '06:30 PM – 10:15 PM',
      quota: 20,
    },
  ],
};

export const DEFAULT_STAYS: StayListing[] = [
  {
    id: 'stay-mhk-rudra',
    templeId: 'mahakaleshwar',
    tier: 'luxury',
    name: { hi: 'महाकाल हेरिटेज स्यूट (गेट ४ समीप)', en: 'Mahakal Heritage Suites (Near Gate 4)' },
    distanceText: { hi: 'मंदिर से ४०० मीटर', en: '400m from temple' },
    pricePerNight: 4800,
    satvikDining: true,
    amenities: {
      hi: ['शुद्ध शाकाहारी रसोई', 'वरिष्ठ नागरिक लिफ्ट', 'एसी परिवार कक्ष'],
      en: ['Pure satvik kitchen', 'Senior lift access', 'AC family suites'],
    },
    active: true,
  },
  {
    id: 'stay-mhk-vip',
    templeId: 'mahakaleshwar',
    tier: 'vip',
    name: { hi: 'अवंतिका रॉयल सैंक्चुअरी', en: 'Avantika Royal Sanctuary' },
    distanceText: { hi: 'महाकाल लोक से १.२ किमी', en: '1.2 km from Mahakal Lok' },
    pricePerNight: 7600,
    satvikDining: true,
    amenities: {
      hi: ['रात्रि ३ AM भस्म आरती ड्रॉप', 'निजी पार्किंग', 'स्पा व शांत उद्यान'],
      en: ['3 AM Bhasma Aarti drop', 'Private parking', 'Calm courtyard dining'],
    },
    active: true,
  },
  {
    id: 'stay-bb-kunj',
    templeId: 'bankebihari',
    tier: 'luxury',
    name: { hi: 'कुंज विला बुटीक निवास, वृंदावन', en: 'Kunj Villa Boutique Stay, Vrindavan' },
    distanceText: { hi: 'विद्यापीठ चौराहा से ३५० मी', en: '350m from Vidyapeeth Square' },
    pricePerNight: 5200,
    satvikDining: true,
    amenities: {
      hi: ['सात्विक ब्रज थाली', 'ई-रिक्शा समन्वय', 'शांतिपूर्ण भजन आंगन'],
      en: ['Satvik Braj thali', 'E-rickshaw pickup', 'Quiet kirtan courtyard'],
    },
    active: true,
  },
  {
    id: 'stay-bb-vip',
    templeId: 'bankebihari',
    tier: 'vip',
    name: { hi: 'द ब्रज यमुना रिट्रीट', en: 'The Braj Yamuna Retreat' },
    distanceText: { hi: 'प्रेम मंदिर व केसी घाट समीप', en: 'Near Prem Mandir & Kesi Ghat' },
    pricePerNight: 8400,
    satvikDining: true,
    amenities: {
      hi: ['प्रेम मंदिर दृश्य', 'पारिवारिक VIP कक्ष', '२४ घंटे दर्शन डेस्क'],
      en: ['Prem Mandir views', 'VIP family suites', '24x7 darshan desk'],
    },
    active: true,
  },
  {
    id: 'stay-ks-toran',
    templeId: 'khatushyam',
    tier: 'comfort',
    name: { hi: 'श्याम आंगन धर्मशाला एवं सूट्स', en: 'Shyam Aangan Heritage Suites' },
    distanceText: { hi: 'तोरण द्वार से ५०० मी', en: '500m from Toran Dwar' },
    pricePerNight: 3400,
    satvikDining: true,
    amenities: {
      hi: ['निशान तैयारी सुविधा', 'गर्म जल व एसी', 'पारिवारिक कक्ष'],
      en: ['Nishan prep space', 'AC & hot water', 'Family rooms'],
    },
    active: true,
  },
  {
    id: 'stay-ss-mewar',
    templeId: 'sanwariyaseth',
    tier: 'luxury',
    name: { hi: 'मेवाड़ पैलेस कॉटेज, मंडफिया', en: 'Mewar Palace Retreat, Mandaphia' },
    distanceText: { hi: 'मुख्य मंदिर से ७०० मी', en: '700m from main sanctum' },
    pricePerNight: 4200,
    satvikDining: true,
    amenities: {
      hi: ['बिना प्याज-लहसुन भोजन', 'विस्तृत पार्किंग', 'शांत उद्यान'],
      en: ['No onion/garlic dining', 'Ample parking', 'Garden courtyard'],
    },
    active: true,
  },
  {
    id: 'stay-kv-ghat',
    templeId: 'kashivishwanath',
    tier: 'vip',
    name: { hi: 'काशी गंगा तट हवेली', en: 'Kashi Riverfront Heritage Haveli' },
    distanceText: { hi: 'ललिता घाट कॉरिडोर से ३०० मी', en: '300m from Lalita Ghat Dham' },
    pricePerNight: 8900,
    satvikDining: true,
    amenities: {
      hi: ['गंगा दृश्य बालकनी', 'निजी नाव समन्वय', 'शुद्ध काशी नाश्ता'],
      en: ['Ganga view balcony', 'Private boat coordination', 'Satvik Kashi breakfast'],
    },
    active: true,
  },
];

export const DEFAULT_CABS: CabListing[] = [
  {
    id: 'cab-sedan',
    name: { hi: 'एसी सेडान (स्टेशन / एयरपोर्ट पिकअप व मंदिर दर्शन)', en: 'AC Sedan (Station / Airport & Darshan Transfer)' },
    vehicleType: 'sedan',
    maxPassengers: 4,
    flatRate: 1800,
    highlights: { hi: 'छोटे परिवार (१–४ यात्री) हेतु आरामदायक', en: 'Ideal for 1–4 devotees with light luggage' },
    active: true,
  },
  {
    id: 'cab-suv',
    name: { hi: 'इनोवा क्रिस्टा एसयूवी (वीआईपी परिवार यात्रा)', en: 'Innova Crysta SUV (VIP Family Transfer)' },
    vehicleType: 'suv',
    maxPassengers: 6,
    flatRate: 3200,
    highlights: { hi: 'बुजुर्गों व बच्चों हेतु अतिरिक्त आराम व स्थान', en: 'Spacious captain seating for seniors & families' },
    active: true,
  },
  {
    id: 'cab-tempo',
    name: { hi: 'महाराजा टेम्पो ट्रैवलर (१२ यात्री समूह)', en: 'Maharaja Tempo Traveller (Group of 12)' },
    vehicleType: 'tempo',
    maxPassengers: 12,
    flatRate: 5800,
    highlights: { hi: 'संयुक्त परिवार व भजन समूह हेतु सर्वोत्तम', en: 'Best for joint families and pilgrim groups' },
    active: true,
  },
  {
    id: 'cab-luxury',
    name: { hi: 'प्रीमियम एग्जीक्यूटिव एसयूवी / लक्ज़री कार', en: 'Executive Luxury Chauffeur Car' },
    vehicleType: 'luxury',
    maxPassengers: 4,
    flatRate: 6500,
    highlights: { hi: 'प्रोटोकॉल मीट-एंड-ग्रीट व समर्पित समन्वयक', en: 'Protocol meet-and-greet with dedicated chauffeur' },
    active: true,
  },
];

export const DEFAULT_PACKAGES: PackageListing[] = [
  {
    id: 'pkg-braj-darshan',
    name: { hi: 'पावन ब्रज एवं मथुरा दर्शन (२ दिन / १ रात)', en: 'Sacred Braj & Vrindavan Yatra (2D / 1N)' },
    summary: {
      hi: 'बांके बिहारी वीआईपी सुरक्षा दर्शन, इत्र व भोग सेवा, निधिवन एवं यमुना संध्या आरती सहित।',
      en: 'Banke Bihari priority escort, itra & bhog seva, Nidhivan walk, and evening Yamuna Aarti.',
    },
    templeIds: ['bankebihari'],
    daysCount: 2,
    basePricePerPerson: 4200,
    inclusions: {
      hi: ['वीआईपी सेवक सुरक्षा दर्शन', '१ रात्रि सात्विक होटल', 'मथुरा स्टेशन पिकअप व ड्रॉप'],
      en: ['Priority sevak escort', '1-night satvik stay', 'Mathura station transfers'],
    },
    active: true,
  },
  {
    id: 'pkg-jyotirlinga-duo',
    name: { hi: 'द्वि-ज्योतिर्लिंग मोक्ष यात्रा (महाकाल + काशी, ५ दिन)', en: 'Twin Jyotirlinga Circuit (Mahakal + Kashi, 5D)' },
    summary: {
      hi: 'उज्जैन भस्म आरती मार्गदर्शन, महाकाल लोक, वाराणसी सुगम दर्शन व गंगा रुद्राभिषेक।',
      en: 'Ujjain Bhasma Aarti escort, Mahakal Lok, Kashi Sugam Darshan, and Ganga-Rudrabhishek.',
    },
    templeIds: ['mahakaleshwar', 'kashivishwanath'],
    daysCount: 5,
    basePricePerPerson: 11800,
    inclusions: {
      hi: ['दोनों धाम शीघ्र दर्शन सहायता', 'रुद्राभिषेक पूजन समन्वय', '४ रात्रि आरामदायक निवास'],
      en: ['Fast-track assistance at both shrines', 'Rudrabhishek coordination', '4-night hotel stays'],
    },
    active: true,
  },
  {
    id: 'pkg-rajasthan-shyam',
    name: { hi: 'राजस्थान श्याम व सांवलिया धाम यात्रा (४ दिन)', en: 'Rajasthan Shyam & Sanwariya Circuit (4D)' },
    summary: {
      hi: 'खाटू श्याम जी निशान यात्रा, शृंगार दर्शन एवं चित्तौड़गढ़ मंडफिया सांवलिया सेठ समृद्धि पूजन।',
      en: 'Khatu Shyam Ji Nishan yatra and Sanwariya Seth business prosperity sankalp in Mewar.',
    },
    templeIds: ['khatushyam', 'sanwariyaseth'],
    daysCount: 4,
    basePricePerPerson: 8600,
    inclusions: {
      hi: ['निशान व इत्र सेवा', 'व्यापार वृद्धि संकल्प पूजन', 'निजी एसी वाहन व होटल'],
      en: ['Nishan & itra seva', 'Prosperity sankalp pooja', 'Private AC cab & stays'],
    },
    active: true,
  },
  {
    id: 'pkg-panch-dham',
    name: { hi: 'संपूर्ण पंच-धाम दिव्य परिक्रमा (९ दिन)', en: 'Complete 5-Temple Grand Yatra (9D)' },
    summary: {
      hi: 'उज्जैन, वृंदावन, खाटू धाम, मंडफिया और काशी विश्वनाथ के सभी पाँच पावन धाम एक ही यात्रा में।',
      en: 'Unifies Mahakaleshwar, Banke Bihari, Khatu Shyam Ji, Sanwariya Seth, and Kashi Vishwanath.',
    },
    templeIds: ['mahakaleshwar', 'bankebihari', 'khatushyam', 'sanwariyaseth', 'kashivishwanath'],
    daysCount: 9,
    basePricePerPerson: 24500,
    inclusions: {
      hi: ['सभी ५ धामों पर स्थानीय सेवक', 'प्रीमियम सात्विक ठहराव', 'संपूर्ण वाहन व प्रसाद पैकेट'],
      en: ['Local sevak at all 5 shrines', 'Curated satvik stays', 'Full transfers & prasad boxes'],
    },
    active: true,
  },
];

export const DEFAULT_NOTICES: NoticeItem[] = [
  {
    id: 'notice-bhasma-slot',
    templeId: 'mahakaleshwar',
    category: 'slot',
    title: {
      hi: 'महाकालेश्वर भस्म आरती: अग्रिम प्रोटोकॉल पंजीकरण सूचना',
      en: 'Mahakaleshwar Bhasma Aarti: Advance Slot Registration Advisory',
    },
    body: {
      hi: 'भस्म आरती हेतु मूल आधार कार्ड एवं पारंपरिक सूती सोला धोती / साड़ी अनिवार्य है। कृपया कम से कम १५ दिन पूर्व अनुरोध भेजें।',
      en: 'Original Aadhaar ID and unstitched cotton Sola Dhoti / Saree are mandatory for Bhasma Aarti entry. Request at least 15 days in advance.',
    },
    dateLabel: '2026-12',
    active: true,
  },
  {
    id: 'notice-vrindavan-winter',
    templeId: 'bankebihari',
    category: 'advisory',
    title: {
      hi: 'बांके बिहारी शीतकालीन दर्शन समय लागू',
      en: 'Banke Bihari Winter Darshan Timings Active',
    },
    body: {
      hi: 'प्रातः शृंगार आरती ०८:४५ AM और संध्या उत्थापन दर्शन ०४:३० PM से प्रारंभ होंगे। चश्मे व मोबाइल बंदरों से सुरक्षित रखें।',
      en: 'Morning Shringar Aarti starts at 08:45 AM and evening Utthapan opens at 04:30 PM. Keep spectacles and phones safely stored.',
    },
    dateLabel: '2026-12',
    active: true,
  },
  {
    id: 'notice-kashi-corridor',
    templeId: 'kashivishwanath',
    category: 'festival',
    title: {
      hi: 'काशी विश्वनाथ सप्तर्षि आरती एवं सुगम दर्शन दिशा-निर्देश',
      en: 'Kashi Vishwanath Saptarishi Aarti & Sugam Darshan Update',
    },
    body: {
      hi: 'मोबाइल, इलेक्ट्रॉनिक्स व चमड़े की वस्तुएं लॉकर में जमा करें। सप्तर्षि आरती हेतु सायं ०६:१५ बजे तक रिपोर्ट करें।',
      en: 'Deposit phones, electronics, and leather items at lockers before entry. Report by 06:15 PM for Saptarishi Aarti.',
    },
    dateLabel: '2026-12',
    active: true,
  },
];
