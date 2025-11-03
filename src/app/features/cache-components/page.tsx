import { revalidateCacheAction } from "@/app/actions/cache-actions";
import { BasicCacheDemo } from "@/components/features/basic-cache-demo";
import { CacheDemo } from "@/components/features/cache-demo";
import { PPRDemo } from "@/components/features/ppr-demo";
import { RevalidationDemo } from "@/components/features/revalidation-demo";
import CodeBlock from "@/components/showcase/code-block";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CacheComponentsPage() {
  const basicExample = `async function fetchData() {
  const res = await fetch("https://api.example.com/data", {
    next: { tags: ["data"] },
  });
  return res.json();
}

export default async function CachedComponent() {
  "use cache";
  const data = await fetchData();
  return <div>{/* Render data */}</div>;
}`;

  const pprExample = `import { Suspense } from "react";

async function CachedData() {
  "use cache";
  const data = await fetchData();
  return <div>{data}</div>;
}

export default function Page() {
  return (
    <div>
      <h1>Static Content</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <CachedData />
      </Suspense>
    </div>
  );
}`;

  const serverActionExample = `"use server";

import { revalidatePath } from "next/cache";

export async function revalidateCacheAction() {
  revalidatePath("/features/cache-components");
  return { success: true };
}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Cache Components</h1>
        <p className="text-lg text-muted-foreground">
          Next.js 16 introduces Cache Components with the explicit{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            "use cache"
          </code>{" "}
          directive, enabling Partial Pre-Rendering (PPR) and more flexible
          caching strategies. Unlike implicit caching, this is entirely opt-in
          and explicit.
        </p>
      </div>

      {/* Interactive Demo */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Live Demo</CardTitle>
              <CardDescription>
                Compare cached vs non-cached components. The cached component
                will reuse the same data on navigation, while the dynamic one
                fetches fresh data each time.
              </CardDescription>
            </div>
            <form action={revalidateCacheAction}>
              <Button type="submit" variant="outline" size="sm">
                Revalidate Cache
              </Button>
            </form>
          </div>
        </CardHeader>
        <CardContent>
          <CacheDemo />
        </CardContent>
      </Card>

      {/* Basic Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Usage</CardTitle>
          <CardDescription>
            Use the "use cache" directive inside an async Server Component
            function to cache its output.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock code={basicExample} language="tsx" showLineNumbers />
          <div className="pt-4 border-t">
            <BasicCacheDemo />
          </div>
        </CardContent>
      </Card>

      {/* PPR Example */}
      <Card>
        <CardHeader>
          <CardTitle>Partial Pre-Rendering (PPR)</CardTitle>
          <CardDescription>
            Combine cached components with Suspense boundaries to enable PPR.
            The static shell renders immediately while dynamic parts load.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock code={pprExample} language="tsx" showLineNumbers />
          <div className="pt-4 border-t">
            <PPRDemo />
          </div>
        </CardContent>
      </Card>

      {/* Server Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Cache Revalidation</CardTitle>
          <CardDescription>
            Use Server Actions to revalidate cached data when needed, such as
            after a form submission or data update.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            code={serverActionExample}
            language="tsx"
            showLineNumbers
          />
          <div className="pt-4 border-t">
            <RevalidationDemo />
          </div>
        </CardContent>
      </Card>

      {/* Key Benefits */}
      <Card>
        <CardHeader>
          <CardTitle>Key Benefits</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>
              <strong>Explicit Caching:</strong> No more guessing what's cached
              - it's opt-in and clear
            </li>
            <li>
              <strong>Partial Pre-Rendering:</strong> Combine static and dynamic
              content seamlessly
            </li>
            <li>
              <strong>Automatic Cache Keys:</strong> The compiler generates
              cache keys automatically
            </li>
            <li>
              <strong>Better DX:</strong> All dynamic code executes at request
              time by default
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
