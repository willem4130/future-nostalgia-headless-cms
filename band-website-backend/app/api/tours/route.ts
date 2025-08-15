import { NextResponse } from 'next/server'

// In-memory tours data for demo
let toursData = [
  {
    id: '1',
    title: '[EDIT TOUR/SHOW NAME] - e.g. Your Band World Tour 2025',
    date: '2025-09-15T20:00:00.000Z',
    venue: '[EDIT VENUE NAME] - e.g. Madison Square Garden',
    city: '[EDIT CITY] - e.g. New York',
    country: '[EDIT COUNTRY] - e.g. USA',
    ticketUrl: '[EDIT TICKET LINK] - https://your-ticket-link.com',
    price: '[EDIT PRICE RANGE] - e.g. $50 - $120',
    soldOut: false,
    featured: true,
    description: '[EDIT SHOW DESCRIPTION] - Brief description of this show or tour date',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: '[EDIT SECOND SHOW] - e.g. Summer Festival Appearance',
    date: '2025-10-02T19:30:00.000Z',
    venue: '[EDIT VENUE 2] - e.g. Red Rocks Amphitheatre',
    city: '[EDIT CITY 2] - e.g. Denver',
    country: '[EDIT COUNTRY 2] - e.g. USA',
    ticketUrl: '[EDIT TICKET LINK 2] - https://your-ticket-link-2.com',
    price: '[EDIT PRICE RANGE 2] - e.g. $75 - $200',
    soldOut: false,
    featured: true,
    description: '[EDIT DESCRIPTION 2] - Another show description here',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: '[EDIT THIRD SHOW] - e.g. Album Release Party',
    date: '2025-10-20T21:00:00.000Z',
    venue: '[EDIT VENUE 3] - e.g. The Roundhouse',
    city: '[EDIT CITY 3] - e.g. London',
    country: '[EDIT COUNTRY 3] - e.g. UK',
    ticketUrl: '[EDIT TICKET LINK 3] - https://your-ticket-link-3.com',
    price: '[EDIT PRICE RANGE 3] - e.g. £45 - £120',
    soldOut: true,
    featured: false,
    description: '[EDIT DESCRIPTION 3] - This show is marked as sold out for demo',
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