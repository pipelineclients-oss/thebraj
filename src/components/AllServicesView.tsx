import React, { useState, useEffect, useMemo } from 'react';
import { BedDouble, Car, Check, Shield, Users, Compass, CalendarCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import type { BookingRecord } from '../data/catalog';
import { StatutoryDisclaimerBanner } from './StatutoryDisclaimerBanner';
import { AdvanceBookingDesk } from './AdvanceBookingDesk';

interface AllServicesViewProps {
  initialTempleId: string;
  onBookServiceClick: (templeId: string) => void;
  onPrintTicket: (record: BookingRecord) => void;
}

type ServicesTab = 'services' | 'stays' | 'cabs' | 'booking';

export const AllServicesView: React.FC<AllServicesViewProps> = ({
  initialTempleId,
  onBookServiceClick,
  onPrintTicket,
}) => {
  const { isHindi, t } = useLanguage();
  const { temples, stays, cabs, packages, serviceMeta } = useCatalog();

  const [activeTab, setActiveTab] = useState<ServicesTab>('services');
  const [selectedTempleId, setSelectedTempleId] = useState<string>(initialTempleId || 'mahakaleshwar');
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedStayId, setSelectedStayId] = useState<string | undefined>(undefined);
  const [selectedCabId, setSelectedCabId] = useState<string | undefined>(undefined);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  const [customTempleIds, setCustomTempleIds] = useState<string[]>(['bankebihari', 'mahakaleshwar']);
  const [stayTempleFilter, setStayTempleFilter] = useState<string>('all');
  const [stayTierFilter, setStayTierFilter] = useState<string>('all');

  useEffect(() => {
    if (initialTempleId) setSelectedTempleId(initialTempleId);
  }, [initialTempleId]);

  const activeTemple = useMemo(
    () => temples.find((tpl) => tpl.id === selectedTempleId) || temples[0],
    [temples, selectedTempleId]
  );

  const visibleServices = useMemo(
    () =>
      activeTemple.services.filter((s) => {
        const meta = serviceMeta[s.id];
        return meta ? meta.active !== false : true;
      }),
    [activeTemple, serviceMeta]
  );

  const filteredStays = useMemo(
    () =>
      stays.filter((s) => {
        if (!s.active) return false;
        if (stayTempleFilter !== 'all' && s.templeId !== stayTempleFilter) return false;
        if (stayTierFilter !== 'all' && s.tier !== stayTierFilter) return false;
        return true;
      }),
    [stays, stayTempleFilter, stayTierFilter]
  );

  const fmtInr = (amt: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt);

  const toggleCustomTemple = (id: string) => {
    setCustomTempleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : prev.length < 5 ? [...prev, id] : prev
    );
  };

  return (
    <div className="w-full pb-16">
      <section className="border-b border-amber-900/10 bg-[#1B1216] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CF7E]">
            {t('brand.wordmark')} · {t('nav.page2')}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
            {t('services.title')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-300">
            {t('services.subtitle')}
          </p>

          {/* Segmented Tabs */}
          <div className="mt-7 inline-flex flex-wrap gap-1 rounded-xl border border-white/15 bg-white/10 p-1">
            {(
              [
                ['services', t('services.tabServices'), Shield],
                ['stays', t('services.tabStays'), BedDouble],
                ['cabs', t('services.tabCabsPackages'), Compass],
                ['booking', t('services.tabBooking'), CalendarCheck],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === id
                    ? 'bg-[#D4A44B] text-[#1B1216]'
                    : 'text-stone-200 hover:bg-white/10'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <StatutoryDisclaimerBanner
        trustName={activeTemple.officialTrustName[isHindi ? 'hi' : 'en']}
        trustUrl={activeTemple.officialTrustUrl}
      />

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* TAB 1: SERVICES */}
        {activeTab === 'services' && (
          <div>
            {/* Temple Switcher */}
            <div className="flex flex-wrap gap-2">
              {temples.map((temple) => (
                <button
                  key={temple.id}
                  type="button"
                  onClick={() => {
                    setSelectedTempleId(temple.id);
                    onBookServiceClick(temple.id);
                  }}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTemple.id === temple.id
                      ? 'border-[#651C32] bg-[#651C32] text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
                  }`}
                >
                  {temple.shortName[isHindi ? 'hi' : 'en']}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleServices.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-amber-900/15 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4 dark:border-stone-800">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#651C32] dark:text-amber-400">
                          {service.type.replace('_', ' ')} · {service.duration[isHindi ? 'hi' : 'en']}
                        </p>
                        <h2 className="mt-1 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                          {service.name[isHindi ? 'hi' : 'en']}
                        </h2>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-wider text-stone-500">
                          {t('services.serviceFee')}
                        </p>
                        <p className="font-serif text-2xl font-bold tabular-nums text-[#651C32] dark:text-amber-400">
                          {fmtInr(service.serviceFee)}
                        </p>
                        <p className="text-[10px] tabular-nums text-stone-500">
                          {service.approxTempleOffering > 0
                            ? `${t('services.trustOffering')}: ${fmtInr(service.approxTempleOffering)}`
                            : t('services.trustOfferingNote')}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                      {service.description[isHindi ? 'hi' : 'en']}
                    </p>

                    <div className="mt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        {t('services.inclusions')}
                      </p>
                      <ul className="mt-2 space-y-1 text-xs text-stone-700 dark:text-stone-300">
                        {service.inclusions[isHindi ? 'hi' : 'en'].map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-stone-200 pt-3 text-[11px] sm:grid-cols-3 dark:border-stone-800">
                      <div>
                        <dt className="font-semibold text-stone-500">{t('services.dressCode')}</dt>
                        <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                          {service.dressCode[isHindi ? 'hi' : 'en']}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-stone-500">{t('services.idReq')}</dt>
                        <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                          {service.idRequirements[isHindi ? 'hi' : 'en']}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-stone-500">{t('services.cancellation')}</dt>
                        <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                          {service.cancellationPolicy[isHindi ? 'hi' : 'en']}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedServiceId(service.id);
                      setSelectedPackageId(undefined);
                      setActiveTab('booking');
                      window.scrollTo({ top: 180, behavior: 'smooth' });
                    }}
                    className="mt-6 w-full rounded-lg bg-[#651C32] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#521528]"
                  >
                    {t('services.selectAndBook')}
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: STAYS */}
        {activeTab === 'stays' && (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                  {t('services.staysTitle')}
                </h2>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  {t('services.staysSubtitle')}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={stayTempleFilter}
                  onChange={(e) => setStayTempleFilter(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                >
                  <option value="all">{t('services.allTemples')}</option>
                  {temples.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.shortName[isHindi ? 'hi' : 'en']}
                    </option>
                  ))}
                </select>
                <select
                  value={stayTierFilter}
                  onChange={(e) => setStayTierFilter(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                >
                  <option value="all">{t('services.allTiers')}</option>
                  <option value="comfort">Comfort</option>
                  <option value="luxury">Luxury</option>
                  <option value="vip">VIP</option>
                </select>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredStays.map((stay) => {
                const shrine = temples.find((tpl) => tpl.id === stay.templeId);
                return (
                  <article
                    key={stay.id}
                    className="flex flex-col justify-between rounded-2xl border border-amber-900/15 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#651C32] dark:text-amber-400">
                        {stay.tier} · {shrine?.shortName[isHindi ? 'hi' : 'en'] || stay.templeId}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                        {stay.name[isHindi ? 'hi' : 'en']}
                      </h3>
                      <p className="mt-1 text-xs text-stone-500">
                        {stay.distanceText[isHindi ? 'hi' : 'en']}
                        {stay.satvikDining ? ` · ${t('services.satvikKitchen')}` : ''}
                      </p>
                      <ul className="mt-4 space-y-1 text-xs text-stone-700 dark:text-stone-300">
                        {stay.amenities[isHindi ? 'hi' : 'en'].map((am) => (
                          <li key={am} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                            <span>{am}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-stone-200 pt-4 dark:border-stone-800">
                      <div>
                        <p className="font-serif text-xl font-bold tabular-nums text-stone-900 dark:text-stone-100">
                          {fmtInr(stay.pricePerNight)}
                        </p>
                        <p className="text-[10px] text-stone-500">{t('services.perNight')}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTempleId(stay.templeId);
                          setSelectedStayId(stay.id);
                          setActiveTab('booking');
                        }}
                        className="rounded-lg bg-[#651C32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#521528]"
                      >
                        {t('services.includeStay')}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: CABS & PACKAGES */}
        {activeTab === 'cabs' && (
          <div className="space-y-14">
            {/* Cabs */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                {t('services.cabsTitle')}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                {t('services.cabsSubtitle')}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {cabs
                  .filter((c) => c.active)
                  .map((cab) => (
                    <article
                      key={cab.id}
                      className="flex flex-col justify-between rounded-2xl border border-amber-900/15 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                    >
                      <div>
                        <Car className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
                        <h3 className="mt-3 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                          {cab.name[isHindi ? 'hi' : 'en']}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
                          <Users className="h-3.5 w-3.5" />
                          <span>
                            {t('services.upTo')} {cab.maxPassengers} {t('services.passengers')}
                          </span>
                        </p>
                        <p className="mt-2 text-xs text-stone-600 dark:text-stone-400">
                          {cab.highlights[isHindi ? 'hi' : 'en']}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-stone-200 pt-3 dark:border-stone-800">
                        <p className="font-serif text-xl font-bold tabular-nums text-stone-900 dark:text-stone-100">
                          {fmtInr(cab.flatRate)}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCabId(cab.id);
                            setActiveTab('booking');
                          }}
                          className="mt-3 w-full rounded-lg bg-[#651C32] px-3 py-2 text-xs font-semibold text-white hover:bg-[#521528]"
                        >
                          {t('services.selectCab')}
                        </button>
                      </div>
                    </article>
                  ))}
              </div>
            </section>

            {/* Curated Packages */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                {t('services.packagesTitle')}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                {t('services.packagesSubtitle')}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {packages
                  .filter((p) => p.active)
                  .map((pkg) => (
                    <article
                      key={pkg.id}
                      className="flex flex-col justify-between rounded-2xl border border-amber-900/15 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
                    >
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#651C32] dark:text-amber-400">
                          {pkg.daysCount} {t('services.days')} · {pkg.templeIds.length}{' '}
                          {isHindi ? 'धाम' : 'Shrines'}
                        </p>
                        <h3 className="mt-1.5 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                          {pkg.name[isHindi ? 'hi' : 'en']}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                          {pkg.summary[isHindi ? 'hi' : 'en']}
                        </p>
                        <ul className="mt-4 space-y-1 text-xs text-stone-700 dark:text-stone-300">
                          {pkg.inclusions[isHindi ? 'hi' : 'en'].map((inc) => (
                            <li key={inc} className="flex items-center gap-2">
                              <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-stone-200 pt-4 dark:border-stone-800">
                        <div>
                          <p className="font-serif text-2xl font-bold tabular-nums text-[#651C32] dark:text-amber-400">
                            {fmtInr(pkg.basePricePerPerson)}
                          </p>
                          <p className="text-[10px] text-stone-500">{t('services.perPerson')}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPackageId(pkg.id);
                            setActiveTab('booking');
                          }}
                          className="rounded-lg bg-[#651C32] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#521528]"
                        >
                          {t('services.bookPackage')}
                        </button>
                      </div>
                    </article>
                  ))}
              </div>
            </section>

            {/* Custom Multi-Temple Package Builder */}
            <section className="rounded-2xl border border-amber-900/20 bg-[#F7F2EA] p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
              <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                {t('services.builderTitle')}
              </h3>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                {t('services.builderDesc')}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {temples.map((temple) => {
                  const active = customTempleIds.includes(temple.id);
                  return (
                    <button
                      key={temple.id}
                      type="button"
                      onClick={() => toggleCustomTemple(temple.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#651C32] bg-[#651C32] text-white'
                          : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>{temple.shortName[isHindi ? 'hi' : 'en']}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-900/15 pt-5 dark:border-stone-700">
                <div className="text-xs text-stone-700 dark:text-stone-300">
                  <span>
                    {t('services.builderSelected')}: <strong>{customTempleIds.length}</strong>
                  </span>
                  <span className="mx-2 text-stone-400">·</span>
                  <span>
                    {t('services.builderEstTotal')}:{' '}
                    <strong className="font-serif text-lg tabular-nums text-[#651C32] dark:text-amber-400">
                      {fmtInr(customTempleIds.length * 3900)}
                    </strong>{' '}
                    / {isHindi ? 'व्यक्ति' : 'person'}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={customTempleIds.length < 2}
                  onClick={() => {
                    setSelectedPackageId('custom');
                    setActiveTab('booking');
                  }}
                  className="rounded-lg bg-[#651C32] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#521528] disabled:opacity-50"
                >
                  {t('services.builderBtn')}
                </button>
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: BOOKING DESK */}
        {activeTab === 'booking' && (
          <AdvanceBookingDesk
            initialTempleId={selectedTempleId}
            initialServiceId={selectedServiceId}
            initialStayId={selectedStayId}
            initialCabId={selectedCabId}
            initialPackageId={selectedPackageId}
            initialCustomTempleIds={selectedPackageId === 'custom' ? customTempleIds : undefined}
            onPrintTicket={onPrintTicket}
          />
        )}
      </div>
    </div>
  );
};
