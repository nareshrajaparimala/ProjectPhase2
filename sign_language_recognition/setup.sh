#!/bin/bash
# Quick setup script - Run once to set everything up

set -e

echo "🚀 Starting Sign Language Recognition System Setup..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Setup Python Backend
echo -e "${BLUE}=== Setting up Python Backend ===${NC}"
cd /home/naresh/test

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing Python dependencies..."
pip install -q -r requirements.txt

echo -e "${GREEN}✓ Python backend ready${NC}"
echo ""

# Setup Express Backend
echo -e "${BLUE}=== Setting up Express Backend ===${NC}"
cd /home/naresh/sign_language_recognition/backend

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install -q
fi

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${YELLOW}! Please update .env if needed (for remote Raspberry Pi)${NC}"
fi

echo -e "${GREEN}✓ Express backend ready${NC}"
echo ""

# Setup React Frontend
echo -e "${BLUE}=== Setting up React Frontend ===${NC}"
cd /home/naresh/sign_language_recognition/frontend

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install -q
fi

echo -e "${GREEN}✓ React frontend ready${NC}"
echo ""

echo -e "${GREEN}✅ All components set up!${NC}"
echo ""
echo -e "${YELLOW}To run the system, open 3 terminals and run:${NC}"
echo ""
echo "Terminal 1 (Python Backend):"
echo "  cd /home/naresh/test"
echo "  source venv/bin/activate"
echo "  uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload"
echo ""
echo "Terminal 2 (Express Proxy):"
echo "  cd /home/naresh/sign_language_recognition/backend"
echo "  npm start"
echo ""
echo "Terminal 3 (React Frontend):"
echo "  cd /home/naresh/sign_language_recognition/frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
