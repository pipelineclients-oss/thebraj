import React, { useMemo, useState, useEffect } from 'react';
import { Calendar, AlertTriangle, Users, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import {
  TEMPLE_SPECIFIC_SLOTS,
  type BookingRecord,
} from '../data/catalog';
import { generateBookingRef } from '../utils/templates';
import { CheckoutPanel } from './CheckoutPanel';

interface AdvanceBookingDeskProps {
  initialTempleId: string;
  initialServiceId?: string;
  initialStayId?: string;
  initialCabId?: string;
  initialPackageId?: string;
  initialCustomTempleIds?: string[];
  onPrintTicket: (record: BookingRecord) => void;
}

const ADDON_OPTIONS = [
  { id: 'prasad', key: 'booking.addonPrasad', price: 450, labelHi: 'अतिरिक्त प्रसाद बॉक्स', labelEn: 'Extra Prasad Box' },
  { id: 'wheelchair', key: 'booking.addonWheelchair', price: 300, labelHi: 'व्हीलचेयर समन्वय', labelEn: 'Wheelchair Coordination' },
  { id: 'photo', key: 'booking.addonPhotographer', price: 1200, labelHi: 'बाहरी धरोहर फोटोग्राफी', labelEn: 'Outdoor Heritage Photos' },
];

export const AdvanceBookingDesk: React.FC<AdvanceBookingDeskProps> = ({
  initialTempleId,
  initialServiceId,
  initialStayId,
  initialCabId,
  initialPackageId,
  initialCustomTempleIds,
  onPrintTicket,
}) => {
  const { isHindi, t } = useLanguage();
  const {
    temples,
    stays,
    cabs,
    packages,
    serviceMeta,
    siteSettings,
    templeOverlays,
    getSlotBookedCount,
    isDateBlackedOut,
    refreshCatalog,
  } = useCatalog();

  const tomorrowIso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }, []);

  const [mode, setMode] = useState<'service' | 'package'>(
    initialPackageId || (initialCustomTempleIds && initialCustomTempleIds.length >= 2)
      ? 'package'
      : 'service'
  );
  const [templeId, setTempleId] = useState<string>(initialTempleId || 'mahakaleshwar');
  const [serviceId, setServiceId] = useState<string>(initialServiceId || '');
  const [packageId, setPackageId] = useState<string>(initialPackageId || packages[0]?.id || 'pkg-braj-darshan');
  const [customTempleIds, setCustomTempleIds] = useState<string[]>(initialCustomTempleIds || []);
  const [yatraDate, setYatraDate] = useState<string>(tomorrowIso);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('');
  const [devoteesCount, setDevoteesCount] = useState<number>(2);
  const [stayId, setStayId] = useState<string>(initialStayId || '');
  const [nightsCount, setNightsCount] = useState<number>(1);
  const [cabId, setCabId] = useState<string>(initialCabId || '');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [devoteeName, setDevoteeName] = useState<string>('');
  const [devoteePhone, setDevoteePhone] = useState<string>('');
  const [devoteeEmail, setDevoteeEmail] = useState<string>('');
  const [devoteeCity, setDevoteeCity] = useState<string>('');
  const [gotraNotes, setGotraNotes] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [draftBooking, setDraftBooking] = useState<Omit<
    BookingRecord,
    'paymentMethod' | 'paymentStatus' | 'paymentReference' | 'status'
  > | null>(null);

  useEffect(() => {
    if (initialTempleId) setTempleId(initialTempleId);
  }, [initialTempleId]);

  useEffect(() => {
    if (initialServiceId) {
      setMode('service');
      setServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (initialStayId) setStayId(initialStayId);
  }, [initialStayId]);

  useEffect(() => {
    if (initialCabId) setCabId(initialCabId);
  }, [initialCabId]);

  useEffect(() => {
    if (initialPackageId) {
      setMode('package');
      setPackageId(initialPackageId);
      setCustomTempleIds([]);
    }
  }, [initialPackageId]);

  useEffect(() => {
    if (initialCustomTempleIds && initialCustomTempleIds.length >= 2) {
      setMode('package');
      setPackageId('custom');
      setCustomTempleIds(initialCustomTempleIds);
    }
  }, [initialCustomTempleIds]);

  const activeTemple = useMemo(
    () => temples.find((tpl) => tpl.id === templeId) || temples[0],
    [temples, templeId]
  );

  const activeServices = useMemo(
    () =>
      activeTemple.services.filter((s) => {
        const meta = serviceMeta[s.id];
        return meta ? meta.active !== false : true;
      }),
    [activeTemple, serviceMeta]
  );

  useEffect(() => {
    if (!activeServices.some((s) => s.id === serviceId)) {
      setServiceId(activeServices[0]?.id || '');
    }
  }, [activeServices, serviceId]);

  const activeService = useMemo(
    () => activeServices.find((s) => s.id === serviceId) || activeServices[0],
    [activeServices, serviceId]
  );

  const slotOptions = useMemo(
    () => TEMPLE_SPECIFIC_SLOTS[activeTemple.id] || TEMPLE_SPECIFIC_SLOTS.bankebihari,
    [activeTemple.id]
  );

  useEffect(() => {
    if (!slotOptions.some((sl) => sl.id === selectedSlotId)) {
      setSelectedSlotId(slotOptions[0]?.id || '');
    }
  }, [slotOptions, selectedSlotId]);

  const activeSlot = useMemo(
    () => slotOptions.find((sl) => sl.id === selectedSlotId) || slotOptions[0],
    [slotOptions, selectedSlotId]
  );

  const activeStay = useMemo(
    () => stays.find((s) => s.id === stayId && s.active) || null,
    [stays, stayId]
  );

  const activeCab = useMemo(
    () => cabs.find((c) => c.id === cabId && c.active) || null,
    [cabs, cabId]
  );

  const activePackage = useMemo(() => {
    if (packageId === 'custom' && customTempleIds.length >= 2) {
      return {
        id: 'custom',
        name: {
          hi: `कस्टम बहु-धाम सर्किट (${customTempleIds.length} धाम)`,
          en: `Custom Circuit (${customTempleIds.length} Shrines)`,
        },
        templeIds: customTempleIds,
        daysCount: customTempleIds.length * 2,
        basePricePerPerson: customTempleIds.length * 3900,
      };
    }
    return packages.find((p) => p.id === packageId) || packages[0];
  }, [packageId, customTempleIds, packages]);

  const isBlackout = isDateBlackedOut(activeTemple.id, yatraDate);
  const seasonalNote = templeOverlays[activeTemple.id]?.seasonalNote;

  const cost = useMemo(() => {
    const count = Math.max(1, Math.min(50, devoteesCount));
    const serviceFeeTotal =
      mode === 'package'
        ? activePackage.basePricePerPerson * count
        : (activeService?.serviceFee || 0) * count;
    const templeOfferingEst =
      mode === 'package'
        ? 0
        : (activeService?.approxTempleOffering || 0) * count;
    const stayTotal = activeStay ? activeStay.pricePerNight * Math.max(1, nightsCount) : 0;
    const cabTotal = activeCab ? activeCab.flatRate : 0;
    const addonsTotal = selectedAddons.reduce((sum, id) => {
      const found = ADDON_OPTIONS.find((a) => a.id === id);
      return sum + (found ? found.price : 0);
    }, 0);
    const grandTotal = serviceFeeTotal + stayTotal + cabTotal + addonsTotal;

    const depositPct =
      mode === 'service' && activeService && typeof serviceMeta[activeService.id]?.depositPercent === 'number'
        ? (serviceMeta[activeService.id].depositPercent as number)
        : siteSettings.defaultDepositPercent;

    const depositAmount = Math.round((grandTotal * depositPct) / 100);
    const balanceDue = Math.max(0, grandTotal - depositAmount);

    return {
      serviceFeeTotal,
      templeOfferingEst,
      stayTotal,
      cabTotal,
      addonsTotal,
      grandTotal,
      depositPct,
      depositAmount,
      balanceDue,
    };
  }, [
    mode,
    activePackage,
    activeService,
    activeStay,
    activeCab,
    devoteesCount,
    nightsCount,
    selectedAddons,
    serviceMeta,
    siteSettings.defaultDepositPercent,
  ]);

  const fmtInr = (amt: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const phoneDigits = devoteePhone.replace(/\D/g, '');
    if (devoteeName.trim().length < 2 || phoneDigits.length < 10 || !yatraDate || !activeSlot) {
      setFormError(t('booking.errRequired'));
      return;
    }
    if (isBlackout) {
      setFormError(t('booking.errBlackout'));
      return;
    }

    const addonsSummary = selectedAddons
      .map((id) => {
        const found = ADDON_OPTIONS.find((a) => a.id === id);
        return found ? (isHindi ? found.labelHi : found.labelEn) : '';
      })
      .filter(Boolean)
      .join(', ');

    const draft = {
      bookingRef: generateBookingRef(),
      templeId: mode === 'package' ? activePackage.templeIds[0] || activeTemple.id : activeTemple.id,
      templeNameHi: mode === 'package' ? activePackage.name.hi : activeTemple.name.hi,
      templeNameEn: mode === 'package' ? activePackage.name.en : activeTemple.name.en,
      ...(mode === 'service' && activeService ? { serviceId: activeService.id } : {}),
      serviceNameHi: mode === 'package' ? activePackage.name.hi : activeService?.name.hi || '',
      serviceNameEn: mode === 'package' ? activePackage.name.en : activeService?.name.en || '',
      bookingType: mode,
      ...(mode === 'package'
        ? { packageId: activePackage.id, packageTempleIds: activePackage.templeIds }
        : {}),
      ...(activeStay ? { stayId: activeStay.id, stayName: activeStay.name[isHindi ? 'hi' : 'en'], nightsCount } : {}),
      ...(activeCab ? { cabId: activeCab.id, cabName: activeCab.name[isHindi ? 'hi' : 'en'] } : {}),
      yatraDate,
      timeSlot: activeSlot.timeRange,
      devoteesCount,
      ...(addonsSummary ? { addonsSummary } : {}),
      devoteeName: devoteeName.trim(),
      devoteePhone: phoneDigits.slice(-12),
      ...(devoteeEmail.trim() ? { devoteeEmail: devoteeEmail.trim() } : {}),
      ...(devoteeCity.trim() ? { devoteeCity: devoteeCity.trim() } : {}),
      ...(gotraNotes.trim() ? { gotraNotes: gotraNotes.trim() } : {}),
      language: (isHindi ? 'hi' : 'en') as 'hi' | 'en',
      serviceFeeTotal: cost.serviceFeeTotal,
      templeOfferingEst: cost.templeOfferingEst,
      stayTotal: cost.stayTotal,
      cabTotal: cost.cabTotal,
      addonsTotal: cost.addonsTotal,
      grandTotal: cost.grandTotal,
      depositAmount: cost.depositAmount,
      balanceDue: cost.balanceDue,
    };

    setDraftBooking(draft);
    setCheckoutOpen(true);
  };

  return (
    <div id="advance-booking-desk" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Main Form */}
      <form
        onSubmit={handleProceed}
        className="space-y-6 rounded-2xl border border-amber-900/15 bg-white p-6 shadow-xs lg:col-span-8 dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4 dark:border-stone-800">
          <div>
            <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              {t('booking.title')}
            </h3>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              {t('booking.subtitle')}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-stone-300 bg-[#FAF8F5] p-0.5 text-xs font-semibold dark:border-stone-700 dark:bg-stone-950">
            <button
              type="button"
              onClick={() => setMode('service')}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                mode === 'service'
                  ? 'bg-[#651C32] text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              {t('booking.modeService')}
            </button>
            <button
              type="button"
              onClick={() => setMode('package')}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                mode === 'package'
                  ? 'bg-[#651C32] text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              {t('booking.modePackage')}
            </button>
          </div>
        </div>

        {/* Shrine / Package Selection */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {mode === 'service' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                  {t('booking.templeLabel')}
                </label>
                <select
                  value={templeId}
                  onChange={(e) => setTempleId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                >
                  {temples.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.name[isHindi ? 'hi' : 'en']}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                  {t('booking.serviceLabel')}
                </label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                >
                  {activeServices.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.name[isHindi ? 'hi' : 'en']} — ₹{svc.serviceFee}
                    </option>
                  ))}
                </select>
              </div>
            </>
          ) : (
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                {t('booking.packageLabel')}
              </label>
              <select
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              >
                {packages
                  .filter((p) => p.active)
                  .map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name[isHindi ? 'hi' : 'en']} — ₹{pkg.basePricePerPerson}/{isHindi ? 'व्यक्ति' : 'person'}
                    </option>
                  ))}
                {customTempleIds.length >= 2 && (
                  <option value="custom">
                    {isHindi
                      ? `कस्टम बहु-धाम सर्किट (${customTempleIds.length} धाम) — ₹${customTempleIds.length * 3900}/व्यक्ति`
                      : `Custom Circuit (${customTempleIds.length} Shrines) — ₹${customTempleIds.length * 3900}/person`}
                  </option>
                )}
              </select>
            </div>
          )}
        </div>

        {/* Date & Devotees */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300">
              <Calendar className="h-3.5 w-3.5 text-[#651C32] dark:text-amber-400" />
              <span>{t('booking.dateLabel')}</span>
            </label>
            <input
              type="date"
              min={tomorrowIso}
              value={yatraDate}
              onChange={(e) => setYatraDate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs tabular-nums text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
            {isBlackout && (
              <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-red-700 dark:text-red-400">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>{t('booking.blackoutWarn')}</span>
              </p>
            )}
            {seasonalNote && (seasonalNote.hi || seasonalNote.en) && (
              <p className="mt-1 text-[11px] text-amber-800 dark:text-amber-300">
                {seasonalNote[isHindi ? 'hi' : 'en']}
              </p>
            )}
          </div>
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300">
              <Users className="h-3.5 w-3.5 text-[#651C32] dark:text-amber-400" />
              <span>{t('booking.devoteesLabel')}</span>
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={devoteesCount}
              onChange={(e) => setDevoteesCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs tabular-nums text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
        </div>

        {/* Temple-Specific Calendar Slots */}
        <div>
          <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
            {t('booking.slotLabel')} ({activeTemple.shortName[isHindi ? 'hi' : 'en']})
          </p>
          <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {slotOptions.map((slot) => {
              const booked = getSlotBookedCount(activeTemple.id, yatraDate, slot.timeRange);
              const remaining = Math.max(0, slot.quota - booked);
              const isSelected = activeSlot?.id === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={remaining === 0}
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`rounded-xl border p-3 text-left transition-colors disabled:opacity-50 ${
                    isSelected
                      ? 'border-[#651C32] bg-[#651C32]/5 dark:border-amber-400 dark:bg-amber-400/10'
                      : 'border-stone-200 bg-white hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                      {slot.label[isHindi ? 'hi' : 'en']}
                    </span>
                    {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#651C32] dark:text-amber-400" />}
                  </div>
                  <p className="mt-1 text-[11px] font-medium tabular-nums text-stone-600 dark:text-stone-400">
                    {slot.timeRange} ·{' '}
                    <span className={remaining < 6 ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-400'}>
                      {remaining === 0 ? t('booking.slotFull') : `${remaining} ${t('booking.seatsLeft')}`}
                    </span>
                  </p>
                  {slot.note && (
                    <p className="mt-0.5 text-[10px] text-stone-500">
                      {slot.note[isHindi ? 'hi' : 'en']}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Stay & Cab */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.stayLabel')}
            </label>
            <select
              value={stayId}
              onChange={(e) => setStayId(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            >
              <option value="">{t('booking.noStay')}</option>
              {stays
                .filter((s) => s.active)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name[isHindi ? 'hi' : 'en']} — ₹{s.pricePerNight}/{isHindi ? 'रात' : 'night'}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.nightsLabel')}
            </label>
            <input
              type="number"
              min={1}
              max={15}
              disabled={!stayId}
              value={nightsCount}
              onChange={(e) => setNightsCount(Math.max(1, Math.min(15, Number(e.target.value) || 1)))}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs tabular-nums text-stone-900 disabled:opacity-50 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
            {t('booking.cabLabel')}
          </label>
          <select
            value={cabId}
            onChange={(e) => setCabId(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="">{t('booking.noCab')}</option>
            {cabs
              .filter((c) => c.active)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name[isHindi ? 'hi' : 'en']} — ₹{c.flatRate}
                </option>
              ))}
          </select>
        </div>

        {/* Add-ons */}
        <div>
          <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
            {t('booking.addonsLabel')}
          </p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {ADDON_OPTIONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    checked
                      ? 'border-[#651C32] bg-[#651C32] text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                  <span>{t(addon.key)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Devotee Info */}
        <div className="grid grid-cols-1 gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2 dark:border-stone-800">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.nameLabel')} *
            </label>
            <input
              type="text"
              required
              value={devoteeName}
              onChange={(e) => setDevoteeName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.phoneLabel')} *
            </label>
            <input
              type="tel"
              required
              placeholder="98XXXXXXXX"
              value={devoteePhone}
              onChange={(e) => setDevoteePhone(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs tabular-nums text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.cityLabel')}
            </label>
            <input
              type="text"
              value={devoteeCity}
              onChange={(e) => setDevoteeCity(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.emailLabel')}
            </label>
            <input
              type="email"
              value={devoteeEmail}
              onChange={(e) => setDevoteeEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              {t('booking.gotraLabel')}
            </label>
            <textarea
              rows={2}
              value={gotraNotes}
              onChange={(e) => setGotraNotes(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
        </div>

        {formError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
            {formError}
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#651C32] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#521528] sm:w-auto"
        >
          <span>{t('booking.submitBtn')}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {/* Transparent Cost Summary Sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-2xl border border-amber-900/15 bg-[#F7F2EA] p-6 dark:border-stone-800 dark:bg-stone-900">
          <h4 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
            {t('booking.estimateTitle')}
          </h4>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-stone-600 dark:text-stone-400">
                {t('booking.facilitationTotal')} ({devoteesCount})
              </dt>
              <dd className="font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                {fmtInr(cost.serviceFeeTotal)}
              </dd>
            </div>
            {cost.stayTotal > 0 && (
              <div className="flex justify-between gap-3">
                <dt className="text-stone-600 dark:text-stone-400">
                  {t('booking.stayTotal')} ({nightsCount}N)
                </dt>
                <dd className="font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {fmtInr(cost.stayTotal)}
                </dd>
              </div>
            )}
            {cost.cabTotal > 0 && (
              <div className="flex justify-between gap-3">
                <dt className="text-stone-600 dark:text-stone-400">{t('booking.cabTotal')}</dt>
                <dd className="font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {fmtInr(cost.cabTotal)}
                </dd>
              </div>
            )}
            {cost.addonsTotal > 0 && (
              <div className="flex justify-between gap-3">
                <dt className="text-stone-600 dark:text-stone-400">{t('booking.addonsTotal')}</dt>
                <dd className="font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {fmtInr(cost.addonsTotal)}
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-3 border-t border-amber-900/15 pt-3 text-sm font-bold text-stone-900 dark:border-stone-700 dark:text-stone-100">
              <dt>{t('booking.grandTotal')}</dt>
              <dd className="tabular-nums">{fmtInr(cost.grandTotal)}</dd>
            </div>
            <div className="flex justify-between gap-3 text-xs font-semibold text-[#651C32] dark:text-amber-400">
              <dt>
                {t('booking.depositNow')} ({cost.depositPct}%)
              </dt>
              <dd className="tabular-nums">{fmtInr(cost.depositAmount)}</dd>
            </div>
            <div className="flex justify-between gap-3 text-xs text-stone-600 dark:text-stone-400">
              <dt>{t('booking.balanceDue')}</dt>
              <dd className="font-medium tabular-nums">{fmtInr(cost.balanceDue)}</dd>
            </div>
            {cost.templeOfferingEst > 0 && (
              <div className="mt-3 rounded-lg border border-amber-900/15 bg-amber-50 p-3 text-[11px] text-amber-950 dark:border-amber-500/20 dark:bg-amber-950/30 dark:text-amber-200">
                <div className="flex justify-between gap-2 font-semibold">
                  <span>{t('booking.trustEst')}</span>
                  <span className="tabular-nums">{fmtInr(cost.templeOfferingEst)}</span>
                </div>
                <p className="mt-1 opacity-80">{t('services.trustOfferingNote')}</p>
              </div>
            )}
          </dl>
        </div>
      </aside>

      {draftBooking && (
        <CheckoutPanel
          isOpen={checkoutOpen}
          draftBooking={draftBooking}
          onClose={() => setCheckoutOpen(false)}
          onBooked={() => {
            void refreshCatalog();
          }}
          onPrintTicket={onPrintTicket}
        />
      )}
    </div>
  );
};
