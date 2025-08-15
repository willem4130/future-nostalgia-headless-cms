import { NextResponse } from 'next/server'

// In-memory bio data for demo
let bioData = [
  {
    id: '1',
    name: 'Alex Future',
    role: 'Lead Producer & Synthesizer',
    photo: '/images/bio/alex-future.jpg',
    shortBio: 'Electronic music visionary with 10+ years crafting otherworldly soundscapes that bridge retro-futurism and cutting-edge production.',
    fullBio: `Alex Future is the creative mastermind behind Future Nostalgia's signature sound. Starting with a childhood fascination for vintage synthesizers, Alex has evolved into one of the most innovative electronic music producers of the generation.

With influences ranging from Kraftwerk to Aphex Twin, Alex's approach combines analog warmth with digital precision. The unique production style has earned recognition from major electronic music festivals worldwide.

When not in the studio, Alex mentors emerging electronic artists and develops new synthesis techniques that push the boundaries of what's possible in electronic music.`,
    socialLinks: {
      instagram: 'https://instagram.com/alexfuture',
      twitter: 'https://twitter.com/alexfuture',
      spotify: 'https://open.spotify.com/artist/alexfuture',
      soundcloud: 'https://soundcloud.com/alexfuture'
    },
    featured: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Maya Nostalgic',
    role: 'Vocalist & Visual Artist',
    photo: '/images/bio/maya-nostalgic.jpg',
    shortBio: 'Ethereal vocalist and multimedia artist whose voice transcends genres, bringing emotional depth to electronic compositions.',
    fullBio: `Maya Nostalgic brings the human element to Future Nostalgia's electronic universe. Her haunting vocals and innovative visual art create immersive experiences that transport audiences to other dimensions.

Trained in classical vocals but drawn to experimental music, Maya's voice has been described as "otherworldly" by critics. She also creates all the visual art for the band's releases and live performances.

Maya's interdisciplinary approach to art has led to collaborations with galleries and art installations around the world, always exploring the intersection of sound and visual beauty.`,
    socialLinks: {
      instagram: 'https://instagram.com/mayanostalgic',
      twitter: 'https://twitter.com/mayanostalgic',
      spotify: 'https://open.spotify.com/artist/mayanostalgic',
      soundcloud: 'https://soundcloud.com/mayanostalgic'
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