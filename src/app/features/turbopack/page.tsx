import CodeBlock from "@/components/showcase/code-block";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function TurbopackPage() {
  const configExample = `// next.config.ts
const nextConfig = {
  // Turbopack is now the default bundler
  // No configuration needed!
  
  // Optional: Enable file system caching for even faster dev experience
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;`;

  const webpackOptOut = `// To use webpack instead (if needed)
next dev --webpack
next build --webpack`;

  const fsCacheExample = `// Enable filesystem caching in development
// Stores compiler artifacts on disk between runs
const nextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
};`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Turbopack</h1>
        <p className="text-lg text-muted-foreground">
          Turbopack has reached stability and is now the default bundler for all
          Next.js projects. Experience 2-5× faster production builds and up to
          10× faster Fast Refresh.
        </p>
        <div className="mt-4 flex gap-2">
          <Badge variant="default">Stable</Badge>
          <Badge variant="secondary">Default</Badge>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Production Builds</CardTitle>
            <CardDescription>2-5× faster than webpack</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2-5×</div>
            <p className="text-sm text-muted-foreground mt-2">
              Faster production builds across projects of all sizes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fast Refresh</CardTitle>
            <CardDescription>Up to 10× faster than webpack</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">10×</div>
            <p className="text-sm text-muted-foreground mt-2">
              Near-instant updates during development
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
          <CardDescription>
            Turbopack is enabled by default - no configuration needed!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={configExample} language="tsx" showLineNumbers />
        </CardContent>
      </Card>

      {/* File System Caching */}
      <Card>
        <CardHeader>
          <CardTitle>File System Caching (Beta)</CardTitle>
          <CardDescription>
            Store compiler artifacts on disk for significantly faster compile
            times across restarts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={fsCacheExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Benefits:</strong> Especially noticeable in large
              projects. Internal Vercel apps have seen notable improvements in
              developer productivity.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Webpack Opt-out */}
      <Card>
        <CardHeader>
          <CardTitle>Using Webpack Instead</CardTitle>
          <CardDescription>
            For apps with custom webpack setups, you can still use webpack
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={webpackOptOut} language="bash" showLineNumbers />
          <div className="mt-4 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> While Turbopack is the default, webpack is
              still fully supported for projects that need it.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Adoption Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Adoption</CardTitle>
          <CardDescription>
            Rapid adoption across the Next.js ecosystem
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Development Sessions</span>
              <Badge variant="default">50%+</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Production Builds</span>
              <Badge variant="secondary">20%+</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Statistics from Next.js 15.3+ usage. Turbopack adoption continues
              to grow as developers experience the performance benefits.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Key Features */}
      <Card>
        <CardHeader>
          <CardTitle>Key Features</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>
              <strong>Zero Configuration:</strong> Works out of the box for all
              Next.js projects
            </li>
            <li>
              <strong>Backward Compatible:</strong> Supports all existing
              Next.js features
            </li>
            <li>
              <strong>Incremental Compilation:</strong> Only rebuilds what
              changed
            </li>
            <li>
              <strong>Fast Refresh:</strong> Near-instant feedback during
              development
            </li>
            <li>
              <strong>File System Caching:</strong> Optional beta feature for
              even faster startups
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
