
export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-slate-900 px-6 py-4 text-white">

      <div>
        <h2 className="text-xl font-semibold">
          Market Dashboard
        </h2>
        <p className="text-sm text-slate-400">
          Welcome to CoinPulse PK
        </p>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search cryptocurrency..."
          className="w-64 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm outline-none focus:border-cyan-400"
        />

        <button
          type="button"
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400"
        >
          USD
        </button>

        <button
          type="button"
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
        >
          Light Mode
        </button>
      </div>

    </header>
  );
}
