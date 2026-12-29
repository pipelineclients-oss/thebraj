import React, { useEffect, useState } from 'react';
import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import {
  CheckCircle2,
  Copy,
  CreditCard,
  MessageCircle,
  Printer,
  Smartphone,
  X,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useCatalog } from '../context/CatalogContext';
import type { BookingRecord, PaymentMethod, PaymentStatus } from '../data/catalog';
import {
  buildLookupPayloadFromBooking,
  buildSafeSmsUrl,
  buildSafeWhatsAppUrl,
  formatWhatsAppOrSmsTemplate,
} from '../utils/templates';
import { TicketDocumentSheet } from './PrintableTicket';

interface CheckoutPanelProps {
  isOpen: boolean;
  draftBooking: Omit<BookingRecord, 'paymentMethod' | 'paymentStatus' | 'paymentReference' | 'status'>;
  onClose: () => void;
  onBooked: (record: BookingRecord) => void;
  onPrintTicket: (record: BookingRecord) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const CheckoutPanel: React.FC<CheckoutPanelProps> = ({
  isOpen,
  draftBooking,
  onClose,
  onBooked,
  onPrintTicket,
}) => {
  const { isHindi, t } = useLanguage();
  const { user } = useAuth();
  const { siteSettings } = useCatalog();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi_utr');
  const [razorpayEnabled, setRazorpayEnabled] = useState(false);
  const [razorpayKeyId, setRazorpayKeyId] = useState<string | null>(null);
  const [utrRef, setUtrRef] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmedBooking(null);
    setErrorMsg(null);
    setUtrRef('');
    let active = true;
    fetch('/api/payments/config')
      .then((res) => res.json())
      .then((data: { enabled?: boolean; keyId?: string | null }) => {
        if (!active) return;
        setRazorpayEnabled(Boolean(data?.enabled && data?.keyId));
        setRazorpayKeyId(data?.keyId || null);
        if (data?.enabled && data?.keyId) {
          setPaymentMethod('razorpay');
        }
      })
      .catch(() => {
        if (!active) return;
        setRazorpayEnabled(false);
        setRazorpayKeyId(null);
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const fmtInr = (amt: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt);

  const persistBookingAtomically = async (
    method: PaymentMethod,
    paymentStatus: PaymentStatus,
    paymentReference?: string
  ) => {
    const cleanRef = paymentReference?.trim().slice(0, 120);
    const bookingRecord: BookingRecord = {
      ...draftBooking,
      ...(user ? { ownerUid: user.uid } : {}),
      paymentMethod: method,
      paymentStatus,
      ...(cleanRef ? { paymentReference: cleanRef } : {}),
      status: 'pending',
    };

    const lookupPayload = buildLookupPayloadFromBooking(bookingRecord);

    const batch = writeBatch(db);
    const bookingDocRef = doc(db, 'bookings', bookingRecord.bookingRef);
    const lookupDocRef = doc(db, 'bookingLookups', bookingRecord.bookingRef);

    // Strip undefined values cleanly for strict Firestore rules
    const cleanBookingPayload: Record<string, unknown> = {};
    Object.entries(bookingRecord).forEach(([k, v]) => {
      if (v !== undefined && v !== '') {
        cleanBookingPayload[k] = v;
      }
    });
    cleanBookingPayload.createdAt = serverTimestamp();
    cleanBookingPayload.updatedAt = serverTimestamp();

    const cleanLookupPayload: Record<string, unknown> = {};
    Object.entries(lookupPayload).forEach(([k, v]) => {
      if (v !== undefined && v !== '') {
        cleanLookupPayload[k] = v;
      }
    });
    cleanLookupPayload.createdAt = serverTimestamp();
    cleanLookupPayload.updatedAt = serverTimestamp();

    batch.set(bookingDocRef, cleanBookingPayload);
    batch.set(lookupDocRef, cleanLookupPayload);

    try {
      await batch.commit();
      setConfirmedBooking(bookingRecord);
      onBooked(bookingRecord);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `bookings/${bookingRecord.bookingRef}`);
    }
  };

  const handleConfirm = async () => {
    setErrorMsg(null);
    if (paymentMethod === 'upi_utr') {
      const cleaned = utrRef.trim();
      if (cleaned.length < 8 || cleaned.length > 22) {
        setErrorMsg(t('checkout.utrErr'));
        return;
      }
      setSaving(true);
      try {
        await persistBookingAtomically('upi_utr', 'awaiting_verification', cleaned);
      } catch {
        setErrorMsg(
          isHindi
            ? 'बुकिंग सहेजने में समस्या आई। कृपया पुनः प्रयास करें या +91 9792906832 पर संपर्क करें।'
            : 'Unable to save reservation right now. Please try again or reach +91 9792906832.'
        );
      } finally {
        setSaving(false);
      }
      return;
    }

    if (paymentMethod === 'pay_later') {
      setSaving(true);
      try {
        await persistBookingAtomically('pay_later', 'pending');
      } catch {
        setErrorMsg(
          isHindi
            ? 'बुकिंग सहेजने में समस्या आई। कृपया पुनः प्रयास करें।'
            : 'Unable to save reservation right now. Please try again.'
        );
      } finally {
        setSaving(false);
      }
      return;
    }

    // Razorpay flow
    if (!razorpayEnabled || !razorpayKeyId) {
      setErrorMsg(t('checkout.methodRazorpayUnavailable'));
      return;
    }
    setSaving(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setErrorMsg(isHindi ? 'Razorpay लोड नहीं हो सका।' : 'Unable to load Razorpay checkout.');
        setSaving(false);
        return;
      }
      const orderResp = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountInr: draftBooking.depositAmount,
          bookingRef: draftBooking.bookingRef,
        }),
      });
      if (!orderResp.ok) {
        throw new Error('Order creation failed');
      }
      const orderData = (await orderResp.json()) as {
        orderId: string;
        amount: number;
        currency: string;
        keyId: string;
      };

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'The Braj',
        description: `Advance Deposit · ${draftBooking.bookingRef}`,
        order_id: orderData.orderId,
        prefill: {
          name: draftBooking.devoteeName,
          contact: draftBooking.devoteePhone,
          ...(draftBooking.devoteeEmail ? { email: draftBooking.devoteeEmail } : {}),
        },
        theme: { color: '#651C32' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyResp = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            });
            const verifyData = (await verifyResp.json()) as { verified?: boolean; paymentId?: string };
            if (!verifyData.verified) {
              setErrorMsg(
                isHindi
                  ? 'भुगतान हस्ताक्षर सत्यापन असफल रहा। कृपया सहायता डेस्क से संपर्क करें।'
                  : 'Payment signature verification failed. Please contact our desk.'
              );
              setSaving(false);
              return;
            }
            await persistBookingAtomically('razorpay', 'awaiting_verification', response.razorpay_payment_id);
          } catch {
            setErrorMsg(
              isHindi
                ? 'भुगतान सत्यापन के बाद बुकिंग सहेजने में त्रुटि।'
                : 'Error saving reservation after payment verification.'
            );
          } finally {
            setSaving(false);
          }
        },
        modal: {
          ondismiss: () => setSaving(false),
        },
      });
      rzp.open();
    } catch {
      setErrorMsg(t('checkout.methodRazorpayUnavailable'));
      setSaving(false);
    }
  };

  const handleCopyUpi = () => {
    void navigator.clipboard?.writeText(siteSettings.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  const handleCopyRef = (ref: string) => {
    void navigator.clipboard?.writeText(ref);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 1800);
  };

  const waUrl = confirmedBooking
    ? buildSafeWhatsAppUrl(
        siteSettings.helplineRaw,
        formatWhatsAppOrSmsTemplate(
          isHindi ? siteSettings.whatsappTemplateHi : siteSettings.whatsappTemplateEn,
          confirmedBooking,
          isHindi ? 'hi' : 'en'
        )
      )
    : '#';

  const smsUrl = confirmedBooking
    ? buildSafeSmsUrl(
        siteSettings.helplineRaw,
        formatWhatsAppOrSmsTemplate(
          isHindi ? siteSettings.smsTemplateHi : siteSettings.smsTemplateEn,
          confirmedBooking,
          isHindi ? 'hi' : 'en'
        )
      )
    : '#';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs no-print">
      <div
        role="dialog"
        aria-modal="true"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-900/20 bg-[#FAF8F5] p-5 shadow-2xl dark:border-stone-800 dark:bg-stone-950 sm:p-7"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-lg p-2 text-stone-500 hover:bg-stone-200 dark:text-stone-400 dark:hover:bg-stone-800"
        >
          <X className="h-5 w-5" />
        </button>

        {!confirmedBooking ? (
          <div>
            <h2 className="pr-8 font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              {t('checkout.title')}
            </h2>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              {t('checkout.subtitle')}
            </p>

            {/* Summary Strip */}
            <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-stone-200 bg-white p-4 text-center dark:border-stone-800 dark:bg-stone-900">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">
                  {t('booking.grandTotal')}
                </p>
                <p className="mt-0.5 text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {fmtInr(draftBooking.grandTotal)}
                </p>
              </div>
              <div className="border-x border-stone-200 dark:border-stone-800">
                <p className="text-[10px] uppercase tracking-wider text-[#651C32] dark:text-amber-400">
                  {t('booking.depositNow')}
                </p>
                <p className="mt-0.5 text-base font-bold tabular-nums text-[#651C32] dark:text-amber-400">
                  {fmtInr(draftBooking.depositAmount)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">
                  {t('booking.balanceDue')}
                </p>
                <p className="mt-0.5 text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {fmtInr(draftBooking.balanceDue)}
                </p>
              </div>
            </div>

            {/* Method Selector */}
            <div className="mt-5 space-y-3">
              {/* Razorpay */}
              <button
                type="button"
                onClick={() => setPaymentMethod('razorpay')}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  paymentMethod === 'razorpay'
                    ? 'border-[#651C32] bg-white dark:border-amber-500 dark:bg-stone-900'
                    : 'border-stone-200 bg-white/60 dark:border-stone-800 dark:bg-stone-900/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <CreditCard className="mt-0.5 h-4 w-4 text-[#651C32] dark:text-amber-400" />
                    <div>
                      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {t('checkout.methodRazorpay')}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {razorpayEnabled
                          ? t('checkout.methodRazorpayDesc')
                          : t('checkout.methodRazorpayUnavailable')}
                      </p>
                    </div>
                  </div>
                </div>
              </button>

              {/* UPI / UTR */}
              <div
                onClick={() => setPaymentMethod('upi_utr')}
                className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                  paymentMethod === 'upi_utr'
                    ? 'border-[#651C32] bg-white dark:border-amber-500 dark:bg-stone-900'
                    : 'border-stone-200 bg-white/60 dark:border-stone-800 dark:bg-stone-900/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Smartphone className="mt-0.5 h-4 w-4 text-[#651C32] dark:text-amber-400" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {t('checkout.methodUpi')}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                      {t('checkout.methodUpiDesc')}
                    </p>
                    {paymentMethod === 'upi_utr' && (
                      <div className="mt-3 space-y-3 border-t border-stone-200 pt-3 dark:border-stone-800">
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#FAF8F5] px-3 py-2 text-xs dark:bg-stone-950">
                          <div>
                            <span className="text-stone-500">{t('checkout.upiIdLabel')}: </span>
                            <strong className="font-mono text-stone-900 dark:text-stone-100">
                              {siteSettings.upiId}
                            </strong>
                            <span className="ml-2 text-[11px] text-stone-500">
                              ({siteSettings.upiPayeeName})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyUpi();
                            }}
                            className="inline-flex items-center gap-1 rounded border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                          >
                            <Copy className="h-3 w-3" />
                            {copiedUpi ? t('checkout.copied') : t('checkout.copy')}
                          </button>
                        </div>
                        <div onClick={(e) => e.stopPropagation()}>
                          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                            {t('checkout.utrLabel')}
                          </label>
                          <input
                            type="text"
                            value={utrRef}
                            onChange={(e) => setUtrRef(e.target.value)}
                            placeholder="e.g. 432198765432"
                            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 focus:border-[#651C32] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Pay Later */}
              <button
                type="button"
                onClick={() => setPaymentMethod('pay_later')}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  paymentMethod === 'pay_later'
                    ? 'border-[#651C32] bg-white dark:border-amber-500 dark:bg-stone-900'
                    : 'border-stone-200 bg-white/60 dark:border-stone-800 dark:bg-stone-900/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-[#651C32] dark:text-amber-400" />
                  <div>
                    <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {t('checkout.methodLater')}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                      {t('checkout.methodLaterDesc')}
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {errorMsg && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
              >
                {isHindi ? 'वापस जाएं' : 'Cancel'}
              </button>
              <button
                type="button"
                disabled={saving || (paymentMethod === 'razorpay' && !razorpayEnabled)}
                onClick={handleConfirm}
                className="rounded-lg bg-[#651C32] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#521528] disabled:opacity-50"
              >
                {saving
                  ? t('checkout.saving')
                  : paymentMethod === 'razorpay'
                  ? t('checkout.payRazorpayBtn')
                  : t('checkout.confirmBtn')}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700 dark:text-emerald-400" />
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                  {t('checkout.successTitle')}
                </h2>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  {t('checkout.successSub')}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-900/20 bg-white px-4 py-3 dark:border-stone-800 dark:bg-stone-900">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                  {t('checkout.refLabel')}
                </p>
                <p className="font-mono text-xl font-bold tracking-wider text-[#651C32] tabular-nums dark:text-amber-400">
                  {confirmedBooking.bookingRef}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyRef(confirmedBooking.bookingRef)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                <Copy className="h-3.5 w-3.5" />
                {copiedRef ? t('checkout.copied') : t('checkout.copy')}
              </button>
            </div>

            <div className="mt-5">
              <TicketDocumentSheet
                booking={confirmedBooking}
                helplineDisplay={siteSettings.helplineDisplay}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => onPrintTicket(confirmedBooking)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              >
                <Printer className="h-3.5 w-3.5" />
                {t('checkout.printTicket')}
              </button>
              <a
                href={smsUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              >
                <Smartphone className="h-3.5 w-3.5" />
                {t('checkout.sendSms')}
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t('checkout.sendWhatsApp')}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#651C32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#521528]"
              >
                {t('checkout.newBooking')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
