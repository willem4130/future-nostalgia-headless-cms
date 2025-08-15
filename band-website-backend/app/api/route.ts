import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: 'Future Nostalgia CMS API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      hero: '/api/hero',
      tours: '/api/tours',
      gallery: '/api/gallery',
      bio: '/api/bio',
      settings: '/api/settings',
    },
    methods: {
      GET: 'Retrieve data',
      POST: 'Create new entries',
      PUT: 'Update existing entries',
    },
    demo: true,
    timestamp: new Date().toISOString(),
  })
}