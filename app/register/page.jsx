'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'advertiser',
  });
  const [error, setError] = useState(null);

  async function handleRegister(e) {
    e.preventDefault();

    try {
      await apiRequest('/users/register', {
        method: 'POST',
        body: JSON.stringify(form),
      });

      alert('Registration successful. Please login.');
      router.push('/login');
    } catch {
      setError('Registration failed. Please try again.');
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl h-[540px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* LEFT BRAND PANEL */}
        <div className="hidden md:flex flex-col justify-center items-center text-white p-8 bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400">
          <h1 className="text-4xl font-extrabold mb-3">BillBoard</h1>
          <p className="text-sm text-center opacity-90">
            Join the smart outdoor advertising platform
          </p>
        </div>

        {/* RIGHT REGISTER PANEL */}
        <div className="flex flex-col justify-center px-8">
          <h2 className="text-2xl font-bold mb-1">Create Account</h2>
          <p className="text-gray-500 mb-4 text-sm">
            Get started in less than a minute
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Account Type</label>
              <select
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="advertiser">Advertiser</option>
                <option value="owner">Billboard Owner</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition"
            >
              Register
            </button>
          </form>

          <div className="mt-4 text-sm text-center text-gray-500">
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 hover:underline">
              Login
            </a>
            <br />
            <a
              href="/forgot-password"
              className="text-blue-500 hover:underline block mt-1"
            >
              Forgot password?
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
