# 🚀 Quick Start Guide

## Get Running in 3 Steps!

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Backend API
Make sure your FastAPI backend is running on `http://localhost:8000`

```bash
# In Backend directory
cd ../../Backend
python main.py
```

### Step 3: Start Frontend
```bash
npm run dev
```

Visit: **http://localhost:3000** 🎉

---

## What You'll See

### Home Page
- 🗺️ TSP Problem Card
- 🎒 Knapsack Problem Card  
- 🔗 Graph Matching Card
- 📊 Algorithm Overview
- ⚡ API Status Indicator

### Navigation
Click any problem card or use the top navigation:
- **Home** - Dashboard
- **TSP** - Solve Traveling Salesman
- **Knapsack** - Solve 0/1 Knapsack
- **Graph Matching** - Find Maximum Matching
- **Compare** - Compare Multiple Algorithms

---

## Quick Test

### Try TSP Solver

1. Go to http://localhost:3000/tsp
2. Click "Load Small Example"
3. Select an algorithm (try "Greedy" first)
4. Click "Solve TSP"
5. See results instantly!

### Try Comparison

1. Go to http://localhost:3000/comparison
2. Select problem type (TSP/Knapsack/Graph Matching)
3. Check 2+ algorithms to compare
4. Click "Load Example"
5. Click "Compare X Algorithms"
6. See side-by-side results!

---

## Troubleshooting

### "API Status: Offline"
- Start the backend: `cd Backend && python main.py`
- Check backend is on port 8000
- Verify `.env.local` has correct URL

### Port Already in Use
```bash
# Use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

---

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run ESLint
```

---

## What to Try

### 1. Solve Problems
- Try each problem type
- Use different algorithms
- Load example datasets
- Compare execution times

### 2. Compare Algorithms
- Run 3-5 algorithms on same problem
- See which is fastest
- Check memory usage
- Find best solution quality

### 3. Explore Metrics
- Execution time
- Memory usage
- Iterations count
- Solution quality

---

## Tips

💡 **Start with examples** - Each page has pre-loaded datasets

💡 **Try greedy first** - Fastest algorithm for quick results

💡 **Compare 3+ algorithms** - See interesting differences

💡 **Check API status** - Green dot = connected, Red = disconnected

💡 **Use small datasets** - Optimal algorithms slow on large inputs

---

## Next Steps

1. ✅ Run both frontend and backend
2. ✅ Try all three problem types
3. ✅ Compare different algorithms
4. ✅ Experiment with custom data
5. ✅ Check performance metrics

---

## Need Help?

- **Read**: Full README.md
- **Check**: Browser console for errors
- **Verify**: Backend is running
- **Test**: Example datasets first

---

**Ready!** Open http://localhost:3000 and start optimizing! 🚀

