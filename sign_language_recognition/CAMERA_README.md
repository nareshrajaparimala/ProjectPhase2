# 📹 Camera-based Sign Language Recognition System

## Overview

Enhanced sign language recognition system using **camera input** with **CNN+LSTM deep learning model** for real-time gesture recognition with hand and face detection.

## 🚀 Quick Start

### One-Command Setup & Run
```bash
./start_camera_system.sh
```

### Manual Setup

**Terminal 1 - Camera Python Backend:**
```bash
cd camera_backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python camera_api_server.py
```

**Terminal 2 - Express Proxy:**
```bash
cd backend
npm install
node camera_server.js
```

**Terminal 3 - React Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Access:** http://localhost:3000

## 🎯 Features

### 📹 Camera Capture
- **Real-time camera feed** with MediaPipe hand/face detection
- **30-frame sequences** for each gesture
- **Custom text mapping** - assign any text to gestures
- **Visual preview** during capture

### 🧠 CNN+LSTM Model
- **Convolutional layers** for spatial feature extraction
- **LSTM layers** for temporal sequence learning
- **130 features** per frame (126 hand + 4 face landmarks)
- **50 epochs** training with validation split

### 🎯 Real-time Prediction
- **Live prediction mode** - continuous recognition
- **Single prediction** - on-demand recognition
- **Confidence scoring** with detailed breakdown
- **Text-to-Speech** output for recognized gestures

## 📊 System Architecture

```
Camera Feed
    ↓
MediaPipe (Hand + Face Detection)
    ↓
Landmark Extraction (130 features/frame)
    ↓
30-Frame Sequences
    ↓
CNN+LSTM Model
    ↓
Gesture Classification
    ↓
Text-to-Speech Output
```

## 🔧 Technical Stack

### Backend (Python)
- **FastAPI** - REST API server
- **OpenCV** - Camera capture
- **MediaPipe** - Hand/face landmark detection
- **TensorFlow/Keras** - CNN+LSTM model
- **scikit-learn** - Label encoding

### Frontend (React)
- **React 18** - UI framework
- **Axios** - API communication
- **Web Speech API** - Text-to-Speech
- **CSS Grid/Flexbox** - Responsive layout

### Proxy (Express)
- **Express.js** - API proxy server
- **CORS** - Cross-origin requests
- **Error handling** - Robust error management

## 📝 Usage Workflow

### 1. Capture Gestures
1. Go to **Camera Capture** page
2. Enter gesture label (e.g., "HELLO")
3. Enter text to speak (e.g., "Hello there")
4. Click **Start Capture**
5. Perform gesture for 6 seconds (30 frames)
6. Repeat for different gestures

### 2. Train Model
1. Go to **Train CNN+LSTM** page
2. Review captured gestures
3. Click **Train Model**
4. Wait 2-5 minutes for training
5. Check accuracy score

### 3. Real-time Prediction
1. Go to **Live Predict** page
2. Choose prediction mode:
   - **Predict Once** - single prediction
   - **Live Mode** - continuous every 5 seconds
3. Perform gestures in front of camera
4. Listen to text-to-speech output

## 🎛️ API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/status` | GET | System status |
| `/capture-frame` | GET | Single frame + landmarks |
| `/start-capture` | POST | Begin gesture capture |
| `/add-frame` | POST | Add frame to sequence |
| `/save-sequence` | POST | Save 30-frame sequence |
| `/train-model` | POST | Train CNN+LSTM model |
| `/predict-live` | POST | Real-time prediction |
| `/list-gestures` | GET | List trained gestures |

## 📁 Project Structure

```
sign_language_recognition/
├── camera_backend/           # Python FastAPI server
│   ├── camera_api_server.py  # Main API server
│   ├── requirements.txt      # Python dependencies
│   ├── camera_training_data/ # Gesture sequences
│   └── models/              # Trained CNN+LSTM models
├── backend/                 # Express proxy
│   ├── camera_server.js     # Proxy server
│   └── package.json         # Node dependencies
├── frontend/                # React UI
│   ├── src/pages/
│   │   ├── CameraCaptureePage.jsx
│   │   ├── CameraTrainPage.jsx
│   │   └── CameraPredictPage.jsx
│   └── package.json
└── start_camera_system.sh   # Startup script
```

## 🔧 Configuration

### Camera Settings
- **Resolution:** Auto-detected
- **FPS:** ~10 FPS for capture
- **Hands:** Up to 2 hands detected
- **Face:** Single face detection

### Model Parameters
- **Sequence Length:** 30 frames
- **Features:** 130 per frame
- **Architecture:** CNN → LSTM → Dense
- **Training:** 50 epochs, 20% validation split

### Prediction Settings
- **Confidence Threshold:** 70% for TTS
- **Live Mode Interval:** 5 seconds
- **Frame Capture Rate:** 10 FPS

## 🚨 Troubleshooting

### Camera Issues
```bash
# Check camera permissions
ls /dev/video*

# Test camera
python3 -c "import cv2; print(cv2.VideoCapture(0).isOpened())"
```

### Dependency Issues
```bash
# Install system dependencies (Ubuntu/Debian)
sudo apt-get install python3-opencv
sudo apt-get install libgl1-mesa-glx

# macOS
brew install opencv
```

### Model Training Issues
- **Minimum 2 gestures** required
- **At least 1 sequence per gesture**
- **Consistent lighting** during capture
- **Clear hand visibility**

## 🎓 Tips for Best Results

### Capture Tips
- **Good lighting** - avoid shadows
- **Clear background** - minimal distractions
- **Consistent distance** - arm's length from camera
- **Steady gestures** - hold pose during capture
- **Multiple sequences** - 3-5 per gesture recommended

### Training Tips
- **Diverse data** - different angles, lighting
- **Balanced dataset** - similar sequences per gesture
- **Clear distinctions** - gestures should be visually different
- **Consistent timing** - similar gesture duration

### Prediction Tips
- **Same environment** - similar to training conditions
- **Clear gestures** - distinct hand positions
- **Face visible** - helps with context
- **Patience** - allow 3 seconds for capture

## 🔄 Differences from Arduino Version

| Feature | Arduino Version | Camera Version |
|---------|----------------|----------------|
| Input | Flex sensors | Camera + MediaPipe |
| Features | 22 sensor values | 130 landmarks |
| Model | KNN classifier | CNN+LSTM neural network |
| Sequences | 30 frames | 30 frames |
| Real-time | Serial data | Camera frames |
| Accuracy | Sensor-dependent | Vision-based |

## 📈 Performance

### Expected Accuracy
- **2-3 gestures:** 85-95%
- **4-6 gestures:** 75-85%
- **7+ gestures:** 65-80%

### System Requirements
- **Camera:** Any USB/built-in camera
- **RAM:** 4GB+ recommended
- **CPU:** Multi-core for real-time processing
- **Storage:** 1GB for models and data

## 🎉 Success Indicators

✅ Camera feed visible in preview  
✅ Hand landmarks detected (green overlay)  
✅ 30 frames captured successfully  
✅ Model training completes without errors  
✅ Predictions show confidence > 70%  
✅ Text-to-speech works correctly  

---

**Ready to recognize sign language with AI! 🤖👋**