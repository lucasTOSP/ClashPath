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
 * Formats percentage with 1 decimal place cleanly.
 */
export function formatPercent(value: number, language: Language = 'pt-BR'): string {
  if (value >= 100) return '100%';
  if (value <= 0) return '0%';
  const sep = language === 'en' ? '.' : ',';
  return `${value.toFixed(1).replace('.', sep)}%`;
}
