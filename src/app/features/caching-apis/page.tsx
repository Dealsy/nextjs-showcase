import { Suspense } from "react";
import {
  refreshCacheAction,
  revalidateDaysAction,
  revalidateHoursAction,
  revalidateImmediateAction,
  revalidateMaxAction,
  revalidateShortAction,
  updateDataAction,
} from "@/app/actions/caching-apis-actions";
import { CacheActionForm } from "@/components/features/cache-action-form";
import { TaggedDataDisplay } from "@/components/features/caching-apis-demo";
import CodeBlock from "@/components/showcase/code-block";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CachingApisPage() {
  const updateTagExample = `"use server";

import { updateTag } from "next/cache";

export async function updateDataAction(formData: FormData) {
  // Update your database
  await updateDatabase(formData);
  
  // Immediately expire cache tags for read-your-writes consistency
  // The next request will wait for fresh data (no stale content)
  updateTag("products");
  updateTag("featured");
  
  return { success: true };
}`;

  const refreshExample = `"use server";

import { refresh } from "next/cache";

export async function markNotificationAsRead(notificationId: string) {
  // Update the notification in the database
  await db.notifications.markAsRead(notificationId);
  
  // Refresh uncached data displayed elsewhere on the page
  // (doesn't touch cache, only refreshes uncached dynamic data)
  refresh();
  
  return { success: true };
}`;

  const comparisonFunctionsExample = `// updateTag() - Server Actions only
// Immediately expires cache, next request waits for fresh data
updateTag("products");

// revalidateTag() - Server Actions & Route Handlers
// Marks as stale, serves stale content while fetching fresh
revalidateTag("products", "max");

// refresh() - Server Actions only
// Refreshes uncached data only (doesn't touch cache)
refresh();`;

  const revalidateTagExample = `"use server";

import { revalidateTag } from "next/cache";

export async function revalidateAction() {
  // Built-in cacheLife profiles (recommended)
  revalidateTag("products", "max");     // Very stable content
  revalidateTag("products", "weeks");   // Monthly updates
  revalidateTag("products", "days");    // Weekly updates
  revalidateTag("products", "hours");   // Daily updates
  revalidateTag("products", "minutes"); // Frequent updates
  revalidateTag("products", "seconds"); // Near real-time
  
  // Or use numeric values for custom durations
  revalidateTag("products", { revalidate: 3600 }); // 1 hour
  
  return { success: true };
}`;

  const cacheLifeExample = `"use cache";
import { cacheLife } from "next/cache";

export default async function Page() {
  // Use built-in profiles with cacheLife
  cacheLife("hours");
  
  // Or use custom profiles defined in next.config.ts
  cacheLife("blog");
  
  return <div>Page content</div>;
}`;

  const customProfileExample = `// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    blog: {
      stale: 3600,    // 1 hour - data can be stale
      revalidate: 900, // 15 min - revalidate frequency
      expire: 86400,   // 1 day - cache expiration
    },
  },
};

export default nextConfig;`;

  const fetchWithTagsExample = `async function fetchProducts() {
  const res = await fetch("https://api.example.com/products", {
    next: { tags: ["products", "featured"] },
  });
  return res.json();
}`;

  const comparisonExample = `// OLD: Single argument (deprecated)
revalidateTag("products");

// NEW: Requires cacheLife profile
revalidateTag("products", { revalidate: 3600 });

// For read-your-writes in Actions, use updateTag
updateTag("products"); // No cacheLife needed`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Improved Caching APIs</h1>
        <p className="text-lg text-muted-foreground">
          Next.js 16 introduces improved caching APIs with{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            updateTag()
          </code>{" "}
          for read-your-writes consistency and enhanced{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            revalidateTag()
          </code>{" "}
          with cacheLife profiles for better cache control.
        </p>
      </div>

      {/* Live Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Live Demo</CardTitle>
          <CardDescription>
            View tagged data and try the different revalidation methods
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-lg border-2 border-blue-500/20 bg-blue-500/5 p-4">
            <p className="text-sm font-medium mb-2">🎯 Interactive Demo</p>
            <p className="text-xs text-muted-foreground">
              Watch the data above update when you use the cache actions below.
              Each action demonstrates different caching behaviors in Next.js
              16.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="space-y-3">
                <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                <div className="h-6 w-1/4 animate-pulse rounded bg-muted" />
              </div>
            }
          >
            <TaggedDataDisplay />
          </Suspense>

          <Tabs defaultValue="update" className="w-full">
            <TabsList>
              <TabsTrigger value="update">Update Tag</TabsTrigger>
              <TabsTrigger value="revalidate">Revalidate Tag</TabsTrigger>
              <TabsTrigger value="immediate">Immediate</TabsTrigger>
            </TabsList>

            <TabsContent value="update" className="space-y-4">
              <CacheActionForm
                action={updateDataAction}
                buttonText="Update with updateTag()"
                buttonIcon="✨"
              >
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Product Name
                  </label>
                  <input
                    name="name"
                    placeholder="Enter product name..."
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    required
                  />
                </div>
              </CacheActionForm>
              <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-3">
                <p className="text-xs text-muted-foreground">
                  <strong>updateTag()</strong> ensures read-your-writes
                  consistency - after updating, the new data is immediately
                  available without waiting for revalidation. Notice how the
                  timestamp updates instantly!
                </p>
              </div>
            </TabsContent>

            <TabsContent value="revalidate" className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <CacheActionForm
                  action={revalidateMaxAction}
                  buttonText="Revalidate (Max)"
                  buttonIcon="🔄"
                  variant="outline"
                />
                <CacheActionForm
                  action={revalidateHoursAction}
                  buttonText="Revalidate (Hours)"
                  buttonIcon="⏰"
                  variant="outline"
                />
                <CacheActionForm
                  action={revalidateDaysAction}
                  buttonText="Revalidate (Days)"
                  buttonIcon="📅"
                  variant="outline"
                />
                <CacheActionForm
                  action={revalidateShortAction}
                  buttonText="Revalidate (Short)"
                  buttonIcon="⚡"
                  variant="outline"
                />
              </div>
              <div className="space-y-2 rounded-lg bg-muted/50 p-3">
                <p className="text-xs font-medium">
                  Built-in Cache Life Profiles:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                  <li>
                    <strong>"max":</strong> Long-lived content with background
                    revalidation
                  </li>
                  <li>
                    <strong>"hours":</strong> Semi-static data that changes
                    occasionally
                  </li>
                  <li>
                    <strong>"days":</strong> Relatively stable data (docs,
                    company info)
                  </li>
                  <li>
                    <strong>Custom (60s):</strong> Numeric values:{" "}
                    <code>{`{ revalidate: 60 }`}</code>
                  </li>
                </ul>
              </div>
              <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
                <p className="text-xs text-muted-foreground">
                  <strong>revalidateTag()</strong> now requires a cacheLife
                  profile for stale-while-revalidate behavior. Use built-in
                  profiles like "max", "hours", or "days" for convenience, or
                  numeric values for custom durations.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="immediate" className="space-y-4">
              <div className="space-y-3">
                <CacheActionForm
                  action={revalidateImmediateAction}
                  buttonText="Immediate Revalidation"
                  buttonIcon="⚡"
                  variant="outline"
                />
                <CacheActionForm
                  action={refreshCacheAction}
                  buttonText="Refresh Uncached Data"
                  buttonIcon="🔄"
                  variant="outline"
                />
              </div>
              <div className="space-y-3">
                <div className="rounded-lg bg-orange-500/10 border border-orange-500/20 p-3">
                  <p className="text-xs font-semibold mb-1">
                    ⚡ Immediate Revalidation
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Sets revalidate to 0, meaning no stale data is served. The
                    cache is invalidated immediately and fresh data is fetched
                    right away.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-500/10 border border-purple-500/20 p-3">
                  <p className="text-xs font-semibold mb-1">
                    🔄 Refresh Uncached Data
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Refreshes uncached dynamic data only (doesn't touch cache).
                    Use for notification counts, live metrics, or status
                    indicators that need to update after an action.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* updateTag */}
      <Card>
        <CardHeader>
          <CardTitle>updateTag() - Read-Your-Writes Consistency</CardTitle>
          <CardDescription>
            Use updateTag() in Server Actions to immediately expire cache and
            ensure updated data is available
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={updateTagExample} language="tsx" showLineNumbers />
          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-4">
              <p className="text-sm font-semibold mb-2">Key Characteristics:</p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>
                  <strong>Context:</strong> Only usable within Server Actions
                </li>
                <li>
                  <strong>Behavior:</strong> Immediately expires the cache -
                  next request waits for fresh data
                </li>
                <li>
                  <strong>No stale content:</strong> Users see updated data
                  immediately, no stale-while-revalidate
                </li>
                <li>
                  <strong>No cacheLife needed:</strong> Unlike revalidateTag(),
                  doesn't require a profile
                </li>
              </ul>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">
                <strong>Use Case:</strong> Perfect for form submissions and
                mutations where users expect to see their changes instantly.
                After updating data, call <code>updateTag()</code> to ensure the
                next read operation sees the fresh data, providing
                read-your-writes consistency.
              </p>
            </div>
            <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Relationship to cacheLife:</strong> When you call{" "}
                <code>updateTag()</code> from a Server Action, it bypasses the
                cacheLife profile's stale time and immediately expires the
                cache. This ensures immediate consistency regardless of the
                configured cache profile.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* refresh */}
      <Card>
        <CardHeader>
          <CardTitle>
            refresh() - Refresh Uncached Data (New in Next.js 16)
          </CardTitle>
          <CardDescription>
            Refresh uncached dynamic data without touching the cache
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={refreshExample} language="tsx" showLineNumbers />
          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-purple-500/10 border border-purple-500/20 p-4">
              <p className="text-sm font-semibold mb-2">Key Characteristics:</p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>
                  <strong>Context:</strong> Server Actions only
                </li>
                <li>
                  <strong>Scope:</strong> Refreshes uncached data only - doesn't
                  touch cache
                </li>
                <li>
                  <strong>Behavior:</strong> Refreshes dynamic uncached data
                  displayed elsewhere on the page
                </li>
                <li>
                  <strong>Cache impact:</strong> None - cached page shells and
                  static content remain fast
                </li>
              </ul>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">
                <strong>Use Case:</strong> Use when you need to refresh uncached
                dynamic data displayed elsewhere on the page after performing an
                action. Perfect for notification counts, live metrics, status
                indicators, or other uncached dynamic content. Your cached page
                shells and static content remain fast while only the uncached
                data refreshes.
              </p>
            </div>
            <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Important:</strong> <code>refresh()</code> does{" "}
                <strong>not</strong> touch the cache. It only refreshes uncached
                data. If you need to invalidate cached data, use{" "}
                <code>updateTag()</code>
                or <code>revalidateTag()</code> instead.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* revalidateTag */}
      <Card>
        <CardHeader>
          <CardTitle>revalidateTag() - Enhanced API</CardTitle>
          <CardDescription>
            Revalidate cache tags with cacheLife profiles for
            stale-while-revalidate behavior
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={revalidateTagExample}
            language="tsx"
            showLineNumbers
          />

          <div className="mt-4 space-y-4">
            <div>
              <p className="text-sm font-semibold mb-3">
                Built-in cacheLife Profiles:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2 font-semibold">Profile</th>
                      <th className="text-left p-2 font-semibold">Stale</th>
                      <th className="text-left p-2 font-semibold">
                        Revalidate
                      </th>
                      <th className="text-left p-2 font-semibold">Expire</th>
                      <th className="text-left p-2 font-semibold">Use Case</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b">
                      <td className="p-2 font-mono">
                        <code>"seconds"</code>
                      </td>
                      <td className="p-2">0</td>
                      <td className="p-2">1 second</td>
                      <td className="p-2">1 second</td>
                      <td className="p-2">Rapidly changing, near real-time</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">
                        <code>"minutes"</code>
                      </td>
                      <td className="p-2">5 min</td>
                      <td className="p-2">1 minute</td>
                      <td className="p-2">1 hour</td>
                      <td className="p-2">Frequent updates within an hour</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">
                        <code>"hours"</code>
                      </td>
                      <td className="p-2">5 min</td>
                      <td className="p-2">1 hour</td>
                      <td className="p-2">1 day</td>
                      <td className="p-2">Daily updates, slightly stale OK</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">
                        <code>"days"</code>
                      </td>
                      <td className="p-2">5 min</td>
                      <td className="p-2">1 day</td>
                      <td className="p-2">1 week</td>
                      <td className="p-2">Weekly updates, day-old OK</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">
                        <code>"weeks"</code>
                      </td>
                      <td className="p-2">5 min</td>
                      <td className="p-2">1 week</td>
                      <td className="p-2">30 days</td>
                      <td className="p-2">Monthly updates, week-old OK</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-mono">
                        <code>"max"</code>
                      </td>
                      <td className="p-2">5 min</td>
                      <td className="p-2">30 days</td>
                      <td className="p-2">1 year</td>
                      <td className="p-2">Very stable, rarely updates</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-lg bg-muted/50 p-4 space-y-2">
              <p className="text-xs font-semibold">
                Understanding Cache Life Properties:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>
                  <strong>stale:</strong> How long data can be served while
                  fresh data is fetched in the background
                </li>
                <li>
                  <strong>revalidate:</strong> How often to fetch fresh data in
                  the background
                </li>
                <li>
                  <strong>expire:</strong> When the cache completely expires and
                  must be rebuilt
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">
                Custom Numeric Values:
              </p>
              <p className="text-xs text-muted-foreground mb-2">
                For fine-grained control, use numeric seconds with{" "}
                <code>revalidateTag()</code>:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-6">
                <li>
                  <code>{`{ revalidate: 3600 }`}</code> - 1 hour (custom)
                </li>
                <li>
                  <code>{`{ revalidate: 60 }`}</code> - 1 minute (custom)
                </li>
                <li>
                  <code>{`{ revalidate: 0 }`}</code> - Immediate (no stale data)
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* cacheLife Function */}
      <Card>
        <CardHeader>
          <CardTitle>cacheLife() - Component-Level Caching</CardTitle>
          <CardDescription>
            Use cacheLife() with "use cache" directive to set caching behavior
            at the component level
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={cacheLifeExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> <code>cacheLife()</code> is used with the{" "}
              <code>"use cache"</code> directive in components to set caching
              behavior. For Server Actions, use <code>revalidateTag()</code>{" "}
              with cacheLife profiles instead.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Custom Profiles */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Cache Profiles</CardTitle>
          <CardDescription>
            Define custom cacheLife profiles in next.config.ts for
            application-specific caching needs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={customProfileExample}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-4 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
            <p className="text-xs text-muted-foreground">
              <strong>Custom Profiles:</strong> Define profiles in{" "}
              <code>next.config.ts</code> with three properties:
              <code>stale</code> (served while revalidating),{" "}
              <code>revalidate</code> (refresh frequency), and{" "}
              <code>expire</code> (cache expiration). Then use them with{" "}
              <code>cacheLife("profile-name")</code>
              in your components or{" "}
              <code>revalidateTag("tag", "profile-name")</code> in Server
              Actions.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Fetching with Tags */}
      <Card>
        <CardHeader>
          <CardTitle>Fetching with Cache Tags</CardTitle>
          <CardDescription>
            Tag your fetches to enable targeted cache invalidation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={fetchWithTagsExample}
            language="tsx"
            showLineNumbers
          />
        </CardContent>
      </Card>

      {/* Function Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Cache Invalidation Functions Comparison</CardTitle>
          <CardDescription>
            Understanding when to use updateTag(), revalidateTag(), and
            refresh()
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={comparisonFunctionsExample}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-4 space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2 font-semibold">Function</th>
                    <th className="text-left p-2 font-semibold">Context</th>
                    <th className="text-left p-2 font-semibold">Behavior</th>
                    <th className="text-left p-2 font-semibold">Use Case</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b">
                    <td className="p-2 font-mono">
                      <code>updateTag()</code>
                    </td>
                    <td className="p-2">Server Actions only</td>
                    <td className="p-2">
                      Immediately expires cache, waits for fresh data
                    </td>
                    <td className="p-2">
                      Form submissions, mutations requiring immediate
                      consistency
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-mono">
                      <code>revalidateTag()</code>
                    </td>
                    <td className="p-2">Server Actions & Route Handlers</td>
                    <td className="p-2">
                      Marks as stale, serves stale while fetching fresh
                    </td>
                    <td className="p-2">
                      Content updates where slight delay is acceptable
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 font-mono">
                      <code>refresh()</code>
                    </td>
                    <td className="p-2">Server Actions only</td>
                    <td className="p-2">
                      Refreshes uncached data only (doesn't touch cache)
                    </td>
                    <td className="p-2">
                      Notification counts, live metrics, status indicators
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-xs font-semibold mb-2">
                How they interact with cacheLife:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>
                  <code>updateTag()</code> bypasses cacheLife stale time -
                  immediate expiration
                </li>
                <li>
                  <code>revalidateTag()</code> respects cacheLife profiles for
                  stale-while-revalidate
                </li>
                <li>
                  <code>refresh()</code> doesn't touch cache - only refreshes
                  uncached data
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Migration Guide */}
      <Card>
        <CardHeader>
          <CardTitle>Migration from Previous API</CardTitle>
          <CardDescription>
            Understanding the changes in Next.js 16
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={comparisonExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Breaking Change:</strong> The single-argument{" "}
              <code>revalidateTag()</code>
              is deprecated. You must now provide a cacheLife profile as the
              second argument.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
