import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, ShieldAlert, Sparkles, Scale, Lock, RefreshCw, Info } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  topic: 'terms' | 'privacy' | 'refund' | 'about';
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, topic, onClose }) => {
  const { isHindi } = useLanguage();

  if (!isOpen) return null;

  const contentMap = {
    about: {
      title: isHindi ? 'द ब्रज (The Braj) के बारे में' : 'About The Braj',
      icon: <Info className="h-5 w-5 text-amber-600" />,
      body: (
        <div className="space-y-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
          <p>
            {isHindi
              ? 'द ब्रज (thebraj.com) एक स्वतंत्र तीर्थ सुविधा एवं आध्यात्मिक यात्रा प्रबंधन मंच है। हमारा मुख्य उद्देश्य भारत के सबसे पावन तीर्थों (महाकालेश्वर उज्जैन, बांके बिहारी वृंदावन, खाटू श्याम जी, सांवलिया सेठ एवं काशी विश्वनाथ) में श्रद्धालुओं को पारदर्शी, बाधा-रहित और गरिमापूर्ण दर्शन अनुभव प्रदान करना है।'
              : 'The Braj (thebraj.com) is an independent pilgrimage facilitation and spiritual travel services desk. Our core mission is to provide transparent, dignified, and organized pilgrimage experiences across India’s most revered shrines.'}
          </p>
          <div className="rounded-xl border border-amber-900/10 bg-amber-50 p-4 text-amber-950 dark:border-stone-800 dark:bg-stone-800/60 dark:text-amber-200">
            <h4 className="font-serif text-sm font-bold">
              {isHindi ? 'हमारा सेवा दर्शन:' : 'Our Facilitation Philosophy:'}
            </h4>
            <p className="mt-1">
              {isHindi
                ? 'हम मंदिर प्रशासन नहीं हैं, बल्कि आपके विश्वसनीय तीर्थ साथी हैं। हम वृद्ध माता-पिता, परिवारों और दूर-दराज से आने वाले भक्तों के लिए कतार प्रबंधन, व्हीलचेयर समन्वय, शुद्ध पूजन सामग्री और स्थानीय सेवक की व्यवस्था करते हैं।'
                : 'We are not temple administration; we are your trusted ground partners. We coordinate wheelchair transit, verified queues, satvik samagri, and dedicated personal Sevaks for senior citizens and families.'}
            </p>
          </div>
          <p>
            {isHindi
              ? 'मुख्य केंद्र: वृंदावन (उ.प्र.), उज्जैन (म.प्र.) एवं वाराणसी (उ.प्र.)। बुकिंग व व्हाट्सऐप: +91 9792906832'
              : 'Regional Hubs: Vrindavan (UP), Ujjain (MP) & Varanasi (UP). Booking & WhatsApp: +91 9792906832'}
          </p>
        </div>
      )
    },
    terms: {
      title: isHindi ? 'नियम एवं सेवा शर्तें' : 'Terms & Conditions',
      icon: <Scale className="h-5 w-5 text-amber-600" />,
      body: (
        <div className="space-y-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
          <div className="rounded-xl border border-amber-900/15 bg-amber-50 p-3 text-amber-950 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-200">
            <p className="font-semibold">
              {isHindi
                ? 'वैधानिक स्पष्टीकरण: यह एक स्वतंत्र सुविधा सेवा है, मंदिर की आधिकारिक वेबसाइट नहीं। दर्शन/सेवा की अंतिम पुष्टि मंदिर ट्रस्ट के नियमों और उपलब्धता पर निर्भर है।'
                : 'Statutory Notice: Independent facilitation service. Not the official temple website. Final darshan/seva confirmation depends on temple trust rules and availability.'}
            </p>
          </div>
          <p>
            {isHindi
              ? '१. सुविधा शुल्क: हमारा शुल्क श्रद्धालुओं को दी जाने वाली व्यक्तिगत सेवक सेवा, कतार मार्गदर्शन, परिवहन व सामग्री व्यवस्था हेतु है। मंदिर ट्रस्ट का आधिकारिक टिकट अथवा दान रसीद अलग है।'
              : '1. Service Fees: Our facilitation charges represent ground escort logistics, personal Sevak assistance, and samagri sourcing. Official temple trust tickets and donations are distinct.'}
          </p>
          <p>
            {isHindi
              ? '२. कोई अवैध वीआईपी गारंटी नहीं: मंदिर में प्रवेश एवं दर्शन का अंतिम अधिकार संबंधित मंदिर प्रबंध समिति एवं स्थानीय पुलिस/प्रशासन के पास सुरक्षित है। हम कोई अनधिकृत या कृत्रिम वीआईपी गारंटी नहीं देते।'
              : '2. No False VIP Claims: Temple entry and sanctum protocol remain entirely under the jurisdiction of the respective Temple Trust and district administration. We do not make false guarantees.'}
          </p>
          <p>
            {isHindi
              ? '३. परिधान एवं पहचान पत्र: श्रद्धालुओं को मंदिर के पारंपरिक वस्त्र नियमों (यथा गर्भगृह में धोती/साड़ी) एवं सरकारी मूल पहचान पत्र रखने का दायित्व स्वयं वहन करना होगा।'
              : '3. Dress Code & Photo ID: Devotees must adhere to strict traditional clothing norms (e.g. Dhoti/Saree in sanctums) and possess valid government photo IDs.'}
          </p>
        </div>
      )
    },
    privacy: {
      title: isHindi ? 'गोपनीयता नीति' : 'Privacy Policy',
      icon: <Lock className="h-5 w-5 text-amber-600" />,
      body: (
        <div className="space-y-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
          <p>
            {isHindi
              ? 'द ब्रज (The Braj) आपकी व्यक्तिगत जानकारी (नाम, मोबाइल नंबर, गोत्र, यात्रा तिथि) की पूर्ण गोपनीयता बनाए रखने के लिए प्रतिबद्ध है। हम आपका डेटा किसी तीसरे पक्ष को विपणन हेतु कभी साझा नहीं करते।'
              : 'The Braj is committed to safeguarding your personal information (name, mobile number, gotra, yatra dates). We never sell or share your information with third-party marketing entities.'}
          </p>
          <p>
            {isHindi
              ? 'डेटा का उपयोग केवल मंदिर ट्रस्ट के अधिकृत प्रपत्र, भस्म आरती / सुगम दर्शन टोकन पंजीकरण और आपके यात्रा समन्वयक के संचार हेतु ही किया जाता है।'
              : 'Information is collected solely for facilitating authorized temple trust tokens, Bhasma Aarti slots, and communication with your designated ground coordinator.'}
          </p>
        </div>
      )
    },
    refund: {
      title: isHindi ? 'रद्दीकरण एवं वापसी नीति' : 'Cancellation & Refund Policy',
      icon: <RefreshCw className="h-5 w-5 text-amber-600" />,
      body: (
        <div className="space-y-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
          <p>
            {isHindi
              ? '१. सामान्य दर्शन व पूजन सुविधा: यात्रा तिथि से २४ घंटे पूर्व सूचित करने पर शत-प्रतिशत सेवा शुल्क वापस कर दिया जाएगा।'
              : '1. Standard Darshan & Pooja Facilitation: 100% service fee refund upon written or WhatsApp cancellation up to 24 hours prior to travel date.'}
          </p>
          <p>
            {isHindi
              ? '२. विशेष सेवा (यथा फूल बंगला / छप्पन भोग): कारीगरों व पुष्प सज्जा की अग्रिम तैयारी के कारण ७२ घंटे पूर्व रद्दीकरण मान्य है।'
              : '2. Bespoke Floral / Feast Sevas: 72 hours advance cancellation notice required due to advance artisan and fresh floral reservations.'}
          </p>
          <p>
            {isHindi
              ? '३. मंदिर ट्रस्ट रसीदें: मंदिर प्रबंध समिति द्वारा जारी सरकारी टोकन/टिकटों पर ट्रस्ट की अपनी वापसी नीतियां लागू होती हैं।'
              : '3. Official Temple Receipts: Refunds on government temple trust passes are governed directly by the respective Temple Trust rules.'}
          </p>
        </div>
      )
    }
  };

  const current = contentMap[topic];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-amber-900/20 bg-[#FAF8F5] p-6 shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 hover:bg-stone-200 dark:text-stone-400 dark:hover:bg-stone-800"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950/60">
            {current.icon}
          </div>
          <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
            {current.title}
          </h3>
        </div>

        <div className="mt-6">{current.body}</div>

        <div className="mt-8 border-t border-stone-200 pt-4 text-right dark:border-stone-800">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#651C32] px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#521528]"
          >
            {isHindi ? 'समझ गया / बंद करें' : 'Understood / Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
