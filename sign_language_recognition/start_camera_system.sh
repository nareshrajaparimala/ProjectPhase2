#!/bin/bash

# Camera-based Sign Language Recognition System Startup Script

echo "🚀 Starting Camera Sign Language Recognition System..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check dependencies
echo -e "${BLUE}Checking dependencies...${NC}"

if ! command_exists python3; then
    echo -e "${RED}❌ Python3 not found${NC}"
    exit 1
fi

if ! command_exists node; then
    echo -e "${RED}❌ Node.js not found${NC}"
    exit 1
fi

if ! command_exists npm; then
    echo -e "${RED}❌ npm not found${NC}"
    exit 1
fi

echo -e "${GREEN}✅ All dependencies found${NC}"

# Get the directory of this script
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"

# Install Python dependencies
echo -e "${BLUE}Installing Python dependencies...${NC}"
cd "$DIR/camera_backend"
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt

# Install Node dependencies
echo -e "${BLUE}Installing Node.js dependencies...${NC}"
cd "$DIR/backend"
npm install

cd "$DIR/frontend"
npm install

echo -e "${GREEN}✅ All dependencies installed${NC}"

# Start services
echo -e "${YELLOW}Starting services...${NC}"

# Start Python backend
echo -e "${BLUE}Starting Camera Python Backend (Port 5000)...${NC}"
cd "$DIR/camera_backend"
source venv/bin/activate
python camera_api_server.py &
PYTHON_PID=$!

# Wait a bit for Python to start
sleep 3

# Start Express backend
echo -e "${BLUE}Starting Express Backend (Port 3001)...${NC}"
cd "$DIR/backend"
node camera_server.js &
EXPRESS_PID=$!

# Wait a bit for Express to start
sleep 2

# Start React frontend
echo -e "${BLUE}Starting React Frontend (Port 3000)...${NC}"
cd "$DIR/frontend"
npm run dev &
REACT_PID=$!

# Wait for services to start
sleep 5

echo -e "${GREEN}🎉 Camera Sign Language Recognition System Started!${NC}"
echo ""
echo -e "${YELLOW}Services running:${NC}"
echo -e "  📹 Camera Python API: http://localhost:5000"
echo -e "  🔄 Express Proxy: http://localhost:3001"
echo -e "  🌐 React Frontend: http://localhost:3000"
echo ""
echo -e "${YELLOW}Open your browser and go to: http://localhost:3000${NC}"
echo ""
echo -e "${BLUE}Features:${NC}"
echo -e "  📹 Camera Capture: Record hand & face gestures"
echo -e "  🧠 CNN+LSTM Training: Deep learning model"
echo -e "  🎯 Real-time Prediction: Live gesture recognition"
echo -e "  🔊 Text-to-Speech: Speaks predicted text"
echo ""
echo -e "${RED}Press Ctrl+C to stop all services${NC}"

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}Stopping services...${NC}"
    kill $PYTHON_PID 2>/dev/null
    kill $EXPRESS_PID 2>/dev/null
    kill $REACT_PID 2>/dev/null
    echo -e "${GREEN}✅ All services stopped${NC}"
    exit 0
}

# Trap Ctrl+C
trap cleanup SIGINT

# Wait for user to stop
wait