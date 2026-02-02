import React, { useState } from 'react';
import { adminLogin } from '../utils/api';

const LoginPage = () => {
  const [email, setEmail] = useState('admin@studio.test');
  const [password, setPassword] = useState('password123');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async () => {
    setStatus(null);
    try {
      const response = await adminLogin(email, password);
      localStorage.setItem('admin-token', response.token);
      setStatus('Login successful. Visit /admin to view the dashboard.');
    } catch (error) {
      setStatus('Login failed. Check your credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-studio px-6 py-10 text-white">
      <div className="mx-auto flex max-w-md flex-col gap-6">
        <h1 className="text-3xl font-semibold">Admin Login</h1>
        <div className="rounded-3xl bg-white/10 p-6">
          <label className="text-sm">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white"
            />
          </label>
          <label className="mt-4 block text-sm">
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white"
            />
          </label>
          <button
            onClick={handleSubmit}
            className="mt-6 w-full rounded-full bg-blush-500 px-4 py-3 text-sm font-semibold text-white"
          >
            Login
          </button>
          {status && <p className="mt-4 text-xs text-blush-100">{status}</p>}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
