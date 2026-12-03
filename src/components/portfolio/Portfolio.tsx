
"use client";

import { useEffect, useState } from "react";

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
}

interface Transaction {
  id: string;
  coinId: string;
  coinName: string;
  symbol: string;
  type: "buy" | "sell";
  quantity: number;
  price: number;
  date: string;
}

interface Holding {
  coinId: string;
  coinName: string;
  symbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
}

const STORAGE_KEY = "coinpulse-portfolio";

export default function Portfolio() {
  const [coins, setCoins] = useState<Crypto[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy");

  const [coinId, setCoinId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch {
        console.error("Invalid portfolio data in localStorage.");
      }
    }

    async function fetchCoins() {
      try {
        const response = await fetch("/api/crypto");

        if (!response.ok) {
          throw new Error("Unable to fetch coin prices.");
        }

        const data: Crypto[] = await response.json();

        setCoins(data);

        if (data.length > 0) {
          setCoinId(data[0].id);
        }
      } catch (error) {
        console.error("Portfolio Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCoins();
  }, []);

  const saveTransactions = (updated: Transaction[]) => {
    setTransactions(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const holdings: Holding[] = coins
    .map((coin) => {
      const coinTransactions = transactions.filter(
        (transaction) => transaction.coinId === coin.id
      );

      let heldQuantity = 0;
      let remainingCost = 0;

      for (const transaction of coinTransactions) {
        if (transaction.type === "buy") {
          heldQuantity += transaction.quantity;
          remainingCost += transaction.quantity * transaction.price;
        } else {
          if (heldQuantity <= 0 || transaction.quantity > heldQuantity) {
            continue;
          }

          const averageCost = remainingCost / heldQuantity;

          heldQuantity -= transaction.quantity;
          remainingCost -= transaction.quantity * averageCost;
        }
      }

      if (heldQuantity <= 0) {
        return null;
      }

      return {
        coinId: coin.id,
        coinName: coin.name,
        symbol: coin.symbol,
        quantity: heldQuantity,
        averagePrice: remainingCost / heldQuantity,
        currentPrice: coin.current_price,
      };
    })
    .filter((holding): holding is Holding => holding !== null);

  const totalValue = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.currentPrice,
    0
  );

  const totalCost = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.averagePrice,
    0
  );

  const profitLoss = totalValue - totalCost;

  const profitPercentage =
    totalCost > 0 ? (profitLoss / totalCost) * 100 : 0;

  const handleTrade = () => {
    setMessage("");

    const selectedCoin = coins.find((coin) => coin.id === coinId);
    const tradeQuantity = Number(quantity);
    const tradePrice = Number(purchasePrice);

    if (
      !selectedCoin ||
      !Number.isFinite(tradeQuantity) ||
      !Number.isFinite(tradePrice) ||
      tradeQuantity <= 0 ||
      tradePrice <= 0
    ) {
      setMessage("Please enter a valid coin, quantity and price.");
      return;
    }

    if (tradeType === "sell") {
      const holding = holdings.find(
        (item) => item.coinId === coinId
      );

      if (!holding || tradeQuantity > holding.quantity) {
        setMessage("You cannot sell more coins than you own.");
        return;
      }
    }

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      coinId: selectedCoin.id,
      coinName: selectedCoin.name,
      symbol: selectedCoin.symbol,
      type: tradeType,
      quantity: tradeQuantity,
      price: tradePrice,
      date: new Date().toISOString(),
    };

    saveTransactions([...transactions, newTransaction]);

    setQuantity("");
    setPurchasePrice("");
    setShowForm(false);
    setMessage("Transaction saved successfully.");
  };

  const formatMoney = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <section
      id="portfolio"
      className="scroll-mt-6 rounded-xl border border-slate-800 bg-slate-900 p-5"
    >
      <h2 className="text-lg font-semibold text-white">
        Paper Trading Portfolio
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        Practice cryptocurrency trading without real money.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            Portfolio Value
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            {loading ? "Loading..." : formatMoney(totalValue)}
          </h3>
        </div>

        <div className="rounded-lg bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            Unrealized Profit / Loss
          </p>

          <h3
            className={`mt-2 text-2xl font-bold ${
              profitLoss >= 0 ? "text-green-400" : "text-red-400"
            }`}
          >
            {loading
              ? "Loading..."
              : `${formatMoney(profitLoss)} (${profitPercentage.toFixed(2)}%)`}
          </h3>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={() => {
            setTradeType("buy");
            setShowForm(true);
            setMessage("");
          }}
          className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-600"
        >
          Buy
        </button>

        <button
          type="button"
          onClick={() => {
            setTradeType("sell");
            setShowForm(true);
            setMessage("");
          }}
          className="rounded-lg bg-red-500 px-5 py-2 text-sm font-medium text-white hover:bg-red-600"
        >
          Sell
        </button>
      </div>

      {showForm && (
        <div className="mt-5 rounded-lg border border-slate-700 bg-slate-800 p-4">
          <h3 className="mb-4 font-semibold text-white">
            {tradeType === "buy" ? "Buy Cryptocurrency" : "Sell Cryptocurrency"}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Select Coin
              </label>

              <select
                value={coinId}
                onChange={(e) => setCoinId(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
              >
                {coins.map((coin) => (
                  <option key={coin.id} value={coin.id}>
                    {coin.name} ({coin.symbol.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Quantity
              </label>

              <input
                type="number"
                min="0"
                step="any"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter quantity"
                className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                {tradeType === "buy" ? "Purchase Price (USD)" : "Selling Price (USD)"}
              </label>

              <input
                type="number"
                min="0"
                step="any"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                placeholder="Enter price"
                className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
              />
            </div>
          </div>

          {message && (
            <p className="mt-3 text-sm text-yellow-400">
              {message}
            </p>
          )}

          <div className="mt-4 flex gap-3">
            <button
              onClick={handleTrade}
              type="button"
              disabled={coins.length === 0}
              className="rounded-lg bg-cyan-500 px-5 py-2 text-sm font-medium text-slate-950 disabled:opacity-50"
            >
              Confirm {tradeType === "buy" ? "Buy" : "Sell"}
            </button>

            <button
              onClick={() => setShowForm(false)}
              type="button"
              className="rounded-lg bg-slate-700 px-5 py-2 text-sm text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {message && !showForm && (
        <p className="mt-3 text-sm text-green-400">{message}</p>
      )}

      <div className="mt-6">
        <h3 className="mb-3 font-semibold text-white">
          My Holdings
        </h3>

        {holdings.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-700 p-6 text-center text-sm text-slate-400">
            No holdings yet. Buy your first cryptocurrency to get started.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 text-slate-400">
                <tr>
                  <th className="p-3">Coin</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Average Entry</th>
                  <th className="p-3">Current Price</th>
                  <th className="p-3">Value</th>
                </tr>
              </thead>

              <tbody>
                {holdings.map((holding) => (
                  <tr
                    key={holding.coinId}
                    className="border-t border-slate-800 text-slate-300"
                  >
                    <td className="p-3 text-white">
                      {holding.coinName}
                    </td>
                    <td className="p-3">{holding.quantity}</td>
                    <td className="p-3">
                      {formatMoney(holding.averagePrice)}
                    </td>
                    <td className="p-3">
                      {formatMoney(holding.currentPrice)}
                    </td>
                    <td className="p-3">
                      {formatMoney(holding.quantity * holding.currentPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-6">
        <h3 className="mb-3 font-semibold text-white">
          Transaction History
        </h3>

        {transactions.length === 0 ? (
          <p className="text-sm text-slate-400">
            No transactions yet.
          </p>
        ) : (
          <div className="space-y-2">
            {[...transactions].reverse().map((transaction) => (
              <div
                key={transaction.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-800 p-3 text-sm"
              >
                <div>
                  <span
                    className={
                      transaction.type === "buy"
                        ? "font-semibold text-green-400"
                        : "font-semibold text-red-400"
                    }
                  >
                    {transaction.type.toUpperCase()}
                  </span>

                  <span className="ml-2 text-white">
                    {transaction.coinName}
                  </span>
                </div>

                <div className="text-slate-400">
                  {transaction.quantity} × {formatMoney(transaction.price)}
                </div>

                <div className="text-xs text-slate-500">
                  {new Date(transaction.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
