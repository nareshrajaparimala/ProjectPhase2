# 🚀 SIMPLE WAY TO RUN EVERYTHING

**Your Raspberry Pi IP: 172.20.10.2**

---

## ⚡ Simplest Method - Copy & Paste Commands

Open **3 separate terminals** on your Raspberry Pi and run these commands:

### Terminal 1️⃣ - Python Backend
```bash
cd /home/naresh/test && source ../lcd_env/bin/activate && python3 api_server.py
```

### Terminal 2️⃣ - Express Backend
```bash
cd /home/naresh/sign_language_recognition/backend && npm run dev
```

### Terminal 3️⃣ - React Frontend
```bash
cd /home/naresh/sign_language_recognition/frontend && npm run dev
```

---

## 💻 Access from Your Laptop

**Open this in your laptop browser:**
```
http://172.20.10.2:5173
```

That's it! 🎉

---

## ✅ What Should You See?

### Terminal 1 (Python):
```
INFO:     Application startup complete
INFO:     Uvicorn running on http://0.0.0.0:5000
```

### Terminal 2 (Express):
```
✓ Express server listening on http://0.0.0.0:3001
```

### Terminal 3 (React):
```
✓ Local: http://0.0.0.0:5173/
```

### Laptop Browser:
- Should see the web app with 4 buttons:
  - Home
  - Capture Gesture
  - Train Model
  - Make Prediction

---

## 🧪 Quick Tests from Laptop

### Test 1: Check if all services running
```bash
curl http://172.20.10.2:3001/health
# Response: {"status":"ok","timestamp":"2025-11-20T..."}
```

### Test 2: Check Python API
```bash
curl http://172.20.10.2:5000/status
# Response: {"status":"connected"}
```

### Test 3: Get model status
```bash
curl http://172.20.10.2:3001/api/status
# Response shows gesture capture/training status
```

---

## 🛠️ Troubleshooting

### Problem: "Cannot connect" from laptop

**Solution 1:** Check if Raspberry Pi is on WiFi
```bash
# On Pi
hostname -I
# Should show: 172.20.10.2
```

**Solution 2:** Check if services are running on Pi
```bash
# On Pi, check each terminal - should see startup messages
lsof -i :5000  # Check Python
lsof -i :3001  # Check Express
lsof -i :5173  # Check React
```

**Solution 3:** Ping from laptop
```bash
# On Laptop
ping 172.20.10.2
# Should see replies, not "Destination unreachable"
```

---

## 📝 Files You're Running

| Service | Command | File | Port |
|---------|---------|------|------|
| Python | `python3 api_server.py` | `/home/naresh/test/api_server.py` | 5000 |
| Express | `npm run dev` | `/home/naresh/sign_language_recognition/backend/server.js` | 3001 |
| React | `npm run dev` | `/home/naresh/sign_language_recognition/frontend/` | 5173 |

---

## 🎯 What Each Service Does

**Python (Port 5000):**
- ML model training with KNN
- Gesture recognition with feature extraction
- Real-time sensor data processing

**Express (Port 3001):**
- API proxy between React and Python
- Handles all HTTP requests from frontend
- Manages data flow

**React (Port 5173):**
- Web interface you see in browser
- Capture gestures
- Train model
- Make predictions

---

## 🔄 Development Workflow

1. **Code Changes?** 
   - Express auto-restarts (nodemon)
   - React auto-refreshes
   - Refresh browser to see changes

2. **Need to Stop?**
   - Terminal 1: `Ctrl+C`
   - Terminal 2: `Ctrl+C`
   - Terminal 3: `Ctrl+C`

3. **Starting Again?**
   - Just run the 3 commands again
   - All data is saved in `/home/naresh/test/training_data/`

---

## 📊 Data Flow

```
Laptop (Browser)
    ↓↑ WiFi (172.20.10.2:5173)
React Frontend
    ↓↑ http://localhost:3001
Express Backend (Port 3001)
    ↓↑ http://localhost:5000
Python FastAPI (Port 5000)
    ↓↑ Serial USB
Arduino Sensor
```

---

## 🎓 Learning More

- **Full Setup:** See `SETUP.md`
- **Network Details:** See `NETWORK_ACCESS.md`
- **API Reference:** See `QUICK_REFERENCE.md`
- **FastAPI Docs:** Open `http://172.20.10.2:5000/docs` in browser

---

**That's it! Now go build something awesome! 🚀**
