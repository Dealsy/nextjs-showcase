import { Suspense } from "react";
import { revalidateCacheAction } from "@/app/actions/cache-actions";
import { Button } from "@/components/ui/button";

async function fetchRevalidatableData() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    message: "This data can be revalidated",
    timestamp: new Date().toLocaleTimeString(),
    version: Math.floor(Math.random() * 100),
  };
}

export async function RevalidatableComponent() {
  "use cache";
  const data = await fetchRevalidatableData();
  return (
    <div className="rounded-lg border-2 border-purple-500/50 bg-purple-500/10 p-4">
      <div className="mb-2 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-purple-500"></div>
        <h3 className="font-semibold">Cached Data</h3>
      </div>
      <div className="mt-3 space-y-1 text-xs">
        <p>
          <strong>Message:</strong> {data.message}
        </p>
        <p>
          <strong>Timestamp:</strong> {data.timestamp}
        </p>
        <p>
          <strong>Version:</strong> {data.version}
        </p>
      </div>
    </div>
  );
}

export function RevalidationDemo() {
  return (
    <div className="space-y-4">
      <Suspense
        fallback={
          <div className="rounded-lg border-2 border-purple-500/50 bg-purple-500/10 p-4">
            <div className="animate-pulse space-y-2">
              <div className="h-4 w-32 bg-muted rounded"></div>
              <div className="h-3 w-full bg-muted rounded"></div>
            </div>
          </div>
        }
      >
        <RevalidatableComponent />
      </Suspense>

      <form action={revalidateCacheAction} className="flex gap-2">
        <Button type="submit" variant="outline" size="sm">
          Revalidate Cache
        </Button>
        <p className="text-xs text-muted-foreground self-center">
          Click to force refresh the cached data above
        </p>
      </form>

      <div className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
        <p className="font-medium mb-1">What happens:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            The Server Action calls <code>revalidatePath()</code>
          </li>
          <li>The cache for this route is invalidated</li>
          <li>Next render fetches fresh data</li>
          <li>New timestamp and version will appear</li>
        </ul>
      </div>
    </div>
  );
}
