'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdvertiserDashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoggedIn() || getUser()?.role !== 'advertiser') {
      router.push('/login');
      return;
    }
    fetchBookings();
  }, []);

  async function fetchBookings() {
    try {
      const data = await apiRequest('/bookings/my');
      setBookings(data);
    } catch {
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  }

  const totalSpend = bookings.reduce(
    (sum, b) => sum + (b.totalPrice || 0),
    0,
  );

  if (loading) return <div className="p-6">Loading dashboard…</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <main className="p-6 max-w-7xl mx-auto space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">Advertiser Dashboard</h1>
        <p className="text-gray-600">
          Manage your billboard bookings and campaigns
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Bookings"
          value={bookings.length}
          color="blue"
        />
        <StatCard
          title="Total Spend"
          value={`Rs ${totalSpend}`}
          color="green"
        />
        <StatCard
          title="Active Campaigns"
          value={bookings.length}
          color="purple"
        />
      </div>

      {/* BOOKINGS */}
      <div>
        <h2 className="text-xl font-semibold mb-4">My Bookings</h2>

        {bookings.length === 0 ? (
          <div className="bg-gray-50 border rounded-lg p-6 text-center">
            <p className="text-gray-600 mb-2">
              You don&apos;t have any bookings yet
            </p>
            <Link
              href="/marketplace"
              className="text-blue-600 hover:underline font-medium"
            >
              Browse billboards →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-xl shadow hover:shadow-lg transition p-5"
              >
                <h3 className="text-lg font-semibold mb-1">
                  {b.billboard?.title || 'Billboard'}
                </h3>

                <p className="text-sm text-gray-600 mb-3">
                  {b.billboard?.locationName}
                </p>

                <div className="text-sm space-y-1">
                  <p>
                    <span className="font-medium">From:</span>{' '}
                    {new Date(b.startDate).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-medium">To:</span>{' '}
                    {new Date(b.endDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t font-semibold text-blue-600">
                  Total: Rs {b.totalPrice}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

/* ---------------- COMPONENTS ---------------- */

function StatCard({ title, value, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    purple: 'bg-purple-50 text-purple-700',
  };

  return (
    <div className={`rounded-xl p-5 shadow ${colors[color]}`}>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
