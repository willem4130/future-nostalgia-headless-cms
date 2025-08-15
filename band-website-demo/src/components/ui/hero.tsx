'use client';

import { useState, useEffect } from 'react';

interface HeroData {
  title: string;
  tagline: string;
  description: string;
  logoUrl: string;
  videoUrl: string;
  buttons: Array<{
    text: string;
    type: string;
    action: string;
  }>;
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
        setHeroData(data);
      } catch (error) {
        console.error('Error fetching hero data:', error);
        // Fallback to default data
        setHeroData({
          title: 'FUTURE NOSTALGIA',
          tagline: 'Dua Lipa Tribute Band',
          description: 'Bringing the disco-pop magic of Dua Lipa to life with electrifying performances',
          logoUrl: '/logo1.png',
          videoUrl: '/hero-video.mp4',
          buttons: [
            { text: '🎵 Listen Now', type: 'primary', action: 'listen' },
            { text: '🎬 Watch Videos', type: 'secondary', action: 'videos' },
            { text: '🎫 Tour Dates', type: 'secondary', action: 'tour' }
          ]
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
        <source src={heroData?.videoUrl || '/hero-video.mp4'} type="video/mp4" />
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
            src={heroData?.logoUrl || '/logo1.png'} 
            alt={heroData?.title || 'Future Nostalgia'} 
            className="h-32 md:h-48 mx-auto mb-4 drop-shadow-2xl"
          />
        </div>
        
        {/* Main heading with neon glow effect */}
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-6 tracking-tight">
          {heroData?.title || 'FUTURE NOSTALGIA'}
        </h1>
        
        {/* Glow effect behind text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-purple-400/20 blur-sm tracking-tight">
            {heroData?.title || 'FUTURE NOSTALGIA'}
          </h1>
        </div>
        
        {/* Tagline */}
        <p className="relative text-xl md:text-3xl text-gray-200 mb-8 font-light tracking-wide">
          {heroData?.tagline || 'Dua Lipa Tribute Band'}
        </p>
        
        {/* Subtitle */}
        <p className="relative text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          {heroData?.description || 'Bringing the disco-pop magic of Dua Lipa to life with electrifying performances'}
        </p>
        
        {/* CTA Buttons */}
        <div className="relative flex flex-col sm:flex-row gap-6 justify-center items-center">
          {heroData?.buttons?.map((button, index) => {
            const isPrimary = button.type === 'primary';
            const baseClasses = "group px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg";
            const primaryClasses = "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white hover:shadow-purple-500/25";
            const secondaryClasses = index % 2 === 0 
              ? "border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black hover:shadow-purple-400/25"
              : "border-2 border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black hover:shadow-pink-400/25";
            
            return (
              <button 
                key={index}
                className={`${baseClasses} ${isPrimary ? primaryClasses : secondaryClasses}`}
              >
                <span className="flex items-center gap-2">
                  {button.text}
                </span>
              </button>
            );
          }) || (
            // Fallback buttons if no data
            <>
              <button className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
                <span className="flex items-center gap-2">
                  🎵 Listen Now
                </span>
              </button>
              
              <button className="group border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-400/25">
                <span className="flex items-center gap-2">
                  🎬 Watch Videos
                </span>
              </button>
              
              <button className="group border-2 border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-pink-400/25">
                <span className="flex items-center gap-2">
                  🎫 Tour Dates
                </span>
              </button>
            </>
          )}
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