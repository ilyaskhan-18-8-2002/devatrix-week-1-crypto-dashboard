
"use client";

import { useCallback, useEffect, useState } from "react";

type ConnectionStatus =
  | "loading"
  | "live"
  | "backup"
  | "offline";

export default function StatusBanner() {
  const [status, setStatus] =
    useState<ConnectionStatus>("loading");

  const [checking, setChecking] = useState(false);

  // Check market API connection
  const checkConnection = useCallback(async () => {
    setChecking(true);

    try {
      if (!navigator.onLine) {
        setStatus("offline");
        return;
      }

      const response = await fetch("/api/crypto", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Market API unavailable");
      }

      const source = response.headers.get("X-Data-Source");

      if (source === "CoinGecko") {
        setStatus("live");
      } else if (source === "CoinPaprika") {
        setStatus("backup");
      } else {
        setStatus("offline");
      }
    } catch (error) {
      console.error("Connection Status Error:", error);
      setStatus("offline");
    } finally {
      setChecking(false);
    }
  }, []);

  // Check connection automatically
  useEffect(() => {
    checkConnection();

    // Check again when internet becomes available
    const handleOnline = () => {
      checkConnection();
    };

    // Show offline status when internet disconnects
    const handleOffline = () => {
      setStatus("offline");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Automatically check every 60 seconds
    const interval = setInterval(() => {
      checkConnection();
    }, 60000);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearInterval(interval);
    };
  }, [checkConnection]);

  // Status information
  const statusDetails = {
    loading: {
      title: "Checking market connection",
      message: "Connecting to cryptocurrency market APIs...",
      color: "amber",
      icon: "...",
    },
    live: {
      title: "Market data connected",
      message: "Live cryptocurrency data is provided by CoinGecko.",
      color: "green",
      icon: "✓",
    },
    backup: {
      title: "Backup market connection",
      message: "CoinGecko is unavailable. Using CoinPaprika backup data.",
      color: "yellow",
      icon: "!",
    },
    offline: {
      title: "Market connection unavailable",
      message: "Check your internet connection or retry the market API.",
      color: "red",
      icon: "!",
    },
  };

  const current = statusDetails[status];

  const colorClasses = {
    amber: {
      border: "border-amber-500/30",
      background: "bg-amber-500/10",
      icon: "text-amber-400",
      title: "text-amber-300",
    },
    green: {
      border: "border-green-500/30",
      background: "bg-green-500/10",
      icon: "text-green-400",
      title: "text-green-300",
    },
    yellow: {
      border: "border-yellow-500/30",
      background: "bg-yellow-500/10",
      icon: "text-yellow-400",
      title: "text-yellow-300",
    },
    red: {
      border: "border-red-500/30",
      background: "bg-red-500/10",
      icon: "text-red-400",
      title: "text-red-300",
    },
  };

  const colors =
    colorClasses[current.color as keyof typeof colorClasses];

  return (
    <div
      className={`flex flex-wrap items-start justify-between gap-4 rounded-lg border p-4 ${colors.border} ${colors.background}`}
    >
      <div className="flex items-start gap-3">
        <span className={`text-xl font-bold ${colors.icon}`}>
          {current.icon}
        </span>

        <div>
          <h3 className={`font-semibold ${colors.title}`}>
            {current.title}
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            {current.message}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={checkConnection}
        disabled={checking}
        className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {checking ? "Checking..." : "Retry Connection"}
      </button>
    </div>
  );
}
