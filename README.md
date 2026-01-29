# Wedding Photography Selection Platform

A complete mobile-first wedding photography selection website with AI-powered features.

## Features

### Client Features
- 📸 View photos from Google Drive folders
- 💖 Select/favorite photos
- 💬 Add comments to photos
- 🤖 AI-powered smart filtering (quality, faces, scenes)
- 📥 Download selected photos as ZIP
- 🌓 Dark/light mode toggle
- 📱 Mobile-first responsive design
- 👆 Swipe gestures and pinch-to-zoom

### Admin Features
- 🔐 Secure authentication
- 📊 Dashboard with analytics
- 🔍 Smart filters (selected, commented, quality, scenes)
- 🎯 AI metadata display (quality scores, face detection, scene types)
- 📤 Export data (CSV, Excel, ZIP)
- 👥 Multi-client session management

### AI Features
- 😊 Face detection and counting
- ⭐ Quality scoring (0-100)
- 🎨 Scene detection (ceremony, reception, portraits, etc.)
- 🏷️ Auto-tagging
- 👁️ Red-eye detection

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Google Vision API, TensorFlow.js
- **Storage**: Google Drive API
- **Authentication**: JWT

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Google Cloud Platform account (for Drive & Vision APIs)

### Environment Variables

Create `.env` files in both frontend and backend directories:

#### Backend `.env`
```
DATABASE_URL="postgresql://user:password@localhost:5432/wedding_photos"
JWT_SECRET="your-secret-key"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_VISION_API_KEY="your-vision-api-key"
PORT=3001
NODE_ENV=development
```

#### Frontend `.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Installation

1. **Install dependencies**:
```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev

# Frontend
cd ../frontend
npm install
```

2. **Run development servers**:
```bash
# Backend (from backend directory)
npm run dev

# Frontend (from frontend directory)
npm run dev
```

3. **Access the application**:
- Client Gallery: http://localhost:3000/gallery/{sessionId}
- Admin Dashboard: http://localhost:3000/admin
- API: http://localhost:3001

## Project Structure

```
project/
├── frontend/          # Next.js frontend
│   ├── src/
│   │   ├── app/      # Next.js 14 app directory
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types/
│   └── package.json
├── backend/           # Express backend
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── jobs/
│   ├── prisma/
│   └── package.json
└── README.md
```

## API Documentation

### Client Endpoints
- `POST /api/sessions` - Create new client session
- `GET /api/sessions/:id` - Get session data
- `POST /api/sessions/:id/selections` - Save photo selection
- `POST /api/sessions/:id/comments` - Add photo comment
- `POST /api/sessions/:id/download/selected` - Download selected photos
- `POST /api/sessions/:id/download/all` - Download all photos

### Admin Endpoints
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/photos` - Get all photos with filters
- `GET /api/admin/sessions` - List all client sessions
- `GET /api/admin/export/selections` - Export as CSV
- `GET /api/admin/stats` - Get analytics

### AI Endpoints
- `POST /api/photos/:id/analyze-faces` - Detect faces
- `POST /api/photos/:id/analyze-quality` - Score quality
- `POST /api/photos/:id/analyze-scene` - Detect scene type
- `POST /api/photos/:id/analyze-tags` - Generate tags

## Deployment

### Production Build
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm start
```

### Docker Support
```bash
docker-compose up -d
```

## License

MIT
