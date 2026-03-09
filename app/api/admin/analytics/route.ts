import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [totalUsers, totalPayments, activeSubscriptions, recentLogs] = await Promise.all([
      prisma.user.count(),
      prisma.payment.aggregate({
        _sum: {
          amount: true,
        },
        _count: true,
      }),
      prisma.subscription.count({
        where: {
          status: 'active',
        },
      }),
      prisma.adminLog.findMany({
        take: 10,
        orderBy: {
          createdAt: 'desc',
        },
      }),
    ]);

    return NextResponse.json({
      totalUsers,
      totalRevenue: totalPayments._sum.amount || 0,
      totalPayments: totalPayments._count,
      activeSubscriptions,
      recentLogs,
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
