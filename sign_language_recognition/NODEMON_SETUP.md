# Nodemon Setup Guide for MERN Stack

## 📦 What is Nodemon?

Nodemon is a utility that automatically restarts your Node.js application whenever file changes are detected. Perfect for development!

---

## ✅ Express Backend Already Has Nodemon!

The backend is already configured with nodemon:

```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
# Uses: nodemon server.js
```

**Features:**
- Auto-restarts on file changes
- Ignores certain files by default
- Very fast development cycle

---

## 🚀 Using Nodemon (Express Backend)

### Option 1: Run with Nodemon (Development)

```bash
cd /home/naresh/sign_language_recognition/backend

# Install dependencies (first time only)
npm install

# Run with auto-restart
npm run dev
```

**Output:**
```
[nodemon] watching for file changes
[nodemon] starting `node server.js`
✓ Express server listening on http://0.0.0.0:3001
[nodemon] restarting due to changes...
[nodemon] restarted
```

### Option 2: Run Production Mode (No Restart)

```bash
cd /home/naresh/sign_language_recognition/backend

# Run without auto-restart
npm start
# Uses: node server.js
```

---

## 📝 Nodemon Configuration

### Current Setup

**File:** `backend/package.json`

```json
{
  "scripts": {
    "start": "node server.js",      // Production
    "dev": "nodemon server.js"      // Development
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### Advanced Configuration (Optional)

Create `nodemon.json` in backend folder for fine-tuned control:

```json
{
  "watch": ["server.js"],
  "ignore": ["node_modules", ".env", "dist"],
  "ext": "js,json",
  "delay": 500,
  "env": {
    "NODE_ENV": "development"
  }
}
```

Then nodemon automatically uses this config when running.

---

## 🎯 Full MERN Development Setup with Nodemon

### Terminal 1: Python Backend (Raspberry Pi)
```bash
cd /home/naresh/test
source venv/bin/activate
uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload
```

### Terminal 2: Express with Nodemon ⭐ (AUTO-RESTART)
```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev
# 👈 Auto-restarts on file changes
```

### Terminal 3: React Vite Dev Server
```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev
```

### Access Application
```
http://localhost:3000
```

---

## 💡 Benefits of Nodemon

| Benefit | Description |
|---------|-------------|
| **Auto-Restart** | No manual restart needed |
| **Fast Development** | Save file → App updates instantly |
| **Error Handling** | Restarts on crash automatically |
| **File Watching** | Monitors all relevant files |
| **Zero Config** | Works out-of-the-box |

---

## 🔧 Common Nodemon Commands

### Development (with auto-restart)
```bash
npm run dev
```

### Production (no restart)
```bash
npm start
```

### With Environment Variables
```bash
NODE_ENV=development npm run dev
```

### Custom Watch Pattern
```bash
nodemon --watch server.js --ext js server.js
```

---

## 📊 Example Development Workflow

1. **Start Nodemon**
   ```bash
   npm run dev
   # Output: ✓ Express server listening on http://0.0.0.0:3001
   ```

2. **Make Changes** (e.g., edit server.js)
   ```javascript
   // Change a route or add new endpoint
   ```

3. **Save File** (Ctrl+S)
   ```
   [nodemon] restarting due to changes...
   ✓ Express server listening on http://0.0.0.0:3001
   [nodemon] restarted
   ```

4. **Test Immediately**
   - Refresh browser or API call
   - Changes are live!

---

## 🚨 Troubleshooting Nodemon

### Problem: "nodemon not found"
```bash
# Solution: Install it
npm install --save-dev nodemon
```

### Problem: Changes not detected
```bash
# Check if file is being watched
# Solution: Restart nodemon or add watch config
```

### Problem: Too many restarts
```bash
# Solution: Add delay in nodemon.json
{
  "delay": 1000  // 1 second delay before restart
}
```

---

## 📚 Integration with Python Backend

The Express server **proxies** requests to the Python FastAPI backend:

```
Request Flow with Nodemon:
React → Express (Nodemon watches) → FastAPI (Python)
         ↓ Auto-restarts
       Response
```

**Important:** When you edit `server.js`, nodemon restarts the Express server, but the Python backend continues running independently.

---

## ✅ Setup Verification

```bash
# 1. Check nodemon is installed
npm list nodemon

# 2. Verify scripts
npm run

# 3. Test dev mode
npm run dev
# Should show: [nodemon] watching for file changes
```

---

## 🎓 Development Tips

1. **Always use `npm run dev` in development**
   - Not `npm start`
   - Auto-restart saves time

2. **Keep `.env` file stable**
   - Won't trigger restart even if changed
   - Restart manually if needed: Ctrl+C then npm run dev

3. **Watch the terminal**
   - "[nodemon] restarted" = changes are live
   - Ready for testing immediately

4. **Make small, frequent commits**
   - Nodemon helps you test quickly
   - Commit often with working code

---

## 🔄 Comparison: With vs Without Nodemon

### Without Nodemon ❌
```bash
npm start
# Edit file
# Manual restart: Ctrl+C
# npm start again
# Long development cycle
```

### With Nodemon ✅
```bash
npm run dev
# Edit file
# Auto-restart (< 1 second)
# Test immediately
# Fast development cycle
```

---

## 📦 Installation Reference

### Already Installed in This Project
```json
"devDependencies": {
  "nodemon": "^3.0.1"
}
```

### To Install Fresh
```bash
npm install --save-dev nodemon
```

### Global Installation (Optional)
```bash
npm install -g nodemon
# Then run: nodemon server.js
```

---

## 🎯 Quick Start with Nodemon

```bash
# Setup (first time)
cd /home/naresh/sign_language_recognition/backend
npm install

# Run with nodemon (development)
npm run dev

# Watch terminal for "[nodemon] restarted"
# When you see it, changes are live!

# Test: Edit server.js and save
# Auto-restart should trigger within 1 second
```

---

## 📖 Advanced Topics

### Custom Watch Directories
Create `nodemon.json`:
```json
{
  "watch": ["server.js", "routes/", "middleware/"],
  "ignore": ["node_modules", ".env", "logs/"]
}
```

### Environment-Specific Config
```bash
# Development with nodemon
NODE_ENV=development npm run dev

# Production without restart
NODE_ENV=production npm start
```

### Integration with PM2 (Production)
```bash
# For production, use PM2 instead
pm2 start server.js --watch
pm2 logs
```

---

## ✨ Summary

✅ **Backend already has nodemon configured**
✅ **Run `npm run dev` for auto-restart development**
✅ **Changes save → App restarts (< 1 second)**
✅ **Perfect for rapid development cycle**
✅ **Works with React and Python backends**

---

**Ready to develop!** Run: `npm run dev` in the backend folder 🚀
