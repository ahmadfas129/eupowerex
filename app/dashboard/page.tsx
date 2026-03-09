import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';
import LogoutButton from '@/components/LogoutButton';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: {
      subscriptions: {
        orderBy: {
          createdAt: 'desc',
        },
        take: 1,
      },
      payments: {
        orderBy: {
          createdAt: 'desc',
        },
        take: 5,
      },
    },
  });

  const activeSubscription = user?.subscriptions[0];

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#111827]">Dashboard</h1>
          <p className="text-[#6B7280] mt-2">Welcome back, {user?.name}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Account Overview */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-[#111827] mb-4">Account Overview</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-[#6B7280]">Name</p>
                <p className="font-medium text-[#111827]">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm text-[#6B7280]">Email</p>
                <p className="font-medium text-[#111827]">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-[#6B7280]">Account Type</p>
                <p className="font-medium text-[#111827] capitalize">{user?.role}</p>
              </div>
              <div>
                <p className="text-sm text-[#6B7280]">Member Since</p>
                <p className="font-medium text-[#111827]">
                  {user?.createdAt.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Subscription Status */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-[#111827] mb-4">Subscription Status</h2>
            {activeSubscription ? (
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-[#6B7280]">Current Plan</p>
                  <p className="font-medium text-[#111827] capitalize">{activeSubscription.plan}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Status</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      activeSubscription.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {activeSubscription.status}
                  </span>
                </div>
                {activeSubscription.currentPeriodEnd && (
                  <div>
                    <p className="text-sm text-[#6B7280]">Billing Cycle Ends</p>
                    <p className="font-medium text-[#111827]">
                      {new Date(activeSubscription.currentPeriodEnd).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-[#6B7280] mb-4">No active subscription</p>
                <a
                  href="/pricing"
                  className="bg-[#0057B8] text-white px-6 py-2 rounded-lg hover:bg-[#003366] transition inline-block"
                >
                  View Plans
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Billing History */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-[#111827] mb-4">Billing History</h2>
          {user?.payments && user.payments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {user.payments.map((payment) => (
                    <tr key={payment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827]">
                        {new Date(payment.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827] capitalize">
                        {payment.plan}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827]">
                        ${payment.amount.toFixed(2)} {payment.currency.toUpperCase()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            payment.status === 'succeeded'
                              ? 'bg-green-100 text-green-800'
                              : payment.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-[#6B7280] text-center py-4">No payment history</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/pricing"
            className="bg-[#0057B8] text-white px-6 py-3 rounded-lg hover:bg-[#003366] transition"
          >
            Upgrade Plan
          </a>
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
