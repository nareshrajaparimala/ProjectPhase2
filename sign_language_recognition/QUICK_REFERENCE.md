# 📌 Quick Reference & System Diagram

## 🏗️ Complete System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                         RASPBERRY PI                              │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Python Backend - FastAPI (Port 5000)                        │ │
│  ├─────────────────────────────────────────────────────────────┤ │
│  │                                                              │ │
│  │  ┌──────────────────┐      ┌──────────────────┐             │ │
│  │  │  Serial Reader   │      │  Frame Buffer    │             │ │
│  │  │  (Background     │      │  (30 frames)     │             │ │
│  │  │   Thread)        │      │                  │             │ │
│  │  └────────┬─────────┘      └────────┬─────────┘             │ │
│  │           │                         │                        │ │
│  │           └─────────────┬───────────┘                        │ │
│  │                         │                                    │ │
│  │  ┌──────────────────────▼────────────────────┐              │ │
│  │  │   Feature Extraction & KNN Classifier    │              │ │
│  │  │   (Train & Predict)                      │              │ │
│  │  └─────────────┬───────────────────────────┘              │ │
│  │                │                                            │ │
│  │         ┌──────▼──────┬──────────┐                         │ │
│  │         │              │          │                        │ │
│  │    ┌────▼─┐      ┌─────▼──┐  ┌──▼─────┐                  │ │
│  │    │Dataset│      │ Models │  │ API   │                  │ │
│  │    └───────┘      └────────┘  │Response                  │ │
│  │                               └───────┘                  │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                             ▲                                      │
│                             │ HTTP                                 │
└─────────────────────────────┼──────────────────────────────────────┘
                              │
                    ┌─────────▼──────────┐
                    │   DEVELOPMENT PC    │
                    ├────────────────────┤
                    │                    │
                    │ ┌────────────────┐ │
                    │ │Express Server  │ │  Port 3001
                    │ │(Proxy)         │ │
                    │ └────────┬───────┘ │
                    │          │         │
                    │    ┌─────▼──────┐ │
                    │    │React App   │ │  Port 3000
                    │    │(Frontend)  │ │
                    │    └────────────┘ │
                    │                    │
                    │   http://localhost │
                    │     :3000          │
                    └────────────────────┘
                         ▲
                         │
                      Browser
                      (Chrome/Firefox)
```

## 📦 File Structure

```
/home/naresh/
├── test/                                    # Python Backend (Raspberry Pi)
│   ├── api_server.py                       # ⭐ Main FastAPI backend
│   ├── serial_reader.py                    # Serial debugging tool
│   ├── trainer_and_model.py                # ML utilities
│   ├── server.py                           # Alternative Flask backend
│   ├── collect_flex.py                     # Legacy serial script
│   ├── requirements.txt                    # Python dependencies
│   ├── README_BACKEND.md                   # Backend documentation
│   ├── dataset/                            # Generated at runtime
│   │   ├── HELLO/frames.json
│   │   ├── GOODBYE/frames.json
│   │   └── ...
│   └── models/                             # Generated at runtime
│       └── model.pkl                       # Trained KNN model
│
└── sign_language_recognition/              # MERN Stack (Dev Machine)
    ├── README.md                           # Main documentation
    ├── SETUP.md                            # Setup guide
    ├── backend/                            # Express.js Proxy
    │   ├── package.json
    │   ├── server.js
    │   ├── .env.example
    │   └── .env                            # (create from .env.example)
    └── frontend/                           # React + Vite
        ├── package.json
        ├── vite.config.js
        ├── index.html
        ├── src/
        │   ├── main.jsx
        │   ├── App.jsx
        │   ├── App.css
        │   ├── index.css
        │   ├── api.js
        │   └── pages/
        │       ├── CapturePage.jsx
        │       ├── TrainPage.jsx
        │       ├── PredictPage.jsx
        │       └── pages.css
        └── .gitignore
```

## ⚡ Quick Commands

### Start Everything (3 Terminals)

**Terminal 1: FastAPI Backend**
```bash
cd /home/naresh/test
source venv/bin/activate
uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload
```

**Terminal 2: Express Proxy with Nodemon** ⭐ AUTO-RESTART
```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
# Auto-restarts on file changes
```

**Terminal 3: React Frontend**
```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev
```

**Browser:**
```
http://localhost:3000
```

### One-Liner Setup (First Time)

```bash
# Backend
cd /home/naresh/test && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt

# Express
cd /home/naresh/sign_language_recognition/backend && npm install && cp .env.example .env

# Frontend
cd /home/naresh/sign_language_recognition/frontend && npm install
```

## 🔌 Port Reference

| Service | Port | Purpose |
|---------|------|---------|
| FastAPI | 5000 | Python ML backend, Arduino serial reader |
| Express | 3001 | Node.js proxy to FastAPI |
| React | 3000 | Frontend web app |

## 📡 API Endpoints

### FastAPI (Port 5000)

```
GET    /                    # API status
GET    /capture-frame      # Get latest sensor frame
POST   /buffer-frame       # Add frame to buffer
GET    /buffer-status      # Check buffer progress
POST   /save-label?label=X # Save 30 frames as gesture
POST   /train-model?k=3    # Train KNN model
GET    /list-labels        # List all gestures
POST   /predict-live       # Predict gesture
GET    /status             # System status
```

### Express Proxy (Port 3001)

```
GET    /api/capture-frame
POST   /api/buffer-frame
GET    /api/buffer-status
POST   /api/save-label?label=X
POST   /api/train-model?k=3
GET    /api/list-labels
POST   /api/predict-live
GET    /api/status
```

### React Frontend (Port 3000)

```
http://localhost:3000/          # Home
http://localhost:3000/#capture  # Capture page
http://localhost:3000/#train    # Train page
http://localhost:3000/#predict  # Predict page
```

## 🧠 ML Pipeline at a Glance

### Capture Phase
```
Arduino Sensor
    ↓ (every 30ms)
30 Sensor Readings (F1-F5, AX-AZ, GX-GZ)
    ↓ (when buffer full)
Save to dataset/LABEL/frames.json
    ↓ (repeat for 5-10 samples per gesture)
Ready to Train
```

### Training Phase
```
Load All Gestures from dataset/
    ↓
For each gesture:
  - Load 30-frame JSON
  - Extract statistics: mean + std dev (22 features)
    ↓
Train KNN with k=3 neighbors
    ↓
Save model to models/model.pkl
    ↓
Ready to Predict
```

### Prediction Phase
```
Capture 30 frames from Arduino
    ↓
Extract statistics (22 features)
    ↓
Find 3 nearest training samples (KNN)
    ↓
Return most common label + confidence
    ↓
Browser speaks result!
```

## 🎯 Feature Vector (22 Dimensions)

Per 30-frame gesture batch:
```
Raw sensors per frame: F1, F2, F3, F4, F5, AX, AY, AZ, GX, GY, GZ (11 values)

Statistical features:
├─ Mean (11 values):
│  └─ mean(F1), mean(F2), ..., mean(GZ)
└─ Std Dev (11 values):
   └─ std(F1), std(F2), ..., std(GZ)

Total: 22 features per gesture
```

## 🚨 Error Codes & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "No serial data available" | Arduino disconnected | Check USB, permissions, port |
| "Cannot connect to API" | FastAPI not running | Start `uvicorn api_server:app...` |
| "Model not trained" | No gestures captured | Capture at least 2 gestures |
| "Low confidence" | Insufficient training data | Capture more samples (5-10 each) |
| "CORS error" | Wrong API URL | Check Express .env PYTHON_API_URL |

## 📊 Data Sizes

| Item | Size | Notes |
|------|------|-------|
| 1 Frame | ~200 bytes | 11 sensor values |
| 30 Frames | ~6 KB | 1 gesture sample |
| 1 Gesture (10 samples) | ~60 KB | Ready to train |
| Trained Model | ~5-20 KB | Depends on samples |
| Entire Dataset (100 gestures) | ~6 MB | Production size |

## 🔒 Security Checklist

- [ ] API runs on local network only (0.0.0.0)
- [ ] No authentication implemented (suitable for LAN)
- [ ] CORS allows all origins (development only)
- [ ] Serial port readable by user (added to `dialout` group)

For production:
- [ ] Add API key authentication
- [ ] Enable HTTPS/SSL
- [ ] Restrict CORS to specific origins
- [ ] Add rate limiting
- [ ] Implement logging
- [ ] Run behind reverse proxy (nginx)

## 🎓 Example: Capture → Train → Predict Flow

```bash
# Terminal 1: Start FastAPI
uvicorn api_server:app --host 0.0.0.0 --port 5000

# Terminal 2: Start Express
npm start

# Terminal 3: Start Frontend
npm run dev

# Browser: Go to http://localhost:3000
```

### Via Browser UI:

1. **Capture Page**
   - Click "Start Capture"
   - Perform gesture (e.g., wave hand)
   - 30 frames auto-captured in ~1 sec
   - Enter label "HELLO"
   - Click "Save Gesture"
   - Repeat 5 more times

2. **Train Page**
   - See "HELLO" listed as 1 gesture
   - Click "Train Model"
   - ~1 second training time
   - See "✅ Model Trained!"

3. **Predict Page**
   - Click "Predict Gesture"
   - Perform same gesture
   - See prediction: "HELLO (95%)"
   - Hear browser speak: "Hello"

## 🛠️ Development Tips

### Enable Debug Logging

```python
# In api_server.py, add at top:
import logging
logging.basicConfig(level=logging.DEBUG)

# Then all operations logged to console
```

### Test Individual Endpoints

```bash
# Test capture
curl http://localhost:5000/capture-frame

# Test with Python
import requests
r = requests.get('http://localhost:5000/status')
print(r.json())
```

### Monitor Data Collection

```python
# Check how many frames per gesture
import os, json
for g in os.listdir('dataset'):
    f = json.load(open(f'dataset/{g}/frames.json'))
    print(f'{g}: {len(f)} frames')
```

### Profile Performance

```bash
# Time individual predictions
time curl -X POST http://localhost:5000/predict-live \
  -H "Content-Type: application/json" \
  -d '{"frames": [...]}'
```

## 📞 Getting Help

1. **Check Logs**: Look at terminal output for error messages
2. **FastAPI Docs**: Visit http://localhost:5000/docs
3. **Network Issues**: Use `curl` to test endpoints
4. **Serial Issues**: Run `python3 serial_reader.py`
5. **Data Issues**: Check `dataset/` folder structure

---

**Happy Gesture Recognition! 🎉**
