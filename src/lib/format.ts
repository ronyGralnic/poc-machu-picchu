const intFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** 12345.6 -> "12,346" */
export function formatInt(value: number): string {
  return intFormatter.format(Math.round(value));
}

/** 0.4567 -> "45.7%" */
export function formatPercent(ratio: number, digits = 1): string {
  if (!Number.isFinite(ratio)) return "–";
  return `${(ratio * 100).toFixed(digits)}%`;
}

/** 1234567 -> "$1.2M", 4321 -> "$4.3k", 12 -> "$12" */
export function formatUsd(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}k`;
  return `${sign}$${Math.round(abs)}`;
}
