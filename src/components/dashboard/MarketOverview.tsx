
"use client";

import { useEffect, useState } from "react";

interface OverviewData {
  totalMarketCap: number;
  marketChange: number;
  bitcoinDominance: number;
}

export default function MarketOverview() {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch global cryptocurrency market statistics
  useEffect(() => {
    async function fetchOverview() {
      try {
        const response = await fetch("/api/overview");

        if (!response.ok) {
          throw new Error("Unable to fetch market overview");
        }

        const data: OverviewData = await response.json();

        setOverview(data);
      } catch (err) {
        console.error("Overview API Error:", err);
        setError("Unable to load market statistics.");
      } finally {
        setLoading(false);
      }
    }

    fetchOverview();
  }, []);

  // Format market capitalization
  const formatMarketCap = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(value);
  };

  const overviewItems = [
    {
      title: "Total Market Cap",
      value: overview
        ? formatMarketCap(overview.totalMarketCap)
        : "--",
      description: "Global crypto market value",
    },
    {
      title: "24h Market Change",
      value: overview
        ? `${overview.marketChange >= 0 ? "+" : ""}${overview.marketChange.toFixed(2)}%`
        : "--",
      description: "Market movement in 24 hours",
    },
    {
      title: "Bitcoin Dominance",
      value: overview
        ? `${overview.bitcoinDominance.toFixed(2)}%`
        : "--",
      description: "Bitcoin share of the market",
    },
  ];

  return (
    <section
      id="overview"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
    >
      {overviewItems.map((item, index) => (
        <div
          key={item.title}
          className="rounded-xl border border-slate-800 bg-slate-900 p-5"
        >
          <p className="text-sm text-slate-400">
            {item.title}
          </p>

          <h3
            className={`mt-3 text-2xl font-bold ${
              index === 1 && overview
                ? overview.marketChange >= 0
                  ? "text-green-400"
                  : "text-red-400"
                : "text-white"
            }`}
          >
            {loading ? "Loading..." : error ? "--" : item.value}
          </h3>

          <p className="mt-2 text-xs text-slate-500">
            {item.description}
          </p>
        </div>
      ))}

      {error && (
        <p className="text-sm text-red-400 sm:col-span-2 xl:col-span-3">
          {error}
        </p>
      )}
    </section>
  );
}
