import { LineChart, Database, Download, TrendingUp } from 'lucide-react';

export default function MarketData() {
  const mockPrices = [
    { time: '00:00', price: 45.2, volume: 1250 },
    { time: '06:00', price: 52.8, volume: 1580 },
    { time: '12:00', price: 68.5, volume: 2100 },
    { time: '18:00', price: 75.3, volume: 2350 },
    { time: '23:00', price: 58.9, volume: 1820 },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0057B8] to-[#003366] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Market Data</h1>
          <p className="text-xl max-w-3xl">
            Real-time and historical electricity market data for informed trading decisions
          </p>
        </div>
      </section>

      {/* Current Prices Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-[#111827]">Today's Prices</h2>
            <button className="flex items-center bg-[#0057B8] text-white px-4 py-2 rounded hover:bg-[#003366] transition">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </button>
          </div>

          <div className="bg-[#F5F7FA] p-8 rounded-lg">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#111827]">Time</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#111827]">Price (EUR/MWh)</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#111827]">Volume (MW)</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPrices.map((item, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="px-4 py-3 text-sm text-[#111827]">{item.time}</td>
                      <td className="px-4 py-3 text-sm text-[#111827] font-semibold">
                        €{item.price}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#6B7280]">{item.volume}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Data Features */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">
            Available Data Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <LineChart className="h-12 w-12 text-[#0057B8] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Real-Time Prices</h3>
              <p className="text-[#6B7280]">
                Live electricity price feeds from European power exchanges with millisecond updates.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <Database className="h-12 w-12 text-[#22C55E] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Historical Data</h3>
              <p className="text-[#6B7280]">
                Access years of historical electricity price data for analysis and forecasting.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <TrendingUp className="h-12 w-12 text-[#06B6D4] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Market Analytics</h3>
              <p className="text-[#6B7280]">
                Trading volume, liquidity indicators, and market depth analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#111827] mb-6">
            Get Full Access to Market Data
          </h2>
          <p className="text-xl text-[#6B7280] mb-8 max-w-2xl mx-auto">
            Subscribe to access real-time data, historical databases, and advanced analytics
          </p>
          <a
            href="/pricing"
            className="bg-[#0057B8] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#003366] transition inline-block"
          >
            View Pricing Plans
          </a>
        </div>
      </section>
    </div>
  );
}
