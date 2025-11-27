# 🚀 Complete Setup & Run Guide

Step-by-step instructions to run the entire Sign Language Recognition System.

## 📍 File Locations

- **Python Backend**: `/home/naresh/test/` (Raspberry Pi)
- **MERN Stack**: `/home/naresh/sign_language_recognition/`
  - Backend (Express): `backend/`
  - Frontend (React): `frontend/`

## 🔧 Prerequisites

### On Raspberry Pi
- Python 3.7+
- pip, virtualenv
- Arduino connected via USB
- Serial port permissions

### On Development Machine (for frontend)
- Node.js 16+
- npm or yarn

## 📋 Setup Steps

### 1️⃣ Setup Python Backend (Raspberry Pi)

```bash
cd /home/naresh/test

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
# or manually:
# pip install fastapi uvicorn pyserial numpy pandas scikit-learn joblib
```

### 2️⃣ Setup Express Backend

```bash
cd /home/naresh/sign_language_recognition/backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PYTHON_API_URL=http://localhost:5000
PORT=3001
EOF

# For remote Raspberry Pi:
# PYTHON_API_URL=http://192.168.1.XXX:5000
```

### 3️⃣ Setup React Frontend

```bash
cd /home/naresh/sign_language_recognition/frontend

# Install dependencies
npm install
```

## ▶️ Running the System

### Terminal 1: Start FastAPI Backend

```bash
cd /home/naresh/test
source venv/bin/activate
uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload
```

Output should show:
```
INFO:     Uvicorn running on http://0.0.0.0:5000
```

### Terminal 2: Start Express Backend

**Development Mode (With Auto-Restart via Nodemon) ⭐ RECOMMENDED**

```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
```

Output should show:
```
[nodemon] watching for file changes
✓ Express server listening on http://0.0.0.0:3001
```

**Production Mode (Without Auto-Restart)**

```bash
cd /home/naresh/sign_language_recognition/backend
npm start
```

Output should show:
```
✓ Express server listening on http://0.0.0.0:3001
```

**Note:** Use `npm run dev` for development (auto-restarts on code changes). Use `npm start` for production.

### Terminal 3: Start React Frontend

```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev
```

Output should show:
```
  ➜  local:   http://localhost:3000/
```

### Access the Application

Open browser to: **http://localhost:3000**

You should see:
1. Purple gradient background
2. "🤖 Sign Language Recognition System" header
3. Navigation buttons: Home, Capture, Train, Predict
4. Status bar showing Arduino connection and model status

## 📱 Using the System

### Step 1: Capture Gesture Data

1. Click **"📹 Capture"** button
2. Perform your gesture (e.g., wave hand)
3. Click **"🎬 Start Capture"**
4. System captures 30 sensor frames automatically
5. Enter gesture label (e.g., "HELLO")
6. Click **"💾 Save Gesture"**
7. Repeat 5-10 times for better results

### Step 2: Train Model

1. Click **"⚙️ Train"** button
2. You'll see list of captured gestures
3. Select K value (3 recommended)
4. Click **"🚀 Train Model"**
5. Wait for training to complete
6. Model ready for predictions!

### Step 3: Run Predictions

1. Click **"🎯 Predict"** button
2. Perform the same gesture
3. Click **"🎬 Predict Gesture"**
4. System captures and analyzes 30 frames
5. Shows predicted label with confidence %
6. **Browser speaks the result!**

## 🧪 Testing via API

### Test FastAPI directly

```bash
# Get status
curl http://localhost:5000/status

# List labels
curl http://localhost:5000/list-labels

# Get capture frame
curl http://localhost:5000/capture-frame
```

### Test Express proxy

```bash
# These should proxy to FastAPI
curl http://localhost:3001/api/status
curl http://localhost:3001/api/list-labels
```

## 📊 Data Storage

Data is automatically saved:

```
/home/naresh/test/
├── dataset/
│   ├── HELLO/
│   │   └── frames.json      (30 frames, ~15KB)
│   ├── GOODBYE/
│   │   └── frames.json
│   └── ...
├── models/
│   └── model.pkl             (trained KNN model)
```

## 🔍 Monitoring & Debugging

### Check Arduino Connection

```bash
# From terminal 1, you should see logs like:
[SerialReader] Connected to /dev/ttyUSB0
[SerialReader] Started on /dev/ttyUSB0 @ 9600 baud
```

### View FastAPI Docs

Visit: http://localhost:5000/docs

Interactive Swagger UI for all endpoints with try-it-out feature.

### View Real-Time Serial Data

```bash
cd /home/naresh/test
source venv/bin/activate
python3 serial_reader.py --port /dev/ttyUSB0
```

### Check Model Info

```bash
python3 -c "
import os, json
print('=== Gestures Captured ===')
for g in os.listdir('dataset'):
    path = f'dataset/{g}/frames.json'
    with open(path) as f:
        frames = json.load(f)
        print(f'{g}: {len(frames)} frames')
"
```

## ⚠️ Troubleshooting

### "No serial data available"

```bash
# Check Arduino is connected
ls /dev/ttyUSB* /dev/ttyACM*

# Grant permissions
sudo usermod -a -G dialout $USER
# Log out and back in

# Test serial
python3 serial_reader.py --port /dev/ttyUSB0
```

### "Cannot connect to API"

```bash
# Ensure FastAPI is running
curl http://localhost:5000/status

# Check Express is running
curl http://localhost:3001/api/status

# Check Python_API_URL in backend/.env
cat backend/.env
```

### "Model not trained"

1. Capture at least 2 different gestures (5+ samples each)
2. Go to Train page
3. Click "Train Model"
4. Wait for confirmation

### Low prediction accuracy

- Capture more diverse samples
- Use consistent, controlled movements
- Try k=5 instead of k=3
- Check sensor calibration

## 🎯 Common Tasks

### Clear All Data & Start Fresh

```bash
cd /home/naresh/test
rm -rf dataset/ models/
```

### Export Dataset to CSV

```bash
python3 << 'EOF'
import os, json, csv

with open('export.csv', 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['gesture', 'frame_num', 'F1', 'F2', 'F3', 'F4', 'F5', 'AX', 'AY', 'AZ', 'GX', 'GY', 'GZ'])
    
    for gesture in os.listdir('dataset'):
        path = f'dataset/{gesture}/frames.json'
        with open(path) as fp:
            frames = json.load(fp)
            for i, frame in enumerate(frames):
                row = [gesture, i] + [frame[k] for k in ['F1', 'F2', 'F3', 'F4', 'F5', 'AX', 'AY', 'AZ', 'GX', 'GY', 'GZ']]
                writer.writerow(row)

print("Exported to export.csv")
EOF
```

### Run Model Training Manually

```bash
cd /home/naresh/test
source venv/bin/activate

python3 -c "
from api_server import GestureModel

model = GestureModel()
model.train(k=3)
print('Model trained!')
"
```

## 📦 Stopping Services

### Stop all services

```bash
# In each terminal, press Ctrl+C
# Terminal 1 (FastAPI):  Ctrl+C
# Terminal 2 (Express):  Ctrl+C  
# Terminal 3 (Frontend): Ctrl+C
```

### Full cleanup

```bash
# Deactivate virtual environment
deactivate

# Keep data but clear models (to retrain)
cd /home/naresh/test
rm -rf models/
```

## 🌐 Remote Access (LAN)

If running FastAPI on Raspberry Pi and want to access from another computer:

### On Raspberry Pi (FastAPI already binds to 0.0.0.0)

```bash
# Get Raspberry Pi IP
hostname -I
# Example: 192.168.1.100
```

### On Another Machine

Update Express `.env`:
```bash
PYTHON_API_URL=http://192.168.1.100:5000
```

Then run Express and Frontend as usual.

## 📊 Architecture Summary

```
Arduino (USB) 
    ↓
Raspberry Pi:5000 (FastAPI) 
    ↓
Local Machine:3001 (Express)
    ↓
Browser:3000 (React)
    ↓
User ← Prediction + TTS
```

## ✅ Verification Checklist

- [ ] Python venv created and activated
- [ ] All Python dependencies installed (`pip list | grep fastapi`)
- [ ] FastAPI running on port 5000
- [ ] Express running on port 3001
- [ ] React dev server running on port 3000
- [ ] Arduino connected and sending data
- [ ] Status bar shows "✅ Arduino Connected"
- [ ] Can capture gestures
- [ ] Can train model
- [ ] Can run predictions
- [ ] TTS speaks predicted gesture

## 🎓 Next Steps

1. **Capture Training Data**: Use Capture page to collect 10 gestures
2. **Train Model**: Train with all captured gestures
3. **Test Predictions**: Run predictions to verify accuracy
4. **Optimize**: Retrain with more data if accuracy low
5. **Deploy**: Consider production setup with Docker, load balancing

## 📞 Support

For issues:
1. Check logs in terminals (Ctrl+C doesn't always show full errors)
2. Visit FastAPI docs: http://localhost:5000/docs
3. Check console errors: F12 in browser
4. Verify connections: `curl http://localhost:5000/status`

---

**You're all set!** 🎉 Open http://localhost:3000 and start recognizing gestures!
