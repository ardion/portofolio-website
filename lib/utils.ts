export function cn(...classes: (string | undefined | null | false | 0)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** Values in data/profile.ts written as `[like this]` are unfilled placeholders. */
export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || value.includes('[');
}

/** Two-digit index used by the numbered-entry motif: 1 -> "01". */
export function indexLabel(i: number): string {
  return String(i + 1).padStart(2, '0');
}
