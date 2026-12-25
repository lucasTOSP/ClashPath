import { Language } from '../types/game';

/**
 * Formats large resource amounts in compact notation (e.g., 1,5M in PT-BR or 1.5M in EN).
 */
export function formatResource(amount: number, language: Language = 'pt-BR'): string {
  if (amount <= 0) return '0';
  const sep = language === 'en' ? '.' : ',';
  const locale = language === 'en' ? 'en-US' : 'pt-BR';

  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(2).replace('.', sep)}B`;
  }
  if (amount >= 1_000_000) {
    const val = amount / 1_000_000;
    return `${val >= 100 ? val.toFixed(0) : val.toFixed(1).replace('.', sep)}M`;
  }
  if (amount >= 1_000) {
    const val = amount / 1_000;
    return `${val >= 100 ? val.toFixed(0) : val.toFixed(1).replace('.', sep)}k`;
  }
  return amount.toLocaleString(locale);
}

/**
 * Formats build time in seconds to a clean human-readable string (e.g., 12d 4h, 6h 30m).
 */
export function formatDuration(totalSeconds: number, language: Language = 'pt-BR'): string {
  if (totalSeconds <= 0) {
    return language === 'en' ? 'Instant' : 'Instantâneo';
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (days > 0) {
    return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
  }
  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  if (minutes > 0) {
    return `${minutes}m`;
  }
  return `${Math.floor(totalSeconds)}s`;
}

/**
 * Formats a live countdown with seconds precision when under 1 day (e.g. 2d 5h 12m or 4h 18m 09s).
 */
export function formatLiveCountdown(
  totalSeconds: number,
  language: Language = 'pt-BR'
): string {
  if (totalSeconds <= 0) {
    return language === 'en' ? 'Done!' : 'Concluído!';
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
  }
  return `${seconds}s`;
}

/**
 * Formats a completion timestamp into a short local date/time string.
 */
export function formatFinishTime(
  timestampMs: number,
  language: Language = 'pt-BR'
): string {
  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  try {
    return new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestampMs));
  } catch {
    return new Date(timestampMs).toLocaleString(locale);
  }
}

/**
 * Formats an estimated calendar completion date given remaining seconds from nowMs.
 * Example: "12 mar. 2027" (pt-BR) or "Mar 12, 2027" (en).
 */
export function formatEstimatedDate(
  remainingSeconds: number,
  language: Language = 'pt-BR',
  nowMs = Date.now()
): string {
  if (remainingSeconds <= 0) {
    return language === 'en' ? 'Today' : 'Hoje';
  }

  const targetDate = new Date(nowMs + remainingSeconds * 1000);
  const nowDate = new Date(nowMs);
  const isSameDay =
    targetDate.getFullYear() === nowDate.getFullYear() &&
    targetDate.getMonth() === nowDate.getMonth() &&
    targetDate.getDate() === nowDate.getDate();
  if (isSameDay) {
    return language === 'en' ? 'Today' : 'Hoje';
  }

  const tomorrow = new Date(nowDate);
  tomorrow.setDate(nowDate.getDate() + 1);
  const isTomorrow =
    targetDate.getFullYear() === tomorrow.getFullYear() &&
    targetDate.getMonth() === tomorrow.getMonth() &&
    targetDate.getDate() === tomorrow.getDate();
  if (isTomorrow) {
    return language === 'en' ? 'Tomorrow' : 'Amanhã';
  }

  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  try {
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(targetDate);
  } catch {
    return targetDate.toISOString().slice(0, 10);
  }
}

/**
 * Formats a compact day/month label for charts and timeline headers.
 */
export function formatShortDate(
  timestampMs: number,
  language: Language = 'pt-BR'
): string {
  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  try {
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
    }).format(new Date(timestampMs));
  } catch {
    return new Date(timestampMs).toISOString().slice(5, 10);
  }
}

/**
 * Formats percentage with 1 decimal place cleanly.
 */
export function formatPercent(value: number, language: Language = 'pt-BR'): string {
  if (value >= 100) return '100%';
  if (value <= 0) return '0%';
  const sep = language === 'en' ? '.' : ',';
  return `${value.toFixed(1).replace('.', sep)}%`;
}
