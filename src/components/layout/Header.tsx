
export default function Header() {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-800 bg-slate-900 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">

      {/* Page title */}
      <div>
        <h2 className="text-xl font-semibold text-white">
          Market Dashboard
        </h2>

        <p className="text-sm text-slate-400">
          Welcome to CoinPulse PK
        </p>
      </div>

      {/* Header controls */}
      <div className="flex w-full flex-wrap gap-2 lg:w-auto">

        <input
          type="text"
          placeholder="Search cryptocurrency..."
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-400 sm:min-w-56"
        />

        <button
          type="button"
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400"
        >
          USD
        </button>

        <button
          type="button"
          className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-white hover:bg-slate-800"
        >
          Light Mode
        </button>

      </div>

    </header>
  );
}
