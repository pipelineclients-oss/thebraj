import React from 'react';
import type { BookingLookupRecord, BookingRecord } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';

export type TicketData = BookingRecord | BookingLookupRecord;

interface PrintableTicketProps {
  booking: TicketData;
  helplineDisplay?: string;
}

function isFullBooking(b: TicketData): b is BookingRecord {
  return 'devoteeName' in b;
}

export const TicketDocumentSheet: React.FC<PrintableTicketProps> = ({
  booking,
  helplineDisplay = '+91 9792906832',
}) => {
  const { isHindi, t } = useLanguage();
  const full = isFullBooking(booking);

  const statusLabels: Record<string, { hi: string; en: string }> = {
    pending: { hi: 'प्रतीक्षारत (Pending)', en: 'Pending Review' },
    confirmed: { hi: 'पुष्ट (Confirmed)', en: 'Confirmed' },
    in_progress: { hi: 'प्रगति पर', en: 'In Progress' },
    completed: { hi: 'संपन्न', en: 'Completed' },
    cancelled: { hi: 'निरस्त', en: 'Cancelled' },
  };

  const paymentStatusLabels: Record<string, { hi: string; en: string }> = {
    pending: { hi: 'भुगतान लंबित', en: 'Payment Pending' },
    awaiting_verification: { hi: 'सत्यापन प्रतीक्षारत', en: 'Awaiting Verification' },
    deposit_paid: { hi: 'अग्रिम प्राप्त', en: 'Deposit Paid' },
    refunded: { hi: 'वापस किया गया', en: 'Refunded' },
  };

  const fmtInr = (amt: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt);

  return (
    <div className="mx-auto w-full max-w-2xl rounded-xl border border-amber-900/25 bg-white p-6 text-stone-900 sm:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[#651C32] pb-5 sm:flex-row sm:items-start">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#651C32]">
            {t('ticket.subheading')}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-stone-900">
            {t('ticket.heading')}
          </h2>
          <p className="mt-1 text-xs text-stone-600">
            {isHindi ? booking.templeNameHi : booking.templeNameEn}
          </p>
        </div>

        <div className="shrink-0 text-left sm:text-right">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">
            {t('ticket.issuedFor')}
          </p>
          <p className="mt-0.5 font-mono text-lg font-bold tracking-wider text-[#651C32] tabular-nums">
            {booking.bookingRef}
          </p>
          <p className="mt-1 text-[11px] text-stone-600">
            {t('ticket.statusLabel')}:{' '}
            <strong className="text-stone-900">
              {statusLabels[booking.status]?.[isHindi ? 'hi' : 'en'] || booking.status}
            </strong>
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[1fr_auto]">
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            {t('ticket.devoteeDetails')}
          </h3>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
            <div>
              <dt className="text-stone-500">{isHindi ? 'सेवा / पैकेज' : 'Service / Package'}</dt>
              <dd className="mt-0.5 font-semibold text-stone-900">
                {isHindi ? booking.serviceNameHi : booking.serviceNameEn}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">{isHindi ? 'यात्रा तिथि' : 'Yatra Date'}</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-stone-900">{booking.yatraDate}</dd>
            </div>
            <div>
              <dt className="text-stone-500">{isHindi ? 'समय स्लॉट' : 'Time Slot'}</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-stone-900">{booking.timeSlot}</dd>
            </div>
            <div>
              <dt className="text-stone-500">{isHindi ? 'श्रद्धालु संख्या' : 'Devotees'}</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-stone-900">{booking.devoteesCount}</dd>
            </div>
            {full ? (
              <>
                <div>
                  <dt className="text-stone-500">{isHindi ? 'यजमान नाम' : 'Primary Devotee'}</dt>
                  <dd className="mt-0.5 font-semibold text-stone-900">{booking.devoteeName}</dd>
                </div>
                <div>
                  <dt className="text-stone-500">{isHindi ? 'मोबाइल नंबर' : 'Phone'}</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-stone-900">{booking.devoteePhone}</dd>
                </div>
              </>
            ) : (
              <div>
                <dt className="text-stone-500">{isHindi ? 'पंजीकृत नंबर' : 'Registered Phone'}</dt>
                <dd className="mt-0.5 font-semibold tabular-nums text-stone-900">{booking.maskedPhone}</dd>
              </div>
            )}
            {(booking.stayName || booking.cabName) && (
              <div className="col-span-2">
                <dt className="text-stone-500">{isHindi ? 'ठहराव व वाहन' : 'Stay & Cab'}</dt>
                <dd className="mt-0.5 font-semibold text-stone-900">
                  {[booking.stayName, booking.cabName].filter(Boolean).join(' · ')}
                </dd>
              </div>
            )}
            {booking.addonsSummary && (
              <div className="col-span-2">
                <dt className="text-stone-500">{isHindi ? 'अतिरिक्त सुविधाएं' : 'Add-ons'}</dt>
                <dd className="mt-0.5 text-stone-800">{booking.addonsSummary}</dd>
              </div>
            )}
            {booking.assignedSevak && (
              <div className="col-span-2">
                <dt className="text-stone-500">{isHindi ? 'नियुक्त सेवक' : 'Assigned Sevak'}</dt>
                <dd className="mt-0.5 font-semibold text-[#651C32]">
                  {booking.assignedSevak}
                  {booking.assignedSevakPhone ? ` (${booking.assignedSevakPhone})` : ''}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Branded Reference Mark */}
        <div className="flex flex-col items-center justify-center rounded-lg border border-stone-200 bg-[#FAF8F5] p-3 text-center">
          <svg
            viewBox="0 0 64 64"
            className="h-16 w-16 text-[#651C32]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <rect x="6" y="6" width="16" height="16" />
            <rect x="10" y="10" width="8" height="8" fill="currentColor" stroke="none" />
            <rect x="42" y="6" width="16" height="16" />
            <rect x="46" y="10" width="8" height="8" fill="currentColor" stroke="none" />
            <rect x="6" y="42" width="16" height="16" />
            <rect x="10" y="46" width="8" height="8" fill="currentColor" stroke="none" />
            <rect x="28" y="28" width="8" height="8" fill="#B4832E" stroke="none" />
            <path d="M28 10h8M28 18h8M10 28h12M42 28h12M28 42h8M42 42h8M42 54h12M54 42v8M28 54h10" />
          </svg>
          <span className="mt-1.5 font-mono text-[10px] font-semibold tracking-wider text-stone-600 tabular-nums">
            {booking.bookingRef}
          </span>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="mt-6 rounded-lg border border-stone-200 bg-[#FAF8F5] p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {t('ticket.feeBreakdown')}
        </h3>
        <div className="mt-3 space-y-1.5 text-xs">
          {full && (
            <>
              <div className="flex justify-between">
                <span className="text-stone-600">{isHindi ? 'सुविधा सेवा शुल्क' : 'Facilitation Fee'}</span>
                <span className="font-semibold tabular-nums">{fmtInr(booking.serviceFeeTotal)}</span>
              </div>
              {booking.stayTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-stone-600">{isHindi ? 'ठहराव अनुमान' : 'Stay Estimate'}</span>
                  <span className="font-semibold tabular-nums">{fmtInr(booking.stayTotal)}</span>
                </div>
              )}
              {booking.cabTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-stone-600">{isHindi ? 'वाहन व्यवस्था' : 'Cab Transfer'}</span>
                  <span className="font-semibold tabular-nums">{fmtInr(booking.cabTotal)}</span>
                </div>
              )}
              {booking.addonsTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-stone-600">{isHindi ? 'अतिरिक्त सुविधाएं' : 'Add-ons'}</span>
                  <span className="font-semibold tabular-nums">{fmtInr(booking.addonsTotal)}</span>
                </div>
              )}
              {booking.templeOfferingEst > 0 && (
                <div className="flex justify-between text-amber-800">
                  <span>{isHindi ? 'अनुमानित ट्रस्ट भेंट (मंदिर में सीधे देय)' : 'Est. Trust Offering (direct at temple)'}</span>
                  <span className="font-semibold tabular-nums">{fmtInr(booking.templeOfferingEst)}</span>
                </div>
              )}
            </>
          )}
          <div className="flex justify-between border-t border-stone-300 pt-2 text-sm font-bold text-stone-900">
            <span>{isHindi ? 'कुल अनुमानित राशि' : 'Estimated Total'}</span>
            <span className="tabular-nums">{fmtInr(booking.grandTotal)}</span>
          </div>
          <div className="flex justify-between text-xs text-stone-700">
            <span>{isHindi ? 'अग्रिम जमा राशि' : 'Advance Deposit'}</span>
            <span className="font-semibold tabular-nums">{fmtInr(booking.depositAmount)}</span>
          </div>
          <div className="flex justify-between text-xs font-semibold text-[#651C32]">
            <span>{isHindi ? 'पुष्टि पर शेष' : 'Balance Due'}</span>
            <span className="tabular-nums">{fmtInr(booking.balanceDue)}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-stone-200 pt-2 text-[11px] text-stone-600">
            <span>
              {t('ticket.paymentLabel')}:{' '}
              <strong className="text-stone-900">
                {paymentStatusLabels[booking.paymentStatus]?.[isHindi ? 'hi' : 'en'] || booking.paymentStatus}
              </strong>
            </span>
            {full && booking.paymentReference && (
              <span className="font-mono tabular-nums">Ref: {booking.paymentReference}</span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Notice */}
      <p className="mt-5 border-t border-stone-200 pt-4 text-[10px] leading-relaxed text-stone-600">
        {t('ticket.footerNote').replace('+91 9792906832', helplineDisplay)}
      </p>
    </div>
  );
};
