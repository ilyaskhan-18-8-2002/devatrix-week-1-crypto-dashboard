
export default function Sidebar() {
  return (
    <aside className="w-full shrink-0 bg-slate-950 p-5 text-white md:min-h-screen md:w-64">

      {/* Brand */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-cyan-400">
          CoinPulse PK
        </h1>

        <p className="mt-2 text-xs text-slate-400">
          Crypto markets. Clear insights.
        </p>
      </div>

      {/* Navigation */}
      <nav>
        <p className="mb-3 text-xs uppercase text-slate-500">
          Main Menu
        </p>

        <ul className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">

          <li>
            <a href="#overview" className="block rounded-lg bg-cyan-500/10 p-3 text-cyan-400 hover:bg-cyan-500/20">
              ◈ Overview
            </a>
          </li>

          <li>
            <a href="#markets" className="block rounded-lg p-3 text-slate-300 hover:bg-slate-800">
              ₿ Markets
            </a>
          </li>

          <li>
            <a href="#charts" className="block rounded-lg p-3 text-slate-300 hover:bg-slate-800">
              ▥ Charts
            </a>
          </li>

          <li>
            <a href="#watchlist" className="block rounded-lg p-3 text-slate-300 hover:bg-slate-800">
              ☆ Watchlist
            </a>
          </li>

          <li>
            <a href="#portfolio" className="block rounded-lg p-3 text-slate-300 hover:bg-slate-800">
              ◷ Portfolio
            </a>
          </li>

        </ul>
      </nav>

      {/* Footer information */}
      <div className="mt-8 border-t border-slate-800 pt-5 md:mt-16">
        <p className="text-xs text-slate-500">
          Week 1 Project
        </p>

        <p className="mt-2 text-sm text-slate-300">
          Devatrix Technologies
        </p>
      </div>

    </aside>
  );
}
