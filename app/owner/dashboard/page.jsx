'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';

export default function OwnerDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoggedIn() || getUser()?.role !== 'owner') {
      router.push('/login');
      return;
    }

    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const data = await apiRequest('/users/stats/owner');
      setStats(data);
    } catch (err) {
      setError('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div style={{ padding: 30 }}>Loading dashboard...</div>;
  }

  if (error) {
    return <div style={{ padding: 30, color: 'red' }}>{error}</div>;
  }

  return (
    <main style={{ padding: 30 }}>
      <h1 className="text-3xl font-bold mb-6">Owner Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Billboards"
          value={stats.totalBillboards}
          color="text-blue-500"
        />

        <StatCard
          title="Approved Billboards"
          value={stats.approvedBillboards}
          color="text-green-500"
        />

        <StatCard
          title="Pending Billboards"
          value={stats.pendingBillboards}
          color="text-yellow-500"
        />

        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          color="text-purple-500"
        />
      </div>
    </main>
  );
}

/* Reusable stat card */
function StatCard({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
      <p className={`text-4xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
