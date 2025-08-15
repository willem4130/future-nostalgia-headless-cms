import { NextResponse } from 'next/server'

// In-memory gallery data for demo
let galleryData = [
  {
    id: '1',
    title: 'Live at Electric Dreams Festival',
    image: '/images/gallery/live-1.jpg',
    category: 'live',
    description: 'Mesmerizing performance under neon lights',
    date: '2024-08-15',
    location: 'Electric Dreams Festival, Berlin',
    photographer: 'Alex Neon',
    featured: true,
    tags: ['live', 'festival', 'berlin', 'neon'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Studio Sessions - Analog Waves',
    image: '/images/gallery/studio-1.jpg',
    category: 'studio',
    description: 'Recording the latest single with vintage synthesizers',
    date: '2024-07-22',
    location: 'Abbey Road Studios, London',
    photographer: 'Maya Sound',
    featured: true,
    tags: ['studio', 'recording', 'analog', 'vintage'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Behind the Scenes - Music Video',
    image: '/images/gallery/behind-scenes-1.jpg',
    category: 'behind-scenes',
    description: 'Creating the visual story for our latest track',
    date: '2024-06-10',
    location: 'Los Angeles, CA',
    photographer: 'Chris Vision',
    featured: false,
    tags: ['video', 'production', 'creative', 'los-angeles'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Press Conference - Album Announcement',
    image: '/images/gallery/press-1.jpg',
    category: 'press',
    description: 'Announcing our upcoming album release',
    date: '2024-05-18',
    location: 'New York, NY',
    photographer: 'Sarah Press',
    featured: false,
    tags: ['press', 'album', 'announcement', 'new-york'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

export async function GET() {
  return NextResponse.json({
    docs: galleryData,
    totalDocs: galleryData.length,
    limit: 10,
    page: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newGalleryItem = {
    id: Date.now().toString(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  galleryData.push(newGalleryItem)
  return NextResponse.json(newGalleryItem, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const index = galleryData.findIndex(item => item.id === body.id)
  if (index !== -1) {
    galleryData[index] = { ...galleryData[index], ...body, updatedAt: new Date().toISOString() }
    return NextResponse.json(galleryData[index])
  }
  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}