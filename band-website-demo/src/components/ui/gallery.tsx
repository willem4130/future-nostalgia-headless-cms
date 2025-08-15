'use client';

import { useState, useEffect } from 'react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
}

export default function Gallery() {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const response = await fetch('http://localhost:3005/api/gallery');
        if (!response.ok) throw new Error('Failed to fetch gallery images');
        const data = await response.json();
        setGalleryImages(data);
      } catch (error) {
        console.error('Error fetching gallery images:', error);
        // Fallback to default data
        setGalleryImages([
          {
            id: 1,
            src: '/api/placeholder/600/400',
            alt: 'Future Nostalgia performing Don\'t Start Now',
            title: 'Live Performance',
            description: 'Don\'t Start Now at The Greek Theatre'
          },
          {
            id: 2,
            src: '/api/placeholder/600/400',
            alt: 'Sarah Phoenix channeling Dua Lipa energy',
            title: 'Lead Vocals',
            description: 'Sarah bringing the star power'
          },
          {
            id: 3,
            src: '/api/placeholder/600/400',
            alt: 'Crowd dancing to Levitating',
            title: 'Dance Floor Magic',
            description: 'Levitating gets everyone moving'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryImages();
  }, []);

  if (loading) {
    return (
      <section id="gallery" className="py-20 bg-gradient-to-b from-black/40 to-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white text-2xl">Loading gallery...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-black/40 to-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-6">
            GALLERY
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Behind the scenes and live moments from our tribute performances
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              {/* Image placeholder with gradient background */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 flex items-center justify-center overflow-hidden">
                {/* Placeholder content */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
                  <div className="text-center text-white/70">
                    <div className="text-4xl mb-2">📸</div>
                    <div className="text-sm">{image.title}</div>
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 w-full">
                    <h3 className="text-white font-bold text-lg mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {image.description}
                    </p>
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-purple-500/50 group-hover:border-t-purple-400 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full">
              {/* Close button */}
              <button
                className="absolute -top-12 right-0 text-white hover:text-purple-400 transition-colors duration-200 text-2xl"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>

              {/* Image container */}
              <div className="relative bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-xl overflow-hidden border border-purple-500/30">
                <div className="aspect-[4/3] bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">📸</div>
                    <h3 className="text-2xl font-bold mb-2">{galleryImages[selectedImage].title}</h3>
                    <p className="text-gray-300">{galleryImages[selectedImage].description}</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-6">
                <button
                  className="bg-purple-600/20 hover:bg-purple-600/40 text-white px-6 py-3 rounded-full transition-all duration-200 border border-purple-500/50 hover:border-purple-400"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage > 0 ? selectedImage - 1 : galleryImages.length - 1);
                  }}
                >
                  ← Previous
                </button>
                
                <span className="text-white text-sm">
                  {selectedImage + 1} / {galleryImages.length}
                </span>
                
                <button
                  className="bg-purple-600/20 hover:bg-purple-600/40 text-white px-6 py-3 rounded-full transition-all duration-200 border border-purple-500/50 hover:border-purple-400"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage < galleryImages.length - 1 ? selectedImage + 1 : 0);
                  }}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-8 py-4">
            <span className="text-white font-medium">Follow us for more behind-the-scenes content</span>
            <div className="flex gap-3">
              <button className="w-10 h-10 bg-purple-600 hover:bg-purple-500 rounded-full flex items-center justify-center transition-colors duration-200">
                📷
              </button>
              <button className="w-10 h-10 bg-pink-600 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors duration-200">
                🎬
              </button>
              <button className="w-10 h-10 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors duration-200">
                🐦
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}