'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();

  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || 'Login failed');
        return;
      }

      router.push('/admin/products');
    } catch {
      setError('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-[#111] border border-[#252525] rounded-3xl p-8">
        <p className="text-[#c8f135] uppercase tracking-[0.22em] text-xs font-semibold mb-3">
          Admin Access
        </p>

        <h1 className="text-4xl font-black mb-6">
          Login
        </h1>

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135] mb-5"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-[#c8f135] text-black py-4 rounded-2xl font-black hover:bg-[#a8cc1a] transition disabled:opacity-60"
        >
          {loading ? 'Checking...' : 'Login'}
        </button>
      </div>
    </main>
  );
}