
export default function Portfolio() {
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
            --
          </h3>
        </div>

        <div className="rounded-lg bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            Unrealized Profit / Loss
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            --
          </h3>
        </div>

      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-medium text-white"
        >
          Buy
        </button>

        <button
          type="button"
          className="rounded-lg bg-red-500 px-5 py-2 text-sm font-medium text-white"
        >
          Sell
        </button>
      </div>

    </section>
  );
}
