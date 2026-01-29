# Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Google Cloud Platform account
- Domain name (optional, for production)

## Google Cloud Setup

### 1. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable the following APIs:
   - Google Drive API
   - Cloud Vision API

### 2. Create Service Account

1. Go to IAM & Admin → Service Accounts
2. Create a new service account
3. Grant permissions:
   - Drive API: Read access
   - Vision API: Full access
4. Create and download JSON key
5. Save the JSON key securely

### 3. Configure OAuth 2.0

1. Go to APIs & Services → Credentials
2. Create OAuth 2.0 Client ID
3. Add authorized redirect URIs
4. Save Client ID and Client Secret

## Database Setup

### PostgreSQL (Local)

```bash
# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Create database
sudo -u postgres psql
CREATE DATABASE wedding_photos;
CREATE USER wedding_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE wedding_photos TO wedding_user;
\q
```

### PostgreSQL (Cloud)

**Recommended providers:**
- [Supabase](https://supabase.com) (Free tier available)
- [Heroku Postgres](https://www.heroku.com/postgres)
- [Railway](https://railway.app)
- [Neon](https://neon.tech)

## Environment Variables

### Backend (.env)

```env
DATABASE_URL="postgresql://user:password@host:5432/wedding_photos"
JWT_SECRET="generate-a-long-random-string-here"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_VISION_API_KEY="your-vision-api-key"
PORT=3001
NODE_ENV=production
CORS_ORIGIN="https://your-frontend-domain.com"
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

## Deployment Options

### Option 1: Docker (Recommended)

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Option 2: Vercel (Frontend) + Railway (Backend)

#### Backend on Railway

1. Sign up at [Railway.app](https://railway.app)
2. Create new project
3. Add PostgreSQL plugin
4. Deploy from GitHub:
   ```bash
   # Push backend to GitHub
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```
5. Connect repository in Railway
6. Set root directory to `/backend`
7. Add environment variables
8. Deploy!

#### Frontend on Vercel

1. Sign up at [Vercel.com](https://vercel.com)
2. Import repository
3. Set root directory to `/frontend`
4. Add environment variables
5. Deploy!

### Option 3: VPS (DigitalOcean, AWS, etc.)

#### Setup Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx
sudo apt-get install nginx
```

#### Deploy Backend

```bash
# Clone repository
git clone your-repo-url
cd wedding-photo-platform/backend

# Install dependencies
npm ci --production

# Setup environment
cp .env.example .env
nano .env  # Edit with your values

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# Build
npm run build

# Start with PM2
pm2 start dist/server.js --name wedding-backend
pm2 save
pm2 startup
```

#### Deploy Frontend

```bash
cd ../frontend

# Install dependencies
npm ci

# Build
npm run build

# Start with PM2
pm2 start npm --name wedding-frontend -- start
pm2 save
```

#### Configure Nginx

```nginx
# Backend
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Setup SSL with Let's Encrypt

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com
```

## Post-Deployment

### 1. Create Admin User

```bash
curl -X POST https://api.yourdomain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@yourdomain.com",
    "password": "secure_password",
    "name": "Admin Name"
  }'
```

### 2. Test the Application

1. Visit your frontend URL
2. Create a test session
3. Upload test photos to Google Drive
4. Verify photo loading
5. Test AI analysis
6. Test downloads
7. Login to admin dashboard

### 3. Monitoring

```bash
# View PM2 logs
pm2 logs

# Monitor processes
pm2 monit

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Backup Strategy

### Database Backups

```bash
# Create backup script
cat > ~/backup-db.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/backups/postgres"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
pg_dump wedding_photos > $BACKUP_DIR/backup_$TIMESTAMP.sql
find $BACKUP_DIR -mtime +7 -delete
EOF

chmod +x ~/backup-db.sh

# Add to crontab (daily at 2 AM)
crontab -e
0 2 * * * /home/user/backup-db.sh
```

## Performance Optimization

### 1. Enable Compression

```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

### 2. Add Caching Headers

```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. Database Optimization

```sql
-- Create indexes
CREATE INDEX idx_photos_session ON photos(session_id);
CREATE INDEX idx_selections_session ON selections(session_id);
CREATE INDEX idx_comments_photo ON comments(photo_id);
CREATE INDEX idx_photo_ai_quality ON photo_ai(quality_score);
```

## Troubleshooting

### Backend won't start
- Check environment variables
- Verify database connection
- Check logs: `pm2 logs wedding-backend`

### Frontend can't connect to backend
- Verify CORS settings
- Check API URL in frontend env
- Test backend endpoint directly

### AI features not working
- Verify Google Cloud credentials
- Check Vision API is enabled
- Review API quotas and limits

### Photos not loading from Google Drive
- Verify Drive API credentials
- Check folder permissions (public or shared)
- Test Drive API manually

## Scaling

### Horizontal Scaling

1. Use load balancer (Nginx, HAProxy)
2. Deploy multiple backend instances
3. Use Redis for session storage
4. Implement CDN for static assets

### Database Scaling

1. Enable connection pooling
2. Add read replicas
3. Implement caching (Redis)
4. Optimize queries with indexes

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Set strong JWT secret
- [ ] Enable rate limiting
- [ ] Use environment variables for secrets
- [ ] Regular security updates
- [ ] Implement backup strategy
- [ ] Monitor logs for suspicious activity
- [ ] Use firewall rules
- [ ] Secure database access
- [ ] Implement CSP headers
