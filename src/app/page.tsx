import FeatureCard from "@/components/navigation/feature-card";
import { Badge } from "@/components/ui/badge";
import { nextjsFeatures, reactFeatures } from "@/utils/constants";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
            Next.js 16 & React 19.2
            <br />
            <span className="text-primary">Feature Showcase</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Explore the latest features and improvements in Next.js 16 and React
            19.2 through interactive demonstrations and examples.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="default" className="text-sm">
              Next.js 16
            </Badge>
            <Badge variant="secondary" className="text-sm">
              React 19.2
            </Badge>
            <Badge variant="outline" className="text-sm">
              Turbopack
            </Badge>
            <Badge variant="outline" className="text-sm">
              Cache Components
            </Badge>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="pb-8">
        {/* Next.js Features */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-3">
            <h2 className="text-2xl font-semibold">Next.js 16 Features</h2>
            <Badge variant="default">{nextjsFeatures.length}</Badge>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {nextjsFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>

        {/* React Features */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <h2 className="text-2xl font-semibold">React 19.2 Features</h2>
            <Badge variant="secondary">{reactFeatures.length}</Badge>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reactFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
