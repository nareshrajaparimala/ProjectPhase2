#!/bin/bash

# Simple startup script for Sign Language Recognition System
# Just run: ./start_all.sh
# Then open: http://172.20.10.2:5173 in your laptop browser

PI_IP=$(hostname -I | awk '{print $1}')
BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

clear

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                ║"
echo "║      🚀 SIGN LANGUAGE RECOGNITION SYSTEM - ALL IN ONE         ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${YELLOW}Your Raspberry Pi IP: ${GREEN}$PI_IP${NC}"
echo ""
echo -e "${YELLOW}Open in your laptop browser:${NC}"
echo -e "${GREEN}   http://$PI_IP:5173${NC}"
echo ""
echo "Starting all services..."
echo ""

# Start Terminal 1: Python FastAPI
echo -e "${BLUE}[Terminal 1]${NC} Starting Python FastAPI..."
gnome-terminal --tab --title="Python FastAPI" -- bash -c "
  cd /home/naresh/test
  source ../lcd_env/bin/activate
  echo ''
  echo '════════════════════════════════════════════'
  echo '🐍 Python FastAPI Backend'
  echo '════════════════════════════════════════════'
  echo ''
  python3 api_server.py
" 2>/dev/null &

sleep 2

# Start Terminal 2: Express Backend
echo -e "${BLUE}[Terminal 2]${NC} Starting Express Backend..."
gnome-terminal --tab --title="Express Backend" -- bash -c "
  cd /home/naresh/sign_language_recognition/backend
  echo ''
  echo '════════════════════════════════════════════'
  echo '🟢 Express Backend (with Nodemon)'
  echo '════════════════════════════════════════════'
  echo ''
  npm run dev
" 2>/dev/null &

sleep 2

# Start Terminal 3: React Frontend
echo -e "${BLUE}[Terminal 3]${NC} Starting React Frontend..."
gnome-terminal --tab --title="React Frontend" -- bash -c "
  cd /home/naresh/sign_language_recognition/frontend
  echo ''
  echo '════════════════════════════════════════════'
  echo '⚛️  React Frontend'
  echo '════════════════════════════════════════════'
  echo ''
  npm run dev
" 2>/dev/null &

sleep 3

clear

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                ║"
echo "║               ✅ ALL SERVICES STARTED!                        ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}✓ Python FastAPI${NC}    running on port 5000"
echo -e "${GREEN}✓ Express Backend${NC}   running on port 3001"
echo -e "${GREEN}✓ React Frontend${NC}    running on port 5173"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${YELLOW}📱 Open in your LAPTOP browser:${NC}"
echo ""
echo -e "   ${GREEN}http://$PI_IP:5173${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${YELLOW}📚 API Documentation:${NC}"
echo -e "   http://$PI_IP:5000/docs"
echo ""
echo -e "${YELLOW}🧪 Test API:${NC}"
echo -e "   http://$PI_IP:3001/health"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Press Ctrl+C to stop services"
echo ""

# Keep script running
wait
