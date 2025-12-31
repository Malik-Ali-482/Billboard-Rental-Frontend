'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';

export default function NewBillboardPage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [locationName, setLocationName] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [size, setSize] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isLoggedIn() || getUser()?.role !== 'owner') {
      router.push('/login');
      return;
    }

    try {
      await apiRequest('/billboards', {
        method: 'POST',
        body: JSON.stringify({
          title,
          locationName,
          lat: Number(lat),
          lon: Number(lon),
          size,
          pricePerDay: Number(pricePerDay),
          imageUrl,
        }),
      });

      alert('Billboard submitted for approval');
      router.push('/owner/billboards');
    } catch {
      setError('Failed to create billboard');
    }
  }

  return (
    <main style={{ padding: 30, maxWidth: 600 }}>
      <h1 className="text-2xl font-bold mb-4">Create New Billboard</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Title">
          <input value={title} onChange={e => setTitle(e.target.value)} required />
        </Field>

        <Field label="Location Name">
          <input
            value={locationName}
            onChange={e => setLocationName(e.target.value)}
            required
          />
        </Field>

        <Field label="Latitude">
          <input
            type="number"
            step="any"
            value={lat}
            onChange={e => setLat(e.target.value)}
            required
          />
        </Field>

        <Field label="Longitude">
          <input
            type="number"
            step="any"
            value={lon}
            onChange={e => setLon(e.target.value)}
            required
          />
        </Field>

        <Field label="Size">
          <input value={size} onChange={e => setSize(e.target.value)} required />
        </Field>

        <Field label="Price Per Day">
          <input
            type="number"
            value={pricePerDay}
            onChange={e => setPricePerDay(e.target.value)}
            required
          />
        </Field>

        <Field label="Image URL">
          <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
        </Field>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Create Billboard
        </button>
      </form>
    </main>
  );
}

/* Small reusable field wrapper */
function Field({ label, children }) {
  return (
    <div>
      <label className="block font-semibold mb-1">{label}</label>
      <div className="w-full p-2 border rounded">{children}</div>
    </div>
  );
}
