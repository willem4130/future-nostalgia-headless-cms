'use client';

import Link from 'next/link';

export default function AdminHome() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Content Management Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/hero" className="card hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold mb-2">🎯 Hero Section</h2>
          <p className="text-gray-600">Edit main headline, subtitle, and call-to-action button</p>
        </Link>

        <Link href="/tours" className="card hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold mb-2">🎵 Tour Dates</h2>
          <p className="text-gray-600">Manage upcoming shows and concert dates</p>
        </Link>

        <Link href="/gallery" className="card hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold mb-2">📷 Gallery</h2>
          <p className="text-gray-600">Upload and organize band photos</p>
        </Link>

        <Link href="/bio" className="card hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold mb-2">👥 Band Bio</h2>
          <p className="text-gray-600">Update band information and member details</p>
        </Link>
      </div>

      <div className="mt-8 card">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="flex gap-4">
          <a 
            href="http://localhost:3000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            🌐 View Website
          </a>
          <button 
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            🔄 Refresh Dashboard
          </button>
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-500">
        <p>✅ Simple file-based CMS - Changes saved to JSON files</p>
        <p>🚀 Running on port 3005 - Frontend fetches from this API</p>
      </div>
    </div>
  );
}