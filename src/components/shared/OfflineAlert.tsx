"use client";

import * as React from "react";

export function OfflineAlert() {
  const [isOnline, setIsOnline] = React.useState(true);
  const [showOnline, setShowOnline] = React.useState(false);

  React.useEffect(() => {
  const handleOnline = () => {
      setIsOnline(true);
      setShowOnline(true);
      setTimeout(() => setShowOnline(false), 3000);
    }

    const handleOffline = () => {
      setIsOnline(false);
      setShowOnline(false);
    }

    setIsOnline(navigator.onLine);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

 if (!isOnline) {
    return (
      <div className="sticky top-0 z-50 border-b bg-destructive/10 text-destructive">
        <div className="mx-auto max-w-screen-2xl px-6 py-2 text-sm font-medium">
          🔴 You are offline. Please check your internet connection.
        </div>
      </div>
    );
  }

  if (showOnline) {
    return (
      <div className="sticky top-0 z-50 border-b bg-emerald-500/10 text-emerald-700">
        <div className="mx-auto max-w-screen-2xl px-6 py-2 text-sm font-medium">
          🟢 Back online. Connection restored.
        </div>
      </div>
    );
  }

  return null;
}