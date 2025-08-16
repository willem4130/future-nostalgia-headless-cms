import payload from 'payload'
import config from './payload.config.js'

const setup = async () => {
  try {
    // Initialize Payload without express
    await payload.init({
      config,
      local: true, // Important for scripts
    })

    console.log('Payload initialized successfully!')

    // Create demo content
    console.log('Creating demo content...')

    // Create hero content
    try {
      const existingHero = await payload.find({
        collection: 'hero',
        limit: 1,
      })

      if (existingHero.docs.length === 0) {
        await payload.create({
          collection: 'hero',
          data: {
            title: 'Welcome to Future Nostalgia',
            subtitle: 'Experience the sound of tomorrow, today',
            ctaText: 'Listen Now',
            ctaLink: '#music',
          }
        })
        console.log('✓ Hero content created')
      } else {
        console.log('✓ Hero content already exists')
      }
    } catch (error) {
      console.error('Error creating hero:', error.message)
    }

    // Create sample bio content
    try {
      const existingBio = await payload.find({
        collection: 'bio',
        limit: 1,
      })

      if (existingBio.docs.length === 0) {
        await payload.create({
          collection: 'bio',
          data: {
            title: 'About Future Nostalgia',
            content: {
              root: {
                children: [
                  {
                    children: [
                      {
                        detail: 0,
                        format: 0,
                        mode: 'normal',
                        style: '',
                        text: 'Future Nostalgia is an innovative band that bridges the gap between electronic soundscapes and organic instrumentation. Our music explores themes of technology, humanity, and the spaces between past and future.',
                        type: 'text',
                        version: 1
                      }
                    ],
                    direction: 'ltr',
                    format: '',
                    indent: 0,
                    type: 'paragraph',
                    version: 1
                  }
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1
              }
            },
            highlights: [
              { highlight: 'Featured at SXSW 2024' },
              { highlight: '1M+ streams worldwide' },
              { highlight: 'Critics Choice Award Winner' }
            ]
          }
        })
        console.log('✓ Bio content created')
      } else {
        console.log('✓ Bio content already exists')
      }
    } catch (error) {
      console.error('Error creating bio:', error.message)
    }

    // Create sample tour dates
    try {
      const existingTours = await payload.find({
        collection: 'tours',
        limit: 1,
      })

      if (existingTours.docs.length === 0) {
        const tourDates = [
          {
            date: new Date('2024-09-15'),
            venue: 'The Electric Ballroom',
            city: 'London',
            country: 'UK',
            ticketLink: 'https://ticketmaster.com/sample',
            status: 'upcoming'
          },
          {
            date: new Date('2024-09-22'),
            venue: 'Metro',
            city: 'Chicago',
            country: 'USA',
            ticketLink: 'https://ticketmaster.com/sample2',
            status: 'upcoming'
          },
          {
            date: new Date('2024-09-30'),
            venue: 'Paradiso',
            city: 'Amsterdam',
            country: 'Netherlands',
            status: 'sold-out'
          }
        ]

        for (const tour of tourDates) {
          await payload.create({
            collection: 'tours',
            data: tour
          })
        }
        console.log('✓ Tour dates created')
      } else {
        console.log('✓ Tour dates already exist')
      }
    } catch (error) {
      console.error('Error creating tours:', error.message)
    }

    console.log('\n🎉 Setup complete!')
    console.log('🔗 Visit http://localhost:3005/admin to access the admin panel')
    console.log('📝 Create your first admin user when prompted')

  } catch (error) {
    console.error('Setup failed:', error)
  } finally {
    process.exit(0)
  }
}

setup()