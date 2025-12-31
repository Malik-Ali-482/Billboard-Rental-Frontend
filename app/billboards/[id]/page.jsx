'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function BillboardDetailsPage() {
  const [billboard, setBillboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    async function fetchBillboard() {
      try {
        const data = await apiRequest(`/billboards/${id}`);
        setBillboard(data);
      } catch {
        setError('Failed to load billboard');
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchBillboard();
  }, [id]);

  if (loading) return <div className="p-4">Loading billboard...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;
  if (!billboard) return <div className="p-4">Billboard not found.</div>;

  return (
    <main className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
        
        {/* TITLE */}
        <div>
          <h1 className="text-2xl font-bold">{billboard.title}</h1>
          <p className="text-sm text-gray-600">{billboard.locationName}</p>
        </div>

        {/* DETAILS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Detail label="Size" value={billboard.size} />
          <Detail label="Price / day" value={`Rs ${billboard.pricePerDay}`} />
          <Detail label="Latitude" value={billboard.lat} />
          <Detail label="Longitude" value={billboard.lon} />
          <Detail label="Status" value={billboard.status} />
        </div>

        {/* ACTION */}
        <div className="pt-2">
          <Link
            href={`/checkout/${billboard.id}`}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition"
          >
            Book Billboard
          </Link>
        </div>
      </div>
    </main>
  );
}

function Detail({ label, value }) {
  return (
    <div className="border rounded-lg p-3 bg-gray-50">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-semibold text-sm">{value}</p>
    </div>
  );
}
