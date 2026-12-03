
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import MarketOverview from "@/components/dashboard/MarketOverview";
import CryptoTable from "@/components/dashboard/CryptoTable";
import StatusBanner from "@/components/dashboard/StatusBanner";

import MarketChart from "@/components/charts/MarketChart";
import Watchlist from "@/components/Watchlist/Watchlist";
import Portfolio from "@/components/portfolio/Portfolio";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950 md:flex-row">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Header */}
        <Header />

        {/* Dashboard Sections */}
        <div className="w-full flex-1 space-y-6 p-4 sm:p-6">

          <StatusBanner />

          <MarketOverview />

          <CryptoTable />

          <MarketChart />

          <Watchlist />

          <Portfolio />

        </div>

        {/* Footer */}
        <Footer />

      </div>

    </main>
  );
}
