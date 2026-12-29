import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { collection, doc, getDoc, getDocs, limit, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { TEMPLES_DATA, type Temple, type FacilitatedService, type AartiTiming } from '../data/temples';
import {
  DEFAULT_CABS,
  DEFAULT_NOTICES,
  DEFAULT_PACKAGES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_STAYS,
  type CabListing,
  type NoticeItem,
  type PackageListing,
  type SiteSettingsConfig,
  type StayListing,
} from '../data/catalog';

export interface TempleOverlayData {
  blackoutDates: string[];
  seasonalNote?: { hi: string; en: string };
}

export interface ServiceOverlayMeta {
  depositPercent?: number;
  dailyQuota?: number;
  active?: boolean;
}

interface CatalogContextValue {
  temples: Temple[];
  templeOverlays: Record<string, TempleOverlayData>;
  serviceMeta: Record<string, ServiceOverlayMeta>;
  stays: StayListing[];
  cabs: CabListing[];
  packages: PackageListing[];
  notices: NoticeItem[];
  siteSettings: SiteSettingsConfig;
  slotLocks: Record<string, number>;
  loadingLive: boolean;
  hasLiveData: boolean;
  refreshCatalog: () => Promise<void>;
  getSlotBookedCount: (templeId: string, yatraDate: string, timeSlot: string) => number;
  isDateBlackedOut: (templeId: string, yatraDate: string) => boolean;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

export function buildSlotLockKey(templeId: string, yatraDate: string, timeSlot: string): string {
  const safeSlot = timeSlot.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48);
  return `${templeId}__${yatraDate}__${safeSlot || 'slot'}`;
}

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [temples, setTemples] = useState<Temple[]>(TEMPLES_DATA);
  const [templeOverlays, setTempleOverlays] = useState<Record<string, TempleOverlayData>>({});
  const [serviceMeta, setServiceMeta] = useState<Record<string, ServiceOverlayMeta>>({});
  const [stays, setStays] = useState<StayListing[]>(DEFAULT_STAYS);
  const [cabs, setCabs] = useState<CabListing[]>(DEFAULT_CABS);
  const [packages, setPackages] = useState<PackageListing[]>(DEFAULT_PACKAGES);
  const [notices, setNotices] = useState<NoticeItem[]>(DEFAULT_NOTICES);
  const [siteSettings, setSiteSettings] = useState<SiteSettingsConfig>(DEFAULT_SITE_SETTINGS);
  const [slotLocks, setSlotLocks] = useState<Record<string, number>>({});
  const [loadingLive, setLoadingLive] = useState(false);
  const [hasLiveData, setHasLiveData] = useState(false);

  const refreshCatalog = useCallback(async () => {
    setLoadingLive(true);
    try {
      const [
        templesSnap,
        servicesSnap,
        staysSnap,
        cabsSnap,
        packagesSnap,
        noticesSnap,
        settingsSnap,
        slotsSnap,
      ] = await Promise.allSettled([
        getDocs(query(collection(db, 'catalogTemples'), limit(20))),
        getDocs(query(collection(db, 'services'), limit(100))),
        getDocs(query(collection(db, 'stays'), limit(50))),
        getDocs(query(collection(db, 'cabs'), limit(30))),
        getDocs(query(collection(db, 'packages'), limit(30))),
        getDocs(query(collection(db, 'notices'), limit(30))),
        getDoc(doc(db, 'siteSettings', 'global')),
        getDocs(query(collection(db, 'slotLocks'), limit(200))),
      ]);

      let overlaidAny = false;

      // 1. Services overlay map
      const liveServicesById: Record<string, Record<string, unknown>> = {};
      const nextServiceMeta: Record<string, ServiceOverlayMeta> = {};
      if (servicesSnap.status === 'fulfilled' && !servicesSnap.value.empty) {
        overlaidAny = true;
        servicesSnap.value.forEach((docSnap) => {
          const data = docSnap.data();
          liveServicesById[docSnap.id] = data;
          nextServiceMeta[docSnap.id] = {
            depositPercent: typeof data.depositPercent === 'number' ? data.depositPercent : undefined,
            dailyQuota: typeof data.dailyQuota === 'number' ? data.dailyQuota : undefined,
            active: typeof data.active === 'boolean' ? data.active : true,
          };
        });
      }
      setServiceMeta(nextServiceMeta);

      // 2. Temples overlay
      const nextOverlays: Record<string, TempleOverlayData> = {};
      const liveTemplesById: Record<string, Record<string, unknown>> = {};
      if (templesSnap.status === 'fulfilled' && !templesSnap.value.empty) {
        overlaidAny = true;
        templesSnap.value.forEach((docSnap) => {
          const data = docSnap.data();
          liveTemplesById[docSnap.id] = data;
          nextOverlays[docSnap.id] = {
            blackoutDates: Array.isArray(data.blackoutDates)
              ? data.blackoutDates.filter((d): d is string => typeof d === 'string')
              : [],
            seasonalNote:
              data.seasonalNoteHi || data.seasonalNoteEn
                ? {
                    hi: String(data.seasonalNoteHi || ''),
                    en: String(data.seasonalNoteEn || ''),
                  }
                : undefined,
          };
        });
      }
      setTempleOverlays(nextOverlays);

      const mergedTemples: Temple[] = TEMPLES_DATA.map((base) => {
        const liveT = liveTemplesById[base.id];
        const mergedServices: FacilitatedService[] = base.services.map((svc) => {
          const liveS = liveServicesById[svc.id];
          if (!liveS) return svc;
          return {
            ...svc,
            name: {
              hi: typeof liveS.nameHi === 'string' ? liveS.nameHi : svc.name.hi,
              en: typeof liveS.nameEn === 'string' ? liveS.nameEn : svc.name.en,
            },
            description: {
              hi: typeof liveS.descriptionHi === 'string' ? liveS.descriptionHi : svc.description.hi,
              en: typeof liveS.descriptionEn === 'string' ? liveS.descriptionEn : svc.description.en,
            },
            serviceFee: typeof liveS.serviceFee === 'number' ? liveS.serviceFee : svc.serviceFee,
            approxTempleOffering:
              typeof liveS.approxTempleOffering === 'number'
                ? liveS.approxTempleOffering
                : svc.approxTempleOffering,
          };
        });

        let aartiSchedule: AartiTiming[] = base.aartiSchedule;
        if (liveT && Array.isArray(liveT.aartiSchedule) && liveT.aartiSchedule.length > 0) {
          const valid = liveT.aartiSchedule.filter(
            (item): item is AartiTiming =>
              item &&
              typeof item === 'object' &&
              typeof item.time === 'string' &&
              item.name &&
              typeof item.name.hi === 'string' &&
              typeof item.name.en === 'string'
          );
          if (valid.length > 0) aartiSchedule = valid;
        }

        return {
          ...base,
          aartiSchedule,
          services: mergedServices,
        };
      });
      setTemples(mergedTemples);

      // 3. Stays
      if (staysSnap.status === 'fulfilled' && !staysSnap.value.empty) {
        overlaidAny = true;
        const liveStays: StayListing[] = [];
        staysSnap.value.forEach((docSnap) => {
          const d = docSnap.data();
          const fallback = DEFAULT_STAYS.find((s) => s.id === docSnap.id);
          liveStays.push({
            id: docSnap.id,
            templeId: String(d.templeId || fallback?.templeId || 'bankebihari'),
            tier: (d.tier as StayListing['tier']) || fallback?.tier || 'comfort',
            name: {
              hi: String(d.nameHi || fallback?.name.hi || ''),
              en: String(d.nameEn || fallback?.name.en || ''),
            },
            distanceText: {
              hi: String(d.distanceTextHi || fallback?.distanceText.hi || ''),
              en: String(d.distanceTextEn || fallback?.distanceText.en || ''),
            },
            pricePerNight: typeof d.pricePerNight === 'number' ? d.pricePerNight : fallback?.pricePerNight || 3500,
            satvikDining: typeof d.satvikDining === 'boolean' ? d.satvikDining : true,
            amenities: fallback?.amenities || {
              hi: ['सात्विक वातावरण', 'स्वच्छ एसी कक्ष'],
              en: ['Satvik environment', 'Clean AC rooms'],
            },
            active: typeof d.active === 'boolean' ? d.active : true,
          });
        });
        setStays(liveStays);
      }

      // 4. Cabs
      if (cabsSnap.status === 'fulfilled' && !cabsSnap.value.empty) {
        overlaidAny = true;
        const liveCabs: CabListing[] = [];
        cabsSnap.value.forEach((docSnap) => {
          const d = docSnap.data();
          const fallback = DEFAULT_CABS.find((c) => c.id === docSnap.id);
          liveCabs.push({
            id: docSnap.id,
            name: {
              hi: String(d.nameHi || fallback?.name.hi || ''),
              en: String(d.nameEn || fallback?.name.en || ''),
            },
            vehicleType: (d.vehicleType as CabListing['vehicleType']) || fallback?.vehicleType || 'sedan',
            maxPassengers: typeof d.maxPassengers === 'number' ? d.maxPassengers : fallback?.maxPassengers || 4,
            flatRate: typeof d.flatRate === 'number' ? d.flatRate : fallback?.flatRate || 1800,
            highlights: fallback?.highlights || { hi: 'एसी निजी वाहन', en: 'Private AC vehicle' },
            active: typeof d.active === 'boolean' ? d.active : true,
          });
        });
        setCabs(liveCabs);
      }

      // 5. Packages
      if (packagesSnap.status === 'fulfilled' && !packagesSnap.value.empty) {
        overlaidAny = true;
        const livePackages: PackageListing[] = [];
        packagesSnap.value.forEach((docSnap) => {
          const d = docSnap.data();
          const fallback = DEFAULT_PACKAGES.find((p) => p.id === docSnap.id);
          livePackages.push({
            id: docSnap.id,
            name: {
              hi: String(d.nameHi || fallback?.name.hi || ''),
              en: String(d.nameEn || fallback?.name.en || ''),
            },
            summary: {
              hi: String(d.summaryHi || fallback?.summary.hi || ''),
              en: String(d.summaryEn || fallback?.summary.en || ''),
            },
            templeIds: Array.isArray(d.templeIds)
              ? d.templeIds.filter((t): t is string => typeof t === 'string')
              : fallback?.templeIds || ['bankebihari'],
            daysCount: typeof d.daysCount === 'number' ? d.daysCount : fallback?.daysCount || 2,
            basePricePerPerson:
              typeof d.basePricePerPerson === 'number'
                ? d.basePricePerPerson
                : fallback?.basePricePerPerson || 4500,
            inclusions: fallback?.inclusions || {
              hi: ['स्थानीय सेवक सहायता'],
              en: ['Local sevak support'],
            },
            active: typeof d.active === 'boolean' ? d.active : true,
          });
        });
        setPackages(livePackages);
      }

      // 6. Notices
      if (noticesSnap.status === 'fulfilled' && !noticesSnap.value.empty) {
        overlaidAny = true;
        const liveNotices: NoticeItem[] = [];
        noticesSnap.value.forEach((docSnap) => {
          const d = docSnap.data();
          liveNotices.push({
            id: docSnap.id,
            templeId: typeof d.templeId === 'string' && d.templeId ? d.templeId : undefined,
            category: (d.category as NoticeItem['category']) || 'advisory',
            title: {
              hi: String(d.titleHi || ''),
              en: String(d.titleEn || ''),
            },
            body: {
              hi: String(d.bodyHi || ''),
              en: String(d.bodyEn || ''),
            },
            dateLabel: String(d.dateLabel || ''),
            active: typeof d.active === 'boolean' ? d.active : true,
          });
        });
        setNotices(liveNotices);
      }

      // 7. Site settings
      if (settingsSnap.status === 'fulfilled' && settingsSnap.value.exists()) {
        overlaidAny = true;
        const d = settingsSnap.value.data();
        setSiteSettings({
          helplineDisplay: String(d.helplineDisplay || DEFAULT_SITE_SETTINGS.helplineDisplay),
          helplineRaw: String(d.helplineRaw || DEFAULT_SITE_SETTINGS.helplineRaw),
          upiId: String(d.upiId || DEFAULT_SITE_SETTINGS.upiId),
          upiPayeeName: String(d.upiPayeeName || DEFAULT_SITE_SETTINGS.upiPayeeName),
          defaultDepositPercent:
            typeof d.defaultDepositPercent === 'number'
              ? d.defaultDepositPercent
              : DEFAULT_SITE_SETTINGS.defaultDepositPercent,
          whatsappTemplateHi: String(d.whatsappTemplateHi || DEFAULT_SITE_SETTINGS.whatsappTemplateHi),
          whatsappTemplateEn: String(d.whatsappTemplateEn || DEFAULT_SITE_SETTINGS.whatsappTemplateEn),
          smsTemplateHi: String(d.smsTemplateHi || DEFAULT_SITE_SETTINGS.smsTemplateHi),
          smsTemplateEn: String(d.smsTemplateEn || DEFAULT_SITE_SETTINGS.smsTemplateEn),
        });
      }

      // 8. Slot locks
      const nextLocks: Record<string, number> = {};
      if (slotsSnap.status === 'fulfilled') {
        slotsSnap.value.forEach((docSnap) => {
          const d = docSnap.data();
          if (typeof d.bookedCount === 'number') {
            nextLocks[docSnap.id] = d.bookedCount;
          }
        });
      }
      setSlotLocks(nextLocks);
      setHasLiveData(overlaidAny);
    } catch {
      // Keep bundled defaults gracefully without blocking UI
    } finally {
      setLoadingLive(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const getSlotBookedCount = useCallback(
    (templeId: string, yatraDate: string, timeSlot: string) => {
      const key = buildSlotLockKey(templeId, yatraDate, timeSlot);
      return slotLocks[key] || 0;
    },
    [slotLocks]
  );

  const isDateBlackedOut = useCallback(
    (templeId: string, yatraDate: string) => {
      const overlay = templeOverlays[templeId];
      if (!overlay) return false;
      return overlay.blackoutDates.includes(yatraDate);
    },
    [templeOverlays]
  );

  return (
    <CatalogContext.Provider
      value={{
        temples,
        templeOverlays,
        serviceMeta,
        stays,
        cabs,
        packages,
        notices,
        siteSettings,
        slotLocks,
        loadingLive,
        hasLiveData,
        refreshCatalog,
        getSlotBookedCount,
        isDateBlackedOut,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider');
  return ctx;
}
