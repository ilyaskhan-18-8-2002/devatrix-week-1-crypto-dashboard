
"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface PricePoint {
  timestamp: number;
  price: number;
}

interface ChartResponse {
  prices: [number, number][];
}

type Period = "1" | "7" | "30";

export default function MarketChart() {
  const [period, setPeriod] = useState<Period>("1");
  const [prices, setPrices] = useState<PricePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchChart() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/chart?coin=bitcoin&days=${period}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch historical prices.");
        }

        const data: ChartResponse = await response.json();

        setPrices(
          data.prices.map(([timestamp, price]) => ({
            timestamp,
            price,
          }))
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        console.error("Chart Error:", err);
        setError("Unable to load Bitcoin price history.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchChart();

    return () => controller.abort();
  }, [period]);

  const formatPrice = (value: number) =>
    `$${value.toLocaleString("en-US", {
      maximumFractionDigits: 2,
    })}`;

  const latestPrice = prices[prices.length - 1]?.price;

  return (
    <section
      id="charts"
      className="scroll-mt-6 rounded-xl border border-slate-800 bg-slate-900 p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Bitcoin Price Chart
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Historical price performance
          </p>

          {latestPrice !== undefined && !loading && (
            <h3 className="mt-3 text-2xl font-bold text-white">
              {formatPrice(latestPrice)}
            </h3>
          )}
        </div>

        <div className="flex gap-2">
          {[
            { label: "24H", value: "1" },
            { label: "7D", value: "7" },
            { label: "30D", value: "30" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setPeriod(item.value as Period)}
              className={`rounded-lg px-3 py-2 text-sm ${
                period === item.value
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 h-64 w-full">
        {loading ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Loading historical prices...
          </div>
        ) : error ? (
          <div className="flex h-full items-center justify-center text-sm text-red-400">
            {error}
          </div>
        ) : prices.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No historical data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={prices}>
              <defs>
                <linearGradient
                  id="bitcoinGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#06b6d4"
                    stopOpacity={0.35}
                  />
                  <stop
                    offset="95%"
                    stopColor="#06b6d4"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#334155"
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="timestamp"
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString()
                }
                stroke="#94a3b8"
                tick={{ fontSize: 11 }}
                minTickGap={30}
              />

              <YAxis
                domain={["auto", "auto"]}
                tickFormatter={formatPrice}
                stroke="#94a3b8"
                tick={{ fontSize: 11 }}
                width={85}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                labelFormatter={(value) =>
                  new Date(Number(value)).toLocaleString()
                }
                formatter={(value) => [
                  formatPrice(Number(value)),
                  "Bitcoin Price",
                ]}
              />

              <Area
                type="monotone"
                dataKey="price"
                stroke="#06b6d4"
                strokeWidth={2}
                fill="url(#bitcoinGradient)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
