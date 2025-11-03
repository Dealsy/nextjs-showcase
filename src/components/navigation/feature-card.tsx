import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Feature } from "@/utils/constants";

type FeatureCardProps = {
  feature: Feature;
};

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <Link href={feature.path} className="block h-full">
      <Card className="h-full transition-all hover:shadow-md hover:scale-[1.02]">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-xl">{feature.title}</CardTitle>
            <Badge
              variant={feature.category === "nextjs" ? "default" : "secondary"}
            >
              {feature.category === "nextjs" ? "Next.js" : "React"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-base">
            {feature.description}
          </CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
