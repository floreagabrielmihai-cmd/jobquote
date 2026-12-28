
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function signUp() {
    if (!supabase) {
      setMessage('Supabase is not configured.');
      return;
    }

    setLoading(true);
    setMessage('');

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setMessage(
      error
        ? error.message
        : 'Check your email for the confirmation link.'
    );
    setLoading(false);
  }

  async function signIn() {
    if (!supabase) {
      setMessage('Supabase is not configured.');
      return;
    }

    setLoading(true);
    setMessage('');

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setMessage(error ? error.message : 'Signed in successfully.');
    setLoading(false);

    if (!error) window.location.href = '/';
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-5 rounded-xl border p-8">
        <h1 className="text-2xl font-bold">JobQuote</h1>
        <p>Sign in or create your account.</p>

        <input
          className="w-full rounded-lg border p-3"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-lg border p-3"
          type="password"
          placeholder="Password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full rounded-lg bg-black p-3 text-white"
          onClick={signIn}
          disabled={loading}
        >
          Sign in
        </button>

        <button
          className="w-full rounded-lg border p-3"
          onClick={signUp}
          disabled={loading}
        >
          Create account
        </button>

        {message && <p className="text-sm">{message}</p>}
      </div>
    </main>
  );
}
