# Features & Capabilities

## Overview

This FastAPI backend provides a comprehensive framework for solving three classic combinatorial optimization problems using five different algorithmic strategies, with complete performance tracking and comparison capabilities.

## Problems Supported

### 1. Traveling Salesman Problem (TSP)
**Description**: Find the shortest route that visits all cities exactly once and returns to the starting city.

**Input**: 
- Distance matrix (n×n)
- Starting city index

**Output**:
- Optimal tour sequence
- Total distance
- Performance metrics

**Applications**:
- Logistics and route planning
- PCB drilling optimization
- DNA sequencing
- Circuit board testing

### 2. 0/1 Knapsack Problem
**Description**: Maximize the total value of items in a knapsack without exceeding weight capacity.

**Input**:
- Item weights array
- Item values array
- Knapsack capacity

**Output**:
- Selected item indices
- Total value achieved
- Total weight used
- Performance metrics

**Applications**:
- Resource allocation
- Budget optimization
- Cargo loading
- Portfolio selection

### 3. Maximum Graph Matching
**Description**: Find the maximum set of edges with no common vertices in an undirected graph.

**Input**:
- Adjacency matrix (n×n)

**Output**:
- Matched vertex pairs
- Matching size
- Performance metrics

**Applications**:
- Job assignments
- Network flow problems
- Bipartite matching
- Scheduling problems

## Algorithms Implemented

### 1. Greedy Heuristics
**Philosophy**: Make locally optimal choices

**Characteristics**:
- Fastest execution
- Low memory usage
- Not guaranteed optimal
- Good approximation

**Best For**:
- Large problem instances
- Real-time requirements
- Quick approximations
- Initial solutions

**Complexity**:
- TSP: O(n²)
- Knapsack: O(n log n)
- Matching: O(E)

### 2. Dynamic Programming
**Philosophy**: Solve overlapping subproblems optimally

**Characteristics**:
- Guaranteed optimal
- High memory usage
- Exponential time (TSP)
- Polynomial time (Knapsack)

**Best For**:
- Small to medium instances
- When optimality required
- Problems with structure
- Memoization benefits

**Complexity**:
- TSP: O(2^n × n²) - Held-Karp
- Knapsack: O(n × W)
- Matching: O(2^n × E)

### 3. Backtracking
**Philosophy**: Exhaustive search with pruning

**Characteristics**:
- Guaranteed optimal
- Memory efficient
- Can be slow
- Good pruning potential

**Best For**:
- Small instances
- Constraint satisfaction
- When memory limited
- Finding all solutions

**Complexity**:
- TSP: O(n!)
- Knapsack: O(2^n)
- Matching: O(2^E)

### 4. Branch and Bound
**Philosophy**: Systematic search with bounds

**Characteristics**:
- Guaranteed optimal
- Aggressive pruning
- Better than backtracking
- Uses problem structure

**Best For**:
- Medium instances
- When optimality critical
- Good bound functions
- Integer programming

**Complexity**:
- TSP: O(n!) with pruning
- Knapsack: O(2^n) with pruning
- Matching: O(2^E) with pruning

### 5. Divide and Conquer
**Philosophy**: Break into smaller subproblems

**Characteristics**:
- Balanced performance
- Recursive structure
- Not always optimal
- Parallelizable

**Best For**:
- Medium to large instances
- Structured problems
- Distributed computing
- Hierarchical problems

**Complexity**:
- TSP: O(n² log n)
- Knapsack: O(n × W²)
- Matching: O(V × E)

## Performance Metrics

### 1. Execution Time
**Measurement**: Wall-clock time in seconds
**Use**: Algorithm speed comparison
**Range**: 0.001s to 30s (configurable)

### 2. Memory Usage
**Measurement**: Peak memory in MB
**Use**: Resource consumption
**Range**: 0.1 MB to 512 MB (configurable)

### 3. Solution Quality
**Measurement**: Objective function value
- TSP: Total tour distance (minimize)
- Knapsack: Total value (maximize)
- Matching: Matching size (maximize)

### 4. Iterations
**Measurement**: Recursive calls / loop iterations
**Use**: Algorithm behavior analysis
**Insights**: Pruning effectiveness

## API Features

### Request/Response
- **Format**: JSON
- **Validation**: Automatic via Pydantic
- **Error Handling**: Descriptive HTTP exceptions
- **Documentation**: Auto-generated OpenAPI

### Performance Tracking
- **Automatic**: All algorithms measured
- **Granular**: Multiple metrics per run
- **Comparative**: Side-by-side comparison
- **Real-time**: Instant feedback

### Comparison Mode
- **Multi-Algorithm**: Run multiple approaches
- **Best Selection**: Automatic winner
- **Detailed Analysis**: Full metric breakdown
- **Flexible**: Any problem type

### Interactive Documentation
- **Swagger UI**: `/docs` endpoint
- **ReDoc**: `/redoc` endpoint
- **Try It Out**: Live testing
- **Schema Explorer**: Model inspection

## Advanced Features

### 1. Automatic Fallbacks
Large problem instances automatically fall back to faster algorithms:
- TSP > 20 cities → Greedy
- Knapsack > 30 items → Greedy
- Matching > 20 vertices → Greedy

### 2. Smart Pruning
Branch and bound uses problem-specific bounds:
- TSP: MST lower bounds
- Knapsack: Fractional relaxation
- Matching: Greedy upper bounds

### 3. Configurable Limits
Customize via `config.py`:
- Maximum problem sizes
- Execution time limits
- Memory constraints
- Algorithm selection

### 4. CORS Support
Full cross-origin support for frontend integration:
- Configurable origins
- All HTTP methods
- Credential support
- Custom headers

### 5. Example Datasets
Pre-built examples in `examples/`:
- Small instances (quick tests)
- Medium instances (comparisons)
- Multiple variants (diverse testing)

## Real-World Applications

### TSP Applications
1. **Delivery Routes**: Optimize package delivery
2. **Manufacturing**: PCB drilling sequences
3. **Genomics**: DNA fragment assembly
4. **Telecommunications**: Network routing

### Knapsack Applications
1. **Resource Allocation**: Budget distribution
2. **Cargo Loading**: Ship/airplane loading
3. **Investment**: Portfolio optimization
4. **Project Selection**: Maximize ROI

### Matching Applications
1. **Job Assignment**: Workers to tasks
2. **Network Design**: Pairing problems
3. **Dating Apps**: User matching
4. **Scheduling**: Resource allocation

## Integration Examples

### With React Frontend
```javascript
const response = await fetch('http://localhost:8000/api/tsp/solve', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    distance_matrix: [[0,10,15],[10,0,20],[15,20,0]],
    algorithm: 'greedy',
    start_city: 0
  })
});
const data = await response.json();
```

### With Python Client
```python
import requests

response = requests.post(
    'http://localhost:8000/api/comparison/compare',
    json={
        'problem_type': 'knapsack',
        'problem_data': {...},
        'algorithms': ['greedy', 'dynamic_programming']
    }
)
results = response.json()
```

### With cURL
```bash
curl -X POST http://localhost:8000/api/graph-matching/solve \
  -H "Content-Type: application/json" \
  -d '{"graph": [[0,1],[1,0]], "algorithm": "branch_bound"}'
```

## Performance Characteristics

### Scalability
- **Small (n < 10)**: All algorithms work well
- **Medium (10 < n < 20)**: Optimal algorithms viable
- **Large (n > 20)**: Use heuristics

### Speed vs Quality Trade-off
| Priority | Algorithm | Quality | Speed |
|----------|-----------|---------|-------|
| Speed | Greedy | ~70-90% | Fastest |
| Balanced | Divide & Conquer | ~80-95% | Fast |
| Quality | Branch & Bound | 100% | Slowest |

### Memory Requirements
- **Greedy**: O(n) - Minimal
- **Divide & Conquer**: O(n log n) - Low
- **Backtracking**: O(n) - Low
- **Branch & Bound**: O(n²) - Medium
- **Dynamic Programming**: O(2^n) - High

## Extensibility

### Easy to Add:
- New problem types
- New algorithms
- Custom heuristics
- Additional metrics
- Visualization endpoints

### Modular Design:
- Separate algorithm implementations
- Independent routers
- Pluggable solvers
- Configurable behavior

## Testing & Validation

### Input Validation
- Matrix dimensions
- Value ranges
- Type checking
- Constraint verification

### Output Validation
- Solution feasibility
- Objective calculation
- Metric accuracy
- Format consistency

### Test Coverage
- Unit tests for algorithms
- Integration tests for API
- Example dataset verification
- Performance benchmarks

## Future Enhancements

### Planned Features
1. More problem types (Graph Coloring, Set Cover)
2. Parallel algorithm execution
3. Visualization endpoints
4. Machine learning integration
5. Real-world dataset support
6. Performance profiling dashboard
7. Algorithm parameter tuning
8. Batch processing endpoints

### Research Opportunities
1. Hybrid algorithms
2. Metaheuristics (GA, SA)
3. Approximation algorithms
4. Online algorithms
5. Quantum algorithms

## Conclusion

This backend provides a production-ready, extensible framework for combinatorial optimization with:
- ✅ Multiple algorithms per problem
- ✅ Comprehensive performance tracking
- ✅ Easy-to-use REST API
- ✅ Automatic documentation
- ✅ Example datasets
- ✅ Configuration flexibility
- ✅ Real-world applicability

