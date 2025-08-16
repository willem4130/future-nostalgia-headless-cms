# Band Website with Payload CMS

A complete headless CMS solution for band websites with visual content editing capabilities.

## 🎯 What This Gives You

**REAL CMS with Visual Editing** - Not just API endpoints!

- **Admin Dashboard**: Login and edit content visually at `http://localhost:3005/admin`
- **Content Collections**: Hero, Tours, Gallery, Bio with proper field types
- **Image Upload**: Media management for gallery photos and hero images  
- **Rich Text Editor**: WYSIWYG editor for bio content, tour descriptions
- **User-friendly Forms**: Edit all content through web interface
- **Database Storage**: SQLite for local development (easily switch to MongoDB/PostgreSQL for production)

## 🚀 Quick Start

### 1. Start the CMS (Backend)
```bash
cd payload-cms
npm install
npm run dev
```
The admin panel will be available at: **http://localhost:3005/admin**

### 2. Start the Website (Frontend)  
```bash
cd band-website-demo
npm install
npm run dev
```
The website will be available at: **http://localhost:3000**

### 3. Create Your First Admin User
1. Visit `http://localhost:3005/admin`
2. Create your admin account when prompted
3. Login and start editing content!

## 📝 How to Edit Content

### Hero Section
1. Go to `http://localhost:3005/admin`
2. Click "Hero" collection
3. Edit the existing hero entry or create new one
4. Fields you can edit:
   - **Title**: Main headline text
   - **Subtitle**: Description text  
   - **CTA Text**: Button text
   - **CTA Link**: Button destination
   - **Hero Image**: Background image (optional)

### Band Bio
1. Click "Bio" collection
2. Edit fields:
   - **Title**: Section heading
   - **Content**: Rich text editor for biography
   - **Band Photo**: Main photo for bio section
   - **Highlights**: Key achievements/awards

### Tour Dates
1. Click "Tours" collection  
2. Add/edit tour dates with:
   - **Date**: Event date
   - **Venue**: Venue name
   - **City & Country**: Location
   - **Ticket Link**: Purchase link
   - **Status**: Upcoming/Sold Out/Cancelled

### Photo Gallery
1. Click "Gallery" collection
2. Upload images with:
   - **Title**: Photo description
   - **Image**: Upload photo file
   - **Caption**: Optional caption
   - **Featured**: Mark for prominent display

### Media Management
1. Click "Media" collection
2. Upload and manage all images
3. Images are automatically resized for web use

## 🔧 Technical Details

### Backend (Payload CMS)
- **Location**: `/payload-cms/`
- **Database**: SQLite (file: `database.sqlite`)
- **Port**: 3005
- **Admin URL**: `/admin`
- **API Endpoints**:
  - `GET /api/hero` - Hero section data
  - `GET /api/tours` - Tour dates
  - `GET /api/gallery` - Photo gallery
  - `GET /api/bio` - Band biography

### Frontend (Next.js Website)
- **Location**: `/band-website-demo/`
- **Port**: 3000
- **Framework**: Next.js 15 + React 19
- **Styling**: Tailwind CSS
- **Components**: Located in `/src/components/ui/`

### Key Files
- **CMS Config**: `/payload-cms/payload.config.js`
- **CMS Server**: `/payload-cms/server.js`  
- **Setup Script**: `/payload-cms/setup.js`
- **Environment**: `/payload-cms/.env`

## 🎨 Customization

### Adding New Content Types
1. Edit `/payload-cms/payload.config.js`
2. Add new collection to `collections` array
3. Define fields for your content type
4. Restart CMS server
5. Update frontend components to fetch new data

### Changing Design
1. Edit components in `/band-website-demo/src/components/ui/`
2. Modify Tailwind classes for styling
3. Update hero video, fonts, colors as needed

### Production Deployment
1. **Database**: Switch to MongoDB or PostgreSQL in `payload.config.js`
2. **Environment**: Update `.env` with production values
3. **Storage**: Configure cloud storage for media uploads
4. **Security**: Change `PAYLOAD_SECRET` to secure random string

## 🛠️ Troubleshooting

### CMS won't start
- Check if port 3005 is available
- Ensure all npm dependencies are installed
- Check `/payload-cms/.env` has proper `PAYLOAD_SECRET`

### Frontend shows fallback content
- Ensure CMS is running on port 3005
- Check browser console for API errors
- Verify data exists in admin panel

### Image uploads not working
- Check `/payload-cms/media/` directory exists and is writable
- Install `sharp` package: `npm install sharp`
- Check file permissions

## 🎯 What You Can Do Now

✅ **Edit Hero Title** → Admin panel → Hero collection → Edit title → Save → See change on website

✅ **Upload Band Photos** → Admin panel → Gallery collection → Add new → Upload image

✅ **Edit Tour Dates** → Admin panel → Tours collection → Add/edit events in form interface  

✅ **Edit Band Bio** → Admin panel → Bio collection → Use WYSIWYG editor

✅ **Visual Content Management** → No code required, everything through web interface!

---

**This is a REAL CMS that non-technical users can actually use!** 🎉