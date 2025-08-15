import { NextResponse } from 'next/server'

// In-memory data for demo - in production this would be in a database
let heroData = [
  {
    id: '1',
    title: '[EDIT THIS TITLE] - Your Band Name Here',
    subtitle: '[EDIT THIS SUBTITLE] - Your Tagline or Description',
    backgroundImage: '/hero-video.mp4',
    ctaText: '[EDIT BUTTON TEXT] - e.g. Listen Now, Buy Tickets',
    ctaLink: '[EDIT LINK] - https://your-link-here.com',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

export async function GET() {
  return NextResponse.json({
    docs: heroData,
    totalDocs: heroData.length,
    limit: 10,
    page: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newHero = {
    id: Date.now().toString(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  heroData.push(newHero)
  return NextResponse.json(newHero, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const index = heroData.findIndex(item => item.id === body.id)
  if (index !== -1) {
    heroData[index] = { ...heroData[index], ...body, updatedAt: new Date().toISOString() }
    return NextResponse.json(heroData[index])
  }
  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}