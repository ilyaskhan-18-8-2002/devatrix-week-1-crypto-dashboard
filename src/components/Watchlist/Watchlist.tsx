
export default function Watchlist() {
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

      <div className="mt-5 rounded-lg border border-dashed border-slate-700 p-8 text-center">

        <p className="text-slate-400">
          No favourite coins added yet.
        </p>

        <p className="mt-2 text-xs text-slate-500">
          Add cryptocurrencies from the market table.
        </p>

      </div>

    </section>
  );
}
