import { NextResponse } from 'next/server'

// In-memory settings data for demo
let settingsData = {
  siteName: '[EDIT BAND/SITE NAME] - e.g. Your Band Name',
  siteDescription: '[EDIT SITE DESCRIPTION] - Write a brief description of your band, music style, or what visitors can expect to find on your website.',
  logo: '/logo1.png',
  socialMedia: {
    instagram: '[EDIT INSTAGRAM URL] - https://instagram.com/yourbandname',
    twitter: '[EDIT TWITTER URL] - https://twitter.com/yourbandname',
    facebook: '[EDIT FACEBOOK URL] - https://facebook.com/yourbandname',
    youtube: '[EDIT YOUTUBE URL] - https://youtube.com/c/yourbandname',
    spotify: '[EDIT SPOTIFY URL] - https://open.spotify.com/artist/yourbandname',
    soundcloud: '[EDIT SOUNDCLOUD URL] - https://soundcloud.com/yourbandname'
  },
  contact: {
    email: '[EDIT EMAIL] - contact@yourbandname.com',
    phone: '[EDIT PHONE] - +1 (555) 123-4567',
    address: '[EDIT ADDRESS] - Your City, State\nYour Country'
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