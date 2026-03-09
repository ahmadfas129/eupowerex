import { FileText, Calendar, TrendingUp } from 'lucide-react';

export default function Insights() {
  const insights = [
    {
      title: 'European Power Prices Surge Amid Cold Weather',
      date: 'March 5, 2026',
      category: 'Market Report',
      excerpt: 'Day-ahead electricity prices across Europe reached record highs as cold weather increased heating demand...',
    },
    {
      title: 'Renewable Energy Integration: Challenges and Opportunities',
      date: 'February 28, 2026',
      category: 'Analysis',
      excerpt: 'The rapid growth of wind and solar capacity is transforming European power markets...',
    },
    {
      title: 'Q1 2026 Market Review: Volatility and Trading Patterns',
      date: 'February 20, 2026',
      category: 'Quarterly Review',
      excerpt: 'Q1 2026 saw increased price volatility due to supply constraints and variable renewable output...',
    },
    {
      title: 'Grid Stability in the Age of Renewables',
      date: 'February 10, 2026',
      category: 'Policy Update',
      excerpt: 'New regulations aim to ensure grid stability as renewable penetration increases across Europe...',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Market Insights</h1>
          <p className="text-xl max-w-3xl">
            Expert analysis, reports, and forecasts on European electricity markets
          </p>
        </div>
      </section>

      {/* Insights Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {insights.map((insight, index) => (
              <article
                key={index}
                className="bg-[#F5F7FA] p-8 rounded-lg hover:shadow-lg transition"
              >
                <div className="flex items-center mb-4">
                  <span className="bg-[#0057B8] text-white text-xs px-3 py-1 rounded-full mr-3">
                    {insight.category}
                  </span>
                  <div className="flex items-center text-sm text-[#6B7280]">
                    <Calendar className="h-4 w-4 mr-1" />
                    {insight.date}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#111827] mb-3">{insight.title}</h3>
                <p className="text-[#6B7280] mb-4">{insight.excerpt}</p>
                <a href="#" className="text-[#0057B8] font-semibold hover:text-[#003366]">
                  Read More →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">
            Insight Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg text-center">
              <FileText className="h-12 w-12 text-[#0057B8] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-2">Market Reports</h3>
              <p className="text-[#6B7280]">
                Daily and weekly electricity market analysis
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg text-center">
              <TrendingUp className="h-12 w-12 text-[#22C55E] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-2">Price Forecasts</h3>
              <p className="text-[#6B7280]">
                Short and long-term electricity price predictions
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg text-center">
              <FileText className="h-12 w-12 text-[#8B5CF6] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-2">Policy Updates</h3>
              <p className="text-[#6B7280]">
                Energy policy changes and regulatory updates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Subscribe to Market Insights</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get the latest energy market analysis delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="bg-[#22C55E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#16a34a] transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
