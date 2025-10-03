# 🚀 GET STARTED IN 3 STEPS

## Step 1: Install Dependencies ⚙️

### Windows (Easiest Way)
**Just double-click:** `start_server.bat`

This will automatically:
- Create virtual environment
- Install all dependencies
- Start the server

### Manual Installation
```bash
# Install dependencies
pip install -r requirements.txt
```

## Step 2: Start the Server 🎯

```bash
python main.py
```

You should see:
```
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

## Step 3: Test It! ✅

### Option A: Run Test Script
```bash
python test_api.py
```

### Option B: Open Browser
Go to: **http://localhost:8000/docs**

You'll see an interactive API documentation where you can:
- Try all endpoints
- See request/response examples
- Execute API calls directly

### Option C: Quick cURL Test
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "healthy"}
```

---

## 🎨 Try Your First API Call

### Solve a TSP Problem

**Request:**
```bash
curl -X POST "http://localhost:8000/api/tsp/solve" \
  -H "Content-Type: application/json" \
  -d "{\"distance_matrix\": [[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]], \"algorithm\": \"greedy\", \"start_city\": 0}"
```

**Or using Python:**
```python
import requests

response = requests.post(
    "http://localhost:8000/api/tsp/solve",
    json={
        "distance_matrix": [
            [0, 10, 15, 20],
            [10, 0, 35, 25],
            [15, 35, 0, 30],
            [20, 25, 30, 0]
        ],
        "algorithm": "greedy",
        "start_city": 0
    }
)

print(response.json())
```

**Response:**
```json
{
  "tour": [0, 1, 3, 2],
  "total_distance": 80.0,
  "algorithm": "greedy",
  "metrics": {
    "execution_time": 0.000123,
    "memory_used": 0.45,
    "solution_quality": 80.0,
    "iterations": 4
  }
}
```

---

## 📊 What Can You Do?

### 1. Solve TSP (Traveling Salesman Problem)
```
POST /api/tsp/solve
```
Find the shortest route visiting all cities.

### 2. Solve Knapsack Problem
```
POST /api/knapsack/solve
```
Maximize value within weight constraints.

### 3. Solve Graph Matching
```
POST /api/graph-matching/solve
```
Find maximum matching in a graph.

### 4. Compare Algorithms
```
POST /api/comparison/compare
```
Test multiple algorithms on the same problem.

---

## 🧠 Available Algorithms

All problems support these 5 algorithms:

1. **greedy** - Fastest (not optimal)
2. **dynamic_programming** - Optimal (high memory)
3. **backtracking** - Optimal (slow for large)
4. **branch_bound** - Optimal (best pruning)
5. **divide_conquer** - Balanced approach

---

## 📚 Documentation

| Document | What's Inside |
|----------|---------------|
| **SUMMARY.md** | Project overview |
| **QUICKSTART.md** | Detailed quick start |
| **README.md** | Complete API documentation |
| **FEATURES.md** | All features explained |
| **PROJECT_STRUCTURE.md** | Code architecture |
| **DEPLOYMENT.md** | Production deployment |

---

## 🎯 Interactive Exploration

**Best Way to Explore:** http://localhost:8000/docs

1. Click any endpoint
2. Click "Try it out"
3. Fill in example data
4. Click "Execute"
5. See the response!

---

## 💡 Quick Examples

### Compare Multiple Algorithms
```python
import requests

response = requests.post(
    "http://localhost:8000/api/comparison/compare",
    json={
        "problem_type": "tsp",
        "problem_data": {
            "distance_matrix": [[0,10,15],[10,0,20],[15,20,0]],
            "start_city": 0
        },
        "algorithms": ["greedy", "dynamic_programming", "branch_bound"]
    }
)

results = response.json()
print(f"Best algorithm: {results['best_algorithm']}")
print(f"Fastest: {results['comparison_metrics']['fastest_algorithm']}")
```

### Use Example Datasets
```python
import json
import requests

# Load example
with open('examples/tsp_example.json') as f:
    examples = json.load(f)

# Solve
response = requests.post(
    "http://localhost:8000/api/tsp/solve",
    json=examples['small_instance']
)
print(response.json())
```

---

## 🐛 Troubleshooting

### Port Already in Use?
Edit `config.py` and change:
```python
PORT = 8001  # or any other port
```

### Module Not Found?
Make sure you're in the Backend directory:
```bash
cd Backend
pip install -r requirements.txt
```

### Server Won't Start?
Check Python version (needs 3.7+):
```bash
python --version
```

---

## ✨ You're All Set!

The API is now running and ready for:
- ✅ Algorithm testing
- ✅ Performance comparison
- ✅ Frontend integration
- ✅ Research projects

**Next Steps:**
1. Explore http://localhost:8000/docs
2. Run `python test_api.py`
3. Try the example datasets in `examples/`
4. Read `SUMMARY.md` for full overview

---

## 🎉 Happy Optimizing!

Questions? Check the documentation files or test the API interactively at `/docs`

