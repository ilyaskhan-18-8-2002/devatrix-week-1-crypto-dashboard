
"use client";

import { useEffect, useState } from "react";

type DataStatus = "loading" | "CoinGecko" | "CoinPaprika" | "offline";

export default function StatusBanner() {
  const [status, setStatus] = useState<DataStatus>("loading");

  useEffect(() => {
    async function checkMarketConnection() {
      try {
        const response = await fetch("/api/crypto");

        if (!response.ok) {
          throw new Error("Market API unavailable");
        }

        const source = response.headers.get("X-Data-Source");

        if (source === "CoinGecko" || source === "CoinPaprika") {
          setStatus(source);
        } else {
          setStatus("offline");
        }
      } catch (error) {
        console.error("Market status error:", error);
        setStatus("offline");
      }
    }

    checkMarketConnection();
  }, []);

  const bannerStyles = {
    loading: "border-slate-700 bg-slate-800/50 text-slate-300",
    CoinGecko: "border-green-800 bg-green-900/20 text-green-400",
    CoinPaprika: "border-yellow-800 bg-yellow-900/20 text-yellow-400",
    offline: "border-red-800 bg-red-900/20 text-red-400",
  };

  const messages = {
    loading: "Checking market API connection...",
    CoinGecko: "LIVE DATA — Market data provided by CoinGecko.",
    CoinPaprika: "BACKUP DATA — CoinGecko is unavailable. Using CoinPaprika.",
    offline: "OFFLINE — Market data is currently unavailable.",
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border p-4 ${bannerStyles[status]}`}
    >
      <span className="text-xl font-bold">
        {status === "offline" ? "!" : status === "loading" ? "…" : "✓"}
      </span>

      <div>
        <h3 className="font-semibold">
          {status === "loading"
            ? "Market data connection"
            : status === "offline"
              ? "Connection problem"
              : "Market connection active"}
        </h3>

        <p className="mt-1 text-sm">
          {messages[status]}
        </p>
      </div>
    </div>
  );
}
