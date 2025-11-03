"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProxyComparisonDemo() {
  const [requestPath, setRequestPath] = useState("/old-path");
  const [responseHeaders, setResponseHeaders] = useState<
    Record<string, string>
  >({});
  const [redirected, setRedirected] = useState(false);

  const handleRequest = (path: string) => {
    setRequestPath(path);
    setRedirected(false);
    setResponseHeaders({});

    // Simulate proxy logic
    if (path === "/old-path") {
      setRedirected(true);
      setTimeout(() => {
        setResponseHeaders({
          "X-Custom-Header": "redirected-by-proxy",
          Location: "/new-path",
        });
      }, 500);
    } else {
      setTimeout(() => {
        setResponseHeaders({
          "X-Custom-Header": "modified-by-proxy",
        });
      }, 500);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          variant={requestPath === "/old-path" ? "default" : "outline"}
          size="sm"
          onClick={() => handleRequest("/old-path")}
        >
          Test /old-path
        </Button>
        <Button
          variant={requestPath === "/other-path" ? "default" : "outline"}
          size="sm"
          onClick={() => handleRequest("/other-path")}
        >
          Test /other-path
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle>Request</CardTitle>
              <Badge variant="outline">Incoming</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 font-mono text-sm">
              <div>
                <span className="text-muted-foreground">Path:</span>{" "}
                <code className="rounded bg-muted px-1">{requestPath}</code>
              </div>
              <div>
                <span className="text-muted-foreground">Method:</span> GET
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle>Response</CardTitle>
              {redirected ? (
                <Badge variant="destructive">Redirected</Badge>
              ) : (
                <Badge variant="default">Modified</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {Object.keys(responseHeaders).length > 0 ? (
              <div className="space-y-2 font-mono text-sm">
                {Object.entries(responseHeaders).map(([key, value]) => (
                  <div key={key}>
                    <span className="text-muted-foreground">{key}:</span>{" "}
                    <code className="rounded bg-muted px-1">{value}</code>
                  </div>
                ))}
                {redirected && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    → Would redirect to /new-path
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Click a button to test
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function MiddlewareVsProxyDemo() {
  return (
    <Tabs defaultValue="old" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="old" className="flex items-center gap-2">
          <Badge variant="destructive">Deprecated</Badge>
          <span>middleware.ts</span>
        </TabsTrigger>
        <TabsTrigger value="new" className="flex items-center gap-2">
          <Badge variant="default">New</Badge>
          <span>proxy.ts</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="old" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Old: middleware.ts</CardTitle>
            <CardDescription>
              Edge runtime (deprecated, will be removed in future)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-muted/50 p-4 font-mono text-sm">
              <div className="text-muted-foreground">{"// middleware.ts"}</div>
              <div className="mt-2">
                <div>
                  export function middleware(request: NextRequest) {"{"}
                </div>
                <div className="ml-4">{"// Edge runtime"}</div>
                <div className="ml-4">{"// Request interception logic"}</div>
                <div>{"}"}</div>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-destructive/20 bg-destructive/10 p-3">
              <p className="text-sm text-destructive">
                ⚠️ Limited Node.js APIs available in Edge runtime
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="new" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>New: proxy.ts</CardTitle>
            <CardDescription>
              Node.js runtime (recommended, clearer naming)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-muted/50 p-4 font-mono text-sm">
              <div className="text-muted-foreground">{"// proxy.ts"}</div>
              <div className="mt-2">
                <div>
                  export default function proxy(request: NextRequest) {"{"}
                </div>
                <div className="ml-4">{"// Node.js runtime"}</div>
                <div className="ml-4">{"// Full Node.js APIs available"}</div>
                <div className="ml-4">{"// Same logic, clearer naming"}</div>
                <div>{"}"}</div>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-green-500/20 bg-green-500/10 p-3">
              <p className="text-sm text-green-600 dark:text-green-400">
                ✓ Full Node.js compatibility
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
