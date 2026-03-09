import { Gavel, Battery, Wifi, Shield } from 'lucide-react';

export default function EnergyAuctions() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#06B6D4] to-[#0891b2] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Energy Auctions</h1>
          <p className="text-xl max-w-3xl">
            Energy auctions for balancing and grid stability. Participate in capacity markets and
            ancillary services to support the European power grid.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#111827] mb-4">
              What are Energy Auctions?
            </h2>
            <p className="text-[#6B7280] max-w-3xl mx-auto">
              Energy auctions are competitive procurement mechanisms used to secure capacity
              reserves, frequency regulation, and other ancillary services necessary for grid
              stability and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-[#F5F7FA] rounded-lg">
              <Gavel className="h-12 w-12 text-[#06B6D4] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Capacity Auctions</h3>
              <p className="text-sm text-[#6B7280]">
                Secure generation capacity to meet future demand
              </p>
            </div>
            <div className="text-center p-6 bg-[#F5F7FA] rounded-lg">
              <Battery className="h-12 w-12 text-[#22C55E] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Reserve Auctions</h3>
              <p className="text-sm text-[#6B7280]">
                Provide balancing reserves for grid stability
              </p>
            </div>
            <div className="text-center p-6 bg-[#F5F7FA] rounded-lg">
              <Wifi className="h-12 w-12 text-[#0057B8] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Frequency Regulation</h3>
              <p className="text-sm text-[#6B7280]">
                Maintain grid frequency within acceptable ranges
              </p>
            </div>
            <div className="text-center p-6 bg-[#F5F7FA] rounded-lg">
              <Shield className="h-12 w-12 text-[#8B5CF6] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Reliability Services</h3>
              <p className="text-sm text-[#6B7280]">
                Ensure long-term power system reliability
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Auction Types Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">
            Auction Types
          </h2>
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Capacity Mechanisms</h3>
              <p className="text-[#6B7280] mb-4">
                Capacity mechanisms ensure adequate generation capacity is available to meet future
                demand, especially during peak periods. Generators bid to provide capacity guarantees
                in exchange for capacity payments.
              </p>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Long-term capacity auctions (1-15 years)</li>
                <li>• Transition auctions for near-term capacity needs</li>
                <li>• Technology-neutral procurement</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Balancing Services</h3>
              <p className="text-[#6B7280] mb-4">
                Balancing services help transmission system operators maintain grid stability by
                quickly adjusting supply or demand in response to frequency deviations.
              </p>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Frequency Containment Reserves (FCR)</li>
                <li>• Automatic Frequency Restoration Reserves (aFRR)</li>
                <li>• Manual Frequency Restoration Reserves (mFRR)</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Ancillary Services</h3>
              <p className="text-[#6B7280] mb-4">
                Additional services required to maintain power quality and grid reliability, including
                voltage support, black start capability, and reactive power compensation.
              </p>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Voltage control services</li>
                <li>• Black start capability</li>
                <li>• Reactive power services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Participation Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">
            Benefits of Participation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-l-4 border-[#06B6D4] pl-6">
              <h3 className="text-xl font-semibold text-[#111827] mb-3">For Asset Owners</h3>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Additional revenue streams from capacity payments</li>
                <li>• Utilize existing assets more efficiently</li>
                <li>• Long-term revenue certainty through multi-year contracts</li>
                <li>• Support grid stability and energy transition</li>
              </ul>
            </div>
            <div className="border-l-4 border-[#22C55E] pl-6">
              <h3 className="text-xl font-semibold text-[#111827] mb-3">For Grid Operators</h3>
              <ul className="space-y-2 text-[#6B7280]">
                <li>• Cost-effective procurement of essential services</li>
                <li>• Competitive price discovery</li>
                <li>• Enhanced grid reliability and security</li>
                <li>• Transparent market-based mechanisms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#06B6D4] to-[#0891b2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Participate in Energy Auctions</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Access capacity markets and ancillary services auctions with EUPOWEREX
          </p>
          <a
            href="/pricing"
            className="bg-white text-[#06B6D4] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
}
