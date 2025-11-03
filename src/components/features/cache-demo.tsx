import { Suspense } from "react";

async function fetchCachedData() {
  // Simulate a slow API call
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const timestamp = new Date().toLocaleTimeString();
  return {
    message: "This data is cached using 'use cache'",
    timestamp,
    data: Math.floor(Math.random() * 1000),
  };
}

async function fetchDynamicData() {
  // Simulate a slow API call
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const timestamp = new Date().toLocaleTimeString();
  return {
    message: "This data is NOT cached (dynamic)",
    timestamp,
    data: Math.floor(Math.random() * 1000),
  };
}

export async function CachedDataComponent() {
  "use cache";
  const data = await fetchCachedData();
  return (
    <div className="rounded-lg border bg-muted/50 p-4">
      <h3 className="mb-2 font-semibold">Cached Component</h3>
      <p className="text-sm text-muted-foreground">{data.message}</p>
      <p className="mt-2 text-xs">
        <strong>Timestamp:</strong> {data.timestamp}
      </p>
      <p className="text-xs">
        <strong>Data:</strong> {data.data}
      </p>
    </div>
  );
}

export async function DynamicDataComponent() {
  const data = await fetchDynamicData();
  return (
    <div className="rounded-lg border bg-muted/50 p-4">
      <h3 className="mb-2 font-semibold">Dynamic Component</h3>
      <p className="text-sm text-muted-foreground">{data.message}</p>
      <p className="mt-2 text-xs">
        <strong>Timestamp:</strong> {data.timestamp}
      </p>
      <p className="text-xs">
        <strong>Data:</strong> {data.data}
      </p>
    </div>
  );
}

export function CacheDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Suspense
        fallback={
          <div className="rounded-lg border bg-muted/50 p-4">
            <div className="animate-pulse">
              <div className="h-4 w-32 bg-muted rounded mb-2"></div>
              <div className="h-3 w-full bg-muted rounded"></div>
            </div>
          </div>
        }
      >
        <CachedDataComponent />
      </Suspense>
      <Suspense
        fallback={
          <div className="rounded-lg border bg-muted/50 p-4">
            <div className="animate-pulse">
              <div className="h-4 w-32 bg-muted rounded mb-2"></div>
              <div className="h-3 w-full bg-muted rounded"></div>
            </div>
          </div>
        }
      >
        <DynamicDataComponent />
      </Suspense>
    </div>
  );
}
