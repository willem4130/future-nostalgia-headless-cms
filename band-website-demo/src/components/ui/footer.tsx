'use client';

export default function Footer() {
  const socialLinks = [
    { name: 'Spotify', icon: '🎵', href: '#' },
    { name: 'Apple Music', icon: '🎧', href: '#' },
    { name: 'YouTube', icon: '🎬', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'TikTok', icon: '🎪', href: '#' }
  ];

  const quickLinks = [
    { name: 'About', href: '#bio' },
    { name: 'Tour Dates', href: '#tour' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Merch', href: '#' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer id="contact" className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
              NEON DREAMS
            </h3>
            <p className="text-gray-300 text-lg mb-6 max-w-md">
              Where synthwave meets the future. Join us on our electrifying journey through digital landscapes painted with human emotion.
            </p>
            
            {/* Newsletter Signup */}
            <div className="mb-6">
              <h4 className="text-white font-bold mb-4">Stay in the Loop</h4>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 bg-slate-800/50 border border-purple-500/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                />
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-purple-300 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Get in Touch</h4>
            <div className="space-y-4 text-gray-400">
              <div>
                <p className="font-medium text-white mb-1">Booking</p>
                <p>booking@neondreams.com</p>
              </div>
              <div>
                <p className="font-medium text-white mb-1">Press</p>
                <p>press@neondreams.com</p>
              </div>
              <div>
                <p className="font-medium text-white mb-1">General</p>
                <p>hello@neondreams.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-12 mb-8">
          <h4 className="text-white font-bold text-lg mb-6 text-center">Follow the Dreams</h4>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="group bg-gradient-to-r from-slate-800/50 to-purple-900/20 hover:from-purple-600/20 hover:to-pink-600/20 border border-purple-500/30 hover:border-purple-400/50 px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center gap-2 text-gray-300 group-hover:text-white">
                  <span className="text-lg">{social.icon}</span>
                  <span className="font-medium">{social.name}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm">
              © 2024 Neon Dreams. All rights reserved. Made with 💜 for the dreamers.
            </div>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-purple-300 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-purple-300 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-purple-300 transition-colors duration-200">
                Cookies
              </a>
            </div>
          </div>
        </div>

        {/* Back to Top */}
        <div className="text-center mt-12">
          <a
            href="#home"
            className="inline-block bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/40 hover:to-pink-600/40 border border-purple-500/50 hover:border-purple-400 text-white px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            ↑ Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}