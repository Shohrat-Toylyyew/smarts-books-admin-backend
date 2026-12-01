export function normalizeOptionalText(
  value: string | null | undefined
): string | null {
  if (value == null) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function normalizeOptionalUuid(
  value: string | null | undefined
): string | null {
  if (value == null || value === '') return null;
  return value;
}
