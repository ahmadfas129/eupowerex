import { Zap, Activity, RefreshCw, TrendingUp } from 'lucide-react';

export default function IntradayMarket() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#22C55E] to-[#16a34a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Intraday Market</h1>
          <p className="text-xl max-w-3xl">
            Continuous electricity trading closer to real-time delivery. Balance your portfolio and
            manage short-term supply changes efficiently.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#111827] mb-6">
                What is the Intraday Market?
              </h2>
              <p className="text-[#6B7280] mb-4">
                The Intraday Market enables continuous trading of electricity up to 30 minutes
                before delivery. This allows market participants to fine-tune their positions after
                the day-ahead market closes, responding to forecast changes, unplanned outages, or
                other market developments.
              </p>
              <p className="text-[#6B7280]">
                Trading is available 24/7, providing maximum flexibility to balance supply and
                demand closer to real-time.
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-[#111827] mb-4">Trading Windows</h3>
              <ul className="space-y-3 text-[#6B7280]">
                <li className="flex items-start">
                  <RefreshCw className="h-5 w-5 text-[#22C55E] mr-2 mt-0.5" />
                  <span>Continuous trading: 24/7</span>
                </li>
                <li className="flex items-start">
                  <RefreshCw className="h-5 w-5 text-[#22C55E] mr-2 mt-0.5" />
                  <span>Gate closure: 30 minutes before delivery</span>
                </li>
                <li className="flex items-start">
                  <RefreshCw className="h-5 w-5 text-[#22C55E] mr-2 mt-0.5" />
                  <span>Minimum contract duration: 15 minutes</span>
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
              <Zap className="h-12 w-12 text-[#22C55E] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Real-Time Trading</h3>
              <p className="text-[#6B7280]">
                Trade electricity continuously, adjusting positions up to 30 minutes before
                delivery.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <Activity className="h-12 w-12 text-[#0057B8] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Flexible Products</h3>
              <p className="text-[#6B7280]">
                15-minute, 30-minute, and hourly products available for precise portfolio balancing.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <TrendingUp className="h-12 w-12 text-[#06B6D4] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Price Optimization</h3>
              <p className="text-[#6B7280]">
                Optimize costs by trading closer to delivery, responding to market conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-[#111827] mb-4">
                Balance Renewable Generation
              </h3>
              <p className="text-[#6B7280]">
                Adjust positions based on updated wind and solar forecasts, minimizing imbalance
                costs and maximizing renewable integration.
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-[#111827] mb-4">
                Manage Unplanned Outages
              </h3>
              <p className="text-[#6B7280]">
                Quickly respond to generator outages or transmission constraints by trading in the
                intraday market.
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-[#111827] mb-4">
                Optimize Portfolio
              </h3>
              <p className="text-[#6B7280]">
                Fine-tune your electricity portfolio based on the latest demand forecasts and market
                conditions.
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-[#111827] mb-4">Arbitrage Opportunities</h3>
              <p className="text-[#6B7280]">
                Capture value from price differences between day-ahead and intraday markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#22C55E] to-[#16a34a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Trade Intraday Markets</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Access continuous intraday trading with EUPOWEREX
          </p>
          <a
            href="/pricing"
            className="bg-white text-[#22C55E] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
}
