#!/usr/bin/env python3
"""Test camera functionality"""

import cv2
import sys

def test_camera():
    print("Testing camera access...")
    
    # Try to open camera
    camera = cv2.VideoCapture(0)
    
    if not camera.isOpened():
        print("❌ Camera not accessible")
        return False
    
    # Try to read a frame
    ret, frame = camera.read()
    
    if not ret:
        print("❌ Cannot read from camera")
        camera.release()
        return False
    
    print(f"✅ Camera working - Frame shape: {frame.shape}")
    
    # Test basic image processing
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    print(f"✅ Image processing working - Gray shape: {gray.shape}")
    
    camera.release()
    return True

if __name__ == "__main__":
    success = test_camera()
    sys.exit(0 if success else 1)