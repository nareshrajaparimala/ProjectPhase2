# ⚡ QUICK START CARD

**Print this and keep it handy!**

---

## 🚀 3 STEPS TO RUN

### Step 1: Open 3 Terminals on Raspberry Pi

**Terminal 1** - Copy & Paste:
```bash
cd /home/naresh/test && source ../lcd_env/bin/activate && python3 api_server.py
```

**Terminal 2** - Copy & Paste:
```bash
cd /home/naresh/sign_language_recognition/backend && npm run dev
```

**Terminal 3** - Copy & Paste:
```bash
cd /home/naresh/sign_language_recognition/frontend && npm run dev
```

### Step 2: Wait for All to Start

Look for these messages:
- Terminal 1: `Uvicorn running on http://0.0.0.0:5000`
- Terminal 2: `✓ Express server listening on http://0.0.0.0:3001`
- Terminal 3: `✓ Local: http://0.0.0.0:5173/`

### Step 3: Open on Laptop

Open browser and go to:
```
http://172.20.10.2:5173
```

---

## 🎯 You Should See

- **Home page** with system info
- **Capture Gesture** button to collect data
- **Train Model** button to train KNN classifier
- **Make Prediction** button to test

---

## 🧪 Test URLs (from Laptop)

| What | URL |
|------|-----|
| Main App | `http://172.20.10.2:5173` |
| API Health | `http://172.20.10.2:3001/health` |
| Python Docs | `http://172.20.10.2:5000/docs` |
| Status | `http://172.20.10.2:5000/status` |

---

## ❌ Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot connect" | Check IP: `hostname -I` on Pi |
| Terminal errors | Make sure Pi on WiFi & laptop on same WiFi |
| Services not starting | Check if ports 5000, 3001, 5173 not used by other apps |

---

## 📁 Important Folders

- **Python code:** `/home/naresh/test/`
- **Backend code:** `/home/naresh/sign_language_recognition/backend/`
- **Frontend code:** `/home/naresh/sign_language_recognition/frontend/`
- **Training data:** `/home/naresh/test/training_data/`

---

## 🎓 Next Steps

1. Read `RUN_SIMPLE.md` for detailed explanation
2. Use web app to capture gesture data
3. Train the KNN model
4. Make predictions in real-time

---

**All packages installed ✓**
**Ready to use! 🚀**
