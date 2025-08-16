'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Show {
  id: string;
  date: string;
  venue: string;
  city: string;
  country: string;
  ticketUrl?: string;
  soldOut?: boolean;
}

export default function ToursEditor() {
  const [shows, setShows] = useState<Show[]>([]);
  const [newShow, setNewShow] = useState<Omit<Show, 'id'>>({
    date: '',
    venue: '',
    city: '',
    country: '',
    ticketUrl: '',
    soldOut: false
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      const response = await fetch('/api/tours');
      const data = await response.json();
      setShows(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (error) {
      console.error('Error loading tours:', error);
      setLoading(false);
    }
  };

  const saveTours = async (updatedShows: Show[]) => {
    try {
      const response = await fetch('/api/tours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedShows),
      });

      if (response.ok) {
        setMessage('✅ Tour dates updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      setMessage('❌ Error saving changes. Please try again.');
    }
  };

  const addShow = () => {
    if (!newShow.date || !newShow.venue || !newShow.city) {
      setMessage('❌ Please fill in date, venue, and city');
      return;
    }

    const show: Show = {
      ...newShow,
      id: Date.now().toString()
    };

    const updatedShows = [...shows, show].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    setShows(updatedShows);
    saveTours(updatedShows);
    
    setNewShow({
      date: '',
      venue: '',
      city: '',
      country: '',
      ticketUrl: '',
      soldOut: false
    });
  };

  const removeShow = (id: string) => {
    const updatedShows = shows.filter(show => show.id !== id);
    setShows(updatedShows);
    saveTours(updatedShows);
  };

  const toggleSoldOut = (id: string) => {
    const updatedShows = shows.map(show =>
      show.id === id ? { ...show, soldOut: !show.soldOut } : show
    );
    setShows(updatedShows);
    saveTours(updatedShows);
  };

  if (loading) {
    return <div className="text-center py-8">Loading tour dates...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Manage Tour Dates</h1>
        <Link href="/" className="btn btn-secondary">← Back to Dashboard</Link>
      </div>

      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      {/* Add New Show Form */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Add New Show</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-input"
              value={newShow.date}
              onChange={(e) => setNewShow({...newShow, date: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Venue</label>
            <input
              type="text"
              className="form-input"
              value={newShow.venue}
              onChange={(e) => setNewShow({...newShow, venue: e.target.value})}
              placeholder="e.g. Madison Square Garden"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">City</label>
            <input
              type="text"
              className="form-input"
              value={newShow.city}
              onChange={(e) => setNewShow({...newShow, city: e.target.value})}
              placeholder="e.g. New York"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Country</label>
            <input
              type="text"
              className="form-input"
              value={newShow.country}
              onChange={(e) => setNewShow({...newShow, country: e.target.value})}
              placeholder="e.g. USA"
            />
          </div>
          
          <div className="form-group md:col-span-2">
            <label className="form-label">Ticket URL (optional)</label>
            <input
              type="url"
              className="form-input"
              value={newShow.ticketUrl}
              onChange={(e) => setNewShow({...newShow, ticketUrl: e.target.value})}
              placeholder="https://tickets.example.com"
            />
          </div>
        </div>
        
        <button onClick={addShow} className="btn btn-primary mt-4">
          ➕ Add Show
        </button>
      </div>

      {/* Existing Shows */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Upcoming Shows ({shows.length})</h2>
        
        {shows.length === 0 ? (
          <p className="text-gray-500">No shows scheduled yet. Add your first show above!</p>
        ) : (
          <div className="space-y-4">
            {shows.map((show) => (
              <div key={show.id} className="border rounded p-4 flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="font-semibold text-lg">
                      {new Date(show.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    {show.soldOut && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                        SOLD OUT
                      </span>
                    )}
                  </div>
                  <div className="text-gray-700">
                    <div className="font-medium">{show.venue}</div>
                    <div>{show.city}, {show.country}</div>
                    {show.ticketUrl && (
                      <a 
                        href={show.ticketUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        🎫 Tickets
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleSoldOut(show.id)}
                    className={`btn ${show.soldOut ? 'btn-secondary' : 'btn-primary'} text-sm`}
                  >
                    {show.soldOut ? '✅ Mark Available' : '🚫 Mark Sold Out'}
                  </button>
                  <button
                    onClick={() => removeShow(show.id)}
                    className="btn btn-secondary text-sm"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        <a 
          href="http://localhost:3000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          🌐 View Website
        </a>
      </div>
    </div>
  );
}