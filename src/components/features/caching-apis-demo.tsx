import { fetchTaggedData } from "@/app/actions/caching-apis-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export async function TaggedDataDisplay() {
  const data = await fetchTaggedData();

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium">{data.message}</p>
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold">Last updated:</span>{" "}
                {data.timestamp}
              </p>
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold">Value:</span> {data.value}
              </p>
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold">Cache Version:</span>{" "}
                {data.cacheVersion}
              </p>
            </div>
            <Badge variant="secondary" className="ml-4">
              Cached
            </Badge>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground">
              Cache Tags:
            </p>
            <div className="flex gap-2 flex-wrap">
              {data.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="font-mono text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground">
              <strong>💡 Tip:</strong> Try the actions below to see how
              different cache APIs affect this data. After updating, refresh the
              page to see the changes!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
