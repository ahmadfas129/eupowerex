import { BarChart3, PieChart, Activity, TrendingUp } from 'lucide-react';

export default function Analytics() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#06B6D4] to-[#0891b2] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Market Analytics</h1>
          <p className="text-xl max-w-3xl">
            Advanced analytics and forecasting tools for better energy trading decisions
          </p>
        </div>
      </section>

      {/* Analytics Tools */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">
            Analytics Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[#F5F7FA] p-6 rounded-lg text-center">
              <BarChart3 className="h-12 w-12 text-[#0057B8] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Price Analysis</h3>
              <p className="text-sm text-[#6B7280]">
                Detailed electricity price trend analysis
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-6 rounded-lg text-center">
              <TrendingUp className="h-12 w-12 text-[#22C55E] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Price Forecasting</h3>
              <p className="text-sm text-[#6B7280]">
                AI-powered price predictions
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-6 rounded-lg text-center">
              <Activity className="h-12 w-12 text-[#06B6D4] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Volume Analysis</h3>
              <p className="text-sm text-[#6B7280]">
                Trading volume and liquidity metrics
              </p>
            </div>
            <div className="bg-[#F5F7FA] p-6 rounded-lg text-center">
              <PieChart className="h-12 w-12 text-[#8B5CF6] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Market Share</h3>
              <p className="text-sm text-[#6B7280]">
                Competitive market analysis
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-[#111827] mb-6">
                Advanced Forecasting
              </h2>
              <p className="text-[#6B7280] mb-4">
                Our AI-powered forecasting models analyze historical data, weather patterns, and
                market fundamentals to predict future electricity prices with high accuracy.
              </p>
              <ul className="space-y-3 text-[#6B7280]">
                <li>• Machine learning price models</li>
                <li>• Weather-adjusted forecasts</li>
                <li>• Renewable generation predictions</li>
                <li>• Demand forecasting</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#111827] mb-6">
                Risk Analytics
              </h2>
              <p className="text-[#6B7280] mb-4">
                Comprehensive risk management tools to assess market volatility, price exposure,
                and portfolio risks.
              </p>
              <ul className="space-y-3 text-[#6B7280]">
                <li>• Value at Risk (VaR) calculations</li>
                <li>• Volatility analysis</li>
                <li>• Scenario modeling</li>
                <li>• Stress testing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#06B6D4] to-[#0891b2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Access Advanced Analytics</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get insights from our professional and enterprise tier analytics tools
          </p>
          <a
            href="/pricing"
            className="bg-white text-[#06B6D4] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            View Plans
          </a>
        </div>
      </section>
    </div>
  );
}
