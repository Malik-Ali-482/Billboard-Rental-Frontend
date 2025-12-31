'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';

export default function EditBillboardPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState('');
  const [locationName, setLocationName] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [size, setSize] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  /* Auth guard */
  useEffect(() => {
    if (!isLoggedIn() || getUser()?.role !== 'owner') {
      router.push('/login');
      return;
    }

    loadBillboard();
  }, []);

  async function loadBillboard() {
    try {
      const data = await apiRequest(`/billboards/${id}`);

      // populate only allowed fields
      setTitle(data.title);
      setLocationName(data.locationName);
      setLat(String(data.lat));
      setLon(String(data.lon));
      setSize(data.size);
      setPricePerDay(String(data.pricePerDay));
      setImageUrl(data.imageUrl || '');
    } catch {
      setError('Failed to load billboard');
      router.push('/owner/billboards');
    } finally {
      setLoading(false);
    }
  }

  async function submit() {
    try {
      await apiRequest(`/billboards/${id}`, {
        method: 'PATCH',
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

      alert('Billboard updated (requires re-approval)');
      router.push('/owner/billboards');
    } catch {
      alert('Update failed');
    }
  }

  if (loading) return <p style={{ padding: 30 }}>Loading...</p>;
  if (error) return <p style={{ padding: 30, color: 'red' }}>{error}</p>;

  return (
    <main style={{ padding: 30, maxWidth: 600 }}>
      <h1 className="text-2xl font-bold mb-4">Edit Billboard</h1>

      <Field label="Title">
        <input value={title} onChange={e => setTitle(e.target.value)} />
      </Field>

      <Field label="Location Name">
        <input value={locationName} onChange={e => setLocationName(e.target.value)} />
      </Field>

      <Field label="Latitude">
        <input type="number" step="any" value={lat} onChange={e => setLat(e.target.value)} />
      </Field>

      <Field label="Longitude">
        <input type="number" step="any" value={lon} onChange={e => setLon(e.target.value)} />
      </Field>

      <Field label="Size">
        <input value={size} onChange={e => setSize(e.target.value)} />
      </Field>

      <Field label="Price Per Day">
        <input
          type="number"
          value={pricePerDay}
          onChange={e => setPricePerDay(e.target.value)}
        />
      </Field>

      <Field label="Image URL">
        <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
      </Field>

      <button
        onClick={submit}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Save Changes
      </button>
    </main>
  );
}

/* Reusable field wrapper */
function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">{label}</label>
      <div className="w-full p-2 border rounded">{children}</div>
    </div>
  );
}
