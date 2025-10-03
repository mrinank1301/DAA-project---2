# Quick Start Guide

## Installation & Setup

### Windows
1. Double-click `start_server.bat`
   - This will create a virtual environment
   - Install all dependencies
   - Start the server

### Manual Setup
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start server
python main.py
```

## Access the API

Once the server is running:
- **API Base URL**: http://localhost:8000
- **Interactive Documentation**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

## Quick Test

Run the test script to verify everything works:
```bash
python test_api.py
```

## Example Requests

### 1. Solve TSP with Greedy Algorithm

**cURL:**
```bash
curl -X POST "http://localhost:8000/api/tsp/solve" \
  -H "Content-Type: application/json" \
  -d '{
    "distance_matrix": [[0,10,15],[10,0,20],[15,20,0]],
    "algorithm": "greedy",
    "start_city": 0
  }'
```

**Python:**
```python
import requests

response = requests.post(
    "http://localhost:8000/api/tsp/solve",
    json={
        "distance_matrix": [[0,10,15],[10,0,20],[15,20,0]],
        "algorithm": "greedy",
        "start_city": 0
    }
)
print(response.json())
```

### 2. Solve Knapsack with Dynamic Programming

**cURL:**
```bash
curl -X POST "http://localhost:8000/api/knapsack/solve" \
  -H "Content-Type: application/json" \
  -d '{
    "weights": [2,3,4,5],
    "values": [3,4,5,6],
    "capacity": 8,
    "algorithm": "dynamic_programming"
  }'
```

**Python:**
```python
import requests

response = requests.post(
    "http://localhost:8000/api/knapsack/solve",
    json={
        "weights": [2,3,4,5],
        "values": [3,4,5,6],
        "capacity": 8,
        "algorithm": "dynamic_programming"
    }
)
print(response.json())
```

### 3. Solve Graph Matching with Branch & Bound

**cURL:**
```bash
curl -X POST "http://localhost:8000/api/graph-matching/solve" \
  -H "Content-Type: application/json" \
  -d '{
    "graph": [[0,1,1,0],[1,0,1,1],[1,1,0,1],[0,1,1,0]],
    "algorithm": "branch_bound"
  }'
```

**Python:**
```python
import requests

response = requests.post(
    "http://localhost:8000/api/graph-matching/solve",
    json={
        "graph": [[0,1,1,0],[1,0,1,1],[1,1,0,1],[0,1,1,0]],
        "algorithm": "branch_bound"
    }
)
print(response.json())
```

### 4. Compare Multiple Algorithms

**cURL:**
```bash
curl -X POST "http://localhost:8000/api/comparison/compare" \
  -H "Content-Type: application/json" \
  -d '{
    "problem_type": "tsp",
    "problem_data": {
      "distance_matrix": [[0,10,15],[10,0,20],[15,20,0]],
      "start_city": 0
    },
    "algorithms": ["greedy", "dynamic_programming", "branch_bound"]
  }'
```

**Python:**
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
print(response.json())
```

## Using Example Data

Example datasets are provided in the `examples/` folder:
- `tsp_example.json` - TSP instances
- `knapsack_example.json` - Knapsack instances
- `graph_matching_example.json` - Graph matching instances

Load and use them:
```python
import json
import requests

# Load example
with open('examples/tsp_example.json') as f:
    examples = json.load(f)

# Use small instance
response = requests.post(
    "http://localhost:8000/api/tsp/solve",
    json=examples['small_instance']
)
print(response.json())
```

## Available Algorithms

All problems support these 5 algorithms:
- `greedy` - Fast heuristic (not optimal)
- `dynamic_programming` - Optimal (high memory)
- `backtracking` - Optimal (slow for large instances)
- `branch_bound` - Optimal (best pruning)
- `divide_conquer` - Good balance

## Interactive API Exploration

1. Go to http://localhost:8000/docs
2. Click on any endpoint
3. Click "Try it out"
4. Fill in the example data
5. Click "Execute"
6. View the response

## Configuration

Edit `config.py` to customize:
- Server host and port
- Algorithm size limits
- Memory and time limits
- CORS settings

## Troubleshooting

### Server won't start
- Check if port 8000 is in use
- Verify Python version (3.7+ required)
- Make sure all dependencies are installed

### Slow performance
- Large problem instances take time
- Use greedy algorithm for quick results
- Adjust limits in `config.py`

### Import errors
- Make sure you're in the Backend directory
- Activate the virtual environment
- Reinstall dependencies

## Next Steps

1. Try the interactive documentation at `/docs`
2. Run `test_api.py` to see all features
3. Load example datasets from `examples/`
4. Read the full `README.md` for details
5. Integrate with your frontend application

