'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [powerMarketsOpen, setPowerMarketsOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <nav className="bg-[#0057B8] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold">EUPOWEREX</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-[#22C55E] transition">
              Home
            </Link>
            
            <div className="relative group">
              <button className="flex items-center hover:text-[#22C55E] transition">
                Power Markets
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link
                  href="/power-markets/day-ahead"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Day-Ahead Market
                </Link>
                <Link
                  href="/power-markets/intraday"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Intraday Market
                </Link>
                <Link
                  href="/power-markets/auctions"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Energy Auctions
                </Link>
              </div>
            </div>

            <Link href="/market-data" className="hover:text-[#22C55E] transition">
              Market Data
            </Link>
            <Link href="/analytics" className="hover:text-[#22C55E] transition">
              Analytics
            </Link>
            <Link href="/insights" className="hover:text-[#22C55E] transition">
              Insights
            </Link>
            <Link href="/pricing" className="hover:text-[#22C55E] transition">
              Pricing
            </Link>
            <Link href="/contact" className="hover:text-[#22C55E] transition">
              Contact
            </Link>

            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="bg-[#22C55E] px-4 py-2 rounded hover:bg-[#16a34a] transition"
                >
                  Dashboard
                </Link>
                {(session.user as any)?.role === 'admin' && (
                  <Link
                    href="/admin/dashboard"
                    className="bg-[#06B6D4] px-4 py-2 rounded hover:bg-[#0891b2] transition"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="hover:text-[#22C55E] transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:text-[#22C55E] transition">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#22C55E] px-4 py-2 rounded hover:bg-[#16a34a] transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#22C55E]"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#003366] px-4 pt-2 pb-4 space-y-2">
          <Link
            href="/"
            className="block py-2 hover:text-[#22C55E] transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          
          <div>
            <button
              onClick={() => setPowerMarketsOpen(!powerMarketsOpen)}
              className="w-full text-left py-2 flex justify-between items-center hover:text-[#22C55E]"
            >
              Power Markets
              <ChevronDown
                className={`h-4 w-4 transform transition-transform ${
                  powerMarketsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {powerMarketsOpen && (
              <div className="pl-4 space-y-2">
                <Link
                  href="/power-markets/day-ahead"
                  className="block py-2 hover:text-[#22C55E]"
                  onClick={() => setIsOpen(false)}
                >
                  Day-Ahead Market
                </Link>
                <Link
                  href="/power-markets/intraday"
                  className="block py-2 hover:text-[#22C55E]"
                  onClick={() => setIsOpen(false)}
                >
                  Intraday Market
                </Link>
                <Link
                  href="/power-markets/auctions"
                  className="block py-2 hover:text-[#22C55E]"
                  onClick={() => setIsOpen(false)}
                >
                  Energy Auctions
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/market-data"
            className="block py-2 hover:text-[#22C55E] transition"
            onClick={() => setIsOpen(false)}
          >
            Market Data
          </Link>
          <Link
            href="/analytics"
            className="block py-2 hover:text-[#22C55E] transition"
            onClick={() => setIsOpen(false)}
          >
            Analytics
          </Link>
          <Link
            href="/insights"
            className="block py-2 hover:text-[#22C55E] transition"
            onClick={() => setIsOpen(false)}
          >
            Insights
          </Link>
          <Link
            href="/pricing"
            className="block py-2 hover:text-[#22C55E] transition"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className="block py-2 hover:text-[#22C55E] transition"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>

          {session ? (
            <>
              <Link
                href="/dashboard"
                className="block py-2 hover:text-[#22C55E] transition"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
              {(session.user as any)?.role === 'admin' && (
                <Link
                  href="/admin/dashboard"
                  className="block py-2 hover:text-[#22C55E] transition"
                  onClick={() => setIsOpen(false)}
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => {
                  signOut();
                  setIsOpen(false);
                }}
                className="block w-full text-left py-2 hover:text-[#22C55E] transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="block py-2 hover:text-[#22C55E] transition"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="block py-2 hover:text-[#22C55E] transition"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
