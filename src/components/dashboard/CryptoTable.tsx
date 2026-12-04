
"use client";

import { useEffect, useMemo, useState } from "react";

interface Crypto {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  market_cap: number;
}

interface CurrencyResponse {
  base: string;
  currency: string;
  rate: number;
}

type Currency = "USD" | "PKR";

type SortOption =
  | "market_cap"
  | "price_high"
  | "price_low"
  | "change_high"
  | "change_low";

export default function CryptoTable() {
  const [coins, setCoins] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dataSource, setDataSource] = useState("");
  const [usingCache, setUsingCache] = useState(false);

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // Currency states
  const [currency, setCurrency] = useState<Currency>("USD");
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [currencyLoading, setCurrencyLoading] = useState(true);
  const [currencyError, setCurrencyError] = useState("");

  // Search and sorting states
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("market_cap");
  const [urlReady, setUrlReady] = useState(false);

  // Read search, sorting and watchlist from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setSearch(params.get("q") || "");

    const savedSort = params.get("sort");

    const validSortOptions: SortOption[] = [
      "market_cap",
      "price_high",
      "price_low",
      "change_high",
      "change_low",
    ];

    if (
      savedSort &&
      validSortOptions.includes(savedSort as SortOption)
    ) {
      setSortBy(savedSort as SortOption);
    }

    // Restore watchlist
    const urlWatchlist = params.get("watchlist");

    if (urlWatchlist !== null) {
      const ids = urlWatchlist
        ? urlWatchlist.split(",").filter(Boolean)
        : [];

      setFavoriteIds(ids);

      localStorage.setItem(
        "coinpulse-watchlist",
        JSON.stringify(ids)
      );
    } else {
      const saved = localStorage.getItem("coinpulse-watchlist");

      try {
        setFavoriteIds(saved ? JSON.parse(saved) : []);
      } catch {
        setFavoriteIds([]);
      }
    }

    setUrlReady(true);
  }, []);

  // Listen for watchlist changes from other components
  useEffect(() => {
    const loadFavorites = () => {
      const saved = localStorage.getItem("coinpulse-watchlist");

      try {
        setFavoriteIds(saved ? JSON.parse(saved) : []);
      } catch {
        setFavoriteIds([]);
      }
    };

    window.addEventListener("watchlist-updated", loadFavorites);

    return () => {
      window.removeEventListener("watchlist-updated", loadFavorites);
    };
  }, []);

  // Synchronize search, sorting and watchlist with URL
  useEffect(() => {
    if (!urlReady) return;

    const params = new URLSearchParams(window.location.search);

    if (search.trim()) {
      params.set("q", search.trim());
    } else {
      params.delete("q");
    }

    if (sortBy !== "market_cap") {
      params.set("sort", sortBy);
    } else {
      params.delete("sort");
    }

    if (favoriteIds.length > 0) {
      params.set("watchlist", favoriteIds.join(","));
    } else {
      params.delete("watchlist");
    }

    const query = params.toString();

    const newUrl = query
      ? `${window.location.pathname}?${query}${window.location.hash}`
      : `${window.location.pathname}${window.location.hash}`;

    window.history.replaceState(null, "", newUrl);
  }, [search, sortBy, favoriteIds, urlReady]);

  // Fetch cryptocurrency data with offline cache support
  useEffect(() => {
    async function fetchCoins() {
      try {
        setLoading(true);
        setError("");
        setUsingCache(false);

        const response = await fetch("/api/crypto");

        if (!response.ok) {
          throw new Error("Unable to fetch market data");
        }

        const source = response.headers.get("X-Data-Source");
        const data: Crypto[] = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Invalid market data received");
        }

        setCoins(data);
        setDataSource(source || "Unknown");

        // Save successful market data in browser storage
        localStorage.setItem(
          "coinpulse-market-cache",
          JSON.stringify(data)
        );
      } catch (err) {
        console.error("Crypto fetch error:", err);

        // Load the last saved market data
        const savedData = localStorage.getItem(
          "coinpulse-market-cache"
        );

        if (savedData) {
          try {
            const cachedCoins: Crypto[] = JSON.parse(savedData);

            if (!Array.isArray(cachedCoins) || cachedCoins.length === 0) {
              throw new Error("Invalid cached data");
            }

            setCoins(cachedCoins);
            setDataSource("Cache");
            setUsingCache(true);
            setError("");
          } catch (cacheError) {
            console.error("Cache loading error:", cacheError);
            setError("Unable to load cryptocurrency data.");
          }
        } else {
          setError("Unable to load cryptocurrency data.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCoins();
  }, []);

  // Fetch USD to PKR exchange rate
  useEffect(() => {
    async function fetchExchangeRate() {
      try {
        const response = await fetch("/api/currency");

        if (!response.ok) {
          throw new Error("Unable to fetch exchange rate");
        }

        const data: CurrencyResponse = await response.json();

        if (!Number.isFinite(data.rate) || data.rate <= 0) {
          throw new Error("Invalid exchange rate");
        }

        setExchangeRate(data.rate);
      } catch (err) {
        setCurrencyError("PKR conversion is currently unavailable.");
        console.error("Currency fetch error:", err);
      } finally {
        setCurrencyLoading(false);
      }
    }

    fetchExchangeRate();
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

  // Search and sort cryptocurrencies
  const filteredCoins = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    const filtered = coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(searchText) ||
        coin.symbol.toLowerCase().includes(searchText)
    );

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price_high":
          return b.current_price - a.current_price;

        case "price_low":
          return a.current_price - b.current_price;

        case "change_high":
          if (a.price_change_percentage_24h === null) return 1;
          if (b.price_change_percentage_24h === null) return -1;

          return (
            b.price_change_percentage_24h -
            a.price_change_percentage_24h
          );

        case "change_low":
          if (a.price_change_percentage_24h === null) return 1;
          if (b.price_change_percentage_24h === null) return -1;

          return (
            a.price_change_percentage_24h -
            b.price_change_percentage_24h
          );

        case "market_cap":
        default:
          return b.market_cap - a.market_cap;
      }
    });
  }, [coins, search, sortBy]);

  // Format prices in selected currency
  const formatCurrency = (amount: number) => {
    const convertedAmount =
      currency === "PKR" && exchangeRate !== null
        ? amount * exchangeRate
        : amount;

    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: amount < 1 ? 8 : 2,
    }).format(convertedAmount);
  };

  // Format market capitalization
  const formatMarketCap = (amount: number) => {
    const convertedAmount =
      currency === "PKR" && exchangeRate !== null
        ? amount * exchangeRate
        : amount;

    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: currency,
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(convertedAmount);
  };

  return (
    <section
      id="markets"
      className="scroll-mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
    >
      {/* Table Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 p-5">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Cryptocurrency Markets
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Live market prices and performance
          </p>
        </div>

        {/* USD / PKR Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              currency === "USD"
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            USD
          </button>

          <button
            type="button"
            onClick={() => setCurrency("PKR")}
            disabled={exchangeRate === null}
            className={`rounded-lg px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 ${
              currency === "PKR"
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            PKR
          </button>
        </div>
      </div>

      {/* API Data Source and Cache Status */}
      <div className="space-y-3 px-5 pt-4">
        {usingCache && (
          <div className="rounded-lg border border-yellow-800 bg-yellow-900/20 p-3 text-sm text-yellow-400">
            <span className="font-semibold">CACHED DATA</span>
            {" "}Live APIs are unavailable. Showing your last saved market data.
          </div>
        )}

        {!usingCache && dataSource === "CoinGecko" && (
          <div className="rounded-lg border border-green-800 bg-green-900/20 p-3 text-sm text-green-400">
            <span className="font-semibold">LIVE DATA</span>
            {" "}Market data provided by CoinGecko.
          </div>
        )}

        {!usingCache && dataSource === "CoinPaprika" && (
          <div className="rounded-lg border border-yellow-800 bg-yellow-900/20 p-3 text-sm text-yellow-400">
            <span className="font-semibold">BACKUP DATA</span>
            {" "}CoinGecko is unavailable. Using CoinPaprika.
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-800 bg-red-900/20 p-3 text-sm text-red-400">
            <span className="font-semibold">OFFLINE</span>
            {" "}Market data is currently unavailable.
          </div>
        )}
      </div>

      {/* Currency Information */}
      {currencyLoading && (
        <p className="px-5 pt-3 text-xs text-slate-400">
          Loading exchange rate...
        </p>
      )}

      {currencyError && (
        <p className="px-5 pt-3 text-xs text-yellow-400">
          {currencyError}
        </p>
      )}

      {!currencyLoading && exchangeRate !== null && (
        <p className="px-5 pt-3 text-xs text-slate-400">
          1 USD = {exchangeRate.toLocaleString("en-PK")} PKR
        </p>
      )}

      {/* Search and Sorting */}
      <div className="flex flex-col gap-3 p-5 sm:flex-row">
        <div className="flex-1">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search coin name or symbol..."
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          />
        </div>

        <div className="sm:w-64">
          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as SortOption)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
          >
            <option value="market_cap">Market Cap: Highest</option>
            <option value="price_high">Price: Highest</option>
            <option value="price_low">Price: Lowest</option>
            <option value="change_high">24h Change: Highest</option>
            <option value="change_low">24h Change: Lowest</option>
          </select>
        </div>
      </div>

      {/* Cryptocurrency Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800 text-slate-400">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Coin</th>
              <th className="p-4">Price ({currency})</th>
              <th className="p-4">24h Change</th>
              <th className="p-4">Market Cap ({currency})</th>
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
            ) : filteredCoins.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400">
                  No cryptocurrencies found.
                </td>
              </tr>
            ) : (
              filteredCoins.map((coin, index) => (
                <tr
                  key={coin.id}
                  className="border-t border-slate-800 text-slate-300 hover:bg-slate-800"
                >
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {coin.image && (
                        <img
                          src={coin.image}
                          alt={coin.name}
                          className="h-7 w-7"
                        />
                      )}

                      <span className="font-medium text-white">
                        {coin.name}
                      </span>

                      <span className="uppercase text-slate-400">
                        {coin.symbol}
                      </span>
                    </div>
                  </td>

                  <td className="p-4">
                    {formatCurrency(coin.current_price)}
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
                    {formatMarketCap(coin.market_cap)}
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
