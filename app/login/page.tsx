
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleAuth(action: 'signup' | 'signin') {
    if (!supabase) {
      setMessage('Connection to Supabase is missing.');
      return;
    }

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.');
      return;
    }

    setLoading(true);
    setMessage('');

    const result =
      action === 'signup'
        ? await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          })
        : await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (action === 'signup') {
      setMessage('Account created! Check your email to confirm it.');
    } else {
      window.location.href = '/';
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: '#f5f5f5'
    }}>
      <section style={{
        width: '100%',
        maxWidth: 420,
        padding: 28,
        background: '#ffffff',
        border: '1px solid #dddddd',
        borderRadius: 12,
        color: '#111111'
      }}>
        <h1 style={{ fontSize: 28, fontWeight: 'bold' }}>JobQuote</h1>
        <p>Sign in or create your account.</p>

        <label style={{ display: 'block', marginTop: 20, fontWeight: 'bold' }}>
          Email address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          style={{
            display: 'block',
            width: '100%',
            boxSizing: 'border-box',
            padding: 14,
            marginTop: 8,
            border: '2px solid #555555',
            borderRadius: 6,
            background: '#ffffff',
            color: '#111111',
            fontSize: 16
          }}
        />

        <label style={{ display: 'block', marginTop: 20, fontWeight: 'bold' }}>
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
          autoComplete="current-password"
          style={{
            display: 'block',
            width: '100%',
            boxSizing: 'border-box',
            padding: 14,
            marginTop: 8,
            border: '2px solid #555555',
            borderRadius: 6,
            background: '#ffffff',
            color: '#111111',
            fontSize: 16
          }}
        />

        <button
          type="button"
          disabled={loading}
          onClick={() => handleAuth('signin')}
          style={{
            width: '100%',
            padding: 14,
            marginTop: 24,
            background: '#111111',
            color: '#ffffff',
            border: 0,
            borderRadius: 6,
            fontSize: 16
          }}
        >
          Sign in
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={() => handleAuth('signup')}
          style={{
            width: '100%',
            padding: 14,
            marginTop: 12,
            background: '#ffffff',
            color: '#111111',
            border: '1px solid #111111',
            borderRadius: 6,
            fontSize: 16
          }}
        >
          Create account
        </button>

        {message && (
          <p style={{ marginTop: 18, overflowWrap: 'anywhere' }}>
            {message}
          </p>
        )}
      </section>
    </main>
  );
}
