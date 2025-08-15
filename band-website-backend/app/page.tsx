import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            🎵 Future Nostalgia CMS
          </h1>
          <p className="text-xl text-purple-200 mb-8">
            Headless CMS for the Future Nostalgia Band Website
          </p>
          <div className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="font-semibold">API Running on Port 3005</span>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="bg-purple-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <h3 className="text-xl font-bold text-purple-300 mb-3">🎯 Hero Content</h3>
            <p className="text-purple-200 text-sm mb-4">Homepage hero section content and CTA</p>
            <Link 
              href="/api/hero" 
              target="_blank"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View API →
            </Link>
          </div>

          <div className="bg-pink-800/50 backdrop-blur-sm rounded-xl p-6 border border-pink-500/30">
            <h3 className="text-xl font-bold text-pink-300 mb-3">🎤 Tour Dates</h3>
            <p className="text-pink-200 text-sm mb-4">Upcoming concerts and tour information</p>
            <Link 
              href="/api/tours" 
              target="_blank"
              className="inline-block bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View API →
            </Link>
          </div>

          <div className="bg-indigo-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
            <h3 className="text-xl font-bold text-indigo-300 mb-3">📸 Gallery</h3>
            <p className="text-indigo-200 text-sm mb-4">Photos from live shows and studio sessions</p>
            <Link 
              href="/api/gallery" 
              target="_blank"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View API →
            </Link>
          </div>

          <div className="bg-purple-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <h3 className="text-xl font-bold text-purple-300 mb-3">👥 Band Bio</h3>
            <p className="text-purple-200 text-sm mb-4">Artist profiles and background information</p>
            <Link 
              href="/api/bio" 
              target="_blank"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View API →
            </Link>
          </div>

          <div className="bg-pink-800/50 backdrop-blur-sm rounded-xl p-6 border border-pink-500/30">
            <h3 className="text-xl font-bold text-pink-300 mb-3">⚙️ Settings</h3>
            <p className="text-pink-200 text-sm mb-4">Site configuration and social media links</p>
            <Link 
              href="/api/settings" 
              target="_blank"
              className="inline-block bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View API →
            </Link>
          </div>

          <div className="bg-indigo-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
            <h3 className="text-xl font-bold text-indigo-300 mb-3">🔗 Main API</h3>
            <p className="text-indigo-200 text-sm mb-4">API documentation and endpoint listing</p>
            <Link 
              href="/api" 
              target="_blank"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View API →
            </Link>
          </div>
        </div>

        {/* Usage Information */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6">🚀 Quick Start</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-purple-400 mb-3">Frontend Integration</h3>
              <div className="bg-black/50 rounded-lg p-4 text-sm">
                <code className="text-green-400">
                  {`fetch('http://localhost:3005/api/hero')
  .then(res => res.json())
  .then(data => console.log(data.docs))`}
                </code>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-pink-400 mb-3">CORS Enabled</h3>
              <p className="text-gray-300 text-sm">
                All endpoints support CORS and are ready for frontend consumption. 
                Data includes realistic band content for demo purposes.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-purple-300">
          <p>Built with Next.js 15 • TypeScript • Tailwind CSS</p>
          <p className="text-sm mt-2 text-purple-400">Ready for production frontend integration</p>
        </div>
      </div>
    </div>
  )
}
