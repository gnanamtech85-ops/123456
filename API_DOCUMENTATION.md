# API Documentation

Base URL: `http://localhost:3001`

## Authentication

### Admin Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "admin": {
    "id": "uuid",
    "email": "admin@example.com",
    "name": "Admin Name"
  }
}
```

### Admin Registration
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123",
  "name": "Admin Name"
}
```

## Client Sessions

### Create Session
```http
POST /api/sessions
Content-Type: application/json

{
  "clientName": "John & Jane Doe",
  "clientEmail": "john@example.com",
  "driveFolder": "https://drive.google.com/drive/folders/FOLDER_ID"
}
```

**Response:**
```json
{
  "sessionId": "uuid",
  "token": "unique-token",
  "expiresAt": "2024-02-28T00:00:00.000Z",
  "photoCount": 150
}
```

### Get Session
```http
GET /api/sessions/:sessionId
```

### Get Session by Token
```http
GET /api/sessions/token/:token
```

## Selections & Comments

### Create Selection
```http
POST /api/sessions/:sessionId/selections
Content-Type: application/json

{
  "photoId": "uuid"
}
```

### Delete Selection
```http
DELETE /api/sessions/:sessionId/selections/:photoId
```

### Get All Selections
```http
GET /api/sessions/:sessionId/selections
```

### Create Comment
```http
POST /api/sessions/:sessionId/comments
Content-Type: application/json

{
  "photoId": "uuid",
  "commentText": "Love this photo!"
}
```

### Get Comments for Photo
```http
GET /api/sessions/:sessionId/comments/:photoId
```

### Delete Comment
```http
DELETE /api/sessions/:sessionId/comments/:commentId
```

## Downloads

### Download Selected Photos
```http
POST /api/sessions/:sessionId/download/selected
```

### Download All Photos
```http
POST /api/sessions/:sessionId/download/all
```

### Download Selected with Comments
```http
POST /api/sessions/:sessionId/download/with-comments
```

### Download by Quality
```http
POST /api/sessions/:sessionId/download/by-quality?minQuality=70
```

## AI Analysis

### Analyze Photo (Full Analysis)
```http
POST /api/photos/:photoId/analyze
```

**Response:**
```json
{
  "id": "uuid",
  "photoId": "uuid",
  "qualityScore": 85,
  "sharpnessScore": 90,
  "exposureScore": 80,
  "compositionScore": 85,
  "sceneType": "ceremony",
  "sceneConfidence": 0.95,
  "faceCount": 2,
  "tags": ["wedding", "bride", "groom", "outdoor"],
  "redEyeDetected": false
}
```

### Analyze Faces Only
```http
POST /api/photos/:photoId/analyze-faces
```

### Get AI Data
```http
GET /api/photos/:photoId/ai-data
```

### Batch Analyze Session
```http
POST /api/photos/batch/:sessionId
```

## Admin Endpoints

**All admin endpoints require Bearer token authentication:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Get Photos
```http
GET /api/admin/photos?filter=selected&sortBy=quality&scene=ceremony&minQuality=70&sessionId=uuid
```

**Query Parameters:**
- `filter`: `all` | `selected` | `unselected` | `commented` | `high-quality`
- `sortBy`: `default` | `quality` | `faces` | `scene`
- `scene`: Scene type or empty
- `minQuality`: Minimum quality score (0-100)
- `sessionId`: Filter by specific session

### Search Photos
```http
GET /api/admin/photos/search?q=photo_name
```

### Get All Sessions
```http
GET /api/admin/sessions
```

### Get Session Details
```http
GET /api/admin/sessions/:sessionId
```

### Export Selections (CSV)
```http
GET /api/admin/export/selections
```

### Export Comments (CSV)
```http
GET /api/admin/export/comments
```

### Get Statistics
```http
GET /api/admin/stats
```

**Response:**
```json
{
  "totalSessions": 10,
  "totalPhotos": 1500,
  "totalSelections": 450,
  "totalComments": 120,
  "averageQualityScore": 75.5,
  "sceneDistribution": [
    { "scene": "ceremony", "count": 300 },
    { "scene": "reception", "count": 400 }
  ]
}
```

## Error Responses

All endpoints return standard error responses:

```json
{
  "error": "Error message description"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `204` - No Content (successful deletion)
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `410` - Gone (expired session)
- `500` - Internal Server Error

## Rate Limiting

All endpoints are rate limited to:
- 100 requests per 15 minutes per IP address

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```
