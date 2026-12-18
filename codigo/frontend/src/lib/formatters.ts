/**
 * Formats large resource amounts in compact PT-BR notation (e.g., 1,5M, 420k).
 */
export function formatResource(amount: number): string {
  if (amount <= 0) return '0';
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(2).replace('.', ',')}B`;
  }
  if (amount >= 1_000_000) {
    const val = amount / 1_000_000;
    return `${val >= 100 ? val.toFixed(0) : val.toFixed(1).replace('.', ',')}M`;
  }
  if (amount >= 1_000) {
    const val = amount / 1_000;
    return `${val >= 100 ? val.toFixed(0) : val.toFixed(1).replace('.', ',')}k`;
  }
  return amount.toLocaleString('pt-BR');
}

/**
 * Formats build time in seconds to a clean human-readable string (e.g., 12d 4h, 6h 30m).
 */
export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return 'Instantâneo';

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
export function formatPercent(value: number): string {
  if (value >= 100) return '100%';
  if (value <= 0) return '0%';
  return `${value.toFixed(1).replace('.', ',')}%`;
}
