#!/bin/bash

# Script to verify Nuzul Frontend-Backend Connection
# This script checks if the environment is set up correctly

echo "================================================"
echo "  Nuzul Frontend-Backend Connection Checker"
echo "================================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js version..."
node_version=$(node --version)
echo "  Node.js: $node_version"

# Check npm
echo ""
echo "✓ Checking npm version..."
npm_version=$(npm --version)
echo "  npm: $npm_version"

# Check .env.local
echo ""
echo "✓ Checking .env.local..."
if [ -f .env.local ]; then
  echo "  .env.local found:"
  cat .env.local | grep -E "^VITE_" | sed 's/^/    /'
else
  echo "  ⚠️  .env.local not found. Creating default..."
  cat > .env.local << 'EOF'
VITE_API_URL=http://localhost:3000
EOF
  echo "  Created with default: VITE_API_URL=http://localhost:3000"
fi

# Check node_modules
echo ""
echo "✓ Checking node_modules..."
if [ -d node_modules ]; then
  echo "  node_modules directory exists"
  package_count=$(ls node_modules | wc -l)
  echo "  Installed packages: $package_count"
else
  echo "  ⚠️  node_modules not found. Run: npm install"
fi

# Check key dependencies
echo ""
echo "✓ Checking key dependencies..."
deps=("react" "axios" "typescript" "vite")
for dep in "${deps[@]}"; do
  if [ -d "node_modules/$dep" ]; then
    version=$(cat node_modules/$dep/package.json | grep '"version"' | head -1 | sed 's/.*"version": "\([^"]*\)".*/\1/')
    echo "  ✓ $dep: $version"
  else
    echo "  ✗ $dep: NOT INSTALLED"
  fi
done

# Check important files
echo ""
echo "✓ Checking important files..."
files=(
  "src/api/client.ts"
  "src/services/authService.ts"
  "src/components/Login.tsx"
  "src/components/Signup.tsx"
  "API_INTEGRATION.md"
  "BACKEND_IMPLEMENTATION.md"
  "QUICK_START.md"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "  ✓ $file"
  else
    echo "  ✗ $file: MISSING"
  fi
done

# Backend connectivity check
echo ""
echo "✓ Checking backend connectivity..."
backend_url="${VITE_API_URL:-http://localhost:3000}"
if command -v curl &> /dev/null; then
  if curl -s "$backend_url/api/health" > /dev/null 2>&1; then
    echo "  ✓ Backend is running on $backend_url"
  else
    echo "  ⚠️  Backend is not responding (may not be running)"
    echo "     Make sure backend is running on $backend_url"
  fi
else
  echo "  ⚠️  curl not installed, cannot check backend"
fi

echo ""
echo "================================================"
echo "  Ready to run: npm run dev"
echo "================================================"
echo ""
echo "Next steps:"
echo "1. Ensure backend is running on http://localhost:3000"
echo "2. Run: npm run dev"
echo "3. Open http://localhost:5173 in your browser"
echo "4. Test login with your credentials"
echo ""
echo "For help, read: QUICK_START.md"
echo ""
