# Project Structure

```
Backend/
│
├── main.py                      # FastAPI application entry point
├── config.py                    # Configuration settings
├── models.py                    # Pydantic models for API
├── utils.py                     # Utility functions
├── requirements.txt             # Python dependencies
├── start_server.bat            # Windows startup script
├── test_api.py                 # API testing script
├── .gitignore                  # Git ignore rules
│
├── README.md                   # Full documentation
├── QUICKSTART.md              # Quick start guide
└── PROJECT_STRUCTURE.md       # This file
│
├── algorithms/                 # Algorithm implementations
│   ├── __init__.py
│   ├── tsp.py                 # TSP solvers
│   ├── knapsack.py            # Knapsack solvers
│   └── graph_matching.py      # Graph matching solvers
│
├── routers/                    # API route handlers
│   ├── __init__.py
│   ├── tsp.py                 # TSP endpoints
│   ├── knapsack.py            # Knapsack endpoints
│   ├── graph_matching.py      # Matching endpoints
│   └── comparison.py          # Comparison endpoints
│
└── examples/                   # Example datasets
    ├── tsp_example.json
    ├── knapsack_example.json
    └── graph_matching_example.json
```

## Core Components

### 1. Main Application (`main.py`)
- FastAPI app initialization
- CORS middleware configuration
- Router registration
- Server startup

### 2. Configuration (`config.py`)
- Server settings (host, port)
- Algorithm limits
- Performance thresholds
- API metadata

### 3. Data Models (`models.py`)
- Request/Response schemas
- Algorithm type enums
- Performance metrics
- Pydantic validation

### 4. Utilities (`utils.py`)
- Performance measurement
- Input validation
- Quality score calculation

## Algorithm Implementations

### TSP Solver (`algorithms/tsp.py`)
**Class:** `TSPSolver`

**Methods:**
- `greedy(start)` - O(n²) nearest neighbor
- `dynamic_programming(start)` - O(2^n × n²) Held-Karp
- `backtracking(start)` - O(n!) exhaustive search
- `branch_and_bound(start)` - O(n!) with MST bounds
- `divide_and_conquer(start)` - O(n² log n) recursive

### Knapsack Solver (`algorithms/knapsack.py`)
**Class:** `KnapsackSolver`

**Methods:**
- `greedy()` - O(n log n) ratio-based
- `dynamic_programming()` - O(n × W) table-based
- `backtracking()` - O(2^n) with pruning
- `branch_and_bound()` - O(2^n) with fractional bounds
- `divide_and_conquer()` - O(n × W²) recursive

### Graph Matching Solver (`algorithms/graph_matching.py`)
**Class:** `GraphMatchingSolver`

**Methods:**
- `greedy()` - O(E) edge selection
- `dynamic_programming()` - O(2^n × E) bitmask DP
- `backtracking()` - O(2^E) exhaustive
- `branch_and_bound()` - O(2^E) with bounds
- `divide_and_conquer()` - O(V × E) partitioning

## API Endpoints

### TSP Routes (`routers/tsp.py`)
- `POST /api/tsp/solve` - Solve TSP instance
- `GET /api/tsp/algorithms` - List algorithms

### Knapsack Routes (`routers/knapsack.py`)
- `POST /api/knapsack/solve` - Solve Knapsack instance
- `GET /api/knapsack/algorithms` - List algorithms

### Graph Matching Routes (`routers/graph_matching.py`)
- `POST /api/graph-matching/solve` - Solve matching instance
- `GET /api/graph-matching/algorithms` - List algorithms

### Comparison Routes (`routers/comparison.py`)
- `POST /api/comparison/compare` - Compare algorithms
- `GET /api/comparison/metrics` - List metrics

### Root Routes (`main.py`)
- `GET /` - API information
- `GET /health` - Health check

## Data Flow

```
Client Request
    ↓
FastAPI Router
    ↓
Input Validation (Pydantic)
    ↓
Algorithm Solver Class
    ↓
Performance Measurement (utils)
    ↓
Algorithm Execution
    ↓
Result Formatting
    ↓
Response (JSON)
```

## Algorithm Selection Logic

```python
if algorithm == "greedy":
    # Fast, not optimal
    result = solver.greedy()
elif algorithm == "dynamic_programming":
    # Optimal, high memory
    if problem_size > MAX_SIZE:
        fallback to greedy
    result = solver.dynamic_programming()
elif algorithm == "backtracking":
    # Optimal, slow
    result = solver.backtracking()
elif algorithm == "branch_bound":
    # Optimal, best pruning
    result = solver.branch_and_bound()
elif algorithm == "divide_conquer":
    # Good balance
    result = solver.divide_and_conquer()
```

## Performance Measurement

All algorithms track:
- **Execution Time**: Start to finish (seconds)
- **Memory Usage**: Peak memory (MB)
- **Solution Quality**: Problem-specific value
- **Iterations**: Recursive/loop count

## Error Handling

- Input validation via Pydantic
- Size limit checks in config
- Graceful fallbacks for large instances
- HTTP exception handling
- Detailed error messages

## Testing

**Test Script** (`test_api.py`):
1. Health check
2. TSP solve test
3. Knapsack solve test
4. Graph matching solve test
5. Algorithm comparison test

**Example Data** (`examples/`):
- Small instances for quick testing
- Medium instances for comparison
- Multiple problem variants

## Extensibility

### Adding New Problem Type:
1. Create solver in `algorithms/new_problem.py`
2. Implement 5 algorithm methods
3. Add router in `routers/new_problem.py`
4. Define models in `models.py`
5. Register router in `main.py`

### Adding New Algorithm Strategy:
1. Add method to solver class
2. Update router to handle new type
3. Add to AlgorithmType enum
4. Document complexity and behavior

## Dependencies

- **FastAPI**: Web framework
- **Uvicorn**: ASGI server
- **Pydantic**: Data validation
- **Python 3.7+**: Core runtime

## Deployment Checklist

- [ ] Install dependencies
- [ ] Configure CORS origins
- [ ] Set production limits
- [ ] Update API metadata
- [ ] Test all endpoints
- [ ] Review security settings
- [ ] Set up logging
- [ ] Configure reverse proxy
- [ ] SSL/TLS certificates
- [ ] Monitor performance

## Performance Tuning

**For Better Speed:**
- Use greedy algorithms
- Reduce problem size
- Increase MAX_SIZE limits
- Optimize algorithms further

**For Better Memory:**
- Use iterative over recursive
- Clear memoization caches
- Limit concurrent requests
- Reduce MAX_MEMORY setting

**For Better Quality:**
- Use optimal algorithms
- Allow more execution time
- Use branch & bound
- Combine multiple strategies

