# Combinatorial Optimization API

A comprehensive FastAPI backend for solving combinatorial optimization problems using multiple algorithmic strategies.

## Features

### Supported Problems
1. **Traveling Salesman Problem (TSP)** - Find the shortest tour visiting all cities
2. **0/1 Knapsack Problem** - Maximize value within weight capacity
3. **Maximum Matching** - Find maximum matching in a graph

### Algorithms Implemented

Each problem can be solved using 5 different approaches:

#### 1. Greedy Heuristics
- **TSP**: Nearest neighbor algorithm
- **Knapsack**: Value-to-weight ratio sorting
- **Matching**: Greedy edge selection
- **Pros**: Fast, O(n²) or better
- **Cons**: Not optimal

#### 2. Dynamic Programming
- **TSP**: Held-Karp algorithm with memoization
- **Knapsack**: Classic DP table approach
- **Matching**: Bitmask DP
- **Pros**: Optimal solutions
- **Cons**: High memory usage, exponential time for TSP

#### 3. Backtracking
- **All Problems**: Exhaustive search with pruning
- **Pros**: Optimal, works on all problem sizes
- **Cons**: Slow for large instances

#### 4. Branch and Bound
- **All Problems**: Intelligent pruning with bounds
- **Pros**: Optimal with better pruning than backtracking
- **Cons**: Still exponential in worst case

#### 5. Divide and Conquer
- **All Problems**: Problem decomposition strategies
- **Pros**: Better than greedy, reasonable performance
- **Cons**: Not always optimal

## Installation

```bash
cd Backend
pip install -r requirements.txt
```

## Running the Server

```bash
python main.py
```

Or using uvicorn directly:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### TSP Endpoints

#### POST `/api/tsp/solve`
Solve TSP instance

**Request Body:**
```json
{
  "distance_matrix": [[0, 10, 15], [10, 0, 20], [15, 20, 0]],
  "algorithm": "greedy",
  "start_city": 0
}
```

**Response:**
```json
{
  "tour": [0, 1, 2],
  "total_distance": 45.0,
  "algorithm": "greedy",
  "metrics": {
    "execution_time": 0.001,
    "memory_used": 0.5,
    "solution_quality": 45.0,
    "iterations": 3
  }
}
```

#### GET `/api/tsp/algorithms`
List available TSP algorithms

### Knapsack Endpoints

#### POST `/api/knapsack/solve`
Solve Knapsack instance

**Request Body:**
```json
{
  "weights": [2, 3, 4, 5],
  "values": [3, 4, 5, 6],
  "capacity": 8,
  "algorithm": "dynamic_programming"
}
```

**Response:**
```json
{
  "selected_items": [0, 1, 2],
  "total_value": 12.0,
  "total_weight": 9.0,
  "algorithm": "dynamic_programming",
  "metrics": {
    "execution_time": 0.005,
    "memory_used": 1.2,
    "solution_quality": 12.0,
    "iterations": 32
  }
}
```

#### GET `/api/knapsack/algorithms`
List available Knapsack algorithms

### Graph Matching Endpoints

#### POST `/api/graph-matching/solve`
Solve Maximum Matching

**Request Body:**
```json
{
  "graph": [[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 1, 0]],
  "algorithm": "branch_bound"
}
```

**Response:**
```json
{
  "matching": [[0, 1], [2, 3]],
  "matching_size": 2,
  "algorithm": "branch_bound",
  "metrics": {
    "execution_time": 0.003,
    "memory_used": 0.8,
    "solution_quality": 2,
    "iterations": 15
  }
}
```

#### GET `/api/graph-matching/algorithms`
List available Matching algorithms

### Comparison Endpoints

#### POST `/api/comparison/compare`
Compare multiple algorithms on the same problem

**Request Body:**
```json
{
  "problem_type": "tsp",
  "problem_data": {
    "distance_matrix": [[0, 10, 15], [10, 0, 20], [15, 20, 0]],
    "start_city": 0
  },
  "algorithms": ["greedy", "dynamic_programming", "branch_bound"]
}
```

**Response:**
```json
{
  "problem_type": "tsp",
  "results": {
    "greedy": {
      "solution_value": 45.0,
      "execution_time": 0.001,
      "memory_used": 0.5,
      "iterations": 3
    },
    "dynamic_programming": {
      "solution_value": 45.0,
      "execution_time": 0.005,
      "memory_used": 1.2,
      "iterations": 8
    }
  },
  "best_algorithm": "greedy",
  "comparison_metrics": {
    "fastest_algorithm": "greedy",
    "most_memory_efficient": "greedy",
    "solution_quality_comparison": {...},
    "execution_time_comparison": {...},
    "memory_usage_comparison": {...}
  }
}
```

#### GET `/api/comparison/metrics`
Get information about comparison metrics

## Algorithm Types

Use these values in the `algorithm` field:
- `greedy` - Greedy heuristics
- `dynamic_programming` - Dynamic programming with memoization
- `backtracking` - Backtracking with pruning
- `branch_bound` - Branch and bound
- `divide_conquer` - Divide and conquer

## Performance Metrics

Each solution includes:
- **execution_time**: Time in seconds
- **memory_used**: Peak memory in MB
- **solution_quality**: Problem-specific quality measure
- **iterations**: Number of iterations/recursive calls

## Example Usage with Python

```python
import requests

# Solve TSP
response = requests.post(
    "http://localhost:8000/api/tsp/solve",
    json={
        "distance_matrix": [[0, 10, 15], [10, 0, 20], [15, 20, 0]],
        "algorithm": "greedy",
        "start_city": 0
    }
)
print(response.json())

# Compare algorithms
response = requests.post(
    "http://localhost:8000/api/comparison/compare",
    json={
        "problem_type": "knapsack",
        "problem_data": {
            "weights": [2, 3, 4, 5],
            "values": [3, 4, 5, 6],
            "capacity": 8
        },
        "algorithms": ["greedy", "dynamic_programming", "branch_bound"]
    }
)
print(response.json())
```

## Project Structure

```
Backend/
├── main.py                 # FastAPI application entry point
├── models.py              # Pydantic models for requests/responses
├── utils.py               # Utility functions
├── requirements.txt       # Python dependencies
├── algorithms/
│   ├── tsp.py            # TSP solver implementations
│   ├── knapsack.py       # Knapsack solver implementations
│   └── graph_matching.py # Graph matching implementations
└── routers/
    ├── tsp.py            # TSP API endpoints
    ├── knapsack.py       # Knapsack API endpoints
    ├── graph_matching.py # Matching API endpoints
    └── comparison.py     # Comparison API endpoints
```

## Algorithm Complexity Summary

| Algorithm | TSP | Knapsack | Matching |
|-----------|-----|----------|----------|
| Greedy | O(n²) | O(n log n) | O(E) |
| Dynamic Programming | O(2^n × n²) | O(n × W) | O(2^n × E) |
| Backtracking | O(n!) | O(2^n) | O(2^E) |
| Branch & Bound | O(n!)* | O(2^n)* | O(2^E)* |
| Divide & Conquer | O(n² log n) | O(n × W²) | O(V × E) |

*With pruning, often much faster in practice

## Notes

- For large problem instances (n > 15-20), optimal algorithms may timeout
- The API automatically falls back to greedy for very large instances
- All graph inputs should use adjacency matrices
- Distance matrices for TSP should be symmetric for undirected graphs

## Future Enhancements

- Add more problems (Graph Coloring, Set Cover, etc.)
- Implement parallel algorithm execution
- Add visualization endpoints
- Support for custom heuristics
- Real-world dataset integration
- Performance profiling dashboard

## License

MIT License

