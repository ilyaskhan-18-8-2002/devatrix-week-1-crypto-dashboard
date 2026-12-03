
export default function CryptoTable() {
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
            <tr>
              <td
                colSpan={6}
                className="p-8 text-center text-slate-400"
              >
                Cryptocurrency data will appear here
                when we connect the market API.
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </section>
  );
}
