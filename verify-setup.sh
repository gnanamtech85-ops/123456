#!/bin/bash

echo "🔍 Verifying Wedding Photography Platform Setup"
echo "==============================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check functions
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        return 0
    else
        echo -e "${RED}✗${NC} $1 (missing)"
        return 1
    fi
}

check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        return 0
    else
        echo -e "${RED}✗${NC} $1/ (missing)"
        return 1
    fi
}

ERRORS=0

echo "📚 Documentation:"
check_file "README.md" || ((ERRORS++))
check_file "QUICKSTART.md" || ((ERRORS++))
check_file "DEPLOYMENT.md" || ((ERRORS++))
check_file "API_DOCUMENTATION.md" || ((ERRORS++))
check_file "FEATURES.md" || ((ERRORS++))
check_file "LICENSE" || ((ERRORS++))
echo ""

echo "🏗️  Backend Structure:"
check_dir "backend/src" || ((ERRORS++))
check_dir "backend/src/controllers" || ((ERRORS++))
check_dir "backend/src/services" || ((ERRORS++))
check_dir "backend/src/routes" || ((ERRORS++))
check_dir "backend/src/middleware" || ((ERRORS++))
check_file "backend/package.json" || ((ERRORS++))
check_file "backend/tsconfig.json" || ((ERRORS++))
check_file "backend/prisma/schema.prisma" || ((ERRORS++))
echo ""

echo "🎨 Frontend Structure:"
check_dir "frontend/src" || ((ERRORS++))
check_dir "frontend/src/app" || ((ERRORS++))
check_dir "frontend/src/components" || ((ERRORS++))
check_dir "frontend/src/hooks" || ((ERRORS++))
check_dir "frontend/src/lib" || ((ERRORS++))
check_file "frontend/package.json" || ((ERRORS++))
check_file "frontend/tsconfig.json" || ((ERRORS++))
check_file "frontend/tailwind.config.js" || ((ERRORS++))
echo ""

echo "🔧 Configuration Files:"
check_file ".gitignore" || ((ERRORS++))
check_file ".env.example" || ((ERRORS++))
check_file "docker-compose.yml" || ((ERRORS++))
check_file "setup.sh" || ((ERRORS++))
echo ""

echo "📦 Core Backend Files:"
check_file "backend/src/server.ts" || ((ERRORS++))
check_file "backend/src/config/index.ts" || ((ERRORS++))
check_file "backend/src/types/index.ts" || ((ERRORS++))
echo ""

echo "🎯 Backend Services:"
check_file "backend/src/services/googleDrive.ts" || ((ERRORS++))
check_file "backend/src/services/aiAnalysis.ts" || ((ERRORS++))
check_file "backend/src/services/faceDetection.ts" || ((ERRORS++))
check_file "backend/src/services/qualityScoring.ts" || ((ERRORS++))
check_file "backend/src/services/sceneDetection.ts" || ((ERRORS++))
check_file "backend/src/services/autoTagger.ts" || ((ERRORS++))
check_file "backend/src/services/zipGeneration.ts" || ((ERRORS++))
echo ""

echo "🛣️  Backend Routes:"
check_file "backend/src/routes/auth.ts" || ((ERRORS++))
check_file "backend/src/routes/sessions.ts" || ((ERRORS++))
check_file "backend/src/routes/selections.ts" || ((ERRORS++))
check_file "backend/src/routes/downloads.ts" || ((ERRORS++))
check_file "backend/src/routes/ai.ts" || ((ERRORS++))
check_file "backend/src/routes/admin.ts" || ((ERRORS++))
echo ""

echo "🎮 Backend Controllers:"
check_file "backend/src/controllers/authController.ts" || ((ERRORS++))
check_file "backend/src/controllers/sessionController.ts" || ((ERRORS++))
check_file "backend/src/controllers/selectionController.ts" || ((ERRORS++))
check_file "backend/src/controllers/downloadController.ts" || ((ERRORS++))
check_file "backend/src/controllers/aiController.ts" || ((ERRORS++))
check_file "backend/src/controllers/adminController.ts" || ((ERRORS++))
echo ""

echo "🔐 Backend Middleware:"
check_file "backend/src/middleware/auth.ts" || ((ERRORS++))
check_file "backend/src/middleware/errorHandler.ts" || ((ERRORS++))
echo ""

echo "📱 Frontend Pages:"
check_file "frontend/src/app/page.tsx" || ((ERRORS++))
check_file "frontend/src/app/layout.tsx" || ((ERRORS++))
check_file "frontend/src/app/gallery/[sessionId]/page.tsx" || ((ERRORS++))
check_file "frontend/src/app/admin/login/page.tsx" || ((ERRORS++))
check_file "frontend/src/app/admin/dashboard/page.tsx" || ((ERRORS++))
echo ""

echo "🧩 Frontend Components:"
check_file "frontend/src/components/PhotoViewer.tsx" || ((ERRORS++))
check_file "frontend/src/components/PhotoGrid.tsx" || ((ERRORS++))
check_file "frontend/src/components/CommentModal.tsx" || ((ERRORS++))
check_file "frontend/src/components/DownloadModal.tsx" || ((ERRORS++))
check_file "frontend/src/components/AiFilters.tsx" || ((ERRORS++))
check_file "frontend/src/components/QualityBadge.tsx" || ((ERRORS++))
check_file "frontend/src/components/FaceDetectionIndicator.tsx" || ((ERRORS++))
check_file "frontend/src/components/SceneBadge.tsx" || ((ERRORS++))
check_file "frontend/src/components/ThemeToggle.tsx" || ((ERRORS++))
echo ""

echo "🪝 Frontend Hooks:"
check_file "frontend/src/hooks/useTheme.ts" || ((ERRORS++))
check_file "frontend/src/hooks/useGesture.ts" || ((ERRORS++))
echo ""

echo "📚 Frontend Library:"
check_file "frontend/src/lib/api.ts" || ((ERRORS++))
check_file "frontend/src/lib/utils.ts" || ((ERRORS++))
check_file "frontend/src/types/index.ts" || ((ERRORS++))
echo ""

echo "==============================================="
if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed! Project is complete.${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Run ./setup.sh to install dependencies"
    echo "2. Configure environment variables"
    echo "3. Set up database"
    echo "4. Start development servers"
    exit 0
else
    echo -e "${RED}❌ Found $ERRORS missing files/directories${NC}"
    echo ""
    echo "Please ensure all files are present before proceeding."
    exit 1
fi
