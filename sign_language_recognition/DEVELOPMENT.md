# 🚀 MERN Development Guide with Nodemon

Fast development workflow with auto-restarting Express server.

---

## 🎯 What is Nodemon?

Nodemon automatically restarts your Node.js server whenever you save changes. Perfect for rapid development!

---

## ✨ Development vs Production

### Development Mode (Recommended) ⭐
```bash
npm run dev
# Uses: nodemon server.js
# ✅ Auto-restarts on file changes
# ✅ Fast development cycle
# ✅ See changes instantly
```

### Production Mode
```bash
npm start
# Uses: node server.js
# ✅ No auto-restart
# ✅ Lighter footprint
# ✅ More stable
```

---

## 🏃 Complete Development Setup

### 3 Terminal Setup (RECOMMENDED)

**Terminal 1: Python FastAPI**
```bash
cd /home/naresh/test
source venv/bin/activate
uvicorn api_server:app --host 0.0.0.0 --port 5000 --reload
```

**Terminal 2: Express with Nodemon** ⭐ AUTO-RESTART
```bash
cd /home/naresh/sign_language_recognition/backend
npm run dev

# Watch for: [nodemon] watching for file changes
# Then: ✓ Express server listening on http://0.0.0.0:3001
```

**Terminal 3: React Vite**
```bash
cd /home/naresh/sign_language_recognition/frontend
npm run dev

# Access: http://localhost:3000
```

---

## 💡 Development Workflow

1. **Start Everything**
   ```bash
   # Terminal 1: Python
   # Terminal 2: Express (npm run dev)
   # Terminal 3: React
   ```

2. **Edit Code** (e.g., `backend/server.js`)
   ```javascript
   // Add new endpoint or modify existing one
   app.get("/new-endpoint", (req, res) => {
     res.json({ message: "New!" });
   });
   ```

3. **Save File** (Ctrl+S)
   ```
   Terminal 2 Output:
   [nodemon] restarting due to changes...
   ✓ Express server listening on http://0.0.0.0:3001
   [nodemon] restarted
   ```

4. **Test Immediately**
   - Browser refresh or API call
   - Changes are live!

---

## 📊 Nodemon Configuration

### Default Setup
Already configured in `backend/package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### Advanced Config (Optional)
File: `backend/nodemon.json`
```json
{
  "watch": ["server.js"],
  "ignore": ["node_modules", ".env", "dist"],
  "ext": "js,json",
  "delay": 500
}
```

---

## 🎯 Real-World Example

### Scenario: Add New API Route

**Step 1:** Edit `backend/server.js`
```javascript
app.get("/api/new-endpoint", async (req, res) => {
  res.json({ status: "working" });
});
```

**Step 2:** Save file
```
Terminal 2:
[nodemon] restarting due to changes...
[nodemon] restarted
```

**Step 3:** Test immediately
```bash
curl http://localhost:3001/api/new-endpoint
# Returns: {"status":"working"}
```

**Total time:** < 1 second from save to test!

---

## ⚡ Comparison

### Without Nodemon ❌
```
Edit file → Ctrl+C → npm start → Test → Edit again...
(Repetitive, slow)
```

### With Nodemon ✅
```
Edit file → Save → Auto-restart → Test → Edit again...
(Automatic, fast)
```

---

## 🔧 Common Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development with auto-restart |
| `npm start` | Production without restart |
| `npm install` | Install dependencies |
| `npm list nodemon` | Check if nodemon installed |

---

## 🐛 Debugging Tips

### Check Nodemon is Running
Look for this in Terminal 2:
```
[nodemon] watching for file changes
```

### Verify Auto-Restart Works
1. Edit `backend/server.js`
2. Save file
3. Should see: `[nodemon] restarted`
4. If not, restart nodemon: Ctrl+C then `npm run dev`

### Monitor Changes
Terminal 2 output:
```
[nodemon] restarting due to changes...
[nodemon] restarted
```
This means your changes are live!

---

## 💻 Integration with React

When you edit `backend/server.js`:
1. Nodemon restarts Express (Terminal 2)
2. React continues running (Terminal 3)
3. Browser auto-refreshes with new API

**Full stack development in one go!**

---

## 📈 Performance

| Metric | Time |
|--------|------|
| Detect file change | Instant |
| Restart server | < 1 second |
| Ready for next test | < 2 seconds |
| Total cycle time | 2-3 seconds |

---

## 🎓 Tips for Fast Development

1. **Always use `npm run dev` in development**
   - Saves time on manual restarts
   - Keeps terminal clean

2. **Watch Terminal 2 for confirmation**
   - `[nodemon] restarted` = ready to test
   - Quick feedback loop

3. **Small, frequent changes**
   - Make one change → Test
   - Avoid large edits → Multiple tests

4. **Keep `.env` stable**
   - Won't trigger restart even if changed
   - Won't cause constant restarts

5. **Use API testing tools**
   - Postman or Insomnia for quick testing
   - Combine with nodemon for super-fast iteration

---

## 🚨 Troubleshooting

### "command not found: nodemon"
```bash
# Solution
npm install --save-dev nodemon

# Then try again
npm run dev
```

### Server keeps restarting endlessly
```bash
# Check for errors in server.js
# Or increase delay in nodemon.json:
{
  "delay": 1000
}
```

### Changes not detected
```bash
# Restart nodemon
Ctrl+C
npm run dev
```

---

## 📚 File References

- **Config**: `backend/nodemon.json`
- **Scripts**: `backend/package.json` (scripts section)
- **Server**: `backend/server.js`

---

## ✅ Setup Checklist

- [ ] `npm install` run in backend folder
- [ ] `nodemon` in devDependencies (run `npm list nodemon`)
- [ ] `backend/package.json` has `"dev": "nodemon server.js"`
- [ ] `backend/nodemon.json` exists (optional but helpful)
- [ ] Can run `npm run dev` without errors
- [ ] Terminal shows `[nodemon] watching for file changes`

---

## 🎉 You're Ready!

Run in Terminal 2:
```bash
npm run dev

# Then edit server.js and save
# Watch it auto-restart!
```

**Fast development cycle engaged!** 🚀

---

**Next:** Check out SETUP.md for full system setup with all 3 terminals running.
