'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { useState } from 'react';

const plans = [
  {
    id: 'starter',
    name: 'Starter Plan',
    price: '$19',
    period: '/ month',
    features: [
      'Basic energy market data',
      'Limited analytics',
      'Email support',
      'Market price alerts',
      'Historical data (1 month)',
    ],
  },
  {
    id: 'professional',
    name: 'Professional Plan',
    price: '$49',
    period: '/ month',
    popular: true,
    features: [
      'Real-time electricity trading data',
      'Advanced analytics',
      'Priority support',
      'Market forecasting tools',
      'Historical data (1 year)',
      'Custom reports',
      'API access',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    price: '$99',
    period: '/ month',
    features: [
      'Full energy market access',
      'Institutional analytics tools',
      '24/7 Priority support',
      'Dedicated account manager',
      'Unlimited historical data',
      'Custom integrations',
      'Advanced API access',
      'White-label solutions',
    ],
  },
];

export default function PricingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (planId: string) => {
    if (status === 'unauthenticated') {
      router.push('/login');
      return;
    }

    setLoading(planId);

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: planId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#111827] mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
            Select the perfect plan for your energy trading needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-lg shadow-lg p-8 ${
                plan.popular ? 'ring-2 ring-[#0057B8] relative transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-[#22C55E] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-[#111827] mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center mb-4">
                  <span className="text-5xl font-bold text-[#0057B8]">{plan.price}</span>
                  <span className="text-[#6B7280] ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-[#22C55E] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-[#6B7280]">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={loading === plan.id}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition ${
                  plan.popular
                    ? 'bg-[#0057B8] text-white hover:bg-[#003366]'
                    : 'bg-gray-100 text-[#0057B8] hover:bg-gray-200'
                } disabled:opacity-50`}
              >
                {loading === plan.id ? 'Processing...' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#6B7280] mb-4">
            All plans include access to our platform and regular updates
          </p>
          <p className="text-sm text-[#6B7280]">
            Need a custom solution?{' '}
            <a href="/contact" className="text-[#0057B8] hover:text-[#003366] font-semibold">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
