import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Product {id}</h1>
          <p className="text-muted-foreground mt-2">
            This is a product detail page demonstrating enhanced routing
            features.
          </p>
        </div>
        <Link href="/features/enhanced-routing">
          <Button variant="outline">← Back to Demo</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
          <CardDescription>Product ID: {id}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Product Information</h3>
              <p className="text-sm text-muted-foreground">
                This page demonstrates how Next.js 16's enhanced routing works
                with layout deduplication. When you prefetched this page by
                hovering over the link, the shared layout was only downloaded
                once and reused across all product pages.
              </p>
            </div>

            <div className="rounded-lg bg-muted/50 p-4">
              <h4 className="font-semibold mb-2 text-sm">Network Tab Tip:</h4>
              <p className="text-xs text-muted-foreground">
                Check your browser's Network tab (DevTools). You'll notice that
                when prefetching multiple product links, the layout.js chunk is
                only downloaded once, not once per link. This dramatically
                reduces the network transfer size!
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-semibold text-sm mb-1">Price</h4>
                <p className="text-2xl font-bold">
                  ${(parseInt(id) * 10).toFixed(2)}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Stock</h4>
                <p className="text-lg">{100 - parseInt(id)} units</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Try More Products</CardTitle>
          <CardDescription>
            Navigate to other products to see layout deduplication in action
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 20 }, (_, i) => {
              const productId = (i + 1).toString();
              return (
                <Link
                  key={productId}
                  href={`/features/enhanced-routing/product/${productId}`}
                  className="rounded-lg border bg-card p-2 text-center text-sm transition-colors hover:bg-accent"
                >
                  {productId}
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
