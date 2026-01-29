#!/bin/bash

echo "🎉 Wedding Photography Selection Platform Setup"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Setup Backend
echo "📦 Setting up backend..."
cd backend

if [ ! -f .env ]; then
    echo "Creating backend .env file..."
    cp ../.env.example .env
    echo "⚠️  Please update backend/.env with your actual credentials"
fi

echo "Installing backend dependencies..."
npm install

echo "Generating Prisma client..."
npx prisma generate

echo "✅ Backend setup complete!"
echo ""

# Setup Frontend
echo "📦 Setting up frontend..."
cd ../frontend

if [ ! -f .env.local ]; then
    echo "Creating frontend .env.local file..."
    cp .env.example .env.local
fi

echo "Installing frontend dependencies..."
npm install

echo "✅ Frontend setup complete!"
echo ""

cd ..

echo "🎊 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your Google Cloud credentials"
echo "2. Create a PostgreSQL database"
echo "3. Run 'cd backend && npx prisma migrate dev' to set up the database"
echo "4. Create an admin user (you can use POST /api/auth/register)"
echo "5. Start the backend: 'cd backend && npm run dev'"
echo "6. Start the frontend: 'cd frontend && npm run dev'"
echo ""
echo "Or use Docker:"
echo "  docker-compose up -d"
echo ""
echo "Happy coding! 🚀"
