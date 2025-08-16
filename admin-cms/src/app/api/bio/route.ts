import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'bio.json');

// Ensure data directory exists
async function ensureDataDir() {
  const dataDir = path.dirname(DATA_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Default bio data
const DEFAULT_BIO = {
  bandName: 'Future Nostalgia',
  description: 'An innovative band blending electronic and acoustic elements to create a unique sound that bridges past and future. Our music explores themes of nostalgia, technology, and human connection in the digital age.',
  foundedYear: 2020,
  genre: 'Electronic Pop',
  members: [
    {
      id: '1',
      name: 'Alex River',
      instrument: 'Lead Vocals, Synthesizer',
      bio: 'Alex brings a haunting vocal style influenced by both classical training and modern electronic music.',
      image: '/logo1.png'
    },
    {
      id: '2',
      name: 'Sam Echo',
      instrument: 'Guitar, Production',
      bio: 'Sam handles the sonic landscape, creating atmospheric soundscapes that define our signature sound.',
      image: '/logo2.png'
    }
  ]
};

export async function GET() {
  try {
    await ensureDataDir();
    
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      return NextResponse.json(JSON.parse(data));
    } catch {
      // File doesn't exist, return default
      return NextResponse.json(DEFAULT_BIO);
    }
  } catch (error) {
    console.error('Error reading bio data:', error);
    return NextResponse.json(DEFAULT_BIO);
  }
}

export async function POST(request: NextRequest) {
  try {
    const bioData = await request.json();
    
    // Validate required fields
    if (!bioData.bandName || !bioData.description) {
      return NextResponse.json(
        { error: 'Band name and description are required' },
        { status: 400 }
      );
    }

    // Validate members array
    if (!Array.isArray(bioData.members)) {
      return NextResponse.json(
        { error: 'Members must be an array' },
        { status: 400 }
      );
    }

    // Validate each member
    for (const member of bioData.members) {
      if (!member.name || !member.instrument) {
        return NextResponse.json(
          { error: 'Each member must have name and instrument' },
          { status: 400 }
        );
      }
    }

    // Ensure data directory exists
    await ensureDataDir();
    
    // Save to file
    await fs.writeFile(DATA_FILE, JSON.stringify(bioData, null, 2));
    
    console.log('Bio data saved:', bioData.bandName, 'with', bioData.members.length, 'members');
    return NextResponse.json({ success: true, data: bioData });
  } catch (error) {
    console.error('Error saving bio data:', error);
    return NextResponse.json(
      { error: 'Failed to save bio data' },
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