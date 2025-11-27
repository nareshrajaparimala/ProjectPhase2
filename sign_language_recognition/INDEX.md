# 📖 Sign Language Recognition System - Documentation Index

Welcome! This is your complete guide to the end-to-end gesture recognition system.

## 🎯 Start Here

**New to this project?** Start with one of these:

1. **Quick Start (5 minutes)**
   - Read: `SETUP.md` → Quick Start section
   - Then run the 3-terminal setup

2. **Complete Overview (15 minutes)**
   - Read: `README.md` (full architecture and features)
   - Then: `QUICK_REFERENCE.md` (commands and architecture)

3. **Detailed Learning (30+ minutes)**
   - Read: `COMPLETION_SUMMARY.md` (what's been built)
   - Then: `README.md` (comprehensive guide)
   - Then: `test/README_BACKEND.md` (Python ML details)

## 📚 Documentation Files

### Main Documentation

| File | Location | Best For | Read Time |
|------|----------|----------|-----------|
| **README.md** | `/sign_language_recognition/` | Complete system overview, architecture, usage | 10-15 min |
| **SETUP.md** | `/sign_language_recognition/` | Step-by-step setup & troubleshooting | 10 min |
| **QUICK_REFERENCE.md** | `/sign_language_recognition/` | Commands, endpoints, architecture diagrams | 5 min |
| **COMPLETION_SUMMARY.md** | `/sign_language_recognition/` | What's been built, features, next steps | 8 min |
| **README_BACKEND.md** | `/test/` | Python FastAPI backend details | 10 min |

### Quick Reference Sheets

| Topic | Where to Find |
|-------|---------------|
| **All 3 Terminal Commands** | SETUP.md → Running the System |
| **API Endpoints** | QUICK_REFERENCE.md → API Endpoints section |
| **System Architecture Diagram** | QUICK_REFERENCE.md → Architecture section |
| **Feature Vector Details** | QUICK_REFERENCE.md → Feature Vector section |
| **Troubleshooting** | SETUP.md → Troubleshooting section |
| **File Structure** | QUICK_REFERENCE.md → File Structure section |

## 🚀 Running the System

### Fastest Way (Copy-Paste Ready)

```bash
# Terminal 1: Python Backend
cd /home/naresh/test
source venv/bin/activate
uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload

# Terminal 2: Express Proxy with Nodemon ⭐ AUTO-RESTART
cd /home/naresh/sign_language_recognition/backend
npm run dev
# Automatically restarts on file changes!

# Terminal 3: React Frontend (in new terminal)
cd /home/naresh/sign_language_recognition/frontend
npm run dev

# Browser: Open http://localhost:3000
```

### With Setup Script

```bash
bash /home/naresh/sign_language_recognition/setup.sh
# Then run commands above (Terminal 2 should use: npm run dev)
```

## 📍 File Locations

```
/home/naresh/
├── test/                                    ← Python ML Backend
│   ├── api_server.py                       ← Main backend (⭐ start here)
│   ├── requirements.txt                    ← Python dependencies
│   ├── README_BACKEND.md                   ← Backend documentation
│   ├── dataset/                            ← Gesture data (auto-created)
│   └── models/                             ← Trained models (auto-created)
│
└── sign_language_recognition/              ← MERN Frontend & Setup
    ├── README.md                           ← Main docs
    ├── SETUP.md                            ← Setup guide (⭐ read first)
    ├── QUICK_REFERENCE.md                  ← Quick commands
    ├── COMPLETION_SUMMARY.md               ← Project summary
    ├── setup.sh                            ← Auto-setup script
    ├── backend/                            ← Express proxy
    │   ├── server.js
    │   ├── package.json
    │   └── .env.example
    └── frontend/                           ← React app
        ├── src/
        │   ├── App.jsx
        │   ├── pages/
        │   │   ├── CapturePage.jsx
        │   │   ├── TrainPage.jsx
        │   │   └── PredictPage.jsx
        │   └── api.js
        └── package.json
```

## 🎯 What Each Component Does

### Python Backend (FastAPI)
- **Location**: `/home/naresh/test/api_server.py`
- **Port**: 5000
- **Purpose**: 
  - Reads Arduino sensor data via USB serial
  - Buffers 30-frame gestures
  - Trains KNN ML model
  - Makes predictions
  - Provides REST API

### Express Proxy
- **Location**: `/home/naresh/sign_language_recognition/backend/`
- **Port**: 3001
- **Purpose**: Routes frontend requests to Python backend

### React Frontend
- **Location**: `/home/naresh/sign_language_recognition/frontend/`
- **Port**: 3000
- **Purpose**: Web UI for capture, train, predict

## 📊 Typical Workflow

1. **Setup Once** (10 min)
   - Follow SETUP.md → Setup Steps (1-3)

2. **Run Services** (ongoing)
   - Open 3 terminals with commands from SETUP.md

3. **Capture Data** (varies)
   - Open http://localhost:3000
   - Go to "Capture" page
   - Perform gestures 5-10 times each
   - Label each (e.g., "HELLO", "GOODBYE")

4. **Train Model** (1-2 seconds)
   - Go to "Train" page
   - Click "Train Model"
   - Wait for completion

5. **Predict** (ongoing)
   - Go to "Predict" page
   - Perform gesture
   - See prediction + hear result

## 🔍 Finding Specific Information

**I want to...**

- **Start the system**
  → Read: SETUP.md → Running the System

- **Understand the architecture**
  → Read: QUICK_REFERENCE.md → Complete System Architecture

- **Debug serial connection**
  → Read: SETUP.md → Troubleshooting → "No serial data available"

- **See all API endpoints**
  → Read: QUICK_REFERENCE.md → API Endpoints

- **Understand ML pipeline**
  → Read: README.md → Machine Learning Details
  → Then: README_BACKEND.md → ML Pipeline

- **Deploy to remote machine**
  → Read: SETUP.md → Remote Access (LAN)

- **Export collected data**
  → Read: SETUP.md → Common Tasks → Export Dataset to CSV

- **Add new gestures**
  → Follow workflow: Capture → Train → Predict

- **Improve prediction accuracy**
  → Read: SETUP.md → Troubleshooting → Low prediction accuracy

- **Understand feature extraction**
  → Read: QUICK_REFERENCE.md → Feature Vector (22 Dimensions)

- **See code examples**
  → Read: README.md → API Usage Examples

## 📈 Learning Path

### Beginner (Get It Running)
1. SETUP.md - Follow step-by-step
2. Run the 3-terminal setup
3. Capture 1 gesture
4. Train model
5. Make a prediction

### Intermediate (Understand It)
1. README.md - Read full architecture
2. api_server.py - Explore the code
3. QUICK_REFERENCE.md - Study diagrams
4. Capture 10+ gestures
5. Experiment with k values

### Advanced (Extend It)
1. README_BACKEND.md - Deep dive into ML
2. Modify api_server.py for custom features
3. Add database integration
4. Deploy to production
5. Integrate with other apps

## 🆘 Quick Help

**Problem: Arduino not detected**
```
Solution: SETUP.md → Troubleshooting → "No serial data available"
```

**Problem: Cannot connect to API**
```
Solution: SETUP.md → Troubleshooting → "Cannot connect to API"
```

**Problem: Model won't train**
```
Solution: SETUP.md → Troubleshooting → "Model training fails"
```

**Problem: Low prediction accuracy**
```
Solution: SETUP.md → Troubleshooting → Low prediction accuracy
```

**Problem: CORS errors in browser**
```
Solution: SETUP.md → Troubleshooting → CORS errors
```

## ✅ Verification

After setup, verify:
- [ ] FastAPI running on http://localhost:5000
- [ ] Express running on http://localhost:3001
- [ ] React frontend at http://localhost:3000
- [ ] Arduino connected (check status bar)
- [ ] Can capture gestures
- [ ] Can train model
- [ ] Can make predictions

## 📞 Documentation Navigation

**From SETUP.md:**
- Quick Start section → 3-minute overview
- Setup Steps → Detailed setup (1-3)
- Running the System → Terminal commands
- Testing via API → Verify connections
- Monitoring & Debugging → Troubleshoot

**From README.md:**
- Project Overview → Big picture
- System Architecture → Diagram
- Workflow → Step-by-step usage
- ML Details → Model explanation
- API Usage → Examples

**From QUICK_REFERENCE.md:**
- Quick Commands → Copy-paste ready
- Port Reference → What runs where
- Feature Vector → Data format
- Error Codes → Troubleshooting table

## 🎓 Key Concepts

- **30-Frame Gesture**: 30 consecutive sensor readings (~1 second)
- **Feature Vector**: 22 numbers extracted from 30 frames (mean + std dev)
- **KNN Classifier**: Machine learning model that finds nearest neighbors
- **Confidence Score**: How sure the model is about prediction (0-100%)
- **Training**: Process of learning gesture patterns
- **Inference**: Process of recognizing new gestures

## 📚 External Resources

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [scikit-learn KNN](https://scikit-learn.org/stable/modules/neighbors.html)
- [React Documentation](https://react.dev/)
- [Express.js](https://expressjs.com/)
- [Arduino Getting Started](https://www.arduino.cc/en/Guide)

## 🎉 You're All Set!

Everything is ready to go. Pick one of these:

**Option 1: I just want it running**
→ Go to SETUP.md → Quick Start

**Option 2: I want to understand it**
→ Go to README.md → Project Overview

**Option 3: I want quick commands**
→ Go to QUICK_REFERENCE.md

**Option 4: I want to see what's built**
→ Go to COMPLETION_SUMMARY.md

---

**Enjoy your gesture recognition system! 🚀**

Last updated: 2025-01-15
