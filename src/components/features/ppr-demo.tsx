import { Suspense } from "react";

async function fetchPPRData() {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return {
    message: "This data was loaded with PPR",
    timestamp: new Date().toLocaleTimeString(),
    items: ["Item 1", "Item 2", "Item 3"],
  };
}

export async function PPRCachedData() {
  "use cache";
  const data = await fetchPPRData();
  return (
    <div className="rounded-lg border bg-muted/50 p-4">
      <h3 className="mb-2 font-semibold">Cached Data (PPR)</h3>
      <p className="text-sm text-muted-foreground">{data.message}</p>
      <p className="mt-2 text-xs">
        <strong>Loaded at:</strong> {data.timestamp}
      </p>
      <ul className="mt-2 list-disc pl-5 text-xs">
        {data.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function PPRDemo() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border-2 border-blue-500/50 bg-blue-500/10 p-4">
        <h3 className="mb-2 font-semibold">
          Static Shell (Rendered Immediately)
        </h3>
        <p className="text-sm text-muted-foreground">
          This content is part of the static shell and renders instantly. The
          cached data below loads asynchronously while showing a fallback.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-lg border bg-muted/50 p-4">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
              <span className="text-sm text-muted-foreground">
                Loading cached data...
              </span>
            </div>
          </div>
        }
      >
        <PPRCachedData />
      </Suspense>

      <p className="text-xs text-muted-foreground">
        <strong>How it works:</strong> The static shell renders immediately. The
        cached component loads in the background and replaces the fallback. On
        subsequent navigations, the cached data appears instantly without the
        loading state.
      </p>
    </div>
  );
}
