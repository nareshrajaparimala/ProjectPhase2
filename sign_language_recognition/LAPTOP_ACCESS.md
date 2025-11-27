# 🌐 Quick Access Guide - Raspberry Pi to Laptop

Your Raspberry Pi IP: **172.20.10.2**

---

## 📱 Access URLs from Laptop Browser

Copy and paste these into your laptop's browser:

| Service | URL | Purpose |
|---------|-----|---------|
| **Web App (Main)** | `http://172.20.10.2:5173` | ⭐ Start here |
| **API Proxy** | `http://172.20.10.2:3001/health` | Check backend status |
| **Python API** | `http://172.20.10.2:5000/docs` | ML API documentation |
| **API Status** | `http://172.20.10.2:5000/status` | Check ML backend |

---

## 🚀 Start on Raspberry Pi (3 Terminals)

### Terminal 1: Python FastAPI
```bash
cd /home/naresh/test
source ../lcd_env/bin/activate
python3 api_server.py
```
✓ Listens on: `http://172.20.10.2:5000`

### Terminal 2: Express Backend
```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
```
✓ Listens on: `http://172.20.10.2:3001` (auto-restarts on changes)

### Terminal 3: React Frontend
```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev
```
✓ Listens on: `http://172.20.10.2:5173`

---

## 💻 Access from Laptop

1. **Ensure both are on same WiFi network**
2. **Open browser on laptop:**
   ```
   http://172.20.10.2:5173
   ```
3. **Use the app normally!**

All frontend requests automatically proxy to the backend through the Express server.

---

## 🧪 Test from Laptop Terminal

### Check if Raspberry Pi is reachable:
```bash
ping 172.20.10.2
```

### Test Express backend:
```bash
curl http://172.20.10.2:3001/health
```

### Test Python API:
```bash
curl http://172.20.10.2:5000/status
```

### Get capture status:
```bash
curl http://172.20.10.2:3001/api/status
```

---

## 🔍 Troubleshooting

### Issue: "Cannot connect to Raspberry Pi"

**Check 1: Are they on same network?**
```bash
# On Laptop
ping 172.20.10.2
# Should see replies, not "Destination unreachable"
```

**Check 2: Are services running on Pi?**
```bash
# On Pi
lsof -i :5000  # FastAPI
lsof -i :3001  # Express  
lsof -i :5173  # React
```

**Check 3: Firewall on your laptop?**
- Try disabling firewall temporarily
- Or whitelist the Pi IP

**Check 4: Get new IP (sometimes changes)**
```bash
# On Pi
hostname -I
```

### Issue: "Connection refused"

Services not running on Pi. Make sure all 3 terminals have output:
- Terminal 1: `Uvicorn running on http://0.0.0.0:5000`
- Terminal 2: `✓ Express server listening on http://0.0.0.0:3001`
- Terminal 3: `✓ Local: http://0.0.0.0:5173/`

### Issue: "Cannot find Pi on network"

**Find Pi's actual IP:**
```bash
# On Pi
hostname -I
```

Your Pi's current IP is: **172.20.10.2**

(IP may change if you restart network)

---

## 📚 Documentation Files

- **NETWORK_ACCESS.md** - Comprehensive network setup guide
- **SETUP.md** - Full system setup
- **QUICK_REFERENCE.md** - Commands & architecture

---

## ⚡ Quick Commands

```bash
# From Laptop - Replace 172.20.10.2 with your Pi's IP if different

# Test everything at once:
curl -s http://172.20.10.2:5000/status && echo "" && \
curl -s http://172.20.10.2:3001/health && echo "" && \
echo "✓ All services responding!"

# Open web app directly:
open http://172.20.10.2:5173  # Mac
xdg-open http://172.20.10.2:5173  # Linux
start http://172.20.10.2:5173  # Windows
```

---

## 🎯 Common Workflows

### Development Workflow:
1. Edit code on Pi (Terminal 2 with nodemon auto-restarts)
2. Refresh browser on laptop
3. Changes appear instantly

### Testing from Laptop:
1. Open `http://172.20.10.2:5173` in browser
2. Use capture page to collect data
3. Train model with collected data
4. Make predictions in real-time

### View API Documentation:
```
http://172.20.10.2:5000/docs
```
(FastAPI Swagger UI - test endpoints here)

---

## 🔐 Network Security

⚠️ **For Local Network Only:**
- This setup is open on the local network
- Suitable for WiFi network access
- **NOT for internet exposure**

For production or internet access:
- Use SSH tunneling
- Set up reverse proxy (nginx)
- Use authentication/HTTPS
- Refer to NETWORK_ACCESS.md for details

---

## 📖 Next Steps

1. ✅ Confirm all services running on Pi
2. ✅ Test connection from laptop: `ping 172.20.10.2`
3. ✅ Open browser: `http://172.20.10.2:5173`
4. ✅ Start using the app!

---

**Current Raspberry Pi IP: 172.20.10.2**
*(Update if it changes - run `hostname -I` on Pi)*

