import { Zap, Shield, Users, Globe } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0057B8] to-[#003366] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">About EUPOWEREX</h1>
          <p className="text-xl max-w-3xl">
            Leading European power trading exchange platform delivering secure and transparent
            electricity trading infrastructure
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-[#111827] mb-6">Our Mission</h2>
            <p className="text-xl text-[#6B7280] mb-8">
              To facilitate efficient and transparent electricity trading across European markets,
              supporting the energy transition and promoting sustainable power generation.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#111827] text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <Zap className="h-12 w-12 text-[#0057B8] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Innovation</h3>
              <p className="text-[#6B7280]">
                Cutting-edge technology for modern energy markets
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <Shield className="h-12 w-12 text-[#22C55E] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Security</h3>
              <p className="text-[#6B7280]">
                Bank-level security for all transactions
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <Users className="h-12 w-12 text-[#06B6D4] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Collaboration</h3>
              <p className="text-[#6B7280]">
                Working with market participants across Europe
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <Globe className="h-12 w-12 text-[#8B5CF6] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-3">Sustainability</h3>
              <p className="text-[#6B7280]">
                Supporting the renewable energy transition
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-[#0057B8] mb-2">15+</div>
              <div className="text-xl text-[#6B7280]">Countries Served</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#22C55E] mb-2">1000+</div>
              <div className="text-xl text-[#6B7280]">Active Traders</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#06B6D4] mb-2">500+</div>
              <div className="text-xl text-[#6B7280]">GWh Traded Daily</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0057B8] to-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join EUPOWEREX Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Become part of Europe's leading power trading community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup"
              className="bg-[#22C55E] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#16a34a] transition"
            >
              Get Started
            </a>
            <a
              href="/contact"
              className="bg-white text-[#0057B8] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
