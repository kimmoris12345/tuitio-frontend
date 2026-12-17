// Formatting helpers shared across pages and components.

export function shortAddress(address: string, size = 4): string {
  if (address.length <= size * 2 + 3) return address;
  return `${address.slice(0, size)}…${address.slice(-size)}`;
}

// Contract amounts are integers in the token's smallest unit.
export function formatAmount(amount: number, decimals: number, symbol: string): string {
  const value = amount / 10 ** decimals;
  return `${value.toLocaleString(undefined, { maximumFractionDigits: decimals })} ${symbol}`;
}

export function formatTimestamp(seconds: number): string {
  if (!seconds) return "—";
  return new Date(seconds * 1000).toLocaleString();
}

export const GRANT_STATUS_LABEL: Record<string, string> = {
  active: "Active",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const TERM_STATUS_LABEL: Record<string, string> = {
  pending: "Awaiting attestation",
  attested: "Attested — dispute window open",
  disputed: "Disputed — awaiting resolution",
  released: "Released to institution",
  refunded: "Refunded to sponsor",
};

// Colours are theme tokens defined in app/globals.css.
export const TERM_STATUS_STYLE: Record<string, string> = {
  pending: "bg-status-pending-bg text-status-pending",
  attested: "bg-status-attested-bg text-status-attested",
  disputed: "bg-status-disputed-bg text-status-disputed",
  released: "bg-status-released-bg text-status-released",
  refunded: "bg-status-refunded-bg text-status-refunded",
};

/// Renders the time left until a unix timestamp as a coarse countdown.
/// Returns null once the moment has passed, so callers can switch UI.
export function countdownTo(unixSeconds: number, nowMs: number): string | null {
  if (!unixSeconds) return null;
  const remaining = unixSeconds * 1000 - nowMs;
  if (remaining <= 0) return null;

  const minutes = Math.floor(remaining / 60_000);
  const days = Math.floor(minutes / (60 * 24));
  const hours = Math.floor((minutes % (60 * 24)) / 60);
  const mins = minutes % 60;

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  if (mins > 0) return `${mins}m`;
  return "under a minute";
}
