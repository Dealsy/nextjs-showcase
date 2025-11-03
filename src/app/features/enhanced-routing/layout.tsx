import { Suspense } from "react";

function LoadingFallback() {
  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        <p className="text-sm text-muted-foreground">Loading product page...</p>
        <p className="text-xs text-muted-foreground max-w-md text-center">
          Notice the delay? This simulates fetching data. Try prefetching by
          hovering over links first - the navigation will feel much faster!
        </p>
      </div>
    </div>
  );
}

export default function EnhancedRoutingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border-2 border-blue-500/50 bg-blue-500/10 p-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-500"></div>
          <h2 className="font-semibold">Shared Layout</h2>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          This layout is shared across all product pages. With Next.js 16's
          layout deduplication, this layout is only downloaded once when
          prefetching multiple product links, not once per link!
        </p>
      </div>
      <Suspense fallback={<LoadingFallback />}>{children}</Suspense>
    </div>
  );
}
