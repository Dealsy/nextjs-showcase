"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock Activity component for demo (React 19.2 feature)
// When preRender is true, component renders but is hidden
// This allows effects to run and data to load in the background
function Activity({
  children,
  active,
  preRender,
}: {
  children: React.ReactNode;
  active: boolean;
  preRender?: boolean;
  priority?: "high" | "medium" | "low";
}) {
  // If not active and not pre-rendering, don't render at all
  if (!active && !preRender) {
    return null;
  }

  // If pre-rendering, render but hide (allows effects to run)
  // If active, render and show
  return (
    <div
      style={{
        display: active ? "block" : "none",
        visibility: preRender && !active ? "hidden" : "visible",
        position: preRender && !active ? "absolute" : "relative",
      }}
    >
      {children}
    </div>
  );
}

// Store loaded data outside component to persist across renders
const tabDataCache: {
  tab1: { loaded: boolean; items: number[] };
  tab2: { loaded: boolean; stats: { label: string; value: string }[] };
  tab3: {
    loaded: boolean;
    messages: { id: number; user: string; text: string }[];
  };
} = {
  tab1: { loaded: false, items: [] },
  tab2: { loaded: false, stats: [] },
  tab3: { loaded: false, messages: [] },
};

function Tab1Content() {
  const [loading, setLoading] = useState(!tabDataCache.tab1.loaded);
  const [items, setItems] = useState<number[]>(tabDataCache.tab1.items);

  useEffect(() => {
    // Only load if not already loaded (pre-rendering will have loaded it)
    if (tabDataCache.tab1.loaded) {
      setLoading(false);
      setItems(tabDataCache.tab1.items);
      return;
    }

    // Simulate data loading - takes ~1 second
    setLoading(true);
    const timer = setTimeout(() => {
      const loadedItems = Array.from({ length: 50 }, (_, i) => i);
      tabDataCache.tab1.items = loadedItems;
      tabDataCache.tab1.loaded = true;
      setItems(loadedItems);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        <Badge className="bg-blue-500">Product Catalog</Badge>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          Loading products...
        </div>
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: 10 }, (_, i) => {
            const id = `product-skeleton-${i}`;
            return (
              <div key={id} className="h-12 rounded bg-muted animate-pulse" />
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Badge className="bg-blue-500">Product Catalog</Badge>
      <p className="text-sm text-muted-foreground">
        Products loaded! With pre-rendering enabled, this data was already
        fetched while the tab was inactive, making switching instant.
      </p>
      <div className="grid grid-cols-5 gap-2">
        {items.map((item) => (
          <div
            key={item}
            className="h-12 rounded bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-xs border border-blue-200 dark:border-blue-800"
          >
            #{item + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

function Tab2Content() {
  const [loading, setLoading] = useState(!tabDataCache.tab2.loaded);
  const [stats, setStats] = useState<{ label: string; value: string }[]>(
    tabDataCache.tab2.stats,
  );

  useEffect(() => {
    // Only load if not already loaded (pre-rendering will have loaded it)
    if (tabDataCache.tab2.loaded) {
      setLoading(false);
      setStats(tabDataCache.tab2.stats);
      return;
    }

    // Simulate data loading - takes ~1 second
    setLoading(true);
    const timer = setTimeout(() => {
      const loadedStats = [
        { label: "Total Users", value: "12,543" },
        { label: "Active Sessions", value: "892" },
        { label: "Revenue", value: "$45,231" },
        { label: "Growth", value: "+12.5%" },
      ];
      tabDataCache.tab2.stats = loadedStats;
      tabDataCache.tab2.loaded = true;
      setStats(loadedStats);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        <Badge className="bg-green-500">Analytics Dashboard</Badge>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-green-500 border-t-transparent" />
          Fetching analytics...
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["users", "sessions", "revenue", "growth"].map((statName) => (
            <div
              key={`stat-skeleton-${statName}`}
              className="rounded-lg border bg-muted p-4 animate-pulse"
            >
              <div className="h-4 w-24 bg-muted-foreground/20 rounded mb-2" />
              <div className="h-8 w-32 bg-muted-foreground/20 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Badge className="bg-green-500">Analytics Dashboard</Badge>
      <p className="text-sm text-muted-foreground">
        Analytics loaded! Notice how switching tabs is instant when
        pre-rendering is enabled because this data was already fetched.
      </p>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border bg-green-50 dark:bg-green-900/10 p-4"
          >
            <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tab3Content() {
  const [loading, setLoading] = useState(!tabDataCache.tab3.loaded);
  const [messages, setMessages] = useState<
    { id: number; user: string; text: string }[]
  >(tabDataCache.tab3.messages);

  useEffect(() => {
    // Only load if not already loaded (pre-rendering will have loaded it)
    if (tabDataCache.tab3.loaded) {
      setLoading(false);
      setMessages(tabDataCache.tab3.messages);
      return;
    }

    // Simulate data loading - takes ~1 second
    setLoading(true);
    const timer = setTimeout(() => {
      const loadedMessages = [
        {
          id: 1,
          user: "Alice",
          text: "Has anyone seen the latest design mockups?",
        },
        {
          id: 2,
          user: "Bob",
          text: "Yes, they look great! I'll review them this afternoon.",
        },
        {
          id: 3,
          user: "Charlie",
          text: "The color scheme is perfect for our brand.",
        },
        {
          id: 4,
          user: "Diana",
          text: "Can we add some animations to the transitions?",
        },
        {
          id: 5,
          user: "Eve",
          text: "I'll handle that, should be ready by tomorrow.",
        },
      ];
      tabDataCache.tab3.messages = loadedMessages;
      tabDataCache.tab3.loaded = true;
      setMessages(loadedMessages);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        <Badge className="bg-purple-500">Team Chat</Badge>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
          Loading messages...
        </div>
        <div className="space-y-2">
          {["msg1", "msg2", "msg3"].map((msgId) => (
            <div
              key={`message-skeleton-${msgId}`}
              className="rounded-lg border bg-muted p-3 animate-pulse"
            >
              <div className="h-4 w-20 bg-muted-foreground/20 rounded mb-2" />
              <div className="h-4 w-full bg-muted-foreground/20 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Badge className="bg-purple-500">Team Chat</Badge>
      <p className="text-sm text-muted-foreground">
        Messages loaded! With pre-rendering enabled, all tabs fetch their data
        simultaneously, making navigation feel instant.
      </p>
      <div className="space-y-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-lg border bg-purple-50 dark:bg-purple-900/10 p-3"
          >
            <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">
              {msg.user}
            </p>
            <p className="text-sm">{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActivityDemo() {
  const [activeTab, setActiveTab] = useState<"tab1" | "tab2" | "tab3">("tab1");
  const [showSidebar, setShowSidebar] = useState(false);
  const [preRenderEnabled, setPreRenderEnabled] = useState(true);

  // Reset cache when pre-rendering is toggled (for demo purposes)
  const handlePreRenderToggle = (enabled: boolean) => {
    if (!enabled) {
      // Clear cache when disabling pre-rendering to show difference
      tabDataCache.tab1.loaded = false;
      tabDataCache.tab2.loaded = false;
      tabDataCache.tab3.loaded = false;
    }
    setPreRenderEnabled(enabled);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-muted/50 p-4">
        <p className="text-sm font-medium mb-2">🎯 Interactive Demo</p>
        <p className="text-xs text-muted-foreground">
          Each tab simulates loading data that takes ~1 second. With
          pre-rendering enabled, all tabs load their data in the background
          (even when hidden), so switching is instant. With pre-rendering
          disabled, you'll see a loading state when switching to a new tab.
        </p>
      </div>

      {/* Tab Demo */}

      {/* Controls */}
      <div className="flex items-center gap-4 rounded-lg border bg-muted/50 p-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={preRenderEnabled}
            onChange={(e) => handlePreRenderToggle(e.target.checked)}
            className="rounded"
          />
          <span>Enable Pre-rendering</span>
        </label>
        <p className="text-xs text-muted-foreground">
          {preRenderEnabled
            ? "Inactive tabs are pre-rendered for instant switching"
            : "Inactive tabs are not rendered until activated"}
        </p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as typeof activeTab)}
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tab1">Products</TabsTrigger>
              <TabsTrigger value="tab2">Analytics</TabsTrigger>
              <TabsTrigger value="tab3">Chat</TabsTrigger>
            </TabsList>

            <div className="mt-4 relative min-h-[300px] rounded-lg border bg-muted/30 p-4">
              {preRenderEnabled ? (
                // When pre-rendering, render all tabs simultaneously (Activity handles visibility)
                <>
                  <Activity active={activeTab === "tab1"} preRender={true}>
                    <Tab1Content />
                  </Activity>
                  <Activity active={activeTab === "tab2"} preRender={true}>
                    <Tab2Content />
                  </Activity>
                  <Activity active={activeTab === "tab3"} preRender={true}>
                    <Tab3Content />
                  </Activity>
                </>
              ) : (
                // When not pre-rendering, only render active tab (standard behavior)
                <>
                  <TabsContent value="tab1" className="mt-0">
                    {activeTab === "tab1" && <Tab1Content />}
                  </TabsContent>
                  <TabsContent value="tab2" className="mt-0">
                    {activeTab === "tab2" && <Tab2Content />}
                  </TabsContent>
                  <TabsContent value="tab3" className="mt-0">
                    {activeTab === "tab3" && <Tab3Content />}
                  </TabsContent>
                </>
              )}
            </div>
          </Tabs>
        </CardContent>
      </Card>

      {/* Sidebar Demo */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <Button onClick={() => setShowSidebar(!showSidebar)}>
              {showSidebar ? "Hide" : "Show"} Sidebar
            </Button>

            <div className="flex gap-4">
              <div className="flex-1 rounded-lg border bg-muted/30 p-4">
                <Badge className="mb-2">Main Content</Badge>
                <p className="text-sm text-muted-foreground">
                  This is the main content area. The sidebar uses Activity with
                  low priority to defer rendering until needed.
                </p>
              </div>

              <Activity active={showSidebar} priority="low">
                <div className="w-48 rounded-lg border bg-blue-500/10 p-4">
                  <Badge className="mb-2 bg-blue-500">Sidebar</Badge>
                  <p className="text-sm text-muted-foreground">
                    This sidebar is only rendered when active. With low
                    priority, it won't block main content rendering.
                  </p>
                </div>
              </Activity>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
