import {
  ListReorderDemo,
  SuspenseViewTransitionDemo,
  ViewTransitionsDemo,
} from "@/components/features/view-transitions-demo";
import CodeBlock from "@/components/showcase/code-block";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ViewTransitionsPage() {
  const basicExample = `import { ViewTransition, useState, startTransition } from "react";

function Page() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div>
      <button onClick={() => {
        startTransition(() => {
          setShowContent(!showContent);
        });
      }}>
        Toggle Content
      </button>
      
      {showContent && (
        <ViewTransition>
          <div className="content">
            <h1>My Page</h1>
            <p>Content with smooth transitions</p>
          </div>
        </ViewTransition>
      )}
    </div>
  );
}`;

  const sharedElementExample = `import { ViewTransition, useState, startTransition } from "react";

function ProductCard({ product, onSelect }) {
  return (
    <button onClick={() => onSelect(product.id)}>
      <ViewTransition name={\`product-\${product.id}\`}>
        <div className="card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
        </div>
      </ViewTransition>
    </button>
  );
}

function ProductDetail({ product }) {
  return (
    <ViewTransition name={\`product-\${product.id}\`}>
      <div className="detail">
        <img src={product.image} alt={product.name} />
        <h1>{product.name}</h1>
      </div>
    </ViewTransition>
  );
}

function ProductList({ products }) {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProduct = products.find(p => p.id === selectedId);

  const handleSelect = (id) => {
    startTransition(() => {
      setSelectedId(id);
    });
  };

  return (
    <div>
      {selectedId ? (
        <ProductDetail product={selectedProduct} />
      ) : (
        <div>
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}`;

  const cssExample = `/* CSS for view transitions */
::view-transition-old(root) {
  animation: fade-out 0.3s ease-out;
}

::view-transition-new(root) {
  animation: fade-in 0.3s ease-in;
}

::view-transition-old(product-image) {
  animation: scale-out 0.3s ease-out;
}

::view-transition-new(product-image) {
  animation: scale-in 0.3s ease-in;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fade-out {
  from { opacity: 1; }
  to { opacity: 0; }
}`;

  const suspenseExample = `import { ViewTransition, Suspense, use, useState, startTransition } from "react";

function fetchProduct(id) {
  return fetch(\`/api/products/\${id}\`).then(res => res.json());
}

function ProductContent({ productPromise }) {
  const product = use(productPromise);
  
  return (
    <ViewTransition>
      <div className="product-card">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
      </div>
    </ViewTransition>
  );
}

function ProductLoading() {
  return (
    <ViewTransition>
      <div className="product-card skeleton">
        <div className="h-8 w-48 bg-gray-200 animate-pulse" />
        <div className="h-4 w-full bg-gray-200 animate-pulse mt-2" />
      </div>
    </ViewTransition>
  );
}

function ProductViewer() {
  const [productPromise, setProductPromise] = useState(null);

  const loadProduct = (id) => {
    startTransition(() => {
      setProductPromise(fetchProduct(id));
    });
  };

  return (
    <div>
      <button onClick={() => loadProduct(1)}>Load Product 1</button>
      {productPromise && (
        <Suspense fallback={<ProductLoading />}>
          <ProductContent productPromise={productPromise} />
        </Suspense>
      )}
    </div>
  );
}`;

  const reorderExample = `import { ViewTransition, useState, startTransition } from "react";

function TaskItem({ task, onMoveUp, onMoveDown }) {
  return (
    <ViewTransition name={\`task-\${task.id}\`}>
      <div className="task-card">
        <h3>{task.title}</h3>
        <div>
          <button onClick={onMoveUp}>↑</button>
          <button onClick={onMoveDown}>↓</button>
        </div>
      </div>
    </ViewTransition>
  );
}

function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Task 1" },
    { id: 2, title: "Task 2" },
    { id: 3, title: "Task 3" },
  ]);

  const moveTask = (index, direction) => {
    startTransition(() => {
      setTasks(prev => {
        const newTasks = [...prev];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= newTasks.length) return prev;
        [newTasks[index], newTasks[newIndex]] = [
          newTasks[newIndex],
          newTasks[index],
        ];
        return newTasks;
      });
    });
  };

  return (
    <div>
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          task={task}
          onMoveUp={() => moveTask(index, "up")}
          onMoveDown={() => moveTask(index, "down")}
        />
      ))}
    </div>
  );
}`;

  const nextConfigExample = `// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true, // Enable View Transitions
  },
};

export default nextConfig;`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-4 text-4xl font-bold">View Transitions</h1>
        <p className="text-lg text-muted-foreground">
          React 19.2 introduces{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            ViewTransition
          </code>
          component for smooth page transitions and shared element animations.{" "}
          <strong>Critical:</strong> State updates must be wrapped in{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            startTransition
          </code>{" "}
          for ViewTransitions to activate. React automatically calls{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            startViewTransition
          </code>
          - you never call it yourself.
        </p>
      </div>

      {/* Live Demos */}
      <Card>
        <CardHeader>
          <CardTitle>Interactive Demos</CardTitle>
          <CardDescription>
            Explore different ViewTransition patterns and use cases
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="shared-element" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="shared-element">Shared Element</TabsTrigger>
              <TabsTrigger value="suspense">With Suspense</TabsTrigger>
              <TabsTrigger value="reorder">List Reorder</TabsTrigger>
            </TabsList>
            <TabsContent value="shared-element" className="mt-6">
              <ViewTransitionsDemo />
            </TabsContent>
            <TabsContent value="suspense" className="mt-6">
              <SuspenseViewTransitionDemo />
            </TabsContent>
            <TabsContent value="reorder" className="mt-6">
              <ListReorderDemo />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Basic Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Usage</CardTitle>
          <CardDescription>
            Wrap your content with ViewTransition for automatic transitions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={basicExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>How it works:</strong> The <code>ViewTransition</code>{" "}
              component wraps your content and activates when inserted/deleted
              within a <code>startTransition</code>. React automatically calls{" "}
              <code>startViewTransition</code> and coordinates with the
              browser's View Transition API. You must wrap state updates in{" "}
              <code>startTransition</code> for ViewTransitions to activate.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Shared Elements */}
      <Card>
        <CardHeader>
          <CardTitle>Shared Element Transitions</CardTitle>
          <CardDescription>
            Create smooth transitions for elements that persist across routes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock
            code={sharedElementExample}
            language="tsx"
            showLineNumbers
          />
          <div className="mt-4 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Shared Elements:</strong> By giving matching{" "}
              <code>name</code> props to
              <code>ViewTransition</code> components, React detects when one is
              deleted and another with the same name is inserted in the same
              transition. This creates a "share" transition where elements
              appear to move from one position to another. Perfect for image
              galleries, product cards, or any content that appears in multiple
              views. Remember to wrap state updates in{" "}
              <code>startTransition</code>!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Suspense Example */}
      <Card>
        <CardHeader>
          <CardTitle>ViewTransition with Suspense</CardTitle>
          <CardDescription>
            Smooth transitions when loading async data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={suspenseExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-green-500/10 border border-green-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Suspense Integration:</strong> ViewTransition works
              seamlessly with Suspense. When data loads, React transitions
              smoothly from the fallback UI to the loaded content. Both the
              loading state and the loaded content should be wrapped in
              ViewTransition with the same structure to create a smooth
              transition.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* List Reorder Example */}
      <Card>
        <CardHeader>
          <CardTitle>List Reordering</CardTitle>
          <CardDescription>
            Animate items as they reorder in a list
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={reorderExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-purple-500/10 border border-purple-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>List Animations:</strong> By giving each list item a
              unique but stable <code>name</code> prop based on its ID,
              ViewTransition can track items as they move positions. When you
              reorder the list, React detects which items changed position and
              animates them smoothly to their new locations.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* CSS Customization */}
      <Card>
        <CardHeader>
          <CardTitle>CSS Customization</CardTitle>
          <CardDescription>
            Customize transition animations with CSS
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={cssExample} language="css" showLineNumbers />
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p>
              <strong>CSS Pseudo-elements:</strong> React's View Transitions use
              the browser's native View Transition API, which provides CSS
              pseudo-elements for customization:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <code>::view-transition-old(root)</code> - The old view being
                transitioned out
              </li>
              <li>
                <code>::view-transition-new(root)</code> - The new view being
                transitioned in
              </li>
              <li>
                <code>::view-transition-old(name)</code> - Named transition for
                specific elements
              </li>
              <li>
                <code>::view-transition-new(name)</code> - Named transition for
                specific elements
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Next.js Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Next.js Configuration</CardTitle>
          <CardDescription>
            Enable View Transitions in your Next.js app
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={nextConfigExample} language="tsx" showLineNumbers />
          <div className="mt-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> View Transitions require enabling in
              Next.js config. This feature is experimental in Next.js 16 and
              provides enhanced integration with React 19.2's ViewTransition
              component.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Use Cases */}
      <Card>
        <CardHeader>
          <CardTitle>Common Use Cases</CardTitle>
          <CardDescription>
            When to use View Transitions in your applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Image Galleries</h4>
              <p className="text-sm text-muted-foreground">
                Create smooth transitions when navigating between gallery
                images. The image appears to animate from thumbnail to full-size
                view.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Product Listings</h4>
              <p className="text-sm text-muted-foreground">
                Product cards can smoothly transition to detail pages, with
                images and content appearing to move and expand naturally.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Tab Navigation</h4>
              <p className="text-sm text-muted-foreground">
                Smooth fade or slide transitions when switching between tabs,
                providing visual continuity and improved UX.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Modal Dialogs</h4>
              <p className="text-sm text-muted-foreground">
                Modals can smoothly fade in and out, or scale from trigger
                elements, creating a more polished interaction.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Browser Support */}
      <Card>
        <CardHeader>
          <CardTitle>Browser Support</CardTitle>
          <CardDescription>
            View Transitions API browser compatibility
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              View Transitions use the browser's native View Transition API,
              which is supported in:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Chrome/Edge 111+</li>
              <li>Safari 18+</li>
              <li>Firefox (coming soon)</li>
            </ul>
            <p className="mt-2">
              React's ViewTransition component gracefully degrades in
              unsupported browsers, showing instant navigation without
              transitions.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
