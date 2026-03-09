import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Zap className="h-8 w-8 text-[#22C55E]" />
              <span className="ml-2 text-xl font-bold">EUPOWEREX</span>
            </div>
            <p className="text-gray-400">
              European Power Trading Exchange Platform
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-[#22C55E]">Power Markets</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/power-markets/day-ahead" className="text-gray-400 hover:text-white transition">
                  Day-Ahead Market
                </Link>
              </li>
              <li>
                <Link href="/power-markets/intraday" className="text-gray-400 hover:text-white transition">
                  Intraday Market
                </Link>
              </li>
              <li>
                <Link href="/power-markets/auctions" className="text-gray-400 hover:text-white transition">
                  Energy Auctions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-[#22C55E]">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/market-data" className="text-gray-400 hover:text-white transition">
                  Market Data
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="text-gray-400 hover:text-white transition">
                  Analytics
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-gray-400 hover:text-white transition">
                  Market Insights
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-white transition">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-[#22C55E]">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-400 hover:text-white transition">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-gray-400 hover:text-white transition">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} EUPOWEREX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
