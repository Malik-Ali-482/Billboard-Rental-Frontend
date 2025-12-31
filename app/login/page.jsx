'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));

      router.push('/');
    } catch {
      setError('Invalid email or password');
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl h-[500px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* LEFT BRAND PANEL */}
        <div className="hidden md:flex flex-col justify-center items-center text-white p-10 bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-400">
          <h1 className="text-4xl font-extrabold mb-4">BilliBoard</h1>
          <p className="text-lg text-center opacity-90">
            Smart Billboard Advertising Platform
          </p>
          <p className="mt-6 text-sm opacity-80 text-center">
            Advertise smarter.<br />
            Manage better.<br />
            Grow faster.
          </p>
        </div>

        {/* RIGHT LOGIN PANEL */}
        <div className="flex flex-col justify-center p-10">
          <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
          <p className="text-gray-500 mb-6">
            Login to your account
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded font-semibold transition"
            >
              Login
            </button>
          </form>

          {/* ✅ NEW LINKS */}
          <div className="mt-4 text-sm text-center text-gray-500">
            Don&apos;t have an account?{' '}
            <a href="/register" className="text-orange-600 hover:underline">
              Sign up
            </a>
            <br />
            <a
              href="/forgot-password"
              className="text-orange-500 hover:underline block mt-1"
            >
              Forgot password?
            </a>
          </div>

          <p className="text-sm text-gray-500 mt-6 text-center">
            © {new Date().getFullYear()} BillBoard Platform
          </p>
        </div>
      </div>
    </main>
  );
}
