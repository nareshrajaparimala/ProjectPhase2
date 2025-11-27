#!/bin/bash

# Network Access Setup for Sign Language Recognition System
# This script helps you access the Raspberry Pi project from your laptop

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║            🌐 Network Access Configuration Helper              ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Get Raspberry Pi IP address
PI_IP=$(hostname -I | awk '{print $1}')

echo "📍 Raspberry Pi Information:"
echo "─────────────────────────────────────────────────────────────"
echo "IP Address: $PI_IP"
echo "Hostname:   $(hostname)"
echo ""

echo "🌐 Access URLs from Your Laptop:"
echo "─────────────────────────────────────────────────────────────"
echo ""
echo "Replace <PI_IP> with: $PI_IP"
echo ""
echo "  Frontend (React):     http://$PI_IP:5173"
echo "  Backend (Express):    http://$PI_IP:3001"
echo "  Python FastAPI:       http://$PI_IP:5000"
echo "  FastAPI Docs:         http://$PI_IP:5000/docs"
echo ""

echo "✅ Configuration Status:"
echo "─────────────────────────────────────────────────────────────"
echo ""

# Check if Python is configured for network
if grep -q "host=\"0.0.0.0\"" /home/naresh/test/api_server.py; then
    echo "✓ Python FastAPI:  Configured for network access"
else
    echo "✗ Python FastAPI:  NOT configured"
fi

# Check if Express is configured for network
if grep -q "0.0.0.0" /home/naresh/sign_language_recognition/backend/server.js; then
    echo "✓ Express Backend: Configured for network access"
else
    echo "✗ Express Backend: NOT configured"
fi

# Check if Vite is configured for network
if grep -q "host.*0.0.0.0" /home/naresh/sign_language_recognition/frontend/vite.config.js; then
    echo "✓ React Frontend:  Configured for network access"
else
    echo "✗ React Frontend:  NOT configured"
fi

echo ""
echo "🚀 Ready to Start Services:"
echo "─────────────────────────────────────────────────────────────"
echo ""
echo "Terminal 1 (Python FastAPI):"
echo "  cd /home/naresh/test"
echo "  source ../lcd_env/bin/activate"
echo "  python3 api_server.py"
echo ""
echo "Terminal 2 (Express with Nodemon):"
echo "  cd /home/naresh/sign_language_recognition/backend"
echo "  npm run dev"
echo ""
echo "Terminal 3 (React Vite):"
echo "  cd /home/naresh/sign_language_recognition/frontend"
echo "  npm run dev"
echo ""

echo "💻 From Your Laptop:"
echo "─────────────────────────────────────────────────────────────"
echo "1. Make sure laptop is on same WiFi network as Pi"
echo "2. Open browser: http://$PI_IP:5173"
echo "3. Use the app normally!"
echo ""

echo "🧪 Test Connection (from Laptop Terminal):"
echo "─────────────────────────────────────────────────────────────"
echo "ping $PI_IP"
echo "curl http://$PI_IP:3001/health"
echo "curl http://$PI_IP:5000/status"
echo ""

echo "════════════════════════════════════════════════════════════════"
echo ""
