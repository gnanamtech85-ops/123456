import React from 'react';
import AdminDashboard from '../../components/AdminDashboard';

const AdminPage = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin-token') || '' : '';
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        {!token ? (
          <p className="mt-4 rounded-xl bg-white p-4 text-sm shadow dark:bg-slate-900">
            Please log in first.
          </p>
        ) : (
          <div className="mt-6">
            <AdminDashboard token={token} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
