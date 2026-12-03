
"use client";

import { useCallback, useEffect, useState } from "react";

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number | null;
}

const STORAGE_KEY = "coinpulse-watchlist";

export default function Watchlist() {
  const [coins, setCoins] = useState<Crypto[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWatchlist = useCallback(async () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const ids: string[] = saved ? JSON.parse(saved) : [];

      setFavoriteIds(ids);

      if (ids.length === 0) {
        setCoins([]);
        return;
      }

      const response = await fetch("/api/crypto");

      if (!response.ok) {
        throw new Error("Unable to load cryptocurrency prices.");
      }

      const data: Crypto[] = await response.json();

      setCoins(data.filter((coin) => ids.includes(coin.id)));
    } catch (error) {
      console.error("Watchlist Error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWatchlist();

    const handleUpdate = () => loadWatchlist();

    window.addEventListener("watchlist-updated", handleUpdate);

    return () => {
      window.removeEventListener("watchlist-updated", handleUpdate);
    };
  }, [loadWatchlist]);

  const removeCoin = (coinId: string) => {
    const updatedIds = favoriteIds.filter((id) => id !== coinId);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIds));

    setFavoriteIds(updatedIds);
    setCoins((previous) =>
      previous.filter((coin) => coin.id !== coinId)
    );

    window.dispatchEvent(new Event("watchlist-updated"));
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(price);

  return (
    <section
      id="watchlist"
      className="scroll-mt-6 rounded-xl border border-slate-800 bg-slate-900 p-5"
    >
      <h2 className="text-lg font-semibold text-white">
        My Watchlist
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        Your favourite cryptocurrencies
      </p>

      {loading ? (
        <div className="mt-5 p-8 text-center text-slate-400">
          Loading watchlist...
        </div>
      ) : coins.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-slate-700 p-8 text-center">
          <p className="text-slate-400">
            No favourite coins added yet.
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Add cryptocurrencies from the market table.
          </p>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-400">
              <tr>
                <th className="p-3">Coin</th>
                <th className="p-3">Price</th>
                <th className="p-3">24h Change</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {coins.map((coin) => (
                <tr
                  key={coin.id}
                  className="border-t border-slate-800 text-slate-300"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="h-7 w-7"
                      />

                      <div>
                        <p className="font-medium text-white">
                          {coin.name}
                        </p>
                        <p className="text-xs uppercase text-slate-400">
                          {coin.symbol}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-3">
                    {formatPrice(coin.current_price)}
                  </td>

                  <td
                    className={`p-3 ${
                      (coin.price_change_percentage_24h ?? 0) >= 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {coin.price_change_percentage_24h == null
                      ? "--"
                      : `${coin.price_change_percentage_24h.toFixed(2)}%`}
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => removeCoin(coin.id)}
                      className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400 hover:bg-red-500/20"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
