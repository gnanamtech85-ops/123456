# Project Structure

```
wedding-photo-platform/
│
├── backend/                          # Backend API (Node.js/Express/TypeScript)
│   ├── prisma/
│   │   ├── schema.prisma            # Database schema
│   │   └── seed.ts                  # Database seeding script
│   │
│   ├── src/
│   │   ├── config/
│   │   │   └── index.ts             # Configuration management
│   │   │
│   │   ├── controllers/             # Request handlers
│   │   │   ├── authController.ts    # Admin authentication
│   │   │   ├── sessionController.ts # Client sessions
│   │   │   ├── selectionController.ts # Photo selections
│   │   │   ├── aiController.ts      # AI analysis
│   │   │   ├── downloadController.ts # Photo downloads
│   │   │   └── adminController.ts   # Admin operations
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.ts              # JWT authentication
│   │   │   └── errorHandler.ts      # Error handling
│   │   │
│   │   ├── routes/                  # API routes
│   │   │   ├── auth.ts              # /api/auth/*
│   │   │   ├── sessions.ts          # /api/sessions/*
│   │   │   ├── selections.ts        # /api/sessions/:id/selections/*
│   │   │   ├── downloads.ts         # /api/sessions/:id/download/*
│   │   │   ├── ai.ts                # /api/photos/:id/analyze*
│   │   │   └── admin.ts             # /api/admin/*
│   │   │
│   │   ├── services/                # Business logic
│   │   │   ├── googleDrive.ts       # Google Drive API integration
│   │   │   ├── faceDetection.ts     # Face detection (Vision API)
│   │   │   ├── qualityScoring.ts    # Photo quality analysis
│   │   │   ├── sceneDetection.ts    # Scene classification
│   │   │   ├── autoTagger.ts        # Automatic tagging
│   │   │   ├── aiAnalysis.ts        # Combined AI analysis
│   │   │   └── zipGeneration.ts     # ZIP file creation
│   │   │
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript types
│   │   │
│   │   └── server.ts                # Express app entry point
│   │
│   ├── Dockerfile                    # Docker configuration
│   ├── package.json                  # Dependencies
│   ├── tsconfig.json                 # TypeScript configuration
│   └── .env.example                  # Environment variables template
│
├── frontend/                         # Frontend (Next.js 14/React/TypeScript)
│   ├── src/
│   │   ├── app/                     # Next.js 14 App Router
│   │   │   ├── page.tsx             # Home page (create session)
│   │   │   ├── layout.tsx           # Root layout
│   │   │   ├── globals.css          # Global styles
│   │   │   │
│   │   │   ├── gallery/
│   │   │   │   └── [sessionId]/
│   │   │   │       └── page.tsx     # Client gallery page
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── login/
│   │   │       │   └── page.tsx     # Admin login
│   │   │       └── dashboard/
│   │   │           └── page.tsx     # Admin dashboard
│   │   │
│   │   ├── components/              # React components
│   │   │   ├── PhotoViewer.tsx      # Full-screen photo viewer
│   │   │   ├── PhotoGrid.tsx        # Photo grid layout
│   │   │   ├── CommentModal.tsx     # Comment dialog
│   │   │   ├── DownloadModal.tsx    # Download options dialog
│   │   │   ├── QualityBadge.tsx     # Quality score badge
│   │   │   ├── FaceDetectionIndicator.tsx # Face count badge
│   │   │   ├── SceneBadge.tsx       # Scene type badge
│   │   │   ├── AiFilters.tsx        # AI filter controls
│   │   │   └── ThemeToggle.tsx      # Dark/light mode toggle
│   │   │
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── useTheme.ts          # Theme management
│   │   │   └── useGesture.ts        # Touch gesture handling
│   │   │
│   │   ├── lib/                     # Utilities
│   │   │   ├── api.ts               # API client
│   │   │   └── utils.ts             # Helper functions
│   │   │
│   │   └── types/
│   │       └── index.ts             # TypeScript types
│   │
│   ├── Dockerfile                    # Docker configuration
│   ├── package.json                  # Dependencies
│   ├── tsconfig.json                 # TypeScript configuration
│   ├── next.config.js                # Next.js configuration
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   ├── postcss.config.js             # PostCSS configuration
│   ├── .eslintrc.json                # ESLint configuration
│   └── .env.example                  # Environment variables template
│
├── .git/                             # Git repository
├── .gitignore                        # Git ignore rules
├── docker-compose.yml                # Docker Compose configuration
├── setup.sh                          # Setup script
├── .env.example                      # Root environment variables
│
└── Documentation/
    ├── README.md                     # Main documentation
    ├── QUICKSTART.md                 # Quick start guide
    ├── DEPLOYMENT.md                 # Deployment guide
    ├── API_DOCUMENTATION.md          # API reference
    ├── FEATURES.md                   # Feature documentation
    ├── CHANGELOG.md                  # Version history
    ├── PROJECT_STRUCTURE.md          # This file
    └── LICENSE                       # MIT License
```

## Component Architecture

### Backend Flow

```
HTTP Request
    ↓
Express Router
    ↓
Middleware (auth, validation)
    ↓
Controller (business logic)
    ↓
Service Layer (external APIs, complex operations)
    ↓
Prisma ORM
    ↓
PostgreSQL Database
```

### Frontend Flow

```
User Interaction
    ↓
React Component
    ↓
Custom Hook (optional)
    ↓
API Client (axios)
    ↓
Backend API
    ↓
State Update
    ↓
UI Re-render
```

## Database Schema

```
admins
├── id (UUID, PK)
├── email (unique)
├── passwordHash
├── name
├── createdAt
└── updatedAt

clientSessions
├── id (UUID, PK)
├── token (unique)
├── clientName
├── clientEmail
├── driveFolder
├── createdAt
├── expiresAt
└── updatedAt

photos
├── id (UUID, PK)
├── driveFileId
├── fileName
├── driveUrl
├── thumbnailUrl
├── sessionId (FK → clientSessions)
└── uploadedAt

selections
├── id (UUID, PK)
├── sessionId (FK → clientSessions)
├── photoId (FK → photos)
└── createdAt

comments
├── id (UUID, PK)
├── sessionId (FK → clientSessions)
├── photoId (FK → photos)
├── commentText
├── createdAt
└── updatedAt

photoAI
├── id (UUID, PK)
├── photoId (FK → photos, unique)
├── qualityScore
├── sharpnessScore
├── exposureScore
├── compositionScore
├── sceneType
├── sceneConfidence
├── faceCount
├── tags (JSON)
├── redEyeDetected
├── faceEmbeddings (JSON)
├── processedAt
└── updatedAt

faceData
├── id (UUID, PK)
├── photoId (FK → photos)
├── facePosition (JSON)
├── confidence
├── isSmiling
├── isBlinking
├── emotions (JSON)
└── landmarks (JSON)
```

## API Endpoints

### Public Endpoints
```
POST   /api/auth/login              # Admin login
POST   /api/auth/register           # Admin registration
POST   /api/sessions                # Create client session
GET    /api/sessions/:id            # Get session by ID
GET    /api/sessions/token/:token   # Get session by token
```

### Client Endpoints
```
POST   /api/sessions/:id/selections        # Select photo
DELETE /api/sessions/:id/selections/:pid   # Unselect photo
GET    /api/sessions/:id/selections        # Get all selections

POST   /api/sessions/:id/comments          # Add comment
GET    /api/sessions/:id/comments/:pid     # Get photo comments
DELETE /api/sessions/:id/comments/:cid     # Delete comment

POST   /api/sessions/:id/download/selected      # Download selected
POST   /api/sessions/:id/download/all           # Download all
POST   /api/sessions/:id/download/with-comments # Download with comments
POST   /api/sessions/:id/download/by-quality    # Download high quality
```

### AI Endpoints
```
POST   /api/photos/:id/analyze        # Full AI analysis
POST   /api/photos/:id/analyze-faces  # Face detection only
GET    /api/photos/:id/ai-data        # Get AI results
POST   /api/photos/batch/:sessionId   # Batch analyze session
```

### Admin Endpoints (Authenticated)
```
GET    /api/admin/photos              # Get photos (with filters)
GET    /api/admin/photos/search       # Search photos
GET    /api/admin/sessions            # List all sessions
GET    /api/admin/sessions/:id        # Get session details
GET    /api/admin/export/selections   # Export as CSV
GET    /api/admin/export/comments     # Export as CSV
GET    /api/admin/stats               # Get analytics
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Forms**: Native HTML5
- **Gestures**: react-use-gesture

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL 14+
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **File Processing**: Sharp, Archiver
- **AI Services**: Google Cloud Vision API
- **Validation**: express-validator
- **Security**: Helmet, CORS, Rate Limiting

### DevOps
- **Containerization**: Docker, Docker Compose
- **Version Control**: Git
- **CI/CD**: GitHub Actions (ready)
- **Monitoring**: PM2 (production)

## Environment Variables

### Backend
```env
DATABASE_URL          # PostgreSQL connection string
JWT_SECRET           # Secret for JWT tokens
GOOGLE_CLIENT_ID     # Google OAuth client ID
GOOGLE_CLIENT_SECRET # Google OAuth client secret
GOOGLE_VISION_API_KEY # Google Vision API key
PORT                 # Server port (default: 3001)
NODE_ENV             # Environment (development/production)
CORS_ORIGIN          # Allowed CORS origin
```

### Frontend
```env
NEXT_PUBLIC_API_URL  # Backend API URL
```

## Dependencies

### Backend Key Dependencies
- express: ^4.18.2
- @prisma/client: ^5.7.1
- @google-cloud/vision: ^4.1.0
- jsonwebtoken: ^9.0.2
- bcryptjs: ^2.4.3
- googleapis: ^129.0.0
- archiver: ^6.0.1
- sharp: ^0.33.1

### Frontend Key Dependencies
- next: ^14.0.4
- react: ^18.2.0
- framer-motion: ^10.18.0
- axios: ^1.6.5
- react-icons: ^5.0.1
- react-hot-toast: ^2.4.1

## File Size Estimates

```
Backend (without node_modules): ~500 KB
Frontend (without node_modules): ~800 KB
node_modules (backend): ~150 MB
node_modules (frontend): ~300 MB
Database (empty): ~10 MB
Database (with 1000 photos metadata): ~50 MB
```

## Performance Metrics

- Initial page load: < 2s
- Photo grid rendering (100 photos): < 1s
- Full-screen viewer transition: < 300ms
- AI analysis per photo: 2-5s
- Batch AI analysis: Async background process
- Download generation (50 photos): 10-30s
