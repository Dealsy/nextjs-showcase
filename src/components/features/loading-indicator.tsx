"use client";

import { useEffect, useState } from "react";

export function LoadingIndicator() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Hide after a short delay to show the loading state
    const timer = setTimeout(() => setShow(false), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        <p className="text-sm text-muted-foreground">Loading product data...</p>
        <p className="text-xs text-muted-foreground">
          {window.location.pathname.includes("product") &&
            "Try prefetching by hovering over links first for faster navigation!"}
        </p>
      </div>
    </div>
  );
}
