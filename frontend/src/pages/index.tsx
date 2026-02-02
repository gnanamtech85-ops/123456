import React, { useState } from 'react';
import { createSession, validateDriveFolder } from '../utils/api';
import { useDarkMode } from '../hooks/useDarkMode';

const HomePage = () => {
  const { isDark, toggle } = useDarkMode();
  const [clientName, setClientName] = useState('');
  const [driveUrl, setDriveUrl] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [sessionLink, setSessionLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreateSession = async () => {
    setLoading(true);
    setStatus(null);
    try {
      await validateDriveFolder(driveUrl);
      const response = await createSession({ clientName, driveFolderUrl: driveUrl });
      setSessionLink(`/gallery/${response.session.id}`);
      setStatus('Session created! Share the gallery link with your client.');
    } catch (error) {
      setStatus('Unable to create session. Please verify the Google Drive link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-studio px-6 py-10 text-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blush-200">Studio Portal</p>
            <h1 className="text-3xl font-semibold md:text-4xl">Wedding Photo Selection</h1>
            <p className="mt-2 max-w-xl text-sm text-slate-200">
              Create an immersive client gallery with AI-powered insights, smart sorting, and seamless downloads.
            </p>
          </div>
          <button
            onClick={toggle}
            className="rounded-full border border-white/30 px-4 py-2 text-xs uppercase tracking-widest"
          >
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </header>

        <section className="grid gap-6 rounded-3xl bg-white/10 p-6 backdrop-blur">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm">
              Client name
              <input
                value={clientName}
                onChange={(event) => setClientName(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white"
                placeholder="Alex & Jordan"
              />
            </label>
            <label className="text-sm">
              Google Drive folder link
              <input
                value={driveUrl}
                onChange={(event) => setDriveUrl(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 p-3 text-white"
                placeholder="https://drive.google.com/drive/folders/..."
              />
            </label>
          </div>
          <button
            onClick={handleCreateSession}
            disabled={loading || !clientName || !driveUrl}
            className="rounded-full bg-blush-500 px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? 'Creating...' : 'Create client gallery'}
          </button>
          {status && <p className="text-sm text-blush-100">{status}</p>}
          {sessionLink && (
            <a
              href={sessionLink}
              className="rounded-full border border-white/30 px-4 py-2 text-xs uppercase tracking-widest"
            >
              View session gallery
            </a>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
