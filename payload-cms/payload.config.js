import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: 'users',
    disable: false,
    meta: {
      titleSuffix: ' - Band CMS',
      favicon: '/favicon.ico',
      ogImage: '/banner.png',
    },
  },
  serverURL: process.env.SERVER_URL || 'http://localhost:3005',
  collections: [
    // Users collection for admin access
    {
      slug: 'users',
      auth: true,
      access: {
        delete: () => false,
        update: () => true,
      },
      fields: [],
    },
    // Hero section content
    {
      slug: 'hero',
      admin: {
        useAsTitle: 'title',
        description: 'Manage the hero section content',
      },
      access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: 'Welcome to Future Nostalgia',
        },
        {
          name: 'subtitle',
          type: 'text',
          defaultValue: 'Experience the sound of tomorrow, today',
        },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Main hero background image',
          },
        },
        {
          name: 'ctaText',
          type: 'text',
          defaultValue: 'Listen Now',
          admin: {
            description: 'Call to action button text',
          },
        },
        {
          name: 'ctaLink',
          type: 'text',
          defaultValue: '#music',
          admin: {
            description: 'Call to action button link',
          },
        },
      ],
    },
    // Tours/Events collection
    {
      slug: 'tours',
      admin: {
        useAsTitle: 'venue',
        description: 'Manage tour dates and events',
      },
      access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
      },
      fields: [
        {
          name: 'date',
          type: 'date',
          required: true,
          admin: {
            description: 'Event date',
          },
        },
        {
          name: 'venue',
          type: 'text',
          required: true,
          admin: {
            description: 'Venue name',
          },
        },
        {
          name: 'city',
          type: 'text',
          required: true,
          admin: {
            description: 'City name',
          },
        },
        {
          name: 'country',
          type: 'text',
          required: true,
          admin: {
            description: 'Country',
          },
        },
        {
          name: 'ticketLink',
          type: 'text',
          admin: {
            description: 'Link to purchase tickets',
          },
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'upcoming',
          options: [
            { label: 'Upcoming', value: 'upcoming' },
            { label: 'Sold Out', value: 'sold-out' },
            { label: 'Cancelled', value: 'cancelled' },
          ],
        },
      ],
    },
    // Gallery collection
    {
      slug: 'gallery',
      admin: {
        useAsTitle: 'title',
        description: 'Manage photo gallery',
      },
      access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          admin: {
            description: 'Photo title or description',
          },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          admin: {
            description: 'Gallery image',
          },
        },
        {
          name: 'caption',
          type: 'text',
          admin: {
            description: 'Optional image caption',
          },
        },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            description: 'Show this image prominently',
          },
        },
      ],
    },
    // Bio content
    {
      slug: 'bio',
      admin: {
        useAsTitle: 'title',
        description: 'Manage band biography content',
      },
      access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: 'About Future Nostalgia',
        },
        {
          name: 'content',
          type: 'richText',
          editor: lexicalEditor({}),
          required: true,
          admin: {
            description: 'Rich text biography content',
          },
        },
        {
          name: 'bandPhoto',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Main band photo for bio section',
          },
        },
        {
          name: 'highlights',
          type: 'array',
          admin: {
            description: 'Key highlights or achievements',
          },
          fields: [
            {
              name: 'highlight',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    // Media collection for file uploads
    {
      slug: 'media',
      upload: {
        staticDir: path.resolve(dirname, './media'),
        imageSizes: [
          {
            name: 'thumbnail',
            width: 400,
            height: 300,
            position: 'centre',
          },
          {
            name: 'card',
            width: 768,
            height: 1024,
            position: 'centre',
          },
          {
            name: 'tablet',
            width: 1024,
            height: undefined,
            position: 'centre',
          },
        ],
        adminThumbnail: 'thumbnail',
        mimeTypes: ['image/*'],
      },
      access: {
        read: () => true,
        create: () => true,
        update: () => true,
        delete: () => true,
      },
      fields: [
        {
          name: 'alt',
          type: 'text',
          admin: {
            description: 'Alternative text for accessibility',
          },
        },
      ],
    },
  ],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'my-secret-key-for-development',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: `file:${path.resolve(dirname, 'database.sqlite')}`,
    },
  }),
  cors: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:3005',
  ],
  csrf: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:3005',
  ],
})