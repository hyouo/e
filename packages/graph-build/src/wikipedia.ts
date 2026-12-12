import { isDeepStrictEqual } from "node:util";

export function normalizedTitle(value: string) {
  return value.replaceAll("_", " ").trim().replace(/\s+/g, " ");
}

export function resolveTitle(title: string, aliases: Map<string, string>) {
  let current = normalizedTitle(title);
  for (let hop = 0; hop < 4 && aliases.has(current); hop += 1) {
    current = aliases.get(current)!;
  }
  return current;
}

export function chunks<T>(items: T[], size: number) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size),
  );
}

export function sameSnapshot(current: string, next: string) {
  if (!current) return false;
  const omitFetchDates = (key: string, value: unknown) =>
    key === "generated_at" || key === "accessed" ? undefined : value;
  return isDeepStrictEqual(JSON.parse(current, omitFetchDates), JSON.parse(next, omitFetchDates));
}
