
const overviewItems = [
  {
    title: "Total Market Cap",
    value: "--",
    description: "Global crypto market value",
  },
  {
    title: "24h Market Change",
    value: "--",
    description: "Market movement in 24 hours",
  },
  {
    title: "Bitcoin Dominance",
    value: "--",
    description: "Bitcoin share of the market",
  },
];

export default function MarketOverview() {
  return (
   <section
  id="overview"
  className="scroll-mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
>

      {overviewItems.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-slate-800 bg-slate-900 p-5"
        >
          <p className="text-sm text-slate-400">
            {item.title}
          </p>

          <h3 className="mt-3 text-2xl font-bold text-white">
            {item.value}
          </h3>

          <p className="mt-2 text-xs text-slate-500">
            {item.description}
          </p>
        </div>
      ))}

    </section>
  );
}
