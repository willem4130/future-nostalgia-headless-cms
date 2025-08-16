'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
  alt?: string;
  order: number;
}

export default function GalleryEditor() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const response = await fetch('/api/gallery');
      const data = await response.json();
      setImages(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (error) {
      console.error('Error loading gallery:', error);
      setLoading(false);
    }
  };

  const saveGallery = async (updatedImages: GalleryImage[]) => {
    try {
      const response = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedImages),
      });

      if (response.ok) {
        setMessage('✅ Gallery updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      setMessage('❌ Error saving changes. Please try again.');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setMessage('');

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        if (!file.type.startsWith('image/')) {
          setMessage('❌ Please select only image files');
          continue;
        }

        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/gallery/upload', {
          method: 'POST',
          body: formData,
        });

        if (response.ok) {
          const result = await response.json();
          const newImage: GalleryImage = {
            id: Date.now().toString() + i,
            url: result.url,
            caption: '',
            alt: file.name.replace(/\.[^/.]+$/, ''),
            order: images.length + i
          };

          setImages(prev => [...prev, newImage]);
        } else {
          throw new Error(`Failed to upload ${file.name}`);
        }
      }

      setMessage('✅ Images uploaded successfully!');
      // Auto-save after upload
      setTimeout(() => {
        saveGallery([...images]);
      }, 500);
      
    } catch (error) {
      setMessage('❌ Error uploading images. Please try again.');
    } finally {
      setUploading(false);
      e.target.value = ''; // Reset file input
    }
  };

  const updateCaption = (id: string, caption: string) => {
    const updatedImages = images.map(img =>
      img.id === id ? { ...img, caption } : img
    );
    setImages(updatedImages);
    // Auto-save after a short delay
    setTimeout(() => saveGallery(updatedImages), 1000);
  };

  const removeImage = (id: string) => {
    const updatedImages = images.filter(img => img.id !== id);
    setImages(updatedImages);
    saveGallery(updatedImages);
  };

  const moveImage = (id: string, direction: 'up' | 'down') => {
    const currentIndex = images.findIndex(img => img.id === id);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= images.length) return;

    const updatedImages = [...images];
    [updatedImages[currentIndex], updatedImages[newIndex]] = 
    [updatedImages[newIndex], updatedImages[currentIndex]];

    // Update order values
    updatedImages.forEach((img, index) => {
      img.order = index;
    });

    setImages(updatedImages);
    saveGallery(updatedImages);
  };

  if (loading) {
    return <div className="text-center py-8">Loading gallery...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Manage Photo Gallery</h1>
        <Link href="/" className="btn btn-secondary">← Back to Dashboard</Link>
      </div>

      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      {/* Upload Section */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Upload New Images</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
            id="file-upload"
          />
          <label 
            htmlFor="file-upload" 
            className={`cursor-pointer ${uploading ? 'opacity-50' : ''}`}
          >
            <div className="text-4xl mb-4">📸</div>
            <div className="text-lg font-medium mb-2">
              {uploading ? 'Uploading...' : 'Click to upload images'}
            </div>
            <div className="text-gray-500">
              Supports JPG, PNG, GIF, WebP (max 10MB each)
            </div>
            <div className="btn btn-primary mt-4 inline-block">
              {uploading ? '⏳ Uploading...' : '📁 Select Images'}
            </div>
          </label>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Current Gallery ({images.length} images)</h2>
        
        {images.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No images uploaded yet. Upload your first photos above!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div key={image.id} className="border rounded-lg overflow-hidden">
                <div className="aspect-square relative">
                  <img
                    src={image.url}
                    alt={image.alt || image.caption || 'Gallery image'}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-4">
                  <div className="form-group mb-3">
                    <label className="form-label text-sm">Caption</label>
                    <input
                      type="text"
                      className="form-input text-sm"
                      value={image.caption || ''}
                      onChange={(e) => updateCaption(image.id, e.target.value)}
                      placeholder="Add a caption..."
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      <button
                        onClick={() => moveImage(image.id, 'up')}
                        disabled={index === 0}
                        className="btn btn-secondary text-xs py-1 px-2 disabled:opacity-50"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => moveImage(image.id, 'down')}
                        disabled={index === images.length - 1}
                        className="btn btn-secondary text-xs py-1 px-2 disabled:opacity-50"
                      >
                        ↓
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeImage(image.id)}
                      className="btn btn-secondary text-xs py-1 px-2"
                    >
                      🗑️ Remove
                    </button>
                  </div>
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