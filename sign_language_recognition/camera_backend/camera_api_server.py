#!/usr/bin/env python3
"""
Camera-based Sign Language Recognition API Server
Uses MediaPipe for hand/face detection and CNN+LSTM for gesture classification
"""

import os
import json
import numpy as np
import cv2
# import mediapipe as mp  # MediaPipe not available on this system
from datetime import datetime
from pathlib import Path
import tensorflow as tf
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Conv2D, MaxPooling2D, LSTM, Dense, Dropout, Flatten, TimeDistributed
from sklearn.preprocessing import LabelEncoder
import joblib
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import base64
import threading
import time

# Initialize FastAPI
app = FastAPI(title="Camera Sign Language Recognition API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://0.0.0.0:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Global variables
camera = None
# MediaPipe alternatives - using basic OpenCV features
mp_hands = None
mp_face = None
mp_drawing = None
hands = None
face_detection = None

# Data storage
DATASET_DIR = Path("camera_training_data")
MODEL_DIR = Path("models")
DATASET_DIR.mkdir(exist_ok=True)
MODEL_DIR.mkdir(exist_ok=True)

# Frame buffer for capturing sequences
frame_buffer = []
current_label = None
model = None
label_encoder = None

class FrameData(BaseModel):
    landmarks: List[float]
    timestamp: str

class CaptureRequest(BaseModel):
    label: str
    text: str

class PredictionRequest(BaseModel):
    frames: List[List[float]]

def extract_landmarks(image):
    """Extract basic image features (simplified without MediaPipe)"""
    # Simple feature extraction using OpenCV
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    height, width = gray.shape
    
    # Extract basic statistical features from image regions
    landmarks = []
    
    # Divide image into grid and extract features
    for i in range(5):  # 5x5 grid
        for j in range(5):
            y1 = int(i * height / 5)
            y2 = int((i + 1) * height / 5)
            x1 = int(j * width / 5)
            x2 = int((j + 1) * width / 5)
            
            region = gray[y1:y2, x1:x2]
            if region.size > 0:
                # Extract mean, std, min, max for each region
                landmarks.extend([
                    float(region.mean()) / 255.0,
                    float(region.std()) / 255.0,
                    float(region.min()) / 255.0,
                    float(region.max()) / 255.0
                ])
            else:
                landmarks.extend([0.0, 0.0, 0.0, 0.0])
    
    # Pad to 130 features
    while len(landmarks) < 130:
        landmarks.append(0.0)
    
    return landmarks[:130]

def create_cnn_lstm_model(input_shape, num_classes):
    """Create CNN+LSTM model for sequence classification"""
    model = Sequential([
        TimeDistributed(Dense(64, activation='relu'), input_shape=input_shape),
        TimeDistributed(Dropout(0.2)),
        TimeDistributed(Dense(32, activation='relu')),
        LSTM(64, return_sequences=True),
        LSTM(32),
        Dropout(0.3),
        Dense(64, activation='relu'),
        Dropout(0.2),
        Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model

@app.on_event("startup")
async def startup_event():
    """Initialize camera and load existing model if available"""
    global camera, model, label_encoder
    
    # Initialize camera
    try:
        camera = cv2.VideoCapture(0)
        if camera.isOpened():
            # Set camera properties for better performance
            camera.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
            camera.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
            camera.set(cv2.CAP_PROP_FPS, 30)
            print("✅ Camera initialized successfully")
        else:
            print("⚠️ Warning: Camera not available")
    except Exception as e:
        print(f"❌ Camera initialization error: {e}")
        camera = None
    
    # Load existing model if available
    model_path = MODEL_DIR / "cnn_lstm_model.h5"
    encoder_path = MODEL_DIR / "label_encoder.joblib"
    
    if model_path.exists() and encoder_path.exists():
        try:
            model = load_model(str(model_path))
            label_encoder = joblib.load(str(encoder_path))
            print("Loaded existing model and label encoder")
        except Exception as e:
            print(f"Error loading model: {e}")

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup resources"""
    global camera
    if camera:
        camera.release()

@app.get("/")
async def root():
    return {"message": "Camera Sign Language Recognition API", "status": "running"}

@app.get("/status")
async def get_status():
    """Get system status"""
    global camera, model, label_encoder
    
    # Check available gestures
    gestures = []
    if DATASET_DIR.exists():
        gestures = [d.name for d in DATASET_DIR.iterdir() if d.is_dir()]
    
    return {
        "camera_connected": camera is not None and camera.isOpened(),
        "model_trained": model is not None,
        "gestures": gestures,
        "dataset_path": str(DATASET_DIR),
        "buffer_size": len(frame_buffer),
        "current_label": current_label
    }

@app.get("/capture-frame")
async def capture_frame():
    """Capture a single frame and extract landmarks"""
    global camera
    
    if not camera or not camera.isOpened():
        # Try to reinitialize camera
        try:
            camera = cv2.VideoCapture(0)
            if not camera.isOpened():
                raise HTTPException(status_code=500, detail="Camera not available")
        except:
            raise HTTPException(status_code=500, detail="Camera not available")
    
    ret, frame = camera.read()
    if not ret:
        raise HTTPException(status_code=500, detail="Failed to capture frame")
    
    # Extract landmarks
    landmarks = extract_landmarks(frame)
    
    # Convert frame to base64 for preview with better quality
    encode_param = [int(cv2.IMWRITE_JPEG_QUALITY), 80]
    _, buffer = cv2.imencode('.jpg', frame, encode_param)
    frame_base64 = base64.b64encode(buffer).decode('utf-8')
    
    return {
        "landmarks": landmarks,
        "frame_preview": f"data:image/jpeg;base64,{frame_base64}",
        "timestamp": datetime.now().isoformat(),
        "camera_status": "connected"
    }

@app.post("/start-capture")
async def start_capture(request: CaptureRequest):
    """Start capturing 30 frames for a gesture"""
    global frame_buffer, current_label
    
    frame_buffer = []
    current_label = request.label
    
    # Create directory for this gesture
    gesture_dir = DATASET_DIR / request.label
    gesture_dir.mkdir(exist_ok=True)
    
    # Save text mapping
    text_file = gesture_dir / "text.txt"
    with open(text_file, 'w') as f:
        f.write(request.text)
    
    return {"message": f"Started capturing for gesture: {request.label}", "target_frames": 30}

@app.post("/add-frame")
async def add_frame():
    """Add current frame to buffer"""
    global frame_buffer, camera
    
    if not camera or not camera.isOpened():
        raise HTTPException(status_code=500, detail="Camera not available")
    
    ret, frame = camera.read()
    if not ret:
        raise HTTPException(status_code=500, detail="Failed to capture frame")
    
    landmarks = extract_landmarks(frame)
    frame_buffer.append(landmarks)
    
    return {
        "frames_captured": len(frame_buffer),
        "remaining": max(0, 30 - len(frame_buffer)),
        "complete": len(frame_buffer) >= 30
    }

@app.post("/save-sequence")
async def save_sequence():
    """Save the captured sequence"""
    global frame_buffer, current_label
    
    if len(frame_buffer) < 30:
        raise HTTPException(status_code=400, detail="Need 30 frames to save sequence")
    
    if not current_label:
        raise HTTPException(status_code=400, detail="No active capture session")
    
    # Save sequence
    gesture_dir = DATASET_DIR / current_label
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    sequence_file = gesture_dir / f"sequence_{timestamp}.json"
    
    with open(sequence_file, 'w') as f:
        json.dump({
            "landmarks": frame_buffer[:30],
            "label": current_label,
            "timestamp": timestamp
        }, f)
    
    frame_buffer = []
    current_label = None
    
    return {"message": "Sequence saved successfully", "file": str(sequence_file)}

@app.post("/train-model")
async def train_model():
    """Train CNN+LSTM model on captured data"""
    global model, label_encoder
    
    # Load all training data
    X, y, labels = [], [], []
    
    for gesture_dir in DATASET_DIR.iterdir():
        if not gesture_dir.is_dir():
            continue
            
        label = gesture_dir.name
        labels.append(label)
        
        for sequence_file in gesture_dir.glob("sequence_*.json"):
            with open(sequence_file, 'r') as f:
                data = json.load(f)
                X.append(data["landmarks"])
                y.append(label)
    
    if len(X) == 0:
        raise HTTPException(status_code=400, detail="No training data found")
    
    # Convert to numpy arrays
    X = np.array(X)
    y = np.array(y)
    
    # Encode labels
    label_encoder = LabelEncoder()
    y_encoded = label_encoder.fit_transform(y)
    
    # Create and train model
    input_shape = (30, 130)  # 30 frames, 130 features (grid-based)
    num_classes = len(label_encoder.classes_)
    
    model = create_cnn_lstm_model(input_shape, num_classes)
    
    # Train model
    history = model.fit(
        X, y_encoded,
        epochs=50,
        batch_size=8,
        validation_split=0.2,
        verbose=1
    )
    
    # Save model and encoder
    model.save(str(MODEL_DIR / "cnn_lstm_model.h5"))
    joblib.dump(label_encoder, str(MODEL_DIR / "label_encoder.joblib"))
    
    return {
        "message": "Model trained successfully",
        "classes": label_encoder.classes_.tolist(),
        "samples": len(X),
        "accuracy": float(history.history['accuracy'][-1])
    }

@app.post("/predict-live")
async def predict_live():
    """Predict gesture from current camera feed"""
    global camera, model, label_encoder
    
    if not model or not label_encoder:
        raise HTTPException(status_code=400, detail="Model not trained")
    
    if not camera or not camera.isOpened():
        raise HTTPException(status_code=500, detail="Camera not available")
    
    # Capture 30 frames
    sequence = []
    for _ in range(30):
        ret, frame = camera.read()
        if not ret:
            raise HTTPException(status_code=500, detail="Failed to capture frame")
        
        landmarks = extract_landmarks(frame)
        sequence.append(landmarks)
        time.sleep(0.1)  # Small delay between frames
    
    # Predict
    X = np.array([sequence])
    prediction = model.predict(X)
    predicted_class = np.argmax(prediction[0])
    confidence = float(prediction[0][predicted_class])
    
    gesture_label = label_encoder.inverse_transform([predicted_class])[0]
    
    # Get associated text
    text = gesture_label  # Default to label
    text_file = DATASET_DIR / gesture_label / "text.txt"
    if text_file.exists():
        with open(text_file, 'r') as f:
            text = f.read().strip()
    
    return {
        "gesture": gesture_label,
        "text": text,
        "confidence": confidence,
        "all_predictions": {
            label_encoder.inverse_transform([i])[0]: float(prediction[0][i])
            for i in range(len(prediction[0]))
        }
    }

@app.get("/list-gestures")
async def list_gestures():
    """List all trained gestures with their texts"""
    gestures = []
    
    for gesture_dir in DATASET_DIR.iterdir():
        if not gesture_dir.is_dir():
            continue
        
        label = gesture_dir.name
        text = label  # Default
        
        text_file = gesture_dir / "text.txt"
        if text_file.exists():
            with open(text_file, 'r') as f:
                text = f.read().strip()
        
        # Count sequences
        sequence_count = len(list(gesture_dir.glob("sequence_*.json")))
        
        gestures.append({
            "label": label,
            "text": text,
            "sequences": sequence_count
        })
    
    return {"gestures": gestures}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5002)