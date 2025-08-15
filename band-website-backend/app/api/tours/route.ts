import { NextResponse } from 'next/server'

// In-memory tours data for demo
let toursData = [
  {
    id: '1',
    title: 'Future Nostalgia World Tour 2025',
    date: '2025-09-15T20:00:00.000Z',
    venue: 'Madison Square Garden',
    city: 'New York',
    country: 'USA',
    ticketUrl: 'https://ticketmaster.com/future-nostalgia-ny',
    price: '$75 - $150',
    soldOut: false,
    featured: true,
    description: 'An electrifying night of music that bridges past and future',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Electronic Dreams Festival',
    date: '2025-10-02T19:30:00.000Z',
    venue: 'Red Rocks Amphitheatre',
    city: 'Morrison',
    country: 'USA',
    ticketUrl: 'https://redrocks.com/future-nostalgia',
    price: '$85 - $200',
    soldOut: false,
    featured: true,
    description: 'Under the stars at the legendary Red Rocks',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Neon Nights',
    date: '2025-10-20T21:00:00.000Z',
    venue: 'The Roundhouse',
    city: 'London',
    country: 'UK',
    ticketUrl: 'https://roundhouse.org.uk/future-nostalgia',
    price: '£45 - £120',
    soldOut: true,
    featured: false,
    description: 'Intimate acoustic set in historic venue',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

export async function GET() {
  return NextResponse.json({
    docs: toursData,
    totalDocs: toursData.length,
    limit: 10,
    page: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newTour = {
    id: Date.now().toString(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  toursData.push(newTour)
  return NextResponse.json(newTour, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const index = toursData.findIndex(item => item.id === body.id)
  if (index !== -1) {
    toursData[index] = { ...toursData[index], ...body, updatedAt: new Date().toISOString() }
    return NextResponse.json(toursData[index])
  }
  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}