import { NextResponse } from 'next/server'

// In-memory bio data for demo
let bioData = [
  {
    id: '1',
    name: '[EDIT BAND MEMBER NAME] - e.g. John Smith',
    role: '[EDIT ROLE] - e.g. Lead Vocalist, Guitarist, Producer',
    photo: '/logo1.png',
    shortBio: '[EDIT SHORT BIO] - Write a brief 1-2 sentence description of this band member that will appear in previews.',
    fullBio: `[EDIT FULL BIO] - Write a longer biography here. This can include:

• Background and musical journey
• Influences and musical style  
• Career highlights and achievements
• Personal interests or fun facts
• What they bring to the band

You can write multiple paragraphs and use formatting like bullet points.`,
    socialLinks: {
      instagram: '[EDIT INSTAGRAM] - https://instagram.com/username',
      twitter: '[EDIT TWITTER] - https://twitter.com/username',
      spotify: '[EDIT SPOTIFY] - https://open.spotify.com/artist/username',
      soundcloud: '[EDIT SOUNDCLOUD] - https://soundcloud.com/username'
    },
    featured: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: '[EDIT SECOND MEMBER NAME] - e.g. Jane Doe',
    role: '[EDIT SECOND ROLE] - e.g. Drummer, Producer, Songwriter',
    photo: '/logo2.png',
    shortBio: '[EDIT SHORT BIO FOR MEMBER 2] - Another brief description for the second band member.',
    fullBio: `[EDIT FULL BIO FOR MEMBER 2] - Write the second member's biography here.

• Their musical background
• What instruments they play
• Their role in the creative process
• Previous bands or projects
• Personal style and influences

Add as much detail as you want about this band member.`,
    socialLinks: {
      instagram: '[EDIT INSTAGRAM 2] - https://instagram.com/username2',
      twitter: '[EDIT TWITTER 2] - https://twitter.com/username2',
      spotify: '[EDIT SPOTIFY 2] - https://open.spotify.com/artist/username2',
      soundcloud: '[EDIT SOUNDCLOUD 2] - https://soundcloud.com/username2'
    },
    featured: true,
    order: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

export async function GET() {
  return NextResponse.json({
    docs: bioData,
    totalDocs: bioData.length,
    limit: 10,
    page: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newBio = {
    id: Date.now().toString(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  bioData.push(newBio)
  return NextResponse.json(newBio, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const index = bioData.findIndex(item => item.id === body.id)
  if (index !== -1) {
    bioData[index] = { ...bioData[index], ...body, updatedAt: new Date().toISOString() }
    return NextResponse.json(bioData[index])
  }
  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}