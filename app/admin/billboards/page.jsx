'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { isLoggedIn, getUser } from '@/lib/auth';

const PAGE_SIZE = 6;

export default function AdminBillboardsPage() {
  const router = useRouter();

  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);

  const [pendingPage, setPendingPage] = useState(1);
  const [approvedPage, setApprovedPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoggedIn() || getUser()?.role !== 'admin') {
      router.push('/login');
      return;
    }

    loadData();
  }, []);

  async function loadData() {
    try {
      const p = await apiRequest('/billboards/pending');
      const a = await apiRequest('/billboards/approved');
      setPending(p);
      setApproved(a);
    } catch {
      setError('Failed to load billboards');
    } finally {
      setLoading(false);
    }
  }

  async function approve(id) {
    await apiRequest(`/billboards/${id}/approve`, { method: 'PATCH' });
    setPending(pending.filter(b => b.id !== id));
    loadData();
  }

  async function reject(id) {
    if (!confirm('Reject this billboard?')) return;
    await apiRequest(`/billboards/${id}/reject`, { method: 'PATCH' });
    setPending(pending.filter(b => b.id !== id));
  }

  async function remove(id) {
    if (!confirm('Delete this billboard permanently?')) return;
    await apiRequest(`/billboards/${id}`, { method: 'DELETE' });
    loadData();
  }

  const paginate = (data, page) =>
    data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) return <div className="p-8">Loading admin dashboard...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;

  return (
    <main className="p-8 space-y-12 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold">Admin Billboard Management</h1>

      {/* ================= PENDING ================= */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-orange-600">
          Pending Billboards
        </h2>

        {pending.length === 0 ? (
          <p>No pending billboards 🎉</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginate(pending, pendingPage).map(b => (
                <div
                  key={b.id}
                  className="bg-white rounded-xl shadow hover:shadow-lg transition"
                >
                  {b.imageUrl && (
                    <img
                      src={b.imageUrl}
                      alt={b.title}
                      className="w-full h-40 object-cover rounded-t-xl"
                    />
                  )}

                  <div className="p-4 space-y-1">
                    <h3 className="font-semibold text-lg">{b.title}</h3>
                    <p className="text-sm text-gray-600">{b.locationName}</p>
                    <p>Size: {b.size}</p>
                    <p className="font-semibold">Rs {b.pricePerDay}/day</p>

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => approve(b.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reject(b.id)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => remove(b.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Pagination
              page={pendingPage}
              total={pending.length}
              setPage={setPendingPage}
            />
          </>
        )}
      </section>

      {/* ================= APPROVED TABLE ================= */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-green-700">
          Approved Billboards
        </h2>

        {approved.length === 0 ? (
          <p>No approved billboards yet.</p>
        ) : (
          <>
            <div className="overflow-x-auto bg-white rounded-xl shadow">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3">Title</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Size</th>
                    <th className="p-3">Price/day</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginate(approved, approvedPage).map(b => (
                    <tr key={b.id} className="border-t">
                      <td className="p-3 font-medium">{b.title}</td>
                      <td className="p-3">{b.locationName}</td>
                      <td className="p-3">{b.size}</td>
                      <td className="p-3">Rs {b.pricePerDay}</td>
                      <td className="p-3">
                        <button
                          onClick={() => remove(b.id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              page={approvedPage}
              total={approved.length}
              setPage={setApprovedPage}
            />
          </>
        )}
      </section>
    </main>
  );
}

/* ================= PAGINATION ================= */

function Pagination({ page, total, setPage }) {
  const totalPages = Math.ceil(total / PAGE_SIZE);
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-6 gap-2">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>
      <span className="px-3 py-1">
        Page {page} of {totalPages}
      </span>
      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
