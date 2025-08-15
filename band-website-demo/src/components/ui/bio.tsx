'use client';

import { useState, useEffect } from 'react';

interface BandMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
}

interface BioData {
  mission: string[];
  bandPhoto: string;
  members: BandMember[];
  stats: {
    shows: string;
    cities: string;
    experience: string;
  };
}

export default function Bio() {
  const [bioData, setBioData] = useState<BioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBioData = async () => {
      try {
        const response = await fetch('http://localhost:3005/api/bio');
        if (!response.ok) throw new Error('Failed to fetch bio data');
        const data = await response.json();
        setBioData(data);
      } catch (error) {
        console.error('Error fetching bio data:', error);
        // Fallback to default data
        setBioData({
          mission: [
            'Future Nostalgia brings the infectious energy and empowering spirit of Dua Lipa to audiences everywhere. Our passion for her music and dedication to authentic performance creates an unforgettable experience that celebrates female empowerment and dance-floor euphoria.',
            'From "Don\'t Start Now" to "Levitating," we recreate every detail with precision - the vocals, the arrangements, and most importantly, the feeling that makes you want to dance like nobody\'s watching.',
            'Whether it\'s an intimate venue or a festival stage, we deliver the same high-energy performance that has made Dua Lipa a global superstar, complete with stunning visuals and choreography.'
          ],
          bandPhoto: '/api/placeholder/400/400',
          members: [
            {
              id: 1,
              name: 'Sarah Phoenix',
              role: 'Lead Vocals',
              bio: 'Capturing Dua Lipa\'s distinctive vocal style with powerful stage presence and magnetic charisma.',
              image: '/api/placeholder/300/300'
            },
            {
              id: 2,
              name: 'Marcus Silva',
              role: 'Guitar & Keys',
              bio: 'Creating the perfect disco-pop soundscape with masterful guitar work and synth arrangements.',
              image: '/api/placeholder/300/300'
            }
          ],
          stats: {
            shows: '50+',
            cities: '15+',
            experience: '100%'
          }
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBioData();
  }, []);

  if (loading) {
    return (
      <section id="bio" className="py-20 bg-gradient-to-b from-slate-900/60 to-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white text-2xl">Loading bio...</div>
        </div>
      </section>
    );
  }
  return (
    <section id="bio" className="py-20 bg-gradient-to-b from-slate-900/60 to-black/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6">
            ABOUT THE BAND
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The ultimate Dua Lipa tribute experience, bringing disco-pop magic to life
          </p>
        </div>

        {/* Band Story */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
                <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                  {bioData?.mission?.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  )) || (
                    <>
                      <p>
                        Future Nostalgia brings the infectious energy and empowering spirit of Dua Lipa to audiences everywhere. Our passion for her music and dedication to authentic performance creates an unforgettable experience that celebrates female empowerment and dance-floor euphoria.
                      </p>
                      <p>
                        From &quot;Don&apos;t Start Now&quot; to &quot;Levitating,&quot; we recreate every detail with precision - the vocals, the arrangements, and most importantly, the feeling that makes you want to dance like nobody&apos;s watching.
                      </p>
                      <p>
                        Whether it&apos;s an intimate venue or a festival stage, we deliver the same high-energy performance that has made Dua Lipa a global superstar, complete with stunning visuals and choreography.
                      </p>
                    </>
                  )}
                </div>
              </div>
              
              <div className="relative">
                {/* Placeholder for band photo */}
                <div className="aspect-square bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-xl flex items-center justify-center border border-purple-500/30">
                  <div className="text-center text-white/70">
                    <div className="text-6xl mb-4">🎤</div>
                    <div className="text-lg">Band Photo</div>
                    <div className="text-sm text-gray-400">Future Nostalgia</div>
                  </div>
                </div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl blur-xl -z-10 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Band Members */}
        <div className="mb-16">
          <h3 className="text-4xl font-bold text-center text-white mb-12">Meet the Band</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {bioData?.members?.map((member) => (
              <div
                key={member.id}
                className="group bg-gradient-to-b from-slate-800/50 to-purple-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105"
              >
                {/* Member Photo */}
                <div className="relative mb-6">
                  <div className="aspect-square bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-xl flex items-center justify-center border border-purple-500/30 group-hover:border-purple-400/50 transition-colors duration-300">
                    <div className="text-center text-white/70">
                      <div className="text-4xl mb-2">👤</div>
                      <div className="text-sm">{member.name}</div>
                    </div>
                  </div>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-pink-500/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
                </div>

                {/* Member Info */}
                <div className="text-center">
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                    {member.name}
                  </h4>
                  <p className="text-purple-400 font-medium mb-4 text-sm tracking-wide">
                    {member.role}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-center text-white mb-12">Performance Highlights</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                {bioData?.stats?.shows || '50+'}
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Shows Performed</h4>
              <p className="text-gray-300">Bringing Dua Lipa&apos;s hits to life</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
                {bioData?.stats?.cities || '15+'}
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Cities Performed</h4>
              <p className="text-gray-300">Creating dance floors everywhere</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-400 mb-4">
                {bioData?.stats?.experience || '100%'}
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Authentic Experience</h4>
              <p className="text-gray-300">Complete with costumes & choreography</p>
            </div>
          </div>
        </div>

        {/* Connect Section */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-white mb-6">Follow Future Nostalgia</h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Stay connected for show announcements, behind-the-scenes content, and exclusive videos of our tribute performances.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
              🎵 Spotify
            </button>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25">
              🎬 YouTube
            </button>
            <button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-pink-500/25">
              📷 Instagram
            </button>
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
              🐦 Twitter
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}