import React from 'react';

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <h1 className="text-3xl font-semibold">Gallery not found</h1>
        <p className="mt-2 text-sm text-slate-300">The session link may have expired or is invalid.</p>
      </div>
    </div>
  );
};

export default NotFound;
