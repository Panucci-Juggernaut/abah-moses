import { cacheLife } from "next/cache";

/** Cached because Cache Components can't prerender an uncached clock read; refreshed daily. */
export async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
