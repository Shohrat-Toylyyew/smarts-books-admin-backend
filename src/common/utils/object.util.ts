export function omitKeys<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: readonly K[]
): Omit<T, K> {
  const excluded = new Set<string>(keys as readonly string[]);

  return Object.fromEntries(
    Object.entries(obj).filter(([propKey]) => !excluded.has(propKey))
  ) as Omit<T, K>;
}
