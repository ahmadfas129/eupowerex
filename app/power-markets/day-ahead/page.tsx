import { Clock, TrendingUp, BarChart3, Shield } from 'lucide-react';

export default function DayAheadMarket() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0057B8] to-[#003366] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Day-Ahead Market</h1>
          <p className="text-xl max-w-3xl">
            Electricity trading scheduled one day before delivery. Optimize your power procurement
            with forward planning and competitive pricing.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#111827] mb-6">
                What is the Day-Ahead Market?
              </h2>
              <p className="text-[#6B7280] mb-4">
                The Day-Ahead Market is an electricity market where power is traded for delivery the
                next day. Market participants submit their bids and offers before 12:00 CET, and
                the market clearing price is determined through an auction process.
              </p>
              <p className="text-[#6B7280]">
                This market allows generators, suppliers, and traders to optimize their portfolios
                and secure electricity at transparent, competitive prices for the following day.
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-[#111827] mb-4">Market Schedule</h3>
              <ul className="space-y-3 text-[#6B7280]">
                <li className="flex items-start">
                  <Clock className="h-5 w-5 text-[#0057B8] mr-2 mt-0.5" />
                  <span>Gate closure: 12:00 CET (D-1)</span>
                </li>
                <li className="flex items-start">
                  <Clock className="h-5 w-5 text-[#0057B8] mr-2 mt-0.5" />
                  <span>Results publication: 12:42 CET (D-1)</span>
                </li>
                <li className="flex items-start">
                  <Clock className="h-5 w-5 text-[#0057B8] mr-2 mt-0.5" />
                  <span>Delivery: 00:00 - 24:00 CET (D)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <TrendingUp className="h-12 w-12 text-[#0057B8] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Price Transparency</h3>
              <p className="text-[#6B7280]">
                Clear market clearing prices for all 24 hours of the next day, enabling optimal
                procurement decisions.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <BarChart3 className="h-12 w-12 text-[#22C55E] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Liquidity</h3>
              <p className="text-[#6B7280]">
                Access to deep liquidity with thousands of market participants across European
                power markets.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <Shield className="h-12 w-12 text-[#06B6D4] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Secure Trading</h3>
              <p className="text-[#6B7280]">
                Guaranteed settlement and delivery through secure clearing infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-l-4 border-[#0057B8] pl-6">
              <h3 className="text-xl font-semibold text-[#111827] mb-3">For Generators</h3>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Optimal planning of generation schedule</li>
                <li>• Price discovery for electricity production</li>
                <li>• Risk management through forward trading</li>
              </ul>
            </div>
            <div className="border-l-4 border-[#22C55E] pl-6">
              <h3 className="text-xl font-semibold text-[#111827] mb-3">For Suppliers</h3>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Cost-effective procurement of electricity</li>
                <li>• Portfolio optimization</li>
                <li>• Hedging demand fluctuations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0057B8] to-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Trading Day-Ahead</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Access European day-ahead electricity markets with EUPOWEREX
          </p>
          <a
            href="/pricing"
            className="bg-[#22C55E] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#16a34a] transition inline-block"
          >
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
}
