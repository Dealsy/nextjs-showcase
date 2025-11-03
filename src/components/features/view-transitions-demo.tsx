"use client";

import Image from "next/image";
import {
  Suspense,
  startTransition,
  use,
  useState,
  ViewTransition,
} from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function GalleryItem({
  id,
  title,
  imageUrl,
}: {
  id: number;
  title: string;
  imageUrl: string;
}) {
  // ViewTransition must wrap DOM nodes directly
  // Using the same name creates a shared element transition
  return (
    <ViewTransition name={`item-${id}`}>
      <div className="rounded-lg border overflow-hidden bg-card hover:shadow-lg transition-shadow">
        <div className="relative h-48 w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground mt-1">Motorcycle {id}</p>
        </div>
      </div>
    </ViewTransition>
  );
}

function GalleryDetail({
  id,
  title,
  imageUrl,
}: {
  id: number;
  title: string;
  imageUrl: string;
}) {
  // Same name as GalleryItem creates a shared element transition
  // When this ViewTransition is inserted and the list item is deleted,
  // React detects the same name and creates a share transition
  return (
    <ViewTransition name={`item-${id}`}>
      <div className="space-y-6">
        <div className="relative h-96 w-full rounded-lg border overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-2">{title}</h2>
          <p className="text-sm text-muted-foreground">
            Motorcycle gallery item {id} - Click back to return to the gallery
          </p>
        </div>
      </div>
    </ViewTransition>
  );
}

export function ViewTransitionsDemo() {
  const [view, setView] = useState<"list" | "detail">("list");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const items = [
    {
      id: 1,
      title: "Classic Cruiser",
      imageUrl:
        "https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800&q=80",
    },
    {
      id: 2,
      title: "Sport Bike",
      imageUrl:
        " https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80",
    },
    {
      id: 3,
      title: "Adventure Tourer",
      imageUrl:
        "https://images.unsplash.com/photo-1634619197098-ac40970fa9fb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774",
    },
    {
      id: 4,
      title: "Naked Streetfighter",
      imageUrl:
        "https://images.unsplash.com/photo-1656766500535-3b2ff1f15082?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2064",
    },
  ];

  const selectedItem = selectedId
    ? items.find((item) => item.id === selectedId)
    : null;

  // CRITICAL: State updates that trigger ViewTransitions must be wrapped in startTransition
  // React automatically calls startViewTransition when ViewTransition components are involved
  const handleItemClick = (id: number) => {
    startTransition(() => {
      setSelectedId(id);
      setView("detail");
    });
  };

  const handleBackClick = () => {
    startTransition(() => {
      setView("list");
      setSelectedId(null);
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-muted/50 p-4">
        <p className="text-sm font-medium mb-2">🎯 Interactive Demo</p>
        <p className="text-xs text-muted-foreground">
          Click on gallery items to see smooth transitions. State updates are
          wrapped in{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            startTransition
          </code>{" "}
          to activate ViewTransitions. The shared element (image) with matching{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">name</code>{" "}
          props will animate smoothly between views.
        </p>
      </div>

      {/* List View - ViewTransition wraps the entire list */}
      {view === "list" ? (
        <ViewTransition>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Gallery</h3>
                  <Badge variant="outline">List View</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleItemClick(item.id)}
                      className="text-left transition-transform hover:scale-105"
                    >
                      <GalleryItem {...item} />
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </ViewTransition>
      ) : (
        /* Detail View - ViewTransition wraps the detail view */
        <ViewTransition>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Detail View</h3>
                  <Button variant="outline" onClick={handleBackClick}>
                    ← Back to Gallery
                  </Button>
                </div>
                {selectedItem && <GalleryDetail {...selectedItem} />}
              </div>
            </CardContent>
          </Card>
        </ViewTransition>
      )}

      <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
        <p className="text-xs font-semibold mb-2">
          💡 How ViewTransitions Work:
        </p>
        <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
          <li>
            <strong>startTransition:</strong> State updates must be wrapped in{" "}
            <code className="rounded bg-muted px-1 py-0.5">
              startTransition
            </code>{" "}
            for ViewTransitions to activate.
          </li>
          <li>
            <strong>enter/exit:</strong> When a ViewTransition is inserted or
            deleted, it triggers enter/exit animations.
          </li>
          <li>
            <strong>share:</strong> Named ViewTransitions with the same{" "}
            <code className="rounded bg-muted px-1 py-0.5">name</code> prop
            create shared element transitions - the element appears to move from
            one position to another.
          </li>
          <li>
            <strong>React handles it:</strong> React automatically calls{" "}
            <code className="rounded bg-muted px-1 py-0.5">
              startViewTransition
            </code>{" "}
            - you never call it yourself.
          </li>
        </ol>
      </div>
    </div>
  );
}

// Example 2: ViewTransition with Suspense
type ProductData = {
  id: number;
  name: string;
  description: string;
  price: string;
};

function fetchProductData(id: number): Promise<ProductData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id,
        name: `Product ${id}`,
        description: `Detailed information about product ${id}. This data is loaded asynchronously.`,
        price: `$${(id * 10).toFixed(2)}`,
      });
    }, 1500); // Simulate 1.5s loading
  });
}

function ProductContent({
  productPromise,
}: {
  productPromise: Promise<ProductData>;
}) {
  const product = use(productPromise);

  return (
    <ViewTransition>
      <div className="space-y-4">
        <div className="rounded-lg border bg-blue-100 dark:bg-blue-900/20 p-6">
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="text-sm text-muted-foreground mb-4">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <Badge className="text-lg px-4 py-2">{product.price}</Badge>
            <Badge variant="outline">ID: {product.id}</Badge>
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}

function ProductLoading() {
  return (
    <ViewTransition>
      <div className="space-y-4">
        <div className="rounded-lg border bg-muted p-6 animate-pulse">
          <div className="h-8 w-48 bg-muted-foreground/20 rounded mb-4" />
          <div className="h-4 w-full bg-muted-foreground/20 rounded mb-2" />
          <div className="h-4 w-3/4 bg-muted-foreground/20 rounded mb-4" />
          <div className="flex items-center justify-between">
            <div className="h-8 w-24 bg-muted-foreground/20 rounded" />
            <div className="h-8 w-20 bg-muted-foreground/20 rounded" />
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}

// Without ViewTransition versions for comparison
function ProductContentNoTransition({
  productPromise,
}: {
  productPromise: Promise<ProductData>;
}) {
  const product = use(productPromise);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-blue-100 dark:bg-blue-900/20 p-6">
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <Badge className="text-lg px-4 py-2">{product.price}</Badge>
          <Badge variant="outline">ID: {product.id}</Badge>
        </div>
      </div>
    </div>
  );
}

function ProductLoadingNoTransition() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-muted p-6 animate-pulse">
        <div className="h-8 w-48 bg-muted-foreground/20 rounded mb-4" />
        <div className="h-4 w-full bg-muted-foreground/20 rounded mb-2" />
        <div className="h-4 w-3/4 bg-muted-foreground/20 rounded mb-4" />
        <div className="flex items-center justify-between">
          <div className="h-8 w-24 bg-muted-foreground/20 rounded" />
          <div className="h-8 w-20 bg-muted-foreground/20 rounded" />
        </div>
      </div>
    </div>
  );
}

export function SuspenseViewTransitionDemo() {
  const [productId, setProductId] = useState<number | null>(null);
  const [productPromise, setProductPromise] =
    useState<Promise<ProductData> | null>(null);
  const [productIdNoTransition, setProductIdNoTransition] = useState<
    number | null
  >(null);
  const [productPromiseNoTransition, setProductPromiseNoTransition] =
    useState<Promise<ProductData> | null>(null);

  const handleLoadProduct = (id: number) => {
    startTransition(() => {
      setProductId(id);
      setProductPromise(fetchProductData(id));
    });
  };

  const handleLoadProductNoTransition = (id: number) => {
    startTransition(() => {
      setProductIdNoTransition(id);
      setProductPromiseNoTransition(fetchProductData(id));
    });
  };

  return (
    <div className="space-y-6">
      {/* With ViewTransition */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge className="bg-green-500">With ViewTransition</Badge>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((id) => (
            <Button
              key={id}
              type="button"
              variant={productId === id ? "default" : "outline"}
              onClick={() => handleLoadProduct(id)}
            >
              Product {id}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              startTransition(() => {
                setProductId(null);
                setProductPromise(null);
              });
            }}
          >
            Clear
          </Button>
        </div>

        {productPromise && productId && (
          <Suspense key={productId} fallback={<ProductLoading />}>
            <ProductContent productPromise={productPromise} />
          </Suspense>
        )}

        {!productPromise && (
          <div className="rounded-lg border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
            Click a product button to load data. The ViewTransition will animate
            between the loading state and the loaded content.
          </div>
        )}
      </div>

      {/* Without ViewTransition - Comparison */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="outline">Without ViewTransition</Badge>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((id) => (
            <Button
              key={id}
              type="button"
              variant={productIdNoTransition === id ? "default" : "outline"}
              onClick={() => handleLoadProductNoTransition(id)}
            >
              Product {id}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              startTransition(() => {
                setProductIdNoTransition(null);
                setProductPromiseNoTransition(null);
              });
            }}
          >
            Clear
          </Button>
        </div>

        {productPromiseNoTransition && productIdNoTransition && (
          <Suspense
            key={productIdNoTransition}
            fallback={<ProductLoadingNoTransition />}
          >
            <ProductContentNoTransition
              productPromise={productPromiseNoTransition}
            />
          </Suspense>
        )}

        {!productPromiseNoTransition && (
          <div className="rounded-lg border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
            Click a product button to load data. Notice the difference - without
            ViewTransition, the transition is instant with no animation.
          </div>
        )}
      </div>

      <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
        <p className="text-xs font-semibold mb-2">💡 Comparison:</p>
        <p className="text-xs text-muted-foreground">
          Try switching between products in both demos. With ViewTransition,
          you'll see smooth animations between loading states and loaded
          content. Without ViewTransition, the transitions are instant with no
          visual continuity.
        </p>
      </div>
    </div>
  );
}

// Example 3: List Reordering with ViewTransition
type Task = {
  id: number;
  title: string;
  priority: "high" | "medium" | "low";
};

function TaskItem({
  task,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: {
  task: Task;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}) {
  const priorityConfig = {
    high: {
      badge: "bg-red-500 text-white",
      dot: "bg-red-500",
      border: "border-red-200 dark:border-red-800",
    },
    medium: {
      badge: "bg-yellow-500 text-white",
      dot: "bg-yellow-500",
      border: "border-yellow-200 dark:border-yellow-800",
    },
    low: {
      badge: "bg-green-500 text-white",
      dot: "bg-green-500",
      border: "border-green-200 dark:border-green-800",
    },
  };

  const config = priorityConfig[task.priority];

  return (
    <ViewTransition name={`task-${task.id}`}>
      <div
        className={`group flex items-center gap-4 rounded-lg border-2 bg-card p-4 transition-all hover:shadow-md ${config.border}`}
      >
        {/* Priority indicator */}
        <div className={`h-3 w-3 rounded-full ${config.dot}`} />

        {/* Task content */}
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{task.title}</h3>
          <Badge className={`mt-2 ${config.badge}`}>{task.priority}</Badge>
        </div>

        {/* Reorder controls */}
        <div className="flex flex-col gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 opacity-60 transition-opacity hover:opacity-100 disabled:opacity-20"
            onClick={onMoveUp}
            disabled={isFirst}
            aria-label="Move up"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <title>Move up</title>
              <path d="m18 15-6-6-6 6" />
            </svg>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 opacity-60 transition-opacity hover:opacity-100 disabled:opacity-20"
            onClick={onMoveDown}
            disabled={isLast}
            aria-label="Move down"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <title>Move down</title>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Button>
        </div>
      </div>
    </ViewTransition>
  );
}

export function ListReorderDemo() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Complete project proposal", priority: "high" },
    { id: 2, title: "Review design mockups", priority: "medium" },
    { id: 3, title: "Update documentation", priority: "low" },
    { id: 4, title: "Team meeting prep", priority: "medium" },
    { id: 5, title: "Code review", priority: "high" },
  ]);

  const moveTask = (index: number, direction: "up" | "down") => {
    startTransition(() => {
      setTasks((prev) => {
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
    <div className="space-y-6">
      <div className="space-y-3">
        {tasks.map((task, index) => (
          <TaskItem
            key={task.id}
            task={task}
            onMoveUp={() => moveTask(index, "up")}
            onMoveDown={() => moveTask(index, "down")}
            isFirst={index === 0}
            isLast={index === tasks.length - 1}
          />
        ))}
      </div>

      <div className="rounded-lg border bg-muted/30 p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            >
              <title>Info icon</title>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium">How it works</p>
            <p className="text-xs text-muted-foreground">
              Click the up/down arrows to reorder tasks. Each task has a unique{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">
                name
              </code>{" "}
              prop based on its ID, so ViewTransition can track items as they
              move positions and animate them smoothly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
