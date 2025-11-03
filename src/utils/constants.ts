export type FeatureCategory = "nextjs" | "react";

export type Feature = {
  id: string;
  title: string;
  description: string;
  category: FeatureCategory;
  path: string;
  icon?: string;
};

export const features: Feature[] = [
  {
    id: "cache-components",
    title: "Cache Components",
    description:
      "Explicit caching with the 'use cache' directive and Partial Pre-Rendering (PPR)",
    category: "nextjs",
    path: "/features/cache-components",
  },
  {
    id: "proxy",
    title: "Proxy (formerly Middleware)",
    description:
      "Network boundary clarification with proxy.ts replacing middleware.ts",
    category: "nextjs",
    path: "/features/proxy",
  },
  {
    id: "enhanced-routing",
    title: "Enhanced Routing",
    description:
      "Layout deduplication and incremental prefetching for faster navigation",
    category: "nextjs",
    path: "/features/enhanced-routing",
  },
  {
    id: "caching-apis",
    title: "Improved Caching APIs",
    description:
      "updateTag() and revalidateTag() with cacheLife profiles for better cache control",
    category: "nextjs",
    path: "/features/caching-apis",
  },
  {
    id: "turbopack",
    title: "Turbopack",
    description:
      "Default bundler with 2-5x faster builds and up to 10x faster Fast Refresh",
    category: "nextjs",
    path: "/features/turbopack",
  },
  {
    id: "activity",
    title: "Activity Component",
    description:
      "Control visibility and pre-render hidden content with the Activity component",
    category: "react",
    path: "/features/activity",
  },
  {
    id: "use-effect-event",
    title: "useEffectEvent Hook",
    description:
      "Event handlers in effects without re-runs, improving dependency management",
    category: "react",
    path: "/features/use-effect-event",
  },
  {
    id: "view-transitions",
    title: "View Transitions",
    description:
      "Smooth page transitions and shared element animations between routes",
    category: "react",
    path: "/features/view-transitions",
  },
];

export const nextjsFeatures = features.filter((f) => f.category === "nextjs");
export const reactFeatures = features.filter((f) => f.category === "react");
