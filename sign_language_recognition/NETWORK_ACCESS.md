# Network Access Guide - Access Raspberry Pi from Laptop

Access your Sign Language Recognition system running on Raspberry Pi from your laptop.

---

## 🔧 Prerequisites

- Laptop and Raspberry Pi on **same WiFi network**
- Python FastAPI running on Pi (Terminal 1)
- Express backend running on Pi (Terminal 2)
- React frontend running on Pi (Terminal 3)

---

## 📋 Find Raspberry Pi's IP Address

### Method 1: From Raspberry Pi Terminal
```bash
hostname -I
```
**Output:** `192.168.x.x` (or your network IP)

### Method 2: From Laptop
```bash
# On Linux/Mac
arp -a | grep raspberrypi

# On Windows PowerShell
arp -a
```

**Example:** `192.168.1.100`

---

## 🌐 Access URLs from Laptop

Replace `<PI_IP>` with Raspberry Pi's IP address (e.g., `192.168.1.100`)

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend (React)** | `http://<PI_IP>:5173` | Web app interface |
| **Backend (Express)** | `http://<PI_IP>:3001` | API proxy |
| **Python ML API** | `http://<PI_IP>:5000` | FastAPI backend |

### Example (if Pi IP is 192.168.1.100):
```
Frontend:  http://192.168.1.100:5173
Backend:   http://192.168.1.100:3001
Python:    http://192.168.1.100:5000
```

---

## ⚙️ Required Configuration on Raspberry Pi

### 1. Update FastAPI to Listen on All Interfaces

Edit `/home/naresh/test/api_server.py`:

```python
# Find this line (around line 360):
uvicorn.run(app, host="127.0.0.1", port=5000)

# Change to:
uvicorn.run(app, host="0.0.0.0", port=5000)
```

This allows connections from any IP address on the network.

---

### 2. Update Express Backend Configuration

Edit `/home/naresh/sign_language_recognition/backend/server.js`:

```javascript
// Find this line (around line 150):
app.listen(3001, '127.0.0.1', () => {

// Change to:
app.listen(3001, '0.0.0.0', () => {
```

Or simply use:
```javascript
app.listen(3001, () => {
  console.log('✓ Express server listening on http://0.0.0.0:3001');
});
```

---

### 3. Update React Frontend Configuration (Vite)

Create or edit `/home/naresh/sign_language_recognition/frontend/vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false
  }
})
```

---

## 🚀 Start All Services on Raspberry Pi

**Terminal 1: Python FastAPI**
```bash
cd /home/naresh/test
source ../lcd_env/bin/activate
python3 api_server.py
```

**Terminal 2: Express Backend with Nodemon**
```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
```

**Terminal 3: React Frontend**
```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev
```

---

## 💻 Access from Laptop

### Step 1: Find Pi's IP
```bash
# On Raspberry Pi
hostname -I
# Returns: 192.168.1.100 (example)
```

### Step 2: Open in Laptop Browser

**Frontend (main interface):**
```
http://192.168.1.100:5173
```

**Direct API testing:**
```
http://192.168.1.100:3001/api/status
http://192.168.1.100:5000/docs  (FastAPI Swagger UI)
```

---

## 🔍 Verify Connection from Laptop

### Test Backend API
```bash
curl http://192.168.1.100:3001/api/status
# Expected response: {"status":"ok","message":"Server running"}
```

### Test Python FastAPI
```bash
curl http://192.168.1.100:5000/status
# Expected response: {"status":"connected"}
```

### Test with Ping (verify network)
```bash
ping 192.168.1.100
```

---

## 🛠️ Troubleshooting

### Can't access from laptop?

**1. Check if Pi IP is correct:**
```bash
# On Pi
hostname -I

# On Laptop (ping Pi)
ping <PI_IP>
```

**2. Check if services are running:**
```bash
# On Pi
lsof -i :5000  # Check FastAPI
lsof -i :3001  # Check Express
lsof -i :5173  # Check React
```

**3. Check firewall on Laptop:**
- Windows: Disable firewall temporarily for testing
- Mac: System Preferences > Security & Privacy > Firewall

**4. Verify Pi is listening on 0.0.0.0:**
```bash
# On Pi
netstat -an | grep LISTEN
# Should show: 0.0.0.0:5000, 0.0.0.0:3001, 0.0.0.0:5173
```

---

## 📱 Network Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     WiFi Network                             │
│                  (192.168.1.x subnet)                        │
│                                                               │
│  ┌────────────────────────┐      ┌─────────────────────┐   │
│  │   Raspberry Pi        │      │   Laptop            │   │
│  │  192.168.1.100        │      │  (Chrome/Firefox)   │   │
│  │                        │      │                     │   │
│  │  :5173 (React)        │◄────►│  localhost:5173     │   │
│  │  :3001 (Express)      │      │  (via browser)      │   │
│  │  :5000 (FastAPI)      │      │                     │   │
│  │                        │      │  http://192.168.1   │   │
│  │                        │      │  .100:5173          │   │
│  └────────────────────────┘      └─────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## ✅ Quick Checklist

- [ ] Raspberry Pi and Laptop on same WiFi
- [ ] Found Pi's IP address (e.g., 192.168.1.100)
- [ ] Updated `api_server.py` to use `0.0.0.0`
- [ ] Updated `server.js` to use `0.0.0.0`
- [ ] Updated/created `vite.config.js`
- [ ] Started all 3 terminals on Pi
- [ ] Can ping Pi from laptop: `ping 192.168.1.100`
- [ ] Can access frontend: `http://192.168.1.100:5173`
- [ ] Can access API: `http://192.168.1.100:3001/api/status`

---

## 🎯 Example Full Workflow

### On Raspberry Pi:

**Terminal 1:**
```bash
cd /home/naresh/test
source ../lcd_env/bin/activate
python3 api_server.py
# Output: Uvicorn running on http://0.0.0.0:5000
```

**Terminal 2:**
```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
# Output: ✓ Express server listening on http://0.0.0.0:3001
```

**Terminal 3:**
```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev
# Output: ✓ Local: http://0.0.0.0:5173/
```

### On Laptop Browser:

1. Open: `http://192.168.1.100:5173`
2. Use web interface normally
3. All data flows through WiFi from Pi to Laptop

---

## 🔐 Security Notes

For local network use, this configuration is fine. For internet access:
- Use SSH tunneling: `ssh -L 5173:localhost:5173 pi@192.168.1.100`
- Set up reverse proxy (nginx)
- Use VPN for secure access
- Never expose directly to public internet without authentication

---

## 📞 Need Help?

Check these logs on Raspberry Pi:
```bash
# Check all listening ports
sudo lsof -i -P -n | grep LISTEN

# Check specific port
lsof -i :5173
```

