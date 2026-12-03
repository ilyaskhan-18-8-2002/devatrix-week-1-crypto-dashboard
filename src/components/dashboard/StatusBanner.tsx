
export default function StatusBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">

      <span className="text-xl text-amber-400">
        !
      </span>

      <div>
        <h3 className="font-semibold text-amber-300">
          Market data connection
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Waiting for the market API connection.
          Live data will appear once connected.
        </p>
      </div>

    </div>
  );
}
