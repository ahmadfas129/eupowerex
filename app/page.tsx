import Link from 'next/link';
import { ArrowRight, Zap, TrendingUp, Shield, BarChart } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0057B8] to-[#003366] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              European Power Trading Exchange Platform
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-100 max-w-3xl mx-auto">
              Delivering secure and transparent electricity trading infrastructure for European energy markets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/power-markets/day-ahead"
                className="bg-[#22C55E] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#16a34a] transition flex items-center justify-center"
              >
                Explore Power Markets
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/market-data"
                className="bg-white text-[#0057B8] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                View Market Data
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#111827] mb-4">
              Why Choose EUPOWEREX
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Leading European power exchange platform with cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="bg-[#0057B8] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#111827]">Real-Time Trading</h3>
              <p className="text-[#6B7280]">
                Access live electricity market data and execute trades instantly
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-[#22C55E] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#111827]">Secure Platform</h3>
              <p className="text-[#6B7280]">
                Bank-level security infrastructure for all transactions
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-[#06B6D4] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#111827]">Market Analytics</h3>
              <p className="text-[#6B7280]">
                Advanced analytics and forecasting tools for better decisions
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-[#003366] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#111827]">Transparent Pricing</h3>
              <p className="text-[#6B7280]">
                Clear and transparent pricing across all energy markets
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Power Markets Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#111827] mb-4">
              Power Market Solutions
            </h2>
            <p className="text-xl text-[#6B7280]">
              Comprehensive electricity trading services across European markets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-[#0057B8] mb-4">
                Day-Ahead Market
              </h3>
              <p className="text-[#6B7280] mb-6">
                Electricity trading scheduled one day before delivery. Optimize your power procurement with forward planning and competitive pricing.
              </p>
              <Link
                href="/power-markets/day-ahead"
                className="text-[#0057B8] font-semibold flex items-center hover:text-[#003366]"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-[#22C55E] mb-4">
                Intraday Market
              </h3>
              <p className="text-[#6B7280] mb-6">
                Continuous electricity trading closer to real-time delivery. Balance your portfolio and manage short-term supply changes.
              </p>
              <Link
                href="/power-markets/intraday"
                className="text-[#22C55E] font-semibold flex items-center hover:text-[#16a34a]"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-[#06B6D4] mb-4">
                Energy Auctions
              </h3>
              <p className="text-[#6B7280] mb-6">
                Energy auctions for balancing and grid stability. Participate in capacity markets and ancillary services.
              </p>
              <Link
                href="/power-markets/auctions"
                className="text-[#06B6D4] font-semibold flex items-center hover:text-[#0891b2]"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0057B8] to-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Trading?
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Join thousands of energy traders and access European power markets with EUPOWEREX
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-[#22C55E] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#16a34a] transition"
            >
              Create Account
            </Link>
            <Link
              href="/pricing"
              className="bg-white text-[#0057B8] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
