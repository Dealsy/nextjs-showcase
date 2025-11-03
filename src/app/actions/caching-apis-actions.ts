"use server";

import {
  refresh,
  revalidatePath,
  revalidateTag,
  unstable_cache,
  updateTag,
} from "next/cache";

// Store a value that changes when cache is invalidated
let cacheVersion = 0;

// Create a cached function with tags
const getCachedData = unstable_cache(
  async () => {
    // Simulate fetching data
    // In a real app, this would fetch from an API or database
    const timestamp = new Date().toLocaleTimeString();
    // Use cacheVersion to ensure value changes when cache is invalidated
    const value = `Product-${cacheVersion}-${Math.floor(Math.random() * 1000)}`;

    return {
      message: "This data uses cache tags ['products', 'featured']",
      timestamp,
      value,
      cacheVersion,
      tags: ["products", "featured"],
    };
  },
  ["tagged-data"], // key
  {
    tags: ["products", "featured"], // Cache tags
    revalidate: 3600, // Cache for 1 hour by default
  },
);

export async function fetchTaggedData() {
  // Fetch the cached data
  // This will be cached until tags are invalidated
  return await getCachedData();
}

export async function updateDataAction(formData: FormData) {
  const name = formData.get("name") as string;

  // Simulate updating data
  // In a real app, you'd update your database here

  // Increment cache version to force new data generation
  cacheVersion++;

  // Use updateTag for read-your-writes consistency
  // This ensures the updated data is immediately available
  updateTag("products");
  updateTag("featured");

  // Revalidate the page to show updated data
  revalidatePath("/features/caching-apis");

  return { success: true, message: `Updated cache tags for: ${name}` };
}

export async function revalidateWithProfileAction(
  profile: "max" | "hours" | "days" | "short",
) {
  // revalidateTag now supports built-in cacheLife profiles
  // Built-in profiles: "max", "hours", "days"
  // Or use numeric values: { revalidate: 3600 }

  if (profile === "short") {
    // Custom short profile using numeric value
    // @ts-expect-error - TypeScript types not updated for numeric cacheLife values
    revalidateTag("products", { revalidate: 60 });

    // @ts-expect-error - TypeScript types not updated for numeric cacheLife values
    revalidateTag("featured", { revalidate: 60 });
  } else {
    // Built-in profiles: "max", "hours", "days"
    revalidateTag("products", profile);
    revalidateTag("featured", profile);
  }

  // Revalidate the page to show updated data
  revalidatePath("/features/caching-apis");

  const profileDescriptions: Record<string, string> = {
    max: "Long-lived content (background revalidation)",
    hours: "Semi-static data (changes occasionally)",
    days: "Relatively stable data",
    short: "Short cache (60s)",
  };

  return {
    success: true,
    message: `Cache revalidated with "${profile}" profile - ${profileDescriptions[profile]}`,
    profile,
  };
}

export async function revalidateMaxAction() {
  cacheVersion++;
  return revalidateWithProfileAction("max");
}

export async function revalidateHoursAction() {
  cacheVersion++;
  return revalidateWithProfileAction("hours");
}

export async function revalidateDaysAction() {
  cacheVersion++;
  return revalidateWithProfileAction("days");
}

export async function revalidateShortAction() {
  cacheVersion++;
  return revalidateWithProfileAction("short");
}

export async function revalidateImmediateAction() {
  // Increment cache version to force new data generation
  cacheVersion++;

  // Immediate revalidation (no stale-while-revalidate)
  // @ts-expect-error - TypeScript types not updated for numeric cacheLife values
  revalidateTag("products", { revalidate: 0 });
  // @ts-expect-error - TypeScript types not updated for numeric cacheLife values
  revalidateTag("featured", { revalidate: 0 });

  // Revalidate the page to show updated data
  revalidatePath("/features/caching-apis");

  return { success: true, message: "Immediate revalidation completed" };
}

export async function refreshCacheAction() {
  // refresh() is for refreshing uncached data only
  // It doesn't touch the cache at all - use for dynamic uncached data
  // like notification counts, live metrics, or status indicators
  refresh();

  // Revalidate the page to show updated data
  revalidatePath("/features/caching-apis");

  return {
    success: true,
    message: "Uncached data refreshed (cache not affected)",
  };
}
