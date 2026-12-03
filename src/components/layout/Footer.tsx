
export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-800 bg-slate-900 px-6 py-6">

      <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

        <div>
          <h3 className="font-semibold text-cyan-400">
            CoinPulse PK
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Crypto markets. Clear insights.
          </p>
        </div>

        <p className="text-xs text-slate-500">
          © 2026 CoinPulse PK. All rights reserved.
        </p>

      </div>

    </footer>
  );
}
