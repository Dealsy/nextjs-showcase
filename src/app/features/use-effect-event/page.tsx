import { UseEffectEventDemo } from "@/components/features/use-effect-event-demo";
import CodeBlock from "@/components/showcase/code-block";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function UseEffectEventPage() {
  const basicExample = `import { useEffect, useEffectEvent } from "react";

function ChatRoom({ roomId, onMessage }) {
  // useEffectEvent creates a stable reference that doesn't trigger re-runs
  const onMessageEvent = useEffectEvent(onMessage);

  useEffect(() => {
    const connection = createConnection(roomId);
    connection.on("message", onMessageEvent);
    
    return () => connection.disconnect();
  }, [roomId]); // onMessageEvent not in dependencies!

  return <div>Chat Room {roomId}</div>;
}`;

  const comparisonExample = `// ❌ OLD WAY: onMessage in dependencies causes re-runs
useEffect(() => {
  const connection = createConnection(roomId);
  connection.on("message", onMessage);
  return () => connection.disconnect();
}, [roomId, onMessage]); // Re-runs when onMessage changes

// ✅ NEW WAY: useEffectEvent avoids re-runs
const onMessageEvent = useEffectEvent(onMessage);
useEffect(() => {
  const connection = createConnection(roomId);
  connection.on("message", onMessageEvent);
  return () => connection.disconnect();
}, [roomId]); // Only re-runs when roomId changes`;

  const windowResizeExample = `import { useEffect, useEffectEvent, useState } from "react";

function WindowSizeTracker() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  
  // Stable reference that always uses latest setSize
  const handleResize = useEffectEvent(() => {
    setSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  });

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial size
    
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty deps - never re-runs

  return <div>Window: {size.width} x {size.height}</div>;
}`;

  const subscriptionExample = `import { useEffect, useEffectEvent, useState } from "react";

function DataSubscription({ userId }) {
  const [data, setData] = useState(null);
  
  // Always uses latest setData without causing re-runs
  const handleData = useEffectEvent((newData) => {
    setData(newData);
  });

  useEffect(() => {
    const subscription = subscribeToData(userId, handleData);
    return () => subscription.unsubscribe();
  }, [userId]); // Only re-subscribes when userId changes

  return <div>{data ? JSON.stringify(data) : "Loading..."}</div>;
}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">useEffectEvent Hook</h1>
        <p className="text-lg text-muted-foreground">
          React 19.2 introduces{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            useEffectEvent
          </code>
          , a hook that lets you use event handlers in effects without causing
          re-runs. This solves the common problem of including callback
          functions in dependency arrays.
        </p>
      </div>

      {/* Live Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Interactive Demo</CardTitle>
          <CardDescription>
            Compare useEffectEvent with traditional useEffect patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UseEffectEventDemo />
        </CardContent>
      </Card>

      {/* Basic Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Usage</CardTitle>
          <CardDescription>
            Use useEffectEvent to create stable event handler references
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={basicExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-green-500/10 border border-green-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Key Benefit:</strong> <code>useEffectEvent</code> creates
              a stable reference to the callback function. The effect only
              re-runs when <code>roomId</code> changes, not when
              <code>onMessage</code> changes. However, the event handler always
              uses the latest
              <code>onMessage</code> function.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Before vs After</CardTitle>
          <CardDescription>
            See how useEffectEvent eliminates unnecessary re-runs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={comparisonExample} language="tsx" showLineNumbers />
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p>
              <strong>Problem Solved:</strong> Previously, including callback
              functions in dependency arrays would cause effects to re-run every
              time the callback reference changed, even if the logic didn't
              require it.
            </p>
            <p>
              <strong>Solution:</strong> <code>useEffectEvent</code> provides a
              stable reference that doesn't need to be in the dependency array,
              but always uses the latest function when called.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Window Resize */}
      <Card>
        <CardHeader>
          <CardTitle>Window Resize Example</CardTitle>
          <CardDescription>
            Perfect for event listeners that shouldn't re-run
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={windowResizeExample}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-4 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Use Case:</strong> Event listeners like window resize,
              scroll, or keyboard events typically only need to be set up once.{" "}
              <code>useEffectEvent</code> ensures the handler always uses the
              latest state setters without causing the effect to re-run.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Subscription Pattern */}
      <Card>
        <CardHeader>
          <CardTitle>Data Subscription Pattern</CardTitle>
          <CardDescription>
            Ideal for subscriptions that depend on props but use callbacks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={subscriptionExample}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-4 rounded-lg bg-purple-500/10 border border-purple-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Pattern:</strong> When subscribing to data streams or
              WebSocket connections, you want to re-subscribe when the
              subscription key (like userId) changes, but you don't want to
              re-subscribe when the data handler changes.{" "}
              <code>useEffectEvent</code> is perfect for this.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle>Best Practices</CardTitle>
          <CardDescription>
            When and how to use useEffectEvent effectively
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">
                ✅ Use useEffectEvent when:
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>You need to use a callback function in an effect</li>
                <li>
                  The callback reference changes frequently but logic shouldn't
                  re-run
                </li>
                <li>
                  You want to avoid including callbacks in dependency arrays
                </li>
                <li>Setting up event listeners or subscriptions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">
                ❌ Don't use useEffectEvent when:
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>
                  The callback should trigger effect re-runs (use regular
                  dependency array)
                </li>
                <li>
                  You need synchronous access to the latest value (use refs
                  instead)
                </li>
                <li>The callback doesn't come from props or parent state</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
