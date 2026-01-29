# Quick Start Guide

Get your Wedding Photography Selection Platform up and running in minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ running
- Google Cloud account (for Drive & Vision APIs)

## Step 1: Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd wedding-photo-platform

# Run setup script
chmod +x setup.sh
./setup.sh
```

## Step 2: Configure Environment Variables

### Backend Configuration

Edit `backend/.env`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/wedding_photos"
JWT_SECRET="your-super-secret-jwt-key-change-this"
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-google-oauth-client-secret"
GOOGLE_VISION_API_KEY="your-google-vision-api-key"
PORT=3001
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
```

### Frontend Configuration

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Step 3: Setup Database

```bash
cd backend

# Run migrations
npx prisma migrate dev --name init

# Seed with default admin user
npm run prisma:seed
```

**Default admin credentials:**
- Email: `admin@example.com`
- Password: `admin123`

⚠️ **Change these immediately after first login!**

## Step 4: Start the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

Backend will start on: http://localhost:3001

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Frontend will start on: http://localhost:3000

## Step 5: Test the Application

### Create a Client Session

1. Open http://localhost:3000
2. Fill in the form:
   - **Your Name**: Test Client
   - **Email**: test@example.com (optional)
   - **Google Drive Folder Link**: Paste a shareable Drive folder URL
3. Click "Start Selecting Photos"

### Access Admin Dashboard

1. Go to http://localhost:3000/admin/login
2. Login with:
   - Email: `admin@example.com`
   - Password: `admin123`
3. Explore the dashboard!

## Common Issues & Solutions

### Issue: "Failed to connect to database"

**Solution:** Make sure PostgreSQL is running and DATABASE_URL is correct.

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Start PostgreSQL if not running
sudo systemctl start postgresql
```

### Issue: "Google Drive API error"

**Solutions:**
1. Make sure the Drive folder is publicly accessible or shared
2. Verify Google OAuth credentials are correct
3. Enable Google Drive API in Google Cloud Console
4. Check if the folder URL format is correct

### Issue: "AI features not working"

**Solutions:**
1. Verify Google Vision API is enabled
2. Check GOOGLE_VISION_API_KEY is set correctly
3. Ensure you have billing enabled in Google Cloud (free tier available)
4. Review API quotas

### Issue: Port already in use

**Solution:** Kill the process using the port:

```bash
# Find process on port 3000
lsof -ti:3000

# Kill the process
kill -9 $(lsof -ti:3000)

# Or for port 3001
kill -9 $(lsof -ti:3001)
```

## Using Docker (Alternative)

If you prefer Docker:

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Access the application
# Frontend: http://localhost:3000
# Backend: http://localhost:3001

# Stop services
docker-compose down
```

## Next Steps

1. **Google Drive Setup:**
   - Create a test folder with wedding photos
   - Make it publicly accessible
   - Copy the shareable link

2. **Test Features:**
   - Create a client session
   - View photos in the gallery
   - Select favorite photos
   - Add comments
   - Download photos
   - Check AI analysis (quality scores, face detection, scene types)

3. **Customize:**
   - Update branding colors in Tailwind config
   - Modify email templates (if needed)
   - Adjust AI scoring thresholds

4. **Deploy:**
   - Follow the [DEPLOYMENT.md](DEPLOYMENT.md) guide
   - Set up production environment variables
   - Configure SSL certificates
   - Set up monitoring

## Useful Commands

```bash
# Backend
cd backend
npm run dev              # Start development server
npm run build            # Build for production
npm start                # Start production server
npx prisma studio        # Open Prisma Studio (database GUI)
npx prisma migrate dev   # Create new migration
npm run prisma:seed      # Seed database

# Frontend
cd frontend
npm run dev              # Start development server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run linter

# Database
npx prisma studio        # Visual database editor
npx prisma migrate reset # Reset database (careful!)
npx prisma generate      # Regenerate Prisma Client
```

## Getting Help

- Check the [API Documentation](API_DOCUMENTATION.md)
- Review the [Deployment Guide](DEPLOYMENT.md)
- Check backend logs for errors
- Enable debug mode by setting `NODE_ENV=development`

## Architecture Overview

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│   Frontend  │ HTTP    │   Backend   │  SQL    │  PostgreSQL  │
│  (Next.js)  │────────▶│  (Express)  │────────▶│   Database   │
└─────────────┘         └─────────────┘         └──────────────┘
      │                        │
      │                        │
      └────────────┬───────────┘
                   │
                   ▼
          ┌────────────────┐
          │  Google Cloud  │
          │  - Drive API   │
          │  - Vision API  │
          └────────────────┘
```

## Features Checklist

After setup, verify these features work:

- [ ] Create client session with Google Drive link
- [ ] View photos in grid layout
- [ ] Open photo in full-screen viewer
- [ ] Swipe between photos
- [ ] Pinch to zoom
- [ ] Select/unselect photos (heart icon)
- [ ] Add comments to photos
- [ ] View photo counters (total, selected)
- [ ] AI quality scores visible
- [ ] Face detection counts visible
- [ ] Scene type badges visible
- [ ] Filter photos (selected, unselected, commented, high-quality)
- [ ] Sort photos (by quality, faces, scene)
- [ ] Download selected photos
- [ ] Download all photos
- [ ] Download with comments
- [ ] Dark/light mode toggle
- [ ] Admin login
- [ ] Admin dashboard view
- [ ] Admin filters and search
- [ ] Export selections as CSV
- [ ] Export comments as CSV
- [ ] View statistics

Enjoy your Wedding Photography Selection Platform! 🎉📸
