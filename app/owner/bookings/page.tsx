'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function OwnerBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [billboards, setBillboards] = useState([]);
  const [selectedBillboardId, setSelectedBillboardId] = useState('');
  const [filteredBookings, setFilteredBookings] = useState([]);

  useEffect(() => {
    if (!isLoggedIn() || getUser()?.role !== 'owner') {
      router.push('/login');
      return;
    }

    loadBookings();
    loadBillboards();
  }, [router]);

  async function loadBookings() {
    try {
      const data = await apiRequest('/bookings/owner');
      setBookings(data);
    } catch {
      alert('Failed to load bookings');
    }
  }

  async function loadBillboards() {
    try {
      const data = await apiRequest('/billboards/my');
      setBillboards(data);
      if (data.length > 0) {
        setSelectedBillboardId(data[0].id);
      }
    } catch {
      alert('Failed to load billboards');
    }
  }

  useEffect(() => {
    if (selectedBillboardId) {
      const filtered = bookings.filter(
        (b) => b.billboardId === selectedBillboardId,
      );
      setFilteredBookings(filtered);
    } else {
      setFilteredBookings([]);
    }
  }, [selectedBillboardId, bookings]);

  function normalizeDate(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function isBooked(date) {
    const d = normalizeDate(date);

    return filteredBookings.some((b) => {
      const start = normalizeDate(new Date(b.startDate));
      const end = normalizeDate(new Date(b.endDate));
      return d >= start && d <= end;
    });
  }

  return (
    <main style={{ padding: 30 }}>
      <h1>My Billboard Bookings</h1>

      <label htmlFor="billboard-select">Select a Billboard:</label>
      <select
        id="billboard-select"
        value={selectedBillboardId}
        onChange={(e) => setSelectedBillboardId(Number(e.target.value))}
        style={{ marginLeft: 10, marginBottom: 20, padding: 5 }}
      >
        {billboards.map((b) => (
          <option key={b.id} value={b.id}>
            {b.title} - {b.locationName}
          </option>
        ))}
      </select>

      <p>Grey dates indicate booked periods for the selected billboard.</p>

      <Calendar
        tileDisabled={({ date }) => isBooked(date)}
        tileClassName={({ date }) => (isBooked(date) ? 'booked' : null)}
      />

      <style jsx>{`
        .booked {
          background-color: #2c2c2c !important;
          color: white !important;
          pointer-events: none !important;
        }
      `}</style>
    </main>
  );
}
