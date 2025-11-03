import Link from "next/link";
import { IncrementalPrefetchDemo } from "@/components/features/incremental-prefetch-demo";
import CodeBlock from "@/components/showcase/code-block";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function EnhancedRoutingPage() {
  const layoutDeduplicationExample = `// Layout structure
app/
  layout.tsx          // Shared layout
  products/
    layout.tsx         // Products layout
    [id]/
      page.tsx         // Product detail page

// When prefetching multiple product links:
// OLD: Downloads layout 50 times (one per link)
// NEW: Downloads layout once, shares across all links`;

  const prefetchExample = `import Link from "next/link";

// Links automatically prefetch on hover or viewport entry
export default function ProductGrid() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {products.map((product) => (
        <Link 
          key={product.id} 
          href={\`/products/\${product.id}\`}
          // Prefetch behavior:
          // - Cancels when link leaves viewport
          // - Prioritizes on hover
          // - Re-prefetches on cache invalidation
        >
          <ProductCard product={product} />
        </Link>
      ))}
    </div>
  );
}`;

  // Generate demo product links
  const demoProducts = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Enhanced Routing</h1>
        <p className="text-lg text-muted-foreground">
          Next.js 16 includes a complete overhaul of the routing and navigation
          system, featuring layout deduplication and incremental prefetching for
          dramatically faster page transitions.
        </p>
      </div>

      {/* Layout Deduplication Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Layout Deduplication</CardTitle>
          <CardDescription>
            When prefetching multiple URLs with a shared layout, the layout is
            downloaded once instead of separately for each Link. This
            dramatically reduces network transfer size.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={layoutDeduplicationExample}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-6">
            <p className="mb-4 text-sm font-medium">Try it yourself:</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-5">
              {demoProducts.map((product) => (
                <Link
                  key={product.id}
                  prefetch={true}
                  href={`/features/enhanced-routing/product/${product.id}`}
                  className="rounded-lg border bg-card p-3 text-center text-sm transition-colors hover:bg-accent hover:border-primary"
                >
                  {product.name}
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-muted/50 p-4">
              <p className="text-sm font-medium mb-2">How to test:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs text-muted-foreground">
                <li>
                  Open your browser's DevTools (F12) and go to the Network tab
                </li>
                <li>Hover over multiple product links above</li>
                <li>
                  Watch for prefetch requests - you'll see{" "}
                  <code className="bg-muted px-1 rounded">layout.js</code> only
                  downloaded once
                </li>
                <li>Click any link to see the actual product page</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Incremental Prefetching */}
      <Card>
        <CardHeader>
          <CardTitle>Incremental Prefetching</CardTitle>
          <CardDescription>
            Next.js only prefetches parts not already in cache, rather than
            entire pages
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock code={prefetchExample} language="tsx" showLineNumbers />
          <div className="pt-4 border-t">
            <IncrementalPrefetchDemo />
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <strong>Smart Prefetching:</strong> Cancels requests when the link
              leaves the viewport
            </p>
            <p>
              <strong>Priority Management:</strong> Prioritizes link prefetching
              on hover or when re-entering the viewport
            </p>
            <p>
              <strong>Cache Awareness:</strong> Re-prefetches links when their
              data is invalidated
            </p>
            <p>
              <strong>Incremental:</strong> Only fetches missing parts, not
              entire pages
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Performance Benefits */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Benefits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border bg-muted/50 p-4">
              <h3 className="mb-2 font-semibold">Before</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>Layout downloaded 50 times for 50 product links</li>
                <li>Full page prefetch even if parts are cached</li>
                <li>No cancellation on scroll</li>
                <li>Large network transfer sizes</li>
              </ul>
            </div>
            <div className="rounded-lg border bg-green-500/10 p-4">
              <h3 className="mb-2 font-semibold">After</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>Layout downloaded once, shared across all links</li>
                <li>Only missing parts are prefetched</li>
                <li>Automatic cancellation on viewport exit</li>
                <li>Dramatically reduced transfer sizes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
