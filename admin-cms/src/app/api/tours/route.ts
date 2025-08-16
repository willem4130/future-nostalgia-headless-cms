import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'tours.json');

// Ensure data directory exists
async function ensureDataDir() {
  const dataDir = path.dirname(DATA_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Default tours data
const DEFAULT_TOURS = [
  {
    id: '1',
    date: '2024-12-01',
    venue: 'Madison Square Garden',
    city: 'New York',
    country: 'USA',
    ticketUrl: 'https://ticketmaster.com',
    soldOut: false
  },
  {
    id: '2',
    date: '2024-12-15',
    venue: 'O2 Arena',
    city: 'London',
    country: 'UK',
    ticketUrl: 'https://axs.com',
    soldOut: true
  }
];

export async function GET() {
  try {
    await ensureDataDir();
    
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      const tours = JSON.parse(data);
      
      // Sort by date and filter future shows
      const sortedTours = tours
        .filter((show: any) => new Date(show.date) >= new Date())
        .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
      return NextResponse.json(sortedTours);
    } catch {
      // File doesn't exist, return default
      return NextResponse.json(DEFAULT_TOURS);
    }
  } catch (error) {
    console.error('Error reading tours data:', error);
    return NextResponse.json(DEFAULT_TOURS);
  }
}

export async function POST(request: NextRequest) {
  try {
    const toursData = await request.json();
    
    // Validate that it's an array
    if (!Array.isArray(toursData)) {
      return NextResponse.json(
        { error: 'Tours data must be an array' },
        { status: 400 }
      );
    }

    // Validate each tour
    for (const tour of toursData) {
      if (!tour.date || !tour.venue || !tour.city) {
        return NextResponse.json(
          { error: 'Each tour must have date, venue, and city' },
          { status: 400 }
        );
      }
    }

    // Ensure data directory exists
    await ensureDataDir();
    
    // Save to file
    await fs.writeFile(DATA_FILE, JSON.stringify(toursData, null, 2));
    
    console.log('Tours data saved:', toursData.length, 'shows');
    return NextResponse.json({ success: true, data: toursData });
  } catch (error) {
    console.error('Error saving tours data:', error);
    return NextResponse.json(
      { error: 'Failed to save tours data' },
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