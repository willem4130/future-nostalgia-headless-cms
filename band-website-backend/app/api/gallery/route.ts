import { NextResponse } from 'next/server'

// In-memory gallery data for demo
let galleryData = [
  {
    id: '1',
    title: '[EDIT PHOTO TITLE 1] - e.g. Live Performance',
    image: '/logo1.png',
    category: 'live',
    description: '[EDIT DESCRIPTION 1] - Describe this photo/moment',
    date: '2024-08-15',
    location: '[EDIT LOCATION 1] - e.g. Festival Name, City',
    photographer: '[EDIT PHOTOGRAPHER 1] - e.g. John Photo',
    featured: true,
    tags: ['live', 'performance', 'music', 'concert'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: '[EDIT PHOTO TITLE 2] - e.g. Studio Session',
    image: '/logo2.png',
    category: 'studio',
    description: '[EDIT DESCRIPTION 2] - Describe this studio moment',
    date: '2024-07-22',
    location: '[EDIT LOCATION 2] - e.g. Studio Name, City',
    photographer: '[EDIT PHOTOGRAPHER 2] - e.g. Jane Camera',
    featured: true,
    tags: ['studio', 'recording', 'music', 'creative'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: '[EDIT PHOTO TITLE 3] - e.g. Behind the Scenes',
    image: '/hero-video.mp4',
    category: 'behind-scenes',
    description: '[EDIT DESCRIPTION 3] - Behind the scenes moment description',
    date: '2024-06-10',
    location: '[EDIT LOCATION 3] - e.g. Video Set, City',
    photographer: '[EDIT PHOTOGRAPHER 3] - e.g. Mike Vision',
    featured: false,
    tags: ['behind-scenes', 'video', 'production', 'creative'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: '[EDIT PHOTO TITLE 4] - e.g. Press Event',
    image: '/logo-video.mp4',
    category: 'press',
    description: '[EDIT DESCRIPTION 4] - Press or media event description',
    date: '2024-05-18',
    location: '[EDIT LOCATION 4] - e.g. Event Name, City',
    photographer: '[EDIT PHOTOGRAPHER 4] - e.g. Sarah Press',
    featured: false,
    tags: ['press', 'media', 'announcement', 'interview'],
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