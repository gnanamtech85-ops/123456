# Wedding Photography Selection Platform

This repository contains a full-stack prototype for a wedding photography client gallery with AI-assisted metadata, selections, and downloads.

## Structure

- `frontend/` - Next.js + React client (mobile-first)
- `backend/` - Express + TypeScript API server

## Getting Started

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend starts at `http://localhost:4000` and provides:

- Session creation and Google Drive link validation
- Client selections and comments
- AI analysis endpoints (mocked)
- Admin authentication and exports
- Download ZIP streaming endpoints

Default admin credentials:

- Email: `admin@studio.test`
- Password: `password123`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`.

## Environment Variables

Copy `.env.example` and adjust as needed.

```
NEXT_PUBLIC_API_BASE=http://localhost:4000
JWT_SECRET=studio_secret
```

## Notes

- Google Drive API integration is stubbed with sample image URLs. Replace `backend/src/services/googleDrive.ts` with live API calls when credentials are available.
- AI analysis endpoints are mocked with randomized scores; swap in Google Vision or Cloudinary for production.
- ZIP downloads stream placeholder files to demonstrate workflow.
