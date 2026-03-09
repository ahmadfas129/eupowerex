'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Users, DollarSign, Activity, TrendingUp, Trash2 } from 'lucide-react';

interface Analytics {
  totalUsers: number;
  totalRevenue: number;
  totalPayments: number;
  activeSubscriptions: number;
  recentLogs: Array<{
    id: string;
    action: string;
    details: string | null;
    adminEmail: string | null;
    createdAt: Date;
  }>;
}

interface User {
  id: string;
  name: string | null;
  email: string;
  role: string;
  createdAt: Date;
  subscriptions: Array<{
    plan: string;
    status: string;
    currentPeriodEnd: Date | null;
  }>;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (status === 'loading') return;
    
    if (!session || (session.user as any)?.role !== 'admin') {
      router.push('/');
      return;
    }

    fetchData();
  }, [session, status, router]);

  const fetchData = async () => {
    try {
      const [analyticsRes, usersRes] = await Promise.all([
        fetch('/api/admin/analytics'),
        fetch('/api/admin/users'),
      ]);

      if (analyticsRes.ok && usersRes.ok) {
        const analyticsData = await analyticsRes.json();
        const usersData = await usersRes.json();
        setAnalytics(analyticsData);
        setUsers(usersData.users);
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      const response = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });

      if (response.ok) {
        fetchData();
        alert('User deleted successfully');
      } else {
        alert('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('An error occurred');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <div className="text-xl text-[#6B7280]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#111827]">Admin Dashboard</h1>
          <p className="text-[#6B7280] mt-2">Manage EUPOWEREX platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#6B7280]">Total Users</p>
                <p className="text-3xl font-bold text-[#111827] mt-2">{analytics?.totalUsers}</p>
              </div>
              <Users className="h-12 w-12 text-[#0057B8]" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#6B7280]">Total Revenue</p>
                <p className="text-3xl font-bold text-[#111827] mt-2">
                  ${analytics?.totalRevenue.toFixed(2)}
                </p>
              </div>
              <DollarSign className="h-12 w-12 text-[#22C55E]" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#6B7280]">Total Payments</p>
                <p className="text-3xl font-bold text-[#111827] mt-2">{analytics?.totalPayments}</p>
              </div>
              <Activity className="h-12 w-12 text-[#06B6D4]" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#6B7280]">Active Subscriptions</p>
                <p className="text-3xl font-bold text-[#111827] mt-2">
                  {analytics?.activeSubscriptions}
                </p>
              </div>
              <TrendingUp className="h-12 w-12 text-[#8B5CF6]" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-6 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-b-2 border-[#0057B8] text-[#0057B8]'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-6 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-b-2 border-[#0057B8] text-[#0057B8]'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Users
              </button>
              <button
                onClick={() => setActiveTab('logs')}
                className={`py-4 px-6 font-medium text-sm ${
                  activeTab === 'logs'
                    ? 'border-b-2 border-[#0057B8] text-[#0057B8]'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Activity Logs
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-[#111827] mb-4">Platform Overview</h2>
            <div className="space-y-4">
              <p className="text-[#6B7280]">
                Welcome to the EUPOWEREX admin dashboard. Here you can manage users, view analytics,
                and monitor platform activity.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded p-4">
                  <h3 className="font-semibold text-[#111827] mb-2">Quick Stats</h3>
                  <ul className="space-y-2 text-sm text-[#6B7280]">
                    <li>• Total registered users: {analytics?.totalUsers}</li>
                    <li>• Active subscriptions: {analytics?.activeSubscriptions}</li>
                    <li>• Total revenue: ${analytics?.totalRevenue.toFixed(2)}</li>
                  </ul>
                </div>
                <div className="border border-gray-200 rounded p-4">
                  <h3 className="font-semibold text-[#111827] mb-2">Recent Activity</h3>
                  <p className="text-sm text-[#6B7280]">
                    {analytics?.recentLogs.length} recent activities logged
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-[#111827] mb-4">User Management</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase">
                      Subscription
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase">
                      Joined
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827]">
                        {user.name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827]">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            user.role === 'admin'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827] capitalize">
                        {user.subscriptions[0]?.plan || 'None'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827]">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {user.role !== 'admin' && (
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-[#111827] mb-4">Activity Logs</h2>
            <div className="space-y-4">
              {analytics?.recentLogs.map((log) => (
                <div key={log.id} className="border-b border-gray-200 pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-[#111827]">{log.action}</p>
                      {log.details && (
                        <p className="text-sm text-[#6B7280] mt-1">{log.details}</p>
                      )}
                      {log.adminEmail && (
                        <p className="text-xs text-[#6B7280] mt-1">By: {log.adminEmail}</p>
                      )}
                    </div>
                    <span className="text-sm text-[#6B7280]">
                      {new Date(log.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
              {(!analytics?.recentLogs || analytics.recentLogs.length === 0) && (
                <p className="text-[#6B7280] text-center py-4">No activity logs yet</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
