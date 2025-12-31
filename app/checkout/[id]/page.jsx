'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api';
import { useParams, useRouter } from 'next/navigation';
import { getUser } from '@/lib/auth';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function CheckoutPage() {
  const { id } = useParams();
  const router = useRouter();

  const [billboard, setBillboard] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);

  /* ---------------- FETCH ---------------- */

  useEffect(() => {
    async function loadData() {
      try {
        const bb = await apiRequest(`/billboards/${id}`);
        const bk = await apiRequest(`/bookings/billboard/${id}`);
        setBillboard(bb);
        setBookings(bk);
      } catch {
        alert('Failed to load checkout');
      } finally {
        setLoading(false);
      }
    }
    if (id) loadData();
  }, [id]);

  /* ---------------- DATE HELPERS ---------------- */

  function normalize(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function isBooked(date) {
    const d = normalize(date);
    return bookings.some(b => {
      const start = normalize(new Date(b.startDate));
      const end = normalize(new Date(b.endDate));
      return d >= start && d <= end;
    });
  }

  function isRangeValid(start, end) {
    const cur = new Date(start);
    while (cur <= end) {
      if (isBooked(cur)) return false;
      cur.setDate(cur.getDate() + 1);
    }
    return true;
  }

  /* ---------------- CALENDAR ---------------- */

  function handleCalendarChange(value) {
    if (!Array.isArray(value)) return;

    const [start, end] = value.map(normalize);
    if (!isRangeValid(start, end)) {
      alert('Selected range overlaps booked dates');
      return;
    }

    setStartDate(start.toISOString().split('T')[0]);
    setEndDate(end.toISOString().split('T')[0]);

    const days =
      (end - start) / (1000 * 60 * 60 * 24) + 1;

    setTotalPrice(days * billboard.pricePerDay);
  }

  /* ---------------- MANUAL INPUT ---------------- */

  useEffect(() => {
    if (!startDate || !endDate || !billboard) return;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start || !isRangeValid(start, end)) {
      setTotalPrice(0);
      return;
    }

    const days =
      (end - start) / (1000 * 60 * 60 * 24) + 1;

    setTotalPrice(days * billboard.pricePerDay);
  }, [startDate, endDate]);

  /* ---------------- BOOK ---------------- */

  async function handleBooking() {
    const user = getUser();
    if (!user) return router.push('/login');

    if (!startDate || !endDate) {
      alert('Please select dates');
      return;
    }

    try {
      await apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          billboardId: billboard.id,
          startDate,
          endDate,
          totalPrice,
        }),
      });

      alert('Booking successful');
      router.push('/advertiser/dashboard');
    } catch {
      alert('Booking failed');
    }
  }

  /* ---------------- UI ---------------- */

  if (loading) return <div className="p-6">Loading…</div>;

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* CARD */}
      <div className="relative w-full max-w-5xl bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8">

        <h1 className="text-2xl font-bold mb-1">Book Billboard</h1>
        <p className="text-gray-600 mb-6">
          {billboard.title} — {billboard.locationName}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* LEFT */}
          <div>
            <h2 className="font-semibold mb-2">Availability</h2>
            <Calendar
              selectRange
              onChange={handleCalendarChange}
              tileDisabled={({ date }) => isBooked(date)}
              tileClassName={({ date }) =>
                isBooked(date) ? 'booked' : null
              }
            />
          </div>

          {/* RIGHT */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="text-sm font-medium">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
            </div>

            <div className="text-lg font-semibold">
              Total Price: Rs {totalPrice}
            </div>

            <button
              onClick={handleBooking}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>

      {/* BOOKED STYLE */}
      <style jsx global>{`
        .booked {
          background-color: #2c2c2c !important;
          color: white !important;
          pointer-events: none !important;
        }
      `}</style>
    </main>
  );
}
