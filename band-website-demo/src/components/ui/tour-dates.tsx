'use client';

import { useState, useEffect } from 'react';

interface TourDate {
  id: number;
  date: string;
  venue: string;
  city: string;
  ticketUrl: string;
  status: string;
  displayDate: string;
}

export default function TourDates() {
  const [tourDates, setTourDates] = useState<TourDate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTourDates = async () => {
      try {
        const response = await fetch('http://localhost:3005/api/tours');
        if (!response.ok) throw new Error('Failed to fetch tour dates');
        const data = await response.json();
        setTourDates(data);
      } catch (error) {
        console.error('Error fetching tour dates:', error);
        // Fallback to default data
        setTourDates([
          {
            id: 1,
            date: '2025-09-15',
            venue: 'The Greek Theatre',
            city: 'Los Angeles, CA',
            ticketUrl: '#',
            status: 'on-sale',
            displayDate: 'SEP 15'
          },
          {
            id: 2,
            date: '2025-09-28',
            venue: 'Brooklyn Bowl',
            city: 'New York, NY',
            ticketUrl: '#',
            status: 'sold-out',
            displayDate: 'SEP 28'
          },
          {
            id: 3,
            date: '2025-10-12',
            venue: 'House of Blues',
            city: 'Chicago, IL',
            ticketUrl: '#',
            status: 'on-sale',
            displayDate: 'OCT 12'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTourDates();
  }, []);
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'sold-out':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'presale':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      default:
        return 'bg-purple-500/20 text-purple-400 border-purple-500/50 hover:bg-purple-500 hover:text-white';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sold-out':
        return 'SOLD OUT';
      case 'presale':
        return 'PRESALE';
      default:
        return 'GET TICKETS';
    }
  };

  if (loading) {
    return (
      <section id="tour" className="py-20 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white text-2xl">Loading tour dates...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="tour" className="py-20 bg-black/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
            TOUR DATES
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience the ultimate Dua Lipa tribute show at a venue near you
          </p>
        </div>

        {/* Tour Dates Grid */}
        <div className="space-y-4">
          {tourDates.map((show) => (
            <div
              key={show.id}
              className="group bg-gradient-to-r from-slate-800/50 to-purple-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.02]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Date */}
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-4 rounded-lg text-center min-w-[100px]">
                    <div className="text-2xl font-black">{show.displayDate}</div>
                    <div className="text-sm opacity-90">2025</div>
                  </div>
                </div>

                {/* Venue Info */}
                <div className="flex-grow text-white">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                    {show.venue}
                  </h3>
                  <p className="text-gray-300 text-lg">{show.city}</p>
                </div>

                {/* Ticket Button */}
                <div className="flex-shrink-0">
                  <button
                    className={`px-8 py-3 rounded-full font-bold text-sm tracking-wide border-2 transition-all duration-300 transform hover:scale-105 ${getStatusStyle(show.status)} ${
                      show.status === 'sold-out' ? 'cursor-not-allowed' : 'cursor-pointer'
                    }`}
                    disabled={show.status === 'sold-out'}
                  >
                    {getStatusText(show.status)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Don&apos;t Miss the Experience
            </h3>
            <p className="text-gray-300 text-lg mb-6 max-w-2xl mx-auto">
              Sign up for our newsletter to get early access to tickets and exclusive content
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-4 py-3 bg-black/50 border border-purple-500/50 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
              />
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}