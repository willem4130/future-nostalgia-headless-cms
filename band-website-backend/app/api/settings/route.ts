import { NextResponse } from 'next/server'

// In-memory settings data for demo
let settingsData = {
  siteName: 'Future Nostalgia',
  siteDescription: 'Electronic music that transcends time - exploring the intersection of retro-futurism and cutting-edge sound design.',
  logo: '/images/future-nostalgia-logo.png',
  socialMedia: {
    instagram: 'https://instagram.com/futurenostalgiaband',
    twitter: 'https://twitter.com/futurenostalgia',
    facebook: 'https://facebook.com/futurenostalgiaofficial',
    youtube: 'https://youtube.com/c/futurenostalgia',
    spotify: 'https://open.spotify.com/artist/futurenostalgia',
    soundcloud: 'https://soundcloud.com/futurenostalgia'
  },
  contact: {
    email: 'contact@futurenostalgia.com',
    phone: '+1 (555) 123-FUTURE',
    address: 'Los Angeles, CA\nUSA'
  },
  theme: {
    primaryColor: '#8B5CF6',
    secondaryColor: '#EC4899',
    accentColor: '#F59E0B'
  },
  updatedAt: new Date().toISOString(),
}

export async function GET() {
  return NextResponse.json(settingsData)
}

export async function PUT(request: Request) {
  const body = await request.json()
  settingsData = { 
    ...settingsData, 
    ...body, 
    updatedAt: new Date().toISOString() 
  }
  return NextResponse.json(settingsData)
}