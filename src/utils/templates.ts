import type { BookingRecord, BookingLookupRecord, SiteSettingsConfig } from '../data/catalog';

export function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const randomValues = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randomValues);
    for (let i = 0; i < 6; i++) {
      suffix += chars[randomValues[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 6; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return `TB-${year}-${suffix}`;
}

export function maskPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length <= 4) return '••••';
  return `••••••${digits.slice(-4)}`;
}

export function formatWhatsAppOrSmsTemplate(
  template: string,
  booking: Pick<
    BookingRecord,
    | 'bookingRef'
    | 'templeNameHi'
    | 'templeNameEn'
    | 'serviceNameHi'
    | 'serviceNameEn'
    | 'yatraDate'
    | 'timeSlot'
    | 'devoteesCount'
    | 'stayName'
    | 'cabName'
    | 'devoteeName'
    | 'devoteePhone'
    | 'grandTotal'
    | 'depositAmount'
    | 'balanceDue'
    | 'paymentMethod'
    | 'paymentReference'
  >,
  lang: 'hi' | 'en'
): string {
  const stayCab = [booking.stayName, booking.cabName].filter(Boolean).join(' + ') || (lang === 'hi' ? 'चयनित नहीं' : 'None');
  const vars: Record<string, string> = {
    bookingRef: booking.bookingRef,
    templeName: lang === 'hi' ? booking.templeNameHi : booking.templeNameEn,
    serviceName: lang === 'hi' ? booking.serviceNameHi : booking.serviceNameEn,
    yatraDate: booking.yatraDate,
    timeSlot: booking.timeSlot,
    devoteesCount: String(booking.devoteesCount),
    stayCab,
    devoteeName: booking.devoteeName,
    devoteePhone: booking.devoteePhone,
    grandTotal: String(booking.grandTotal),
    depositAmount: String(booking.depositAmount),
    balanceDue: String(booking.balanceDue),
    paymentMethod:
      booking.paymentMethod === 'razorpay'
        ? 'Razorpay'
        : booking.paymentMethod === 'upi_utr'
        ? 'UPI / UTR'
        : lang === 'hi'
        ? 'पुष्टि पर भुगतान'
        : 'Pay on Confirmation',
    paymentRef: booking.paymentReference || (lang === 'hi' ? 'लंबित' : 'Pending'),
  };

  return template.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => vars[key] ?? '');
}

export function buildSafeWhatsAppUrl(rawPhone: string, message: string): string {
  const digits = rawPhone.replace(/\D/g, '') || '919792906832';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildSafeSmsUrl(rawPhone: string, message: string): string {
  const digits = rawPhone.replace(/\D/g, '') || '919792906832';
  return `sms:+${digits}?body=${encodeURIComponent(message)}`;
}

export function buildSafeExternalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

export function buildLookupPayloadFromBooking(
  booking: BookingRecord
): Omit<BookingLookupRecord, 'createdAt' | 'updatedAt'> {
  return {
    bookingRef: booking.bookingRef,
    templeId: booking.templeId,
    templeNameHi: booking.templeNameHi,
    templeNameEn: booking.templeNameEn,
    serviceNameHi: booking.serviceNameHi,
    serviceNameEn: booking.serviceNameEn,
    yatraDate: booking.yatraDate,
    timeSlot: booking.timeSlot,
    devoteesCount: booking.devoteesCount,
    maskedPhone: maskPhoneNumber(booking.devoteePhone),
    ...(booking.stayName ? { stayName: booking.stayName } : {}),
    ...(booking.cabName ? { cabName: booking.cabName } : {}),
    ...(booking.addonsSummary ? { addonsSummary: booking.addonsSummary } : {}),
    grandTotal: booking.grandTotal,
    depositAmount: booking.depositAmount,
    balanceDue: booking.balanceDue,
    paymentMethod: booking.paymentMethod,
    paymentStatus: booking.paymentStatus,
    status: booking.status,
    ...(booking.assignedSevak ? { assignedSevak: booking.assignedSevak } : {}),
    ...(booking.assignedSevakPhone ? { assignedSevakPhone: booking.assignedSevakPhone } : {}),
  };
}

export function buildAdminStatusWhatsApp(
  settings: SiteSettingsConfig,
  booking: BookingRecord,
  lang: 'hi' | 'en'
): string {
  const statusTextHi: Record<string, string> = {
    pending: 'प्रतीक्षारत',
    confirmed: 'पुष्ट (Confirmed)',
    in_progress: 'प्रगति पर',
    completed: 'संपन्न',
    cancelled: 'निरस्त',
  };
  const statusTextEn: Record<string, string> = {
    pending: 'Pending Review',
    confirmed: 'Confirmed',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };
  const sevakLine = booking.assignedSevak
    ? lang === 'hi'
      ? `\n• नियुक्त सेवक: ${booking.assignedSevak}${booking.assignedSevakPhone ? ` (${booking.assignedSevakPhone})` : ''}`
      : `\n• Assigned Sevak: ${booking.assignedSevak}${booking.assignedSevakPhone ? ` (${booking.assignedSevakPhone})` : ''}`
    : '';
  const body =
    lang === 'hi'
      ? `द ब्रज (The Braj) सूचना — बुकिंग ${booking.bookingRef}\n• स्थिति: ${statusTextHi[booking.status] || booking.status}\n• मंदिर: ${booking.templeNameHi}\n• तिथि व समय: ${booking.yatraDate} (${booking.timeSlot})${sevakLine}\n• सहायता: ${settings.helplineDisplay}`
      : `The Braj Update — Booking ${booking.bookingRef}\n• Status: ${statusTextEn[booking.status] || booking.status}\n• Temple: ${booking.templeNameEn}\n• Date & Slot: ${booking.yatraDate} (${booking.timeSlot})${sevakLine}\n• Helpline: ${settings.helplineDisplay}`;
  return buildSafeWhatsAppUrl(booking.devoteePhone, body);
}
