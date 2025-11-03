"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function TraditionalEffect({
  roomId,
  onMessage,
}: {
  roomId: string;
  onMessage: (msg: string) => void;
}) {
  const [messages, setMessages] = useState<string[]>([]);
  const [runCount, setRunCount] = useState(0);
  const [justRan, setJustRan] = useState(false);

  useEffect(() => {
    setRunCount((c) => c + 1);
    setJustRan(true);
    const timeout = setTimeout(() => setJustRan(false), 500);

    // Simulate connection setup
    const connection = {
      on: (event: string, handler: (msg: string) => void) => {
        if (event === "message") {
          const interval = setInterval(() => {
            handler(`Message from ${roomId}`);
          }, 2000);

          return () => clearInterval(interval);
        }
      },
      disconnect: () => {},
    };

    const cleanup = connection.on("message", (msg: string) => {
      setMessages((prev) => [...prev, msg]);
      onMessage(msg);
    });

    return () => {
      clearTimeout(timeout);
      if (cleanup) cleanup();
    };
  }, [roomId, onMessage]); // onMessage in deps causes re-runs

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-sm">
          Traditional useEffect
        </Badge>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground">
            Effect Runs:
          </span>
          <Badge
            variant="secondary"
            className={`font-mono text-sm ${justRan ? "bg-orange-500 text-white animate-pulse" : ""}`}
          >
            {runCount}
          </Badge>
        </div>
      </div>

      <div className="space-y-2 rounded-lg border bg-muted/30 p-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Connected to:
          </span>
          <Badge variant="secondary" className="font-mono">
            {roomId}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Messages received:
          </span>
          <Badge variant="outline" className="font-mono">
            {messages.length}
          </Badge>
        </div>
      </div>
    </div>
  );
}

function EffectEventDemo({
  roomId,
  onMessage,
}: {
  roomId: string;
  onMessage: (msg: string) => void;
}) {
  const [messages, setMessages] = useState<string[]>([]);
  const [runCount, setRunCount] = useState(0);
  const [justRan, setJustRan] = useState(false);

  const onMessageEvent = useEffectEvent(onMessage);

  // biome-ignore lint/correctness/useExhaustiveDependencies: React 19.2 useEffectEvent returns a stable reference that intentionally doesn't need to be in deps
  useEffect(() => {
    setRunCount((c) => c + 1);
    setJustRan(true);
    const timeout = setTimeout(() => setJustRan(false), 500);

    // Simulate connection setup
    const connection = {
      on: (event: string, handler: (msg: string) => void) => {
        if (event === "message") {
          const interval = setInterval(() => {
            handler(`Message from ${roomId}`);
          }, 2000);

          return () => clearInterval(interval);
        }
      },
      disconnect: () => {},
    };

    const cleanup = connection.on("message", (msg: string) => {
      setMessages((prev) => [...prev, msg]);
      onMessageEvent(msg);
    });

    return () => {
      clearTimeout(timeout);
      if (cleanup) cleanup();
    };
  }, [roomId]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Badge className="bg-green-500 text-white text-sm">
          useEffectEvent
        </Badge>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground">
            Effect Runs:
          </span>
          <Badge
            variant="secondary"
            className={`font-mono text-sm ${justRan ? "bg-green-500 text-white animate-pulse" : ""}`}
          >
            {runCount}
          </Badge>
        </div>
      </div>

      <div className="space-y-2 rounded-lg border bg-green-50 dark:bg-green-900/10 p-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Connected to:
          </span>
          <Badge variant="secondary" className="font-mono">
            {roomId}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Messages received:
          </span>
          <Badge variant="outline" className="font-mono">
            {messages.length}
          </Badge>
        </div>
      </div>
    </div>
  );
}

export function UseEffectEventDemo() {
  const [roomId, setRoomId] = useState("room-1");
  const [callbackVersion, setCallbackVersion] = useState(0);
  const [messages, setMessages] = useState<string[]>([]);

  // This callback changes reference on every render when callbackVersion changes
  // React compiler handles memoization automatically
  const handleMessage = (msg: string) => {
    setMessages((prev) => [...prev, `[v${callbackVersion}] ${msg}`]);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-muted/50 p-4">
        <p className="text-sm font-medium mb-2">🎯 Interactive Demo</p>
        <p className="text-xs text-muted-foreground">
          Watch how changing the callback or room ID affects re-runs. With
          useEffectEvent, changing the callback doesn't cause the effect to
          re-run, only room changes do.
        </p>
      </div>

      {/* Current Room Indicator */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Current Room
              </p>
              <Badge className="text-lg px-4 py-2 font-mono">
                {roomId === "room-1" ? "🏠 Room 1" : "🏢 Room 2"}
              </Badge>
            </div>
            <div className="text-right space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Callback Version
              </p>
              <Badge variant="outline" className="text-lg px-4 py-2 font-mono">
                v{callbackVersion}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comparison Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <TraditionalEffect roomId={roomId} onMessage={handleMessage} />
          </CardContent>
        </Card>

        <Card className="border-green-500/50">
          <CardContent className="pt-6">
            <EffectEventDemo roomId={roomId} onMessage={handleMessage} />
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-3">Actions</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() =>
                    setRoomId(roomId === "room-1" ? "room-2" : "room-1")
                  }
                  className="flex-1 min-w-[140px]"
                >
                  {roomId === "room-1"
                    ? "→ Switch to Room 2"
                    : "→ Switch to Room 1"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setCallbackVersion((v) => v + 1)}
                  className="flex-1 min-w-[180px]"
                >
                  🔄 Change Callback (v{callbackVersion} → v
                  {callbackVersion + 1})
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setMessages([])}
                  className="flex-1 min-w-[140px]"
                >
                  🗑️ Clear Messages
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Messages */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge variant="outline">Received Messages</Badge>
              <Badge variant="secondary" className="font-mono">
                {messages.length} total
              </Badge>
            </div>
            <div className="max-h-48 overflow-y-auto space-y-2 rounded-lg border bg-muted/30 p-3">
              {messages.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No messages yet. Switch rooms or wait for messages to
                  arrive...
                </p>
              ) : (
                messages.map((msg) => {
                  const isFromRoom1 = msg.includes("room-1");
                  return (
                    <div
                      key={msg}
                      className={`text-xs p-2 rounded border ${
                        isFromRoom1
                          ? "bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800"
                          : "bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800"
                      }`}
                    >
                      <span className="font-mono">{msg}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
        <p className="text-xs font-semibold mb-2">💡 How to Test:</p>
        <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
          <li>
            <strong>Change Callback:</strong> Click "Change Callback" and watch
            the run counts. Traditional useEffect increments, useEffectEvent
            stays the same.
          </li>
          <li>
            <strong>Switch Room:</strong> Click "Switch Room" - both effects
            re-run (as expected, since roomId changed).
          </li>
          <li>
            <strong>Notice:</strong> Even though useEffectEvent doesn't re-run
            when callback changes, it still uses the latest callback version in
            the messages!
          </li>
        </ol>
      </div>
    </div>
  );
}
