import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import CapturePage from "./pages/CapturePage";
import TrainPage from "./pages/TrainPage";
import PredictPage from "./pages/PredictPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await axios.get("/api/status");
      setStatus(response.data);
      setError(null);
    } catch (err) {
      setError("Cannot connect to API");
    }
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 Sign Language Recognition System</h1>
        <p className="subtitle">Real-time gesture recognition with Arduino + ML</p>
      </header>

      <nav className="navbar">
        <button
          className={`nav-btn ${currentPage === "home" ? "active" : ""}`}
          onClick={() => setCurrentPage("home")}
        >
          Home
        </button>
        <button
          className={`nav-btn ${currentPage === "capture" ? "active" : ""}`}
          onClick={() => setCurrentPage("capture")}
        >
          📹 Capture
        </button>
        <button
          className={`nav-btn ${currentPage === "train" ? "active" : ""}`}
          onClick={() => setCurrentPage("train")}
        >
          ⚙️ Train
        </button>
        <button
          className={`nav-btn ${currentPage === "predict" ? "active" : ""}`}
          onClick={() => setCurrentPage("predict")}
        >
          🎯 Predict
        </button>
      </nav>

      {error && <div className="error-banner">{error}</div>}

      {status && (
        <div className="status-bar">
          <span>
            {status.serial_connected ? "✅ Arduino Connected" : "❌ Arduino Disconnected"}
          </span>
          <span>
            {status.model_trained
              ? `✅ Model Ready (${status.gestures?.length || 0} gestures)`
              : "⚠️ Model Not Trained"}
          </span>
        </div>
      )}

      <main className="app-content">
        {currentPage === "home" && <HomePage status={status} speak={speak} />}
        {currentPage === "capture" && <CapturePage speak={speak} />}
        {currentPage === "train" && <TrainPage speak={speak} />}
        {currentPage === "predict" && <PredictPage speak={speak} />}
      </main>

      <footer className="app-footer">
        <p>© 2025 Sign Language Recognition | Powered by Raspberry Pi + Arduino</p>
      </footer>
    </div>
  );
}

function HomePage({ status, speak }) {
  return (
    <section className="page home-page">
      <h2>Welcome to Sign Language Recognition</h2>
      <div className="info-grid">
        <div className="info-card">
          <h3>📍 Step 1: Capture</h3>
          <p>Collect 30 frames of sensor data for each gesture.</p>
        </div>
        <div className="info-card">
          <h3>⚙️ Step 2: Train</h3>
          <p>Train a KNN model on your collected gesture samples.</p>
        </div>
        <div className="info-card">
          <h3>🎯 Step 3: Predict</h3>
          <p>Run real-time predictions on new gestures.</p>
        </div>
      </div>

      {status && (
        <div className="system-info">
          <h3>System Status</h3>
          <ul>
            <li>
              Serial Port: {status.serial_connected ? "✅ Connected" : "❌ Disconnected"}
            </li>
            <li>
              Model: {status.model_trained ? "✅ Trained" : "⚠️ Not Trained"}
            </li>
            <li>Gestures Trained: {status.gestures?.length || 0}</li>
            <li>Dataset: {status.dataset_path}</li>
          </ul>
        </div>
      )}

      <div className="quick-links">
        <a href="#" className="btn btn-primary">
          📖 View Documentation
        </a>
        <a href="#" className="btn btn-secondary">
          🎓 Tutorial
        </a>
      </div>
    </section>
  );
}

export default App;
