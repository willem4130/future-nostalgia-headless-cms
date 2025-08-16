'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface HeroData {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
  isActive: boolean;
}

export default function HeroEditor() {
  const [heroData, setHeroData] = useState<HeroData>({
    id: '1',
    title: 'Welcome to Future Nostalgia',
    subtitle: 'Experience the sound of tomorrow, today',
    ctaText: 'Listen Now',
    ctaLink: '#music',
    backgroundImage: '/hero-video.mp4',
    isActive: true
  });
  
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load existing data
    fetch('/api/hero')
      .then(res => res.json())
      .then(data => {
        if (data) {
          setHeroData(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await fetch('/api/hero', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(heroData),
      });

      if (response.ok) {
        setMessage('✅ Hero section updated successfully! Changes are now live.');
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      setMessage('❌ Error saving changes. Please try again.');
    }
  };

  const handleChange = (field: keyof HeroData, value: string | boolean) => {
    setHeroData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return <div className="text-center py-8">Loading hero data...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Edit Hero Section</h1>
        <Link href="/" className="btn btn-secondary">← Back to Dashboard</Link>
      </div>

      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label className="form-label">Main Title</label>
          <input
            type="text"
            className="form-input"
            value={heroData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g. Welcome to Future Nostalgia"
          />
          <small className="text-gray-500">This appears as the large headline</small>
        </div>

        <div className="form-group">
          <label className="form-label">Subtitle</label>
          <input
            type="text"
            className="form-input"
            value={heroData.subtitle}
            onChange={(e) => handleChange('subtitle', e.target.value)}
            placeholder="e.g. Experience the sound of tomorrow, today"
          />
          <small className="text-gray-500">Appears below the main title</small>
        </div>

        <div className="form-group">
          <label className="form-label">Button Text</label>
          <input
            type="text"
            className="form-input"
            value={heroData.ctaText}
            onChange={(e) => handleChange('ctaText', e.target.value)}
            placeholder="e.g. Listen Now, Buy Tickets, Watch Video"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Button Link</label>
          <input
            type="text"
            className="form-input"
            value={heroData.ctaLink}
            onChange={(e) => handleChange('ctaLink', e.target.value)}
            placeholder="e.g. #music, https://spotify.com/artist/..."
          />
          <small className="text-gray-500">Where the button should link to</small>
        </div>

        <div className="form-group">
          <label className="form-label">Background Video Path</label>
          <input
            type="text"
            className="form-input"
            value={heroData.backgroundImage}
            onChange={(e) => handleChange('backgroundImage', e.target.value)}
            placeholder="e.g. /hero-video.mp4"
          />
          <small className="text-gray-500">Path to video file in public folder</small>
        </div>

        <div className="form-group">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={heroData.isActive}
              onChange={(e) => handleChange('isActive', e.target.checked)}
            />
            <span>Active (show on website)</span>
          </label>
        </div>

        <div className="flex gap-4">
          <button type="submit" className="btn btn-primary">
            💾 Save Changes
          </button>
          <a 
            href="http://localhost:3000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            🌐 Preview Website
          </a>
        </div>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h3 className="font-semibold mb-2">Preview:</h3>
        <div className="bg-gray-900 text-white p-6 rounded text-center">
          <h1 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {heroData.title}
          </h1>
          <p className="text-gray-300 mb-4">{heroData.subtitle}</p>
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-full">
            {heroData.ctaText}
          </button>
        </div>
      </div>
    </div>
  );
}