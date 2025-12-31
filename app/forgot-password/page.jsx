'use client';

import { useState } from 'react';
import { apiRequest } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    if (!email) {
      alert('Please enter your email');
      return;
    }

    try {
      setLoading(true);
      const res = await apiRequest('/users/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });

      setMessage(res.message);
    } catch (err) {
      alert(err.message || 'User not found');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 40, maxWidth: 400 }}>
      <h2>Forgot Password</h2>

      <p>
        Enter your registered email.  
        Your password will be reset.
      </p>

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />

      <button onClick={handleReset} disabled={loading}>
        {loading ? 'Processing...' : 'Reset Password'}
      </button>

      {message && (
        <p style={{ marginTop: 20, color: 'green' }}>
          {message}
        </p>
      )}

      <p style={{ marginTop: 20 }}>
        <a href="/login">Back to Login</a>
      </p>
    </main>
  );
}
