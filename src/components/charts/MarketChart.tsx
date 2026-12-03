
export default function MarketChart() {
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
        </div>

        <div className="flex gap-2">
          <button className="rounded-lg bg-cyan-500 px-3 py-2 text-sm text-slate-950">
            24H
          </button>

          <button className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-white">
            7D
          </button>

          <button className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-white">
            30D
          </button>
        </div>
      </div>

      <div className="mt-6 flex h-64 items-center justify-center rounded-lg border border-dashed border-slate-700">
        <p className="text-sm text-slate-500">
          Historical price chart will appear here.
        </p>
      </div>

    </section>
  );
}
