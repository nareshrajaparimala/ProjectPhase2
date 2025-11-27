/**
 * Express server that proxies requests to Camera Python FastAPI backend.
 */

const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3002;
const PYTHON_API_URL = process.env.PYTHON_API_URL || "http://127.0.0.1:5002";

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://0.0.0.0:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Add CSP headers
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self' http://localhost:* http://0.0.0.0:* 'unsafe-inline' 'unsafe-eval' blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: http://localhost:* http://0.0.0.0:*; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: http://localhost:* http://0.0.0.0:*"
  );
  next();
});

console.log(`[Server] Proxying to Camera API at ${PYTHON_API_URL}`);
console.log(`[Server] Running on http://0.0.0.0:${PORT}`);
console.log(`[Server] Frontend should connect to: http://localhost:${PORT}`);

// ============================================================================
// CAMERA API PROXY ROUTES
// ============================================================================

/**
 * GET /api/status
 * Get system status
 */
app.get("/api/status", async (req, res) => {
  try {
    const response = await axios.get(`${PYTHON_API_URL}/status`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to get status"
    });
  }
});

/**
 * GET /api/capture-frame
 * Capture single frame with landmarks
 */
app.get("/api/capture-frame", async (req, res) => {
  try {
    console.log(`[Proxy] GET /api/capture-frame -> ${PYTHON_API_URL}/capture-frame`);
    const response = await axios.get(`${PYTHON_API_URL}/capture-frame`, {
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('[Proxy Error] GET /api/capture-frame', {
      message: error.message,
      status: error.response?.status,
      responseData: error.response?.data
    });
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to capture frame"
    });
  }
});

/**
 * POST /api/start-capture
 * Start capturing sequence for gesture
 */
app.post("/api/start-capture", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/start-capture`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to start capture"
    });
  }
});

/**
 * POST /api/add-frame
 * Add frame to current sequence
 */
app.post("/api/add-frame", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/add-frame`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to add frame"
    });
  }
});

/**
 * POST /api/save-sequence
 * Save captured sequence
 */
app.post("/api/save-sequence", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/save-sequence`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to save sequence"
    });
  }
});

/**
 * POST /api/train-model
 * Train CNN+LSTM model
 */
app.post("/api/train-model", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/train-model`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to train model"
    });
  }
});

/**
 * POST /api/predict-live
 * Predict gesture in real-time
 */
app.post("/api/predict-live", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/predict-live`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to predict"
    });
  }
});

/**
 * GET /api/list-gestures
 * List all trained gestures
 */
app.get("/api/list-gestures", async (req, res) => {
  try {
    const response = await axios.get(`${PYTHON_API_URL}/list-gestures`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to list gestures"
    });
  }
});

/**
 * Health check endpoint
 */
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error("[Error]", err);
  res.status(500).json({
    error: "Internal server error",
    message: err.message
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✓ Camera Express server listening on http://0.0.0.0:${PORT}`);
  console.log(`✓ Access from frontend: http://localhost:${PORT}`);
  
  // Test connection to Python API
  setTimeout(async () => {
    try {
      const response = await axios.get(`${PYTHON_API_URL}/status`);
      console.log(`✅ Python API connection successful:`, response.data);
    } catch (error) {
      console.log(`❌ Python API connection failed:`, error.message);
      console.log(`   Make sure Python server is running on ${PYTHON_API_URL}`);
    }
  }, 2000);
});