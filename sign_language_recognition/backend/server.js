/**
 * Express server that proxies requests to Python FastAPI backend.
 * This allows MERN frontend to communicate with Python ML model.
 */

const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;
// Use IPv4 loopback to avoid axios trying IPv6 ::1 which can cause ECONNREFUSED
// Python API moved to port 5050
const PYTHON_API_URL = process.env.PYTHON_API_URL || "http://127.0.0.1:5050";

// Middleware
app.use(cors());
app.use(express.json());

// Add CSP headers to allow blob URLs and cross-origin requests
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self' http://localhost:* http://0.0.0.0:* 'unsafe-inline' 'unsafe-eval' blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: http://localhost:* http://0.0.0.0:*; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: http://localhost:* http://0.0.0.0:*"
  );
  next();
});

console.log(`[Server] Proxying to Python API at ${PYTHON_API_URL}`);
console.log(`[Server] Running on http://0.0.0.0:${PORT}`);

// ============================================================================
// PROXY ROUTES
// ============================================================================

/**
 * GET /api/capture-frame
 * Get latest sensor frame from Arduino
 */
app.get("/api/capture-frame", async (req, res) => {
  try {
    console.log(`[Proxy] GET /api/capture-frame -> ${PYTHON_API_URL}/capture-frame`);
    const response = await axios.get(`${PYTHON_API_URL}/capture-frame`);
    res.json(response.data);
  } catch (error) {
    console.error('[Proxy Error] GET /api/capture-frame', {
      message: error.message,
      status: error.response?.status,
      responseData: error.response?.data,
      stack: error.stack
    });
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || error.response?.data || "Failed to capture frame"
    });
  }
});

/**
 * POST /api/buffer-frame
 * Add a frame to the capture buffer
 */
app.post("/api/buffer-frame", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/buffer-frame`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to buffer frame"
    });
  }
});

/**
 * GET /api/buffer-status
 * Get current buffer status
 */
app.get("/api/buffer-status", async (req, res) => {
  try {
    const response = await axios.get(`${PYTHON_API_URL}/buffer-status`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to get buffer status"
    });
  }
});

/**
 * POST /api/save-label?label=HELLO
 * Save buffered frames under a gesture label
 */
app.post("/api/save-label", async (req, res) => {
  const { label } = req.query;
  if (!label) {
    return res.status(400).json({ error: "Missing label query parameter" });
  }
  try {
    const response = await axios.post(`${PYTHON_API_URL}/save-label?label=${label}`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to save label"
    });
  }
});

/**
 * POST /api/train-model?k=3
 * Train KNN model from all labeled gesture data
 */
app.post("/api/train-model", async (req, res) => {
  const { k = 3 } = req.query;
  try {
    const response = await axios.post(`${PYTHON_API_URL}/train-model?k=${k}`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to train model"
    });
  }
});

/**
 * GET /api/list-labels
 * List all trained gesture labels
 */
app.get("/api/list-labels", async (req, res) => {
  try {
    const response = await axios.get(`${PYTHON_API_URL}/list-labels`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to list labels"
    });
  }
});

/**
 * POST /api/predict-live
 * Predict gesture from provided frames
 */
app.post("/api/predict-live", async (req, res) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/predict-live`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
      detail: error.response?.data?.detail || "Failed to predict"
    });
  }
});

/**
 * GET /api/status
 * Get system status (serial, model, etc)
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
  console.log(`✓ Express server listening on http://0.0.0.0:${PORT}`);
});
