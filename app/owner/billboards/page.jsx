'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';
import Link from 'next/link';

export default function OwnerBillboardsPage() {
  const router = useRouter();
  const [billboards, setBillboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoggedIn() || getUser()?.role !== 'owner') {
      router.push('/login');
      return;
    }

    fetchBillboards();
  }, []);

  async function fetchBillboards() {
    try {
      const data = await apiRequest('/billboards/my');
      setBillboards(data);
    } catch {
      setError('Failed to load billboards');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div style={{ padding: 30 }}>Loading billboards...</div>;
  }

  if (error) {
    return <div style={{ padding: 30, color: 'red' }}>{error}</div>;
  }

  return (
    <main style={{ padding: 30 }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Billboards</h1>

        <Link
          href="/owner/billboards/new"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Create New Billboard
        </Link>
      </div>

      {billboards.length === 0 ? (
        <p>You have no billboards.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {billboards.map((billboard) => (
            <div
              key={billboard.id}
              className="border p-4 rounded-lg shadow"
            >
              {billboard.imageUrl && (
                <img
                  src={billboard.imageUrl}
                  alt={billboard.title}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
              )}

              <h2 className="text-xl font-semibold">{billboard.title}</h2>
              <p>{billboard.locationName}</p>
              <p>Size: {billboard.size}</p>
              <p>Price per day: ${billboard.pricePerDay}</p>
              <p>Status: <b>{billboard.status}</b></p>

              <Link
                href={`/owner/billboards/${billboard.id}/edit`}
                className="inline-block mt-3 text-blue-600 hover:underline"
              >
                Edit
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
