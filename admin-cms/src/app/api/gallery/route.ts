import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'gallery.json');

// Ensure data directory exists
async function ensureDataDir() {
  const dataDir = path.dirname(DATA_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Default gallery data
const DEFAULT_GALLERY = [
  {
    id: '1',
    url: '/logo1.png',
    caption: 'Studio Session',
    alt: 'Band in studio',
    order: 0
  },
  {
    id: '2',
    url: '/logo2.png',
    caption: 'Live Performance',
    alt: 'Band performing live',
    order: 1
  }
];

export async function GET() {
  try {
    await ensureDataDir();
    
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      const gallery = JSON.parse(data);
      
      // Sort by order
      const sortedGallery = gallery.sort((a: any, b: any) => a.order - b.order);
      
      return NextResponse.json(sortedGallery);
    } catch {
      // File doesn't exist, return default
      return NextResponse.json(DEFAULT_GALLERY);
    }
  } catch (error) {
    console.error('Error reading gallery data:', error);
    return NextResponse.json(DEFAULT_GALLERY);
  }
}

export async function POST(request: NextRequest) {
  try {
    const galleryData = await request.json();
    
    // Validate that it's an array
    if (!Array.isArray(galleryData)) {
      return NextResponse.json(
        { error: 'Gallery data must be an array' },
        { status: 400 }
      );
    }

    // Validate each image
    for (const image of galleryData) {
      if (!image.url || !image.id) {
        return NextResponse.json(
          { error: 'Each image must have url and id' },
          { status: 400 }
        );
      }
    }

    // Ensure data directory exists
    await ensureDataDir();
    
    // Save to file
    await fs.writeFile(DATA_FILE, JSON.stringify(galleryData, null, 2));
    
    console.log('Gallery data saved:', galleryData.length, 'images');
    return NextResponse.json({ success: true, data: galleryData });
  } catch (error) {
    console.error('Error saving gallery data:', error);
    return NextResponse.json(
      { error: 'Failed to save gallery data' },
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