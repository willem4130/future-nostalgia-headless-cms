'use client';

import { useState, useEffect } from 'react';

interface HeroData {
  id: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaText: string;
  ctaLink: string;
  isActive: boolean;
}

export default function Hero() {
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const response = await fetch('http://localhost:3005/api/hero');
        if (!response.ok) throw new Error('Failed to fetch hero data');
        const data = await response.json();
        // Extract the first hero item from the API response
        if (data.docs && data.docs.length > 0) {
          setHeroData(data.docs[0]);
        }
      } catch (error) {
        console.error('Error fetching hero data:', error);
        // Fallback to default data
        setHeroData({
          id: '1',
          title: '[DEMO MODE] - API Connection Failed',
          subtitle: 'Using fallback content - Check backend server',
          backgroundImage: '/hero-video.mp4',
          ctaText: 'Reload Page',
          ctaLink: '#',
          isActive: true
        });
      } finally {
        setLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  if (loading) {
    return (
      <section id="home" className="relative pt-20 flex items-center justify-center min-h-screen overflow-hidden bg-black">
        <div className="text-white text-2xl">Loading...</div>
      </section>
    );
  }
  return (
    <section id="home" className="relative pt-20 flex items-center justify-center min-h-screen overflow-hidden">
      {/* Background video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroData?.backgroundImage || '/hero-video.mp4'} type="video/mp4" />
      </video>
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Floating neon orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-bounce"></div>
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-pink-500/20 rounded-full blur-xl animate-bounce delay-1000"></div>
      <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-bounce delay-500"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src="/logo1.png" 
            alt={heroData?.title || 'Band Logo'} 
            className="h-32 md:h-48 mx-auto mb-4 drop-shadow-2xl"
          />
        </div>
        
        {/* Main heading with neon glow effect */}
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-6 tracking-tight">
          {heroData?.title || '[EDIT THIS TITLE] - Your Band Name Here'}
        </h1>
        
        {/* Glow effect behind text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-purple-400/20 blur-sm tracking-tight">
            {heroData?.title || '[EDIT THIS TITLE] - Your Band Name Here'}
          </h1>
        </div>
        
        {/* Subtitle */}
        <p className="relative text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          {heroData?.subtitle || '[EDIT THIS SUBTITLE] - Your Tagline or Description'}
        </p>
        
        {/* CTA Button */}
        <div className="relative flex justify-center">
          <a 
            href={heroData?.ctaLink || '#'}
            className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
          >
            <span className="flex items-center gap-2">
              {heroData?.ctaText || '[EDIT BUTTON TEXT] - e.g. Listen Now, Buy Tickets'}
            </span>
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-purple-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}