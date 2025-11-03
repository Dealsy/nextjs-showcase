import { Suspense } from "react";

async function fetchBasicData(isCached: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return {
    timestamp: new Date().toLocaleTimeString(),
    random: Math.floor(Math.random() * 1000),
    cached: isCached,
  };
}

export async function BasicCachedComponent() {
  "use cache";
  const data = await fetchBasicData(true);
  return (
    <div className="rounded-lg border-2 border-green-500/50 bg-green-500/10 p-4">
      <div className="mb-2 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-green-500"></div>
        <h3 className="font-semibold">Cached Component</h3>
      </div>
      <p className="text-sm text-muted-foreground">
        This component uses <code className="text-xs">"use cache"</code>
      </p>
      <div className="mt-3 space-y-1 text-xs">
        <p>
          <strong>Timestamp:</strong> {data.timestamp}
        </p>
        <p>
          <strong>Random Value:</strong> {data.random}
        </p>
        <p className="text-green-600 dark:text-green-400">
          ✓ Data is cached - values stay the same on navigation
        </p>
      </div>
    </div>
  );
}

export async function BasicDynamicComponent() {
  const data = await fetchBasicData(false);
  return (
    <div className="rounded-lg border-2 border-orange-500/50 bg-orange-500/10 p-4">
      <div className="mb-2 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-orange-500"></div>
        <h3 className="font-semibold">Dynamic Component</h3>
      </div>
      <p className="text-sm text-muted-foreground">
        This component does NOT use <code className="text-xs">"use cache"</code>
      </p>
      <div className="mt-3 space-y-1 text-xs">
        <p>
          <strong>Timestamp:</strong> {data.timestamp}
        </p>
        <p>
          <strong>Random Value:</strong> {data.random}
        </p>
        <p className="text-orange-600 dark:text-orange-400">
          ⚠ Data is fresh - values change on each render
        </p>
      </div>
    </div>
  );
}

export function BasicCacheDemo() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Navigate away and back to see the cached component maintain its values,
        while the dynamic component fetches fresh data each time.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Suspense
          fallback={
            <div className="rounded-lg border-2 border-green-500/50 bg-green-500/10 p-4">
              <div className="animate-pulse space-y-2">
                <div className="h-4 w-32 bg-muted rounded"></div>
                <div className="h-3 w-full bg-muted rounded"></div>
                <div className="h-3 w-24 bg-muted rounded"></div>
              </div>
            </div>
          }
        >
          <BasicCachedComponent />
        </Suspense>
        <Suspense
          fallback={
            <div className="rounded-lg border-2 border-orange-500/50 bg-orange-500/10 p-4">
              <div className="animate-pulse space-y-2">
                <div className="h-4 w-32 bg-muted rounded"></div>
                <div className="h-3 w-full bg-muted rounded"></div>
                <div className="h-3 w-24 bg-muted rounded"></div>
              </div>
            </div>
          }
        >
          <BasicDynamicComponent />
        </Suspense>
      </div>
    </div>
  );
}
