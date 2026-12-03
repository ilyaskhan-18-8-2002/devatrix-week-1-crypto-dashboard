
"use client";

import { useEffect, useState } from "react";

interface Crypto {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  market_cap: number;
}

export default function CryptoTable() {
  const [coins, setCoins] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // Fetch cryptocurrency market data
  useEffect(() => {
    async function fetchCoins() {
      try {
        const response = await fetch("/api/crypto");

        if (!response.ok) {
          throw new Error("Unable to fetch market data");
        }

        const data: Crypto[] = await response.json();
        setCoins(data);
      } catch (err) {
        setError("Unable to load cryptocurrency data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCoins();
  }, []);

  // Load saved watchlist and synchronize changes
  useEffect(() => {
    const loadFavorites = () => {
      const saved = localStorage.getItem("coinpulse-watchlist");
      setFavoriteIds(saved ? JSON.parse(saved) : []);
    };

    loadFavorites();

    window.addEventListener("watchlist-updated", loadFavorites);

    return () => {
      window.removeEventListener("watchlist-updated", loadFavorites);
    };
  }, []);

  // Add or remove a coin from watchlist
  const toggleFavorite = (coinId: string) => {
    const updated = favoriteIds.includes(coinId)
      ? favoriteIds.filter((id) => id !== coinId)
      : [...favoriteIds, coinId];

    localStorage.setItem(
      "coinpulse-watchlist",
      JSON.stringify(updated)
    );

    setFavoriteIds(updated);

    window.dispatchEvent(new Event("watchlist-updated"));
  };

  return (
    <section
      id="markets"
      className="scroll-mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
    >
      <div className="border-b border-slate-800 p-5">
        <h2 className="text-lg font-semibold text-white">
          Cryptocurrency Markets
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Live market prices and performance
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800 text-slate-400">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Coin</th>
              <th className="p-4">Price (USD)</th>
              <th className="p-4">24h Change</th>
              <th className="p-4">Market Cap</th>
              <th className="p-4">Watchlist</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400">
                  Loading market data...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-red-400">
                  {error}
                </td>
              </tr>
            ) : coins.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400">
                  No cryptocurrency data available.
                </td>
              </tr>
            ) : (
              coins.map((coin, index) => (
                <tr
                  key={coin.id}
                  className="border-t border-slate-800 text-slate-300 hover:bg-slate-800"
                >
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="h-7 w-7"
                      />

                      <span className="font-medium text-white">
                        {coin.name}
                      </span>

                      <span className="uppercase text-slate-400">
                        {coin.symbol}
                      </span>
                    </div>
                  </td>

                  <td className="p-4">
                    ${coin.current_price.toLocaleString()}
                  </td>

                  <td
                    className={`p-4 ${
                      (coin.price_change_percentage_24h ?? 0) >= 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {coin.price_change_percentage_24h == null
                      ? "--"
                      : `${coin.price_change_percentage_24h.toFixed(2)}%`}
                  </td>

                  <td className="p-4">
                    ${coin.market_cap.toLocaleString()}
                  </td>

                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => toggleFavorite(coin.id)}
                      className="text-xl text-yellow-400 hover:scale-110"
                      title={
                        favoriteIds.includes(coin.id)
                          ? "Remove from watchlist"
                          : "Add to watchlist"
                      }
                    >
                      {favoriteIds.includes(coin.id) ? "★" : "☆"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
