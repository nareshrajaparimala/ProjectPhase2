# 🤖 Sign Language Recognition System - End-to-End MERN + Python ML

Complete real-time gesture recognition system using Arduino flex sensors, MPU6050 accelerometer, Raspberry Pi, Python ML, and MERN web stack.

## 🎯 Project Overview

This system captures hand gesture data from Arduino sensors and uses KNN machine learning to recognize and classify sign language gestures in real-time.

### System Architecture

```
┌─────────────┐       ┌──────────────────┐       ┌──────────────────┐
│   Arduino   │──────▶│  Raspberry Pi    │◀─────▶│  Express Server  │
│  (Sensors)  │ USB   │ (Python FastAPI) │       │  (Node.js)       │
└─────────────┘ Serial└──────────────────┘       └──────────────────┘
                           │                            │
                           │ ML Pipeline                │ Proxy
                           │ • Train KNN               │ API Calls
                           │ • Predict                 │
                           │ • Buffer Frames           │
                           ▼                           ▼
                    ┌──────────────┐        ┌──────────────────────┐
                    │  model.pkl   │        │  React Frontend      │
                    │  dataset/    │        │ (Vite + TTS)         │
                    └──────────────┘        └──────────────────────┘
                                                   Browser
```

## 📦 Project Structure

```
sign_language_recognition/
├── backend/                      # Express.js proxy server
│   ├── package.json
│   └── server.js
├── frontend/                     # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx              # Main app component
│   │   ├── App.css              # Global styles
│   │   ├── index.css
│   │   ├── main.jsx
│   │   ├── api.js               # API client
│   │   └── pages/
│   │       ├── CapturePage.jsx  # Capture gesture data
│   │       ├── TrainPage.jsx    # Train model
│   │       ├── PredictPage.jsx  # Run predictions
│   │       └── pages.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── README.md                     # This file
└── SETUP.md                      # Detailed setup guide

# On Raspberry Pi: /home/naresh/test/
├── api_server.py                # FastAPI backend (PORT 5000)
├── serial_reader.py             # Arduino serial reader
├── trainer_and_model.py         # ML model utilities
├── server.py                    # Alternative Flask backend
├── dataset/                     # Collected gesture data
│   ├── HELLO/
│   │   └── frames.json
│   ├── GOODBYE/
│   │   └── frames.json
│   └── ... (more gestures)
├── models/                      # Trained model files
│   └── model.pkl
└── collect_flex.py              # Serial collection script
```

## 🛠️ Hardware Requirements

- **Raspberry Pi** (any model with USB ports)
- **Arduino Nano/Uno** with USB connection
- **Flex Sensors** (5x) - analog inputs A0-A4
- **MPU6050** - I2C accelerometer/gyroscope
- **Wiring**:
  - Flex sensors → Arduino A0-A4
  - MPU6050 SDA → Arduino A4, SCL → Arduino A5
  - Arduino USB → Raspberry Pi USB port

## 🚀 Quick Start

### 1. Setup Raspberry Pi (Python Backend)

```bash
cd /home/naresh/test

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install Python dependencies
pip install fastapi uvicorn pyserial numpy pandas scikit-learn joblib

# Start FastAPI server (connects to Arduino via serial)
uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload
```

### 2. Setup Node.js Backend (Proxy Server)

```bash
cd /path/to/sign_language_recognition/backend

# Install dependencies
npm install

# Create .env file
echo "PYTHON_API_URL=http://localhost:5000" > .env
echo "PORT=3001" >> .env

# Start Express server
npm start
# Server runs at http://localhost:3001
```

### 3. Setup React Frontend

```bash
cd /path/to/sign_language_recognition/frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs at http://localhost:3000
```

### 4. Access the Application

- **Web UI**: http://localhost:3000
- **Express API**: http://localhost:3001
- **Python API**: http://localhost:5000

## 📊 Workflow

### Step 1: Capture Gesture Data

1. Go to **Capture** page
2. Perform a gesture (e.g., waving hand)
3. Click **"Start Capture"** - collects 30 sensor frames
4. Enter gesture label (e.g., "HELLO")
5. Click **"Save Gesture"**
6. Repeat 5-10 times per gesture for best results

**Data Flow:**
```
Arduino Sensors → Serial → FastAPI /capture-frame 
→ Frontend buffers 30 frames → /save-label 
→ Saved as dataset/HELLO/frames.json
```

### Step 2: Train Model

1. Go to **Train** page
2. View all captured gestures
3. Select K value (3 recommended)
4. Click **"Train Model"**
5. Model trains on all gesture samples

**Training Process:**
```
For each gesture in dataset/:
  - Load all 30-frame samples
  - Extract features: mean + std of 11 sensor values (22 features)
  - Train KNN classifier (k-nearest neighbors)
  - Save model to models/model.pkl
```

### Step 3: Run Predictions

1. Go to **Predict** page
2. Perform a gesture
3. Click **"Predict Gesture"** - captures 30 frames
4. Model predicts gesture label
5. Result spoken via browser TTS

**Prediction Flow:**
```
Arduino → 30 frames → Extract 22 features 
→ KNN finds k-nearest training samples 
→ Returns most common label + confidence
```

## 📡 API Endpoints

### FastAPI Backend (Python, Port 5000)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | API status |
| `/capture-frame` | GET | Get latest sensor frame from Arduino |
| `/buffer-frame` | POST | Add frame to capture buffer |
| `/buffer-status` | GET | Get buffer status (frames collected/needed) |
| `/save-label` | POST | Save buffered frames as gesture label |
| `/train-model` | POST | Train KNN on all gestures |
| `/list-labels` | GET | List all trained gesture labels |
| `/predict-live` | POST | Predict gesture from frame batch |
| `/status` | GET | System status (serial, model, gestures) |

### Express Backend (Node.js, Port 3001)

All endpoints proxy to FastAPI. Use `/api` prefix:

```javascript
// Example: Capture frame
const frame = await axios.get('/api/capture-frame');

// Example: Save gesture
await axios.post('/api/save-label?label=HELLO');

// Example: Train model
await axios.post('/api/train-model?k=3');

// Example: Predict
const result = await axios.post('/api/predict-live', { frames });
```

### React Frontend (Port 3000)

User interface for:
- 📹 Capturing 30-frame gesture batches
- ⚙️ Training KNN model
- 🎯 Running real-time predictions with TTS output

## 🧠 Machine Learning Details

### Feature Extraction

Per 30-frame gesture batch:
- **Raw Features**: F1-F5 (flex), AX-AZ (accel), GX-GZ (gyro) = 11 features
- **Statistical Features**:
  - Mean of each: 11 values
  - Std dev of each: 11 values
  - **Total**: 22 features per gesture

### KNN Classifier

- **Algorithm**: k-Nearest Neighbors
- **Distance Metric**: Euclidean (on scaled features)
- **K Values**:
  - k=1: Exact match (sensitive to noise)
  - k=3: Recommended (good balance)
  - k=5+: More robust (smoother predictions)
- **Training**: Instant (lazy learner - stores data)
- **Prediction**: Find k-nearest samples, return majority label

### Model Persistence

- Trained model saved to `models/model.pkl` (scikit-learn) or numpy fallback
- Scaler (mean/std) also saved for feature normalization

## 💻 Arduino Code Format

Arduino sends data in format:
```
F1:694 F2:1023 F3:266 F4:539 F5:426 | AX:-4792 AY:720 AZ:16156 | GX:-177 GY:59 GZ:12
```

Expected Arduino sketch (pseudo-code):
```cpp
#include <Wire.h>
#include <MPU6050.h>

MPU6050 mpu;

void loop() {
  int f1 = analogRead(A0);
  int f2 = analogRead(A1);
  // ... read flex sensors f3, f4, f5
  
  int16_t ax, ay, az, gx, gy, gz;
  mpu.getMotion6(&ax, &ay, &az, &gx, &gy, &gz);
  
  Serial.print("F1:"); Serial.print(f1);
  Serial.print(" F2:"); Serial.print(f2);
  // ... more sensors ...
  Serial.print(" | AX:"); Serial.print(ax);
  // ... more accel/gyro ...
  Serial.println();
  
  delay(30); // ~33 Hz sampling
}
```

## 📝 CSV Data Format (Alternative)

If collecting via CSV:
```csv
timestamp,F1,F2,F3,F4,F5,AX,AY,AZ,GX,GY,GZ,label
2025-01-15T10:30:45.123,694,1023,266,539,426,-4792,720,16156,-177,59,12,HELLO
```

## 🔧 Configuration

### Python API (`api_server.py`)

```python
SERIAL_PORT = "/dev/ttyUSB0"      # Change to /dev/ttyACM0 if needed
BAUD_RATE = 9600                  # Must match Arduino
DATASET_DIR = "dataset"            # Folder for gesture data
MODELS_DIR = "models"              # Folder for trained models
FRAME_BUFFER_SIZE = 30             # Frames per gesture
```

### Frontend Environment (`.env`)

```bash
# backend/.env
PYTHON_API_URL=http://localhost:5000
PORT=3001

# Or remote Raspberry Pi
PYTHON_API_URL=http://192.168.x.x:5000
```

## 🎮 Usage Examples

### Capture a "HELLO" gesture

```bash
# Via Frontend UI: Capture page → Start Capture → Label "HELLO" → Save

# Or via API curl:
curl -X POST http://localhost:3001/api/save-label?label=HELLO
```

### Train model with k=3

```bash
curl -X POST http://localhost:3001/api/train-model?k=3
```

### List trained gestures

```bash
curl http://localhost:3001/api/list-labels
# Returns: { "labels": ["HELLO", "GOODBYE"], "count": 2 }
```

### Get prediction

```bash
# Prediction endpoint expects 30 frames
curl -X POST http://localhost:3001/api/predict-live \
  -H "Content-Type: application/json" \
  -d '{
    "frames": [
      {"F1": 694, "F2": 1023, ..., "GZ": 12},
      ...
      (30 frames total)
    ]
  }'
# Returns: { "label": "HELLO", "confidence": 0.95 }
```

## 🐛 Troubleshooting

### Arduino not detected

```bash
# Check serial ports
ls /dev/ttyUSB* /dev/ttyACM*

# Try different port in api_server.py
SERIAL_PORT = "/dev/ttyACM0"  # Arduino Original
SERIAL_PORT = "/dev/ttyUSB0"  # Arduino with CH340 chip
```

### Model training fails

```bash
# Check if gestures exist
ls -la dataset/

# Train with at least 2 gestures, each with 30 frames
# Check model.pkl was created
ls -la models/
```

### Low prediction confidence

- Collect more training samples (5-10 per gesture)
- Ensure consistent sensor calibration
- Try different k values (k=5 for more robust)
- Check sensor wiring and Arduino connection

### CORS errors

- Express server proxies all requests to FastAPI
- Ensure both servers running (Express on 3001, Python on 5000)
- Check `PYTHON_API_URL` in backend/.env

## 📚 Advanced Features

### Custom Model Tuning

```python
# api_server.py - Modify k value
gesture_model.train(k=5)  # Try different k values
```

### Real-time Monitoring

```bash
# Watch Arduino data in real-time
python3 serial_reader.py --port /dev/ttyUSB0
```

### Batch Processing

```python
# Train from multiple gestures
python3 trainer_and_model.py --csv samples.csv --k 3
```

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile
- **Real-time Progress**: Live feedback during capture
- **Text-to-Speech**: Browser TTS announces predictions
- **Status Indicators**: Shows Arduino connection, model status
- **Visual Feedback**: Progress bars, confidence meters, gesture tags

## 📊 Performance

- **Frame Capture**: ~30 fps (30 frames in ~1 second)
- **Model Training**: Instant (KNN lazy learner)
- **Prediction**: <100ms (30 frames → 22 features → KNN search)
- **Memory**: ~10-50 MB (varies with dataset size)

## 🔐 Security Notes

- API runs on local network only (0.0.0.0:5000)
- No authentication (suitable for LAN only)
- For public deployment, add:
  - API key authentication
  - HTTPS/SSL
  - Rate limiting
  - Input validation

## 📖 Further Reading

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [scikit-learn KNN](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

## 📝 License

This project is open source. Feel free to modify and extend.

## 👤 Author

Sign Language Recognition System - 2025

---

**Ready to get started?** Follow the [Quick Start](#-quick-start) section above!
