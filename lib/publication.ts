import type { Publishable } from "./types";

export function verifiedOnly<T extends Publishable>(items: T[]): T[] {
  return items.filter((item) => item.status === "verified");
}
