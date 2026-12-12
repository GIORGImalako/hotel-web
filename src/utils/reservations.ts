import type { SavedReservation } from '../types/hotel';

const RESERVATIONS_STORAGE_KEY = 'hotel-plus-reservations';

function isSavedReservation(item: unknown): item is SavedReservation {
  if (typeof item !== 'object' || item === null) {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.referenceCode === 'string' &&
    typeof candidate.guestName === 'string' &&
    typeof candidate.guestEmail === 'string' &&
    typeof candidate.suiteId === 'string' &&
    typeof candidate.totalAmountUsd === 'number'
  );
}

export function generateBookingReference(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `HP-${digits}`;
}

export function loadSavedReservations(): SavedReservation[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(RESERVATIONS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isSavedReservation);
  } catch {
    return [];
  }
}

export function getActiveReservation(): SavedReservation | null {
  const list = loadSavedReservations();
  return list[0] ?? null;
}

export function saveReservation(
  reservation: SavedReservation
): SavedReservation[] {
  const existing = loadSavedReservations().filter(
    (item) => item.referenceCode !== reservation.referenceCode
  );
  const next = [reservation, ...existing];
  try {
    window.localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage access restrictions
  }
  return next;
}

export function findReservation(query: string): SavedReservation | null {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return getActiveReservation();
  }
  const all = loadSavedReservations();
  return (
    all.find(
      (item) =>
        item.referenceCode.toLowerCase() === normalized ||
        item.guestEmail.toLowerCase() === normalized ||
        item.referenceCode.toLowerCase().includes(normalized)
    ) ?? null
  );
}

export function cancelReservation(referenceCode: string): SavedReservation[] {
  const next = loadSavedReservations().filter(
    (item) => item.referenceCode !== referenceCode
  );
  try {
    if (next.length === 0) {
      window.localStorage.removeItem(RESERVATIONS_STORAGE_KEY);
    } else {
      window.localStorage.setItem(
        RESERVATIONS_STORAGE_KEY,
        JSON.stringify(next)
      );
    }
  } catch {
    // Ignore storage access restrictions
  }
  return next;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback to execCommand below
    }
  }
  if (typeof document === 'undefined') {
    return false;
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
