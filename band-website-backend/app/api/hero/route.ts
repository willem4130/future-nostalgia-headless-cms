import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const CMS_DATA_PATH = path.join(process.cwd(), '..', 'admin-cms', 'data', 'hero.json')

// Default hero data if CMS file doesn't exist
const DEFAULT_HERO = {
  id: '1',
  title: 'Welcome to Future Nostalgia',
  subtitle: 'Experience the sound of tomorrow, today',
  backgroundImage: '/hero-video.mp4',
  ctaText: 'Listen Now',
  ctaLink: '#music',
  isActive: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

async function readCMSData() {
  try {
    const data = await fs.readFile(CMS_DATA_PATH, 'utf-8')
    const cmsData = JSON.parse(data)
    // Add timestamps for compatibility with frontend expectations
    return {
      ...cmsData,
      createdAt: cmsData.createdAt || new Date().toISOString(),
      updatedAt: cmsData.updatedAt || new Date().toISOString(),
    }
  } catch (error) {
    console.log('CMS data not found, using default:', error.message)
    return DEFAULT_HERO
  }
}

export async function GET() {
  const heroData = await readCMSData()
  return NextResponse.json(heroData)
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