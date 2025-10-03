# 🚀 START THE PROJECT

## Quick 2-Step Launch

### Step 1: Start Backend (Terminal 1)
```bash
cd Backend
pip install -r requirements.txt
python main.py
```

✅ **Backend running** on http://localhost:8000

### Step 2: Start Frontend (Terminal 2)
```bash
cd Frontend/project
npm install
npm run dev
```

✅ **Frontend running** on http://localhost:3000

---

## 🎯 Open Your Browser

Go to: **http://localhost:3000**

You should see:
- 🗺️ TSP Card
- 🎒 Knapsack Card
- 🔗 Graph Matching Card
- Green "API Status: Online" indicator

---

## ✅ Quick Test

1. Click **"TSP"** in navigation
2. Click **"Load Small Example"**
3. Click **"Solve TSP"**
4. See the results! ✨

---

## 📚 Documentation

- **Backend**: `Backend/README.md`
- **Frontend**: `Frontend/project/README.md`
- **Complete Summary**: `COMPLETE_PROJECT_SUMMARY.md`

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check Python version
python --version  # Need 3.7+

# Reinstall dependencies
pip install -r requirements.txt
```

### Frontend won't start
```bash
# Check Node version
node --version  # Need 18+

# Reinstall dependencies
rm -rf node_modules
npm install
```

### API Status: Offline
- Make sure Backend is running first
- Check http://localhost:8000/health
- Restart both servers

---

## 🎉 That's It!

Both servers should now be running. Enjoy optimizing! 🎊

---

**Need more info?** Read `COMPLETE_PROJECT_SUMMARY.md`

