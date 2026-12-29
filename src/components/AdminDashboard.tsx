import React, { useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  BedDouble,
  CalendarClock,
  Check,
  Database,
  Download,
  LogOut,
  MessageCircle,
  Printer,
  Settings,
  Shield,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { buildSlotLockKey, useCatalog } from '../context/CatalogContext';
import {
  DEFAULT_CABS,
  DEFAULT_NOTICES,
  DEFAULT_PACKAGES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_STAYS,
  type BookingRecord,
  type BookingStatus,
  type NoticeItem,
  type PaymentStatus,
  type SiteSettingsConfig,
} from '../data/catalog';
import { buildAdminStatusWhatsApp } from '../utils/templates';

interface AdminDashboardProps {
  onClose: () => void;
  onPrintTicket: (booking: BookingRecord) => void;
}

type AdminTab = 'bookings' | 'catalog' | 'stays' | 'notices' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onClose,
  onPrintTicket,
}) => {
  const { user, authReady, isAdmin, checkingAdmin, signInWithGoogle, signOutUser, authError } = useAuth();
  const { isHindi, t } = useLanguage();
  const { temples, stays, cabs, packages, notices, siteSettings, templeOverlays, serviceMeta, refreshCatalog } = useCatalog();

  const [tab, setTab] = useState<AdminTab>('bookings');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [templeFilter, setTempleFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Booking editor local state
  const [editStatus, setEditStatus] = useState<BookingStatus>('pending');
  const [editPaymentStatus, setEditPaymentStatus] = useState<PaymentStatus>('pending');
  const [editPaymentRef, setEditPaymentRef] = useState('');
  const [editSevak, setEditSevak] = useState('');
  const [editSevakPhone, setEditSevakPhone] = useState('');
  const [editAdminNotes, setEditAdminNotes] = useState('');

  // Notice creator state
  const [newNoticeTitleHi, setNewNoticeTitleHi] = useState('');
  const [newNoticeTitleEn, setNewNoticeTitleEn] = useState('');
  const [newNoticeBodyHi, setNewNoticeBodyHi] = useState('');
  const [newNoticeBodyEn, setNewNoticeBodyEn] = useState('');
  const [newNoticeCat, setNewNoticeCat] = useState<NoticeItem['category']>('advisory');

  // Blackout date editor
  const [blackoutTempleId, setBlackoutTempleId] = useState<string>('mahakaleshwar');
  const [newBlackoutDate, setNewBlackoutDate] = useState('');
  const [seasonalNoteHi, setSeasonalNoteHi] = useState('');
  const [seasonalNoteEn, setSeasonalNoteEn] = useState('');

  // Site settings editor
  const [settingsForm, setSettingsForm] = useState<SiteSettingsConfig>(siteSettings);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    if (!selectedBooking) return;
    setEditStatus(selectedBooking.status);
    setEditPaymentStatus(selectedBooking.paymentStatus);
    setEditPaymentRef(selectedBooking.paymentReference || '');
    setEditSevak(selectedBooking.assignedSevak || '');
    setEditSevakPhone(selectedBooking.assignedSevakPhone || '');
    setEditAdminNotes(selectedBooking.adminNotes || '');
  }, [selectedBooking]);

  useEffect(() => {
    const overlay = templeOverlays[blackoutTempleId];
    setSeasonalNoteHi(overlay?.seasonalNote?.hi || '');
    setSeasonalNoteEn(overlay?.seasonalNote?.en || '');
  }, [blackoutTempleId, templeOverlays]);

  // Bounded live listener strictly for authenticated admins
  useEffect(() => {
    if (!isAdmin) {
      setBookings([]);
      return;
    }
    setBookingsLoading(true);
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'), limit(50));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: BookingRecord[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as BookingRecord);
        });
        setBookings(list);
        setBookingsLoading(false);
      },
      () => {
        setBookingsLoading(false);
      }
    );
    return () => unsub();
  }, [isAdmin]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (templeFilter !== 'all' && b.templeId !== templeFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const hay = `${b.bookingRef} ${b.devoteeName} ${b.devoteePhone} ${b.templeNameEn} ${b.paymentReference || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, statusFilter, templeFilter, searchTerm]);

  const metrics = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === 'pending').length;
    const verify = bookings.filter((b) => b.paymentStatus === 'awaiting_verification').length;
    const deposits = bookings
      .filter((b) => b.paymentStatus === 'deposit_paid')
      .reduce((acc, b) => acc + (b.depositAmount || 0), 0);
    return { total, pending, verify, deposits };
  }, [bookings]);

  const handleUpdateBooking = async () => {
    if (!selectedBooking) return;
    setBusy(true);
    try {
      const batch = writeBatch(db);
      const bRef = doc(db, 'bookings', selectedBooking.bookingRef);
      const lRef = doc(db, 'bookingLookups', selectedBooking.bookingRef);

      const bookingPatch: Record<string, unknown> = {
        status: editStatus,
        paymentStatus: editPaymentStatus,
        paymentReference: editPaymentRef.trim().slice(0, 120),
        assignedSevak: editSevak.trim().slice(0, 120),
        assignedSevakPhone: editSevakPhone.trim().slice(0, 20),
        adminNotes: editAdminNotes.trim().slice(0, 600),
        updatedAt: serverTimestamp(),
      };

      const lookupPatch: Record<string, unknown> = {
        status: editStatus,
        paymentStatus: editPaymentStatus,
        assignedSevak: editSevak.trim().slice(0, 120),
        assignedSevakPhone: editSevakPhone.trim().slice(0, 20),
        updatedAt: serverTimestamp(),
      };

      batch.update(bRef, bookingPatch);
      batch.update(lRef, lookupPatch);

      // Increment slot lock when transitioning into confirmed
      if (selectedBooking.status !== 'confirmed' && editStatus === 'confirmed') {
        const lockKey = buildSlotLockKey(
          selectedBooking.templeId,
          selectedBooking.yatraDate,
          selectedBooking.timeSlot
        );
        const lockRef = doc(db, 'slotLocks', lockKey);
        const lockSnap = await getDoc(lockRef);
        if (lockSnap.exists()) {
          const prevCount = Number(lockSnap.data().bookedCount || 0);
          batch.update(lockRef, {
            bookedCount: Math.min(5000, prevCount + selectedBooking.devoteesCount),
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(lockRef, {
            templeId: selectedBooking.templeId,
            yatraDate: selectedBooking.yatraDate,
            timeSlot: selectedBooking.timeSlot.slice(0, 60),
            bookedCount: Math.min(5000, selectedBooking.devoteesCount),
            updatedAt: serverTimestamp(),
          });
        }
      }

      await batch.commit();
      setSelectedBooking({
        ...selectedBooking,
        status: editStatus,
        paymentStatus: editPaymentStatus,
        paymentReference: editPaymentRef.trim(),
        assignedSevak: editSevak.trim(),
        assignedSevakPhone: editSevakPhone.trim(),
        adminNotes: editAdminNotes.trim(),
      });
      await refreshCatalog();
      showToast(t('admin.saved'));
    } catch {
      showToast(isHindi ? 'सहेजने में त्रुटि।' : 'Failed to update booking.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedCatalog = async () => {
    setBusy(true);
    try {
      const batch = writeBatch(db);
      temples.forEach((tpl) => {
        batch.set(doc(db, 'catalogTemples', tpl.id), {
          id: tpl.id,
          slug: tpl.slug,
          nameHi: tpl.name.hi,
          nameEn: tpl.name.en,
          shortNameHi: tpl.shortName.hi,
          shortNameEn: tpl.shortName.en,
          cityHi: tpl.city.hi,
          cityEn: tpl.city.en,
          aartiSchedule: tpl.aartiSchedule,
          blackoutDates: templeOverlays[tpl.id]?.blackoutDates || [],
          active: true,
          updatedAt: serverTimestamp(),
        });
        tpl.services.forEach((svc) => {
          batch.set(doc(db, 'services', svc.id), {
            id: svc.id,
            templeId: tpl.id,
            type: svc.type,
            nameHi: svc.name.hi,
            nameEn: svc.name.en,
            descriptionHi: svc.description.hi,
            descriptionEn: svc.description.en,
            serviceFee: svc.serviceFee,
            approxTempleOffering: svc.approxTempleOffering,
            depositPercent: siteSettings.defaultDepositPercent,
            dailyQuota: 40,
            active: true,
            updatedAt: serverTimestamp(),
          });
        });
      });

      DEFAULT_STAYS.forEach((s) => {
        batch.set(doc(db, 'stays', s.id), {
          id: s.id,
          templeId: s.templeId,
          tier: s.tier,
          nameHi: s.name.hi,
          nameEn: s.name.en,
          distanceTextHi: s.distanceText.hi,
          distanceTextEn: s.distanceText.en,
          pricePerNight: s.pricePerNight,
          satvikDining: s.satvikDining,
          active: s.active,
          updatedAt: serverTimestamp(),
        });
      });

      DEFAULT_CABS.forEach((c) => {
        batch.set(doc(db, 'cabs', c.id), {
          id: c.id,
          nameHi: c.name.hi,
          nameEn: c.name.en,
          vehicleType: c.vehicleType,
          maxPassengers: c.maxPassengers,
          flatRate: c.flatRate,
          active: c.active,
          updatedAt: serverTimestamp(),
        });
      });

      DEFAULT_PACKAGES.forEach((p) => {
        batch.set(doc(db, 'packages', p.id), {
          id: p.id,
          nameHi: p.name.hi,
          nameEn: p.name.en,
          summaryHi: p.summary.hi,
          summaryEn: p.summary.en,
          templeIds: p.templeIds,
          daysCount: p.daysCount,
          basePricePerPerson: p.basePricePerPerson,
          active: p.active,
          updatedAt: serverTimestamp(),
        });
      });

      DEFAULT_NOTICES.forEach((n) => {
        batch.set(doc(db, 'notices', n.id), {
          id: n.id,
          ...(n.templeId ? { templeId: n.templeId } : {}),
          category: n.category,
          titleHi: n.title.hi,
          titleEn: n.title.en,
          bodyHi: n.body.hi,
          bodyEn: n.body.en,
          dateLabel: n.dateLabel,
          active: n.active,
          createdAt: serverTimestamp(),
        });
      });

      batch.set(doc(db, 'siteSettings', 'global'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
      await refreshCatalog();
      showToast(isHindi ? 'डिफ़ॉल्ट कैटलॉग सहेजा गया।' : 'Default catalog seeded to Firestore.');
    } catch {
      showToast(isHindi ? 'सीडिंग में त्रुटि।' : 'Failed to seed catalog.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveServiceFee = async (
    templeId: string,
    svcId: string,
    type: string,
    nameHi: string,
    nameEn: string,
    serviceFee: number,
    approxTempleOffering: number,
    depositPercent: number,
    active: boolean
  ) => {
    setBusy(true);
    try {
      await setDoc(
        doc(db, 'services', svcId),
        {
          id: svcId,
          templeId,
          type,
          nameHi,
          nameEn,
          serviceFee: Math.max(0, serviceFee),
          approxTempleOffering: Math.max(0, approxTempleOffering),
          depositPercent: Math.max(0, Math.min(100, depositPercent)),
          active,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      await refreshCatalog();
      showToast(t('admin.saved'));
    } catch {
      showToast('Error saving service.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleStay = async (stayId: string, pricePerNight: number, active: boolean) => {
    const stay = stays.find((s) => s.id === stayId);
    if (!stay) return;
    setBusy(true);
    try {
      await setDoc(
        doc(db, 'stays', stay.id),
        {
          id: stay.id,
          templeId: stay.templeId,
          tier: stay.tier,
          nameHi: stay.name.hi,
          nameEn: stay.name.en,
          distanceTextHi: stay.distanceText.hi,
          distanceTextEn: stay.distanceText.en,
          pricePerNight,
          satvikDining: stay.satvikDining,
          active,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleToggleCab = async (cabId: string, flatRate: number, active: boolean) => {
    const cab = cabs.find((c) => c.id === cabId);
    if (!cab) return;
    setBusy(true);
    try {
      await setDoc(
        doc(db, 'cabs', cab.id),
        {
          id: cab.id,
          nameHi: cab.name.hi,
          nameEn: cab.name.en,
          vehicleType: cab.vehicleType,
          maxPassengers: cab.maxPassengers,
          flatRate,
          active,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePackage = async (pkgId: string, basePricePerPerson: number, active: boolean) => {
    const pkg = packages.find((p) => p.id === pkgId);
    if (!pkg) return;
    setBusy(true);
    try {
      await setDoc(
        doc(db, 'packages', pkg.id),
        {
          id: pkg.id,
          nameHi: pkg.name.hi,
          nameEn: pkg.name.en,
          summaryHi: pkg.summary.hi,
          summaryEn: pkg.summary.en,
          templeIds: pkg.templeIds,
          daysCount: pkg.daysCount,
          basePricePerPerson,
          active,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleAddBlackoutDate = async () => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(newBlackoutDate)) return;
    const tpl = temples.find((tItem) => tItem.id === blackoutTempleId);
    if (!tpl) return;
    const existingDates = templeOverlays[blackoutTempleId]?.blackoutDates || [];
    const nextDates = Array.from(new Set([...existingDates, newBlackoutDate])).slice(0, 30);
    setBusy(true);
    try {
      await setDoc(
        doc(db, 'catalogTemples', tpl.id),
        {
          id: tpl.id,
          nameHi: tpl.name.hi,
          nameEn: tpl.name.en,
          blackoutDates: nextDates,
          seasonalNoteHi: seasonalNoteHi.slice(0, 400),
          seasonalNoteEn: seasonalNoteEn.slice(0, 400),
          active: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setNewBlackoutDate('');
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveBlackoutDate = async (dateToRemove: string) => {
    const tpl = temples.find((tItem) => tItem.id === blackoutTempleId);
    if (!tpl) return;
    const existingDates = templeOverlays[blackoutTempleId]?.blackoutDates || [];
    const nextDates = existingDates.filter((d) => d !== dateToRemove);
    setBusy(true);
    try {
      await updateDoc(doc(db, 'catalogTemples', tpl.id), {
        blackoutDates: nextDates,
        seasonalNoteHi: seasonalNoteHi.slice(0, 400),
        seasonalNoteEn: seasonalNoteEn.slice(0, 400),
        updatedAt: serverTimestamp(),
      });
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleCreateNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitleHi.trim() || !newNoticeTitleEn.trim()) return;
    const id = `notice_${Date.now()}`;
    setBusy(true);
    try {
      await setDoc(doc(db, 'notices', id), {
        id,
        category: newNoticeCat,
        titleHi: newNoticeTitleHi.trim().slice(0, 180),
        titleEn: newNoticeTitleEn.trim().slice(0, 180),
        bodyHi: newNoticeBodyHi.trim().slice(0, 1500),
        bodyEn: newNoticeBodyEn.trim().slice(0, 1500),
        dateLabel: new Date().toISOString().slice(0, 7),
        active: true,
        createdAt: serverTimestamp(),
      });
      setNewNoticeTitleHi('');
      setNewNoticeTitleEn('');
      setNewNoticeBodyHi('');
      setNewNoticeBodyEn('');
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    setBusy(true);
    try {
      await deleteDoc(doc(db, 'notices', id));
      await refreshCatalog();
      showToast(isHindi ? 'सूचना हटाई गई।' : 'Notice deleted.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await setDoc(doc(db, 'siteSettings', 'global'), {
        helplineDisplay: settingsForm.helplineDisplay.trim(),
        helplineRaw: settingsForm.helplineRaw.replace(/\D/g, ''),
        upiId: settingsForm.upiId.trim(),
        upiPayeeName: settingsForm.upiPayeeName.trim(),
        defaultDepositPercent: Math.max(0, Math.min(100, Number(settingsForm.defaultDepositPercent) || 30)),
        whatsappTemplateHi: settingsForm.whatsappTemplateHi,
        whatsappTemplateEn: settingsForm.whatsappTemplateEn,
        smsTemplateHi: settingsForm.smsTemplateHi,
        smsTemplateEn: settingsForm.smsTemplateEn,
        updatedAt: serverTimestamp(),
      });
      await refreshCatalog();
      showToast(t('admin.saved'));
    } finally {
      setBusy(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(bookings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thebraj-bookings-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fmtInr = (amt: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF8F5] text-stone-900 dark:bg-[#120D10] dark:text-stone-100 no-print">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-amber-900/15 bg-white px-4 sm:px-6 dark:border-stone-800 dark:bg-stone-950">
        <div className="flex items-center gap-2.5">
          <Shield className="h-5 w-5 text-[#651C32] dark:text-amber-400" />
          <div>
            <h1 className="font-serif text-lg font-bold leading-none">{t('admin.title')}</h1>
            <p className="mt-0.5 hidden text-[11px] text-stone-500 sm:block">{t('admin.subtitle')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {user && (
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('admin.signOut')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Admin Console"
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-200 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Auth Gates */}
      {!authReady || checkingAdmin ? (
        <div className="flex min-h-[70vh] items-center justify-center p-6 text-sm text-stone-500">
          {isHindi ? 'प्रमाणीकरण जांचा जा रहा है...' : 'Checking authentication...'}
        </div>
      ) : !user ? (
        <div className="flex min-h-[70vh] items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl border border-amber-900/15 bg-white p-8 text-center shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <Shield className="mx-auto h-10 w-10 text-[#651C32] dark:text-amber-400" />
            <h2 className="mt-4 font-serif text-2xl font-bold">{t('admin.signInTitle')}</h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {t('admin.signInDesc')}
            </p>
            {authError && (
              <p className="mt-3 rounded-lg bg-red-50 p-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="mt-6 w-full rounded-lg bg-[#651C32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#521528]"
            >
              {t('admin.signInBtn')}
            </button>
          </div>
        </div>
      ) : !isAdmin ? (
        <div className="flex min-h-[70vh] items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900/40 dark:bg-stone-900">
            <h2 className="font-serif text-2xl font-bold text-red-800 dark:text-red-300">
              {t('admin.unauthorizedTitle')}
            </h2>
            <p className="mt-2 text-xs text-stone-600 dark:text-stone-400">
              {t('admin.unauthorizedDesc')} ({user.email})
            </p>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="mt-6 rounded-lg bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white dark:bg-stone-100 dark:text-stone-900"
            >
              {t('admin.signOut')}
            </button>
          </div>
        </div>
      ) : (
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-8">
          {/* Sidebar */}
          <nav className="flex shrink-0 flex-wrap gap-1 lg:w-56 lg:flex-col">
            {(
              [
                ['bookings', t('admin.tabBookings'), CalendarClock],
                ['catalog', t('admin.tabCatalog'), SlidersHorizontal],
                ['stays', t('admin.tabStays'), BedDouble],
                ['notices', t('admin.tabNotices'), Database],
                ['settings', t('admin.tabSettings'), Settings],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  tab === id
                    ? 'bg-[#651C32] text-white'
                    : 'text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Main Content */}
          <div className="min-w-0 flex-1 space-y-6">
            {toast && (
              <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white">
                <Check className="h-4 w-4" />
                <span>{toast}</span>
              </div>
            )}

            {/* TAB 1: BOOKINGS & PAYMENTS */}
            {tab === 'bookings' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
                    <p className="text-[11px] text-stone-500">{isHindi ? 'कुल बुकिंग' : 'Total Loaded'}</p>
                    <p className="mt-1 font-serif text-2xl font-bold tabular-nums">{metrics.total}</p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
                    <p className="text-[11px] text-stone-500">{isHindi ? 'प्रतीक्षारत' : 'Pending Review'}</p>
                    <p className="mt-1 font-serif text-2xl font-bold tabular-nums text-amber-700 dark:text-amber-400">
                      {metrics.pending}
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
                    <p className="text-[11px] text-stone-500">{isHindi ? 'सत्यापन लंबित' : 'Verify Payment'}</p>
                    <p className="mt-1 font-serif text-2xl font-bold tabular-nums text-[#651C32] dark:text-rose-400">
                      {metrics.verify}
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
                    <p className="text-[11px] text-stone-500">{isHindi ? 'पुष्ट अग्रिम' : 'Deposits Paid'}</p>
                    <p className="mt-1 font-serif text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                      {fmtInr(metrics.deposits)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search ref, name, phone, UTR..."
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-900"
                    />
                    <select
                      value={templeFilter}
                      onChange={(e) => setTempleFilter(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-900"
                    >
                      <option value="all">{t('services.allTemples')}</option>
                      {temples.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.shortName[isHindi ? 'hi' : 'en']}
                        </option>
                      ))}
                    </select>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-900"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t('admin.exportBtn')}</span>
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
                  <table className="w-full min-w-[720px] text-left text-xs">
                    <thead className="border-b border-stone-200 bg-[#FAF8F5] text-[11px] uppercase tracking-wider text-stone-500 dark:border-stone-800 dark:bg-stone-950">
                      <tr>
                        <th className="px-4 py-3">Ref</th>
                        <th className="px-4 py-3">Devotee</th>
                        <th className="px-4 py-3">Temple & Date</th>
                        <th className="px-4 py-3 text-right">Total / Deposit</th>
                        <th className="px-4 py-3">Payment</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                      {bookingsLoading ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-stone-500">
                            Loading live bookings...
                          </td>
                        </tr>
                      ) : filteredBookings.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-stone-500">
                            {t('admin.noBookings')}
                          </td>
                        </tr>
                      ) : (
                        filteredBookings.map((b) => (
                          <tr
                            key={b.bookingRef}
                            onClick={() => setSelectedBooking(b)}
                            className="cursor-pointer hover:bg-amber-50/60 dark:hover:bg-stone-800/60"
                          >
                            <td className="px-4 py-3 font-mono font-semibold text-[#651C32] tabular-nums dark:text-amber-400">
                              {b.bookingRef}
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-semibold">{b.devoteeName}</p>
                              <p className="text-[11px] tabular-nums text-stone-500">{b.devoteePhone}</p>
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-medium">{isHindi ? b.templeNameHi : b.templeNameEn}</p>
                              <p className="text-[11px] tabular-nums text-stone-500">
                                {b.yatraDate} · {b.timeSlot}
                              </p>
                            </td>
                            <td className="px-4 py-3 text-right tabular-nums">
                              <p className="font-semibold">{fmtInr(b.grandTotal)}</p>
                              <p className="text-[11px] text-stone-500">Dep: {fmtInr(b.depositAmount)}</p>
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-medium">{b.paymentStatus}</p>
                              <p className="text-[11px] font-mono text-stone-500">
                                {b.paymentMethod} {b.paymentReference ? `· ${b.paymentReference}` : ''}
                              </p>
                            </td>
                            <td className="px-4 py-3 font-semibold">{b.status}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Selected Booking Editor */}
                {selectedBooking && (
                  <div className="rounded-2xl border border-[#651C32]/30 bg-white p-6 dark:border-amber-500/30 dark:bg-stone-900">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 pb-4 dark:border-stone-800">
                      <div>
                        <p className="font-mono text-sm font-bold text-[#651C32] tabular-nums dark:text-amber-400">
                          {selectedBooking.bookingRef}
                        </p>
                        <h3 className="font-serif text-xl font-bold">
                          {selectedBooking.devoteeName} · {selectedBooking.devoteePhone}
                        </h3>
                        <p className="text-xs text-stone-500">
                          {isHindi ? selectedBooking.serviceNameHi : selectedBooking.serviceNameEn} ·{' '}
                          {selectedBooking.yatraDate} ({selectedBooking.timeSlot}) ·{' '}
                          {selectedBooking.devoteesCount} {isHindi ? 'भक्त' : 'devotees'}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onPrintTicket(selectedBooking)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold hover:bg-stone-100 dark:border-stone-700"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          <span>Print</span>
                        </button>
                        <a
                          href={buildAdminStatusWhatsApp(
                            siteSettings,
                            {
                              ...selectedBooking,
                              status: editStatus,
                              assignedSevak: editSevak,
                              assignedSevakPhone: editSevakPhone,
                            },
                            selectedBooking.language
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp Update</span>
                        </a>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-500">Status</label>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as BookingStatus)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-500">Payment Status</label>
                        <select
                          value={editPaymentStatus}
                          onChange={(e) => setEditPaymentStatus(e.target.value as PaymentStatus)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                        >
                          <option value="pending">Pending</option>
                          <option value="awaiting_verification">Awaiting Verification</option>
                          <option value="deposit_paid">Deposit Paid</option>
                          <option value="refunded">Refunded</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-500">UTR / Razorpay Ref</label>
                        <input
                          type="text"
                          value={editPaymentRef}
                          onChange={(e) => setEditPaymentRef(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-500">Assigned Sevak</label>
                        <input
                          type="text"
                          value={editSevak}
                          onChange={(e) => setEditSevak(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-500">Sevak Phone</label>
                        <input
                          type="text"
                          value={editSevakPhone}
                          onChange={(e) => setEditSevakPhone(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs tabular-nums dark:border-stone-700 dark:bg-stone-950"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-500">Internal Notes</label>
                        <input
                          type="text"
                          value={editAdminNotes}
                          onChange={(e) => setEditAdminNotes(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedBooking(null)}
                        className="rounded-lg border border-stone-300 px-4 py-2 text-xs font-semibold dark:border-stone-700"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleUpdateBooking()}
                        className="rounded-lg bg-[#651C32] px-5 py-2 text-xs font-semibold text-white hover:bg-[#521528] disabled:opacity-50"
                      >
                        {t('admin.saveChanges')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: CATALOG FEES */}
            {tab === 'catalog' && (
              <div className="space-y-6">
                {temples.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <h3 className="font-serif text-lg font-bold">{tpl.name[isHindi ? 'hi' : 'en']}</h3>
                    <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800">
                      {tpl.services.map((svc) => (
                        <ServiceFeeRow
                          key={svc.id}
                          templeId={tpl.id}
                          service={svc}
                          depositDefault={serviceMeta[svc.id]?.depositPercent ?? siteSettings.defaultDepositPercent}
                          activeDefault={serviceMeta[svc.id]?.active ?? true}
                          busy={busy}
                          onSave={handleSaveServiceFee}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: STAYS, CABS & PACKAGES */}
            {tab === 'stays' && (
              <div className="space-y-6">
                <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
                  <h3 className="font-serif text-lg font-bold">Stays</h3>
                  <div className="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                    {stays.map((s) => (
                      <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                        <div>
                          <p className="font-semibold">{s.name[isHindi ? 'hi' : 'en']}</p>
                          <p className="text-stone-500">
                            {s.tier} · ₹{s.pricePerNight}/night
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleToggleStay(s.id, s.pricePerNight, !s.active)}
                          className={`rounded-lg px-3 py-1.5 font-semibold ${
                            s.active ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                          }`}
                        >
                          {s.active ? 'Active' : 'Hidden'}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
                  <h3 className="font-serif text-lg font-bold">Cabs</h3>
                  <div className="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                    {cabs.map((c) => (
                      <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                        <div>
                          <p className="font-semibold">{c.name[isHindi ? 'hi' : 'en']}</p>
                          <p className="text-stone-500">
                            ₹{c.flatRate} · max {c.maxPassengers}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleToggleCab(c.id, c.flatRate, !c.active)}
                          className={`rounded-lg px-3 py-1.5 font-semibold ${
                            c.active ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                          }`}
                        >
                          {c.active ? 'Active' : 'Hidden'}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
                  <h3 className="font-serif text-lg font-bold">Packages</h3>
                  <div className="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                    {packages.map((p) => (
                      <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                        <div>
                          <p className="font-semibold">{p.name[isHindi ? 'hi' : 'en']}</p>
                          <p className="text-stone-500">
                            {p.daysCount}D · ₹{p.basePricePerPerson}/person
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleTogglePackage(p.id, p.basePricePerPerson, !p.active)}
                          className={`rounded-lg px-3 py-1.5 font-semibold ${
                            p.active ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                          }`}
                        >
                          {p.active ? 'Active' : 'Hidden'}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 4: BLACKOUTS & NOTICES */}
            {tab === 'notices' && (
              <div className="space-y-6">
                <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
                  <h3 className="font-serif text-lg font-bold">Blackout Dates & Seasonal Note</h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <select
                      value={blackoutTempleId}
                      onChange={(e) => setBlackoutTempleId(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    >
                      {temples.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.shortName[isHindi ? 'hi' : 'en']}
                        </option>
                      ))}
                    </select>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={newBlackoutDate}
                        onChange={(e) => setNewBlackoutDate(e.target.value)}
                        className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                      <button
                        type="button"
                        disabled={busy || !newBlackoutDate}
                        onClick={() => void handleAddBlackoutDate()}
                        className="rounded-lg bg-[#651C32] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                      >
                        Add
                      </button>
                    </div>
                    <input
                      type="text"
                      value={seasonalNoteHi}
                      onChange={(e) => setSeasonalNoteHi(e.target.value)}
                      placeholder="Seasonal note (Hindi)"
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                    <input
                      type="text"
                      value={seasonalNoteEn}
                      onChange={(e) => setSeasonalNoteEn(e.target.value)}
                      placeholder="Seasonal note (English)"
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(templeOverlays[blackoutTempleId]?.blackoutDates || []).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => void handleRemoveBlackoutDate(d)}
                        className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-[#FAF8F5] px-2.5 py-1 font-mono text-xs hover:bg-red-50 dark:border-stone-700 dark:bg-stone-950"
                      >
                        <span>{d}</span>
                        <X className="h-3 w-3 text-red-600" />
                      </button>
                    ))}
                  </div>
                </section>

                <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
                  <h3 className="font-serif text-lg font-bold">Publish Bilingual Notice</h3>
                  <form onSubmit={(e) => void handleCreateNotice(e)} className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Title (Hindi)"
                      value={newNoticeTitleHi}
                      onChange={(e) => setNewNoticeTitleHi(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Title (English)"
                      value={newNoticeTitleEn}
                      onChange={(e) => setNewNoticeTitleEn(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                    <textarea
                      rows={2}
                      placeholder="Body (Hindi)"
                      value={newNoticeBodyHi}
                      onChange={(e) => setNewNoticeBodyHi(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                    <textarea
                      rows={2}
                      placeholder="Body (English)"
                      value={newNoticeBodyEn}
                      onChange={(e) => setNewNoticeBodyEn(e.target.value)}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                    <select
                      value={newNoticeCat}
                      onChange={(e) => setNewNoticeCat(e.target.value as NoticeItem['category'])}
                      className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    >
                      <option value="advisory">Advisory</option>
                      <option value="festival">Festival</option>
                      <option value="slot">Slot</option>
                      <option value="heritage">Heritage</option>
                    </select>
                    <button
                      type="submit"
                      disabled={busy}
                      className="rounded-lg bg-[#651C32] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Publish Notice
                    </button>
                  </form>

                  <div className="mt-5 divide-y divide-stone-200 dark:divide-stone-800">
                    {notices.map((n) => (
                      <div key={n.id} className="flex items-start justify-between gap-3 py-3 text-xs">
                        <div>
                          <p className="font-semibold">{n.title[isHindi ? 'hi' : 'en']}</p>
                          <p className="text-stone-500">
                            {n.category} · {n.dateLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteNotice(n.id)}
                          className="rounded p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 5: SETTINGS & TEMPLATES */}
            {tab === 'settings' && (
              <div className="space-y-6">
                <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg font-bold">Bootstrap Catalog Data</h3>
                      <p className="text-xs text-stone-500">
                        Write default temples, services, stays, cabs, packages, notices, and settings to Firestore.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleSeedCatalog()}
                      className="rounded-lg border border-[#651C32] px-4 py-2 text-xs font-semibold text-[#651C32] hover:bg-[#651C32] hover:text-white dark:border-amber-400 dark:text-amber-300"
                    >
                      {t('admin.seedBtn')}
                    </button>
                  </div>
                </section>

                <form
                  onSubmit={(e) => void handleSaveSettings(e)}
                  className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                >
                  <h3 className="font-serif text-lg font-bold">Helpline, UPI & Message Templates</h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-500">Helpline Display</label>
                      <input
                        type="text"
                        value={settingsForm.helplineDisplay}
                        onChange={(e) => setSettingsForm({ ...settingsForm, helplineDisplay: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-500">Helpline Raw Digits</label>
                      <input
                        type="text"
                        value={settingsForm.helplineRaw}
                        onChange={(e) => setSettingsForm({ ...settingsForm, helplineRaw: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-500">UPI ID</label>
                      <input
                        type="text"
                        value={settingsForm.upiId}
                        onChange={(e) => setSettingsForm({ ...settingsForm, upiId: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-500">Default Deposit %</label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={settingsForm.defaultDepositPercent}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            defaultDepositPercent: Number(e.target.value) || 0,
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs tabular-nums dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-stone-500">UPI Payee Name</label>
                      <input
                        type="text"
                        value={settingsForm.upiPayeeName}
                        onChange={(e) => setSettingsForm({ ...settingsForm, upiPayeeName: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-stone-500">WhatsApp Template (Hindi)</label>
                      <textarea
                        rows={4}
                        value={settingsForm.whatsappTemplateHi}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsappTemplateHi: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-stone-500">WhatsApp Template (English)</label>
                      <textarea
                        rows={4}
                        value={settingsForm.whatsappTemplateEn}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsappTemplateEn: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-lg bg-[#651C32] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#521528] disabled:opacity-50"
                  >
                    {t('admin.saveChanges')}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

interface ServiceFeeRowProps {
  templeId: string;
  service: {
    id: string;
    type: string;
    name: { hi: string; en: string };
    serviceFee: number;
    approxTempleOffering: number;
  };
  depositDefault: number;
  activeDefault: boolean;
  busy: boolean;
  onSave: (
    templeId: string,
    svcId: string,
    type: string,
    nameHi: string,
    nameEn: string,
    serviceFee: number,
    approxTempleOffering: number,
    depositPercent: number,
    active: boolean
  ) => Promise<void>;
}

const ServiceFeeRow: React.FC<ServiceFeeRowProps> = ({
  templeId,
  service,
  depositDefault,
  activeDefault,
  busy,
  onSave,
}) => {
  const [fee, setFee] = useState(service.serviceFee);
  const [offering, setOffering] = useState(service.approxTempleOffering);
  const [deposit, setDeposit] = useState(depositDefault);
  const [active, setActive] = useState(activeDefault);

  useEffect(() => {
    setFee(service.serviceFee);
    setOffering(service.approxTempleOffering);
    setDeposit(depositDefault);
    setActive(activeDefault);
  }, [service.serviceFee, service.approxTempleOffering, depositDefault, activeDefault]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
      <div className="min-w-[200px] flex-1">
        <p className="font-semibold">{service.name.en}</p>
        <p className="text-[11px] text-stone-500">{service.name.hi}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-1">
          <span className="text-[10px] text-stone-500">Fee ₹</span>
          <input
            type="number"
            value={fee}
            onChange={(e) => setFee(Number(e.target.value) || 0)}
            className="w-20 rounded border border-stone-300 px-2 py-1 tabular-nums dark:border-stone-700 dark:bg-stone-950"
          />
        </label>
        <label className="flex items-center gap-1">
          <span className="text-[10px] text-stone-500">Trust ₹</span>
          <input
            type="number"
            value={offering}
            onChange={(e) => setOffering(Number(e.target.value) || 0)}
            className="w-20 rounded border border-stone-300 px-2 py-1 tabular-nums dark:border-stone-700 dark:bg-stone-950"
          />
        </label>
        <label className="flex items-center gap-1">
          <span className="text-[10px] text-stone-500">Dep%</span>
          <input
            type="number"
            value={deposit}
            onChange={(e) => setDeposit(Number(e.target.value) || 0)}
            className="w-14 rounded border border-stone-300 px-2 py-1 tabular-nums dark:border-stone-700 dark:bg-stone-950"
          />
        </label>
        <button
          type="button"
          onClick={() => setActive(!active)}
          className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
            active ? 'bg-emerald-700 text-white' : 'bg-stone-300 text-stone-800 dark:bg-stone-700 dark:text-stone-200'
          }`}
        >
          {active ? 'On' : 'Off'}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            void onSave(
              templeId,
              service.id,
              service.type,
              service.name.hi,
              service.name.en,
              fee,
              offering,
              deposit,
              active
            )
          }
          className="rounded bg-[#651C32] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#521528] disabled:opacity-50"
        >
          Save
        </button>
      </div>
    </div>
  );
};
