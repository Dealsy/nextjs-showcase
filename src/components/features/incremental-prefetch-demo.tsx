"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function IncrementalPrefetchDemo() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [prefetchedLinks, setPrefetchedLinks] = useState<Set<string>>(
    new Set(),
  );
  const [cancelledLinks, setCancelledLinks] = useState<Set<string>>(new Set());
  const [prefetchStartTime, setPrefetchStartTime] = useState<
    Map<string, number>
  >(new Map());

  const products = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
  }));

  useEffect(() => {
    // Simulate prefetch tracking
    if (hoveredLink) {
      // Remove from cancelled when hovering again
      setCancelledLinks((prev) => {
        const next = new Set(prev);
        next.delete(hoveredLink);
        return next;
      });

      // Track when prefetch started
      setPrefetchStartTime((prev) =>
        new Map(prev).set(hoveredLink, Date.now()),
      );

      // Simulate prefetch completing after a delay
      const timer = setTimeout(() => {
        setPrefetchedLinks((prev) => new Set(prev).add(hoveredLink));
      }, 500); // Increased to 500ms to make it more visible
      return () => clearTimeout(timer);
    }
  }, [hoveredLink]);

  const handleMouseLeave = (productId: string) => {
    const startTime = prefetchStartTime.get(productId);
    const now = Date.now();

    // If prefetch completed before leaving, mark as cached (remove from cancelled)
    if (prefetchedLinks.has(productId)) {
      setCancelledLinks((prev) => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    } else if (startTime && now - startTime < 500) {
      // If left quickly before prefetch completed, mark as cancelled
      setCancelledLinks((prev) => new Set(prev).add(productId));
      // Don't add to prefetched if it was cancelled
      setPrefetchedLinks((prev) => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }
    setHoveredLink(null);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-muted/50 p-4">
        <p className="text-sm font-medium mb-2">Interactive Demo:</p>
        <ol className="list-decimal list-inside space-y-1 text-xs text-muted-foreground">
          <li>Hover over links below - they'll prefetch automatically</li>
          <li>Move your mouse away - prefetch cancels (simulated)</li>
          <li>Scroll the links out of view - prefetch cancels</li>
          <li>Check Network tab in DevTools to see real prefetching</li>
        </ol>
      </div>

      <div className="grid grid-cols-3 gap-2 md:grid-cols-4 lg:grid-cols-6">
        {products.map((product) => {
          const productId = product.id.toString();
          const isHovered = hoveredLink === productId;
          const isPrefetched = prefetchedLinks.has(productId);
          const isCancelled = cancelledLinks.has(productId);

          return (
            <div key={product.id} className="relative">
              <Link
                href={`/features/enhanced-routing/product/${product.id}`}
                className={`block rounded-lg border p-3 text-center text-sm transition-all ${
                  isHovered
                    ? "border-primary bg-primary/10 scale-105"
                    : isPrefetched && !isCancelled
                      ? "border-green-500/50 bg-green-500/5"
                      : "border-border bg-card hover:bg-accent"
                }`}
                onMouseEnter={() => {
                  setHoveredLink(productId);
                }}
                onMouseLeave={() => {
                  handleMouseLeave(productId);
                }}
              >
                {product.name}
              </Link>
              {isHovered && !isPrefetched && (
                <Badge
                  variant="default"
                  className="absolute -top-2 -right-2 h-5 text-xs animate-in fade-in slide-in-from-top-1"
                >
                  Prefetching...
                </Badge>
              )}
              {isPrefetched && !isHovered && !isCancelled && (
                <Badge
                  variant="secondary"
                  className="absolute -top-2 -right-2 h-5 text-xs bg-green-500 text-white"
                >
                  ✓ Cached
                </Badge>
              )}
              {isCancelled && !isHovered && (
                <Badge
                  variant="outline"
                  className="absolute -top-2 -right-2 h-5 text-xs"
                >
                  Cancelled
                </Badge>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Hover State</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
                <span className="text-xs text-muted-foreground">
                  Active prefetch
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Link is being prefetched when hovered
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Cached State</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-secondary"></div>
                <span className="text-xs text-muted-foreground">
                  Prefetched & cached
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Data is in cache, ready for instant navigation
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Cancelled State</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full border-2"></div>
                <span className="text-xs text-muted-foreground">
                  Prefetch cancelled
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Request cancelled when link left viewport
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-lg border-2 border-blue-500/50 bg-blue-500/10 p-4">
        <h3 className="font-semibold mb-2 text-sm">Network Tab Tip:</h3>
        <p className="text-xs text-muted-foreground">
          Open DevTools → Network tab and filter by "JS" or "HTML". Hover over
          multiple links and watch:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          <li>Prefetch requests appear when hovering</li>
          <li>Requests cancel when you move away (check "Status" column)</li>
          <li>Only missing chunks are fetched, not entire pages</li>
          <li>Shared layouts are only downloaded once</li>
        </ul>
      </div>
    </div>
  );
}
