
const navigationItems = [
  { label: "Overview", href: "#overview", icon: "◈" },
  { label: "Markets", href: "#markets", icon: "₿" },
  { label: "Charts", href: "#charts", icon: "▥" },
  { label: "Watchlist", href: "#watchlist", icon: "☆" },
  { label: "Portfolio", href: "#portfolio", icon: "◷" },
];

export default function Sidebar() {
  return (
    <aside className="w-full shrink-0 bg-slate-950 p-4 text-white md:sticky md:top-0 md:h-screen md:w-64 md:p-5">

      {/* Brand */}
      <div className="mb-5 md:mb-10">
        <h1 className="text-2xl font-bold text-cyan-400">
          CoinPulse PK
        </h1>

        <p className="mt-2 text-xs text-slate-400">
          Crypto markets. Clear insights.
        </p>
      </div>

      {/* Navigation */}
      <nav>
        <p className="mb-3 hidden text-xs uppercase tracking-wider text-slate-500 md:block">
          Main Menu
        </p>

        <ul className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible">

          {navigationItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="block rounded-lg px-4 py-3 text-sm text-slate-300 transition-colors hover:bg-cyan-500/10 hover:text-cyan-400"
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </a>
            </li>
          ))}

        </ul>
      </nav>

      {/* Project information */}
      <div className="mt-8 hidden border-t border-slate-800 pt-5 md:block">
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
