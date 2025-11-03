import { ActivityDemo } from "@/components/features/activity-demo";
import CodeBlock from "@/components/showcase/code-block";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ActivityPage() {
  const basicExample = `import { Activity } from "react";

function MyComponent() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div>
      <button onClick={() => setIsActive(!isActive)}>
        Toggle Activity
      </button>
      
      <Activity active={isActive}>
        <ExpensiveComponent />
      </Activity>
    </div>
  );
}`;

  const priorityExample = `import { Activity } from "react";

function Dashboard() {
  return (
    <div>
      {/* High priority - always rendered */}
      <Activity active={true} priority="high">
        <MainContent />
      </Activity>
      
      {/* Low priority - only rendered when active */}
      <Activity active={showSidebar} priority="low">
        <Sidebar />
      </Activity>
    </div>
  );
}`;

  const preRenderExample = `import { Activity } from "react";

function TabPanel() {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <div>
      {/* Pre-render hidden tabs for instant switching */}
      <Activity active={activeTab === "tab1"} preRender>
        <Tab1Content />
      </Activity>
      
      <Activity active={activeTab === "tab2"} preRender>
        <Tab2Content />
      </Activity>
    </div>
  );
}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Activity Component</h1>
        <p className="text-lg text-muted-foreground">
          React 19.2 introduces the{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">Activity</code>{" "}
          component for controlling visibility and pre-rendering hidden content.
          This allows you to optimize rendering by prioritizing active content
          while still preparing inactive content for instant display.
        </p>
      </div>

      {/* Live Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Interactive Demo</CardTitle>
          <CardDescription>
            Toggle activities to see how Activity component controls visibility
            and rendering
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ActivityDemo />
        </CardContent>
      </Card>

      {/* Basic Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Usage</CardTitle>
          <CardDescription>
            Control component visibility with the active prop
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={basicExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Key Point:</strong> The <code>Activity</code> component
              accepts an <code>active</code> prop that controls whether its
              children are rendered. When <code>active</code> is{" "}
              <code>false</code>, the component can be hidden from the DOM while
              still being pre-rendered for instant display when activated.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Priority */}
      <Card>
        <CardHeader>
          <CardTitle>Priority Management</CardTitle>
          <CardDescription>
            Use priority to control rendering order and resource allocation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={priorityExample} language="tsx" showLineNumbers />
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p>
              <strong>Priority Levels:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <code>priority="high"</code> - Always rendered, prioritized for
                performance
              </li>
              <li>
                <code>priority="low"</code> - Only rendered when active, can be
                deferred
              </li>
              <li>
                <code>priority="medium"</code> - Balanced rendering (default)
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Pre-rendering */}
      <Card>
        <CardHeader>
          <CardTitle>Pre-rendering Hidden Content</CardTitle>
          <CardDescription>
            Use preRender to render inactive content for instant switching
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={preRenderExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Performance Benefit:</strong> When <code>preRender</code>{" "}
              is enabled, inactive Activity components are rendered but hidden
              from view. This allows instant switching between tabs or views
              without waiting for rendering, improving perceived performance.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Use Cases */}
      <Card>
        <CardHeader>
          <CardTitle>Common Use Cases</CardTitle>
          <CardDescription>
            When to use Activity component in your applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Tab Panels</h4>
              <p className="text-sm text-muted-foreground">
                Pre-render all tabs but only show the active one. Users can
                switch between tabs instantly without waiting for content to
                render.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Modal Dialogs</h4>
              <p className="text-sm text-muted-foreground">
                Pre-render modal content so it appears instantly when opened,
                while keeping it hidden when inactive to avoid layout shifts.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Sidebars & Drawers</h4>
              <p className="text-sm text-muted-foreground">
                Use priority to ensure main content renders first, while sidebar
                content can be deferred until needed.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Conditional Views</h4>
              <p className="text-sm text-muted-foreground">
                Optimize rendering of conditional content by prioritizing active
                views and deferring inactive ones.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
