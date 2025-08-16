import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'hero.json');

// Ensure data directory exists
async function ensureDataDir() {
  const dataDir = path.dirname(DATA_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Default hero data
const DEFAULT_HERO = {
  id: '1',
  title: 'Welcome to Future Nostalgia',
  subtitle: 'Experience the sound of tomorrow, today',
  ctaText: 'Listen Now',
  ctaLink: '#music',
  backgroundImage: '/hero-video.mp4',
  isActive: true
};

export async function GET() {
  try {
    await ensureDataDir();
    
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      return NextResponse.json(JSON.parse(data));
    } catch {
      // File doesn't exist, return default
      return NextResponse.json(DEFAULT_HERO);
    }
  } catch (error) {
    console.error('Error reading hero data:', error);
    return NextResponse.json(DEFAULT_HERO);
  }
}

export async function POST(request: NextRequest) {
  try {
    const heroData = await request.json();
    
    // Validate required fields
    if (!heroData.title || !heroData.subtitle) {
      return NextResponse.json(
        { error: 'Title and subtitle are required' },
        { status: 400 }
      );
    }

    // Ensure data directory exists
    await ensureDataDir();
    
    // Save to file
    await fs.writeFile(DATA_FILE, JSON.stringify(heroData, null, 2));
    
    console.log('Hero data saved:', heroData);
    return NextResponse.json({ success: true, data: heroData });
  } catch (error) {
    console.error('Error saving hero data:', error);
    return NextResponse.json(
      { error: 'Failed to save hero data' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}