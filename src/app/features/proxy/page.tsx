import {
  MiddlewareVsProxyDemo,
  ProxyComparisonDemo,
} from "@/components/features/proxy-demo";
import CodeBlock from "@/components/showcase/code-block";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProxyPage() {
  const proxyExample = `import { NextRequest, NextResponse } from "next/server";

export default function proxy(request: NextRequest) {
  // Redirect example
  if (request.nextUrl.pathname === "/old-path") {
    return NextResponse.redirect(new URL("/new-path", request.url));
  }

  // Header modification
  const response = NextResponse.next();
  response.headers.set("X-Custom-Header", "value");
  
  return response;
}`;

  const middlewareComparison = `// OLD: middleware.ts (deprecated)
export function middleware(request: NextRequest) {
  // ... logic
}

// NEW: proxy.ts
export default function proxy(request: NextRequest) {
  // ... same logic, clearer naming
}`;

  const advancedExample = `export default function proxy(request: NextRequest) {
  // A/B testing
  const variant = request.cookies.get("ab-test")?.value || "default";
  
  // Geo-based routing
  const country = request.geo?.country;
  if (country === "US") {
    return NextResponse.rewrite(new URL("/us", request.url));
  }

  // Authentication check
  const token = request.cookies.get("auth-token");
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Proxy (formerly Middleware)</h1>
        <p className="text-lg text-muted-foreground">
          Next.js 16 replaces{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            middleware.ts
          </code>{" "}
          with{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">proxy.ts</code>{" "}
          to make the app's network boundary explicit. The proxy runs on the
          Node.js runtime and provides clearer naming for request interception.
        </p>
      </div>

      {/* Comparison Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Middleware vs Proxy</CardTitle>
          <CardDescription>
            Compare the deprecated middleware.ts with the new proxy.ts approach
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MiddlewareVsProxyDemo />
        </CardContent>
      </Card>

      {/* Migration Guide */}
      <Card>
        <CardHeader>
          <CardTitle>Migration from Middleware</CardTitle>
          <CardDescription>
            The migration is straightforward - just rename the file and function
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={middlewareComparison}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> The <code>middleware.ts</code> file is
              still available for Edge runtime use cases, but it is deprecated
              and will be removed in a future version.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Basic Example */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Proxy Example</CardTitle>
          <CardDescription>
            Simple redirect and header modification examples
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock code={proxyExample} language="tsx" showLineNumbers />
          <div className="pt-4 border-t">
            <ProxyComparisonDemo />
          </div>
        </CardContent>
      </Card>

      {/* Advanced Example */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Use Cases</CardTitle>
          <CardDescription>
            A/B testing, geo-based routing, and authentication checks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={advancedExample} language="tsx" showLineNumbers />
        </CardContent>
      </Card>

      {/* Key Changes */}
      <Card>
        <CardHeader>
          <CardTitle>Key Changes</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>
              <strong>Clearer Naming:</strong> "proxy" better describes the
              network boundary concept
            </li>
            <li>
              <strong>Node.js Runtime:</strong> Runs on Node.js runtime for
              better compatibility
            </li>
            <li>
              <strong>Predictable Behavior:</strong> Single, predictable runtime
              for request interception
            </li>
            <li>
              <strong>Edge Runtime:</strong> Still available via deprecated
              middleware.ts for edge-specific use cases
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Implementation Note */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Note</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This project includes a{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              proxy.ts
            </code>{" "}
            file at the root level that demonstrates A/B testing and header
            modification. Check it out to see a working example!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
