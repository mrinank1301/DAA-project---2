from fastapi import APIRouter, HTTPException
from models import GraphMatchingRequest, GraphMatchingResponse, AlgorithmType, PerformanceMetrics
from algorithms.graph_matching import GraphMatchingSolver
import time
import tracemalloc

router = APIRouter()

@router.post("/solve", response_model=GraphMatchingResponse)
async def solve_graph_matching(request: GraphMatchingRequest):
    """Solve Maximum Matching problem using specified algorithm"""
    try:
        # Validate input
        n = len(request.graph)
        if n == 0:
            raise HTTPException(status_code=400, detail="Empty graph")
        
        for row in request.graph:
            if len(row) != n:
                raise HTTPException(status_code=400, detail="Graph adjacency matrix must be square")
        
        # Validate symmetric matrix
        for i in range(n):
            for j in range(i + 1, n):
                if request.graph[i][j] != request.graph[j][i]:
                    raise HTTPException(status_code=400, detail="Graph must be undirected (symmetric matrix)")
        
        # Create solver
        solver = GraphMatchingSolver(request.graph)
        
        # Measure performance
        tracemalloc.start()
        start_time = time.time()
        
        # Solve using specified algorithm
        if request.algorithm == AlgorithmType.GREEDY:
            result = solver.greedy()
        elif request.algorithm == AlgorithmType.DYNAMIC_PROGRAMMING:
            result = solver.dynamic_programming()
        elif request.algorithm == AlgorithmType.BACKTRACKING:
            result = solver.backtracking()
        elif request.algorithm == AlgorithmType.BRANCH_BOUND:
            result = solver.branch_and_bound()
        elif request.algorithm == AlgorithmType.DIVIDE_CONQUER:
            result = solver.divide_and_conquer()
        else:
            raise HTTPException(status_code=400, detail="Invalid algorithm type")
        
        # Stop measuring
        end_time = time.time()
        current, peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        
        # Create metrics
        metrics = PerformanceMetrics(
            execution_time=end_time - start_time,
            memory_used=peak / 1024 / 1024,
            solution_quality=result['size'],
            iterations=result.get('iterations')
        )
        
        return GraphMatchingResponse(
            matching=result['matching'],
            matching_size=result['size'],
            algorithm=request.algorithm.value,
            metrics=metrics
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/algorithms")
async def get_algorithms():
    """Get list of available Graph Matching algorithms"""
    return {
        "algorithms": [
            {
                "name": "greedy",
                "description": "Greedy maximal matching - fast approximation",
                "complexity": "O(E)",
                "optimal": False
            },
            {
                "name": "dynamic_programming",
                "description": "DP with bitmask - optimal but exponential",
                "complexity": "O(2^n * E)",
                "optimal": True
            },
            {
                "name": "backtracking",
                "description": "Exhaustive search with pruning",
                "complexity": "O(2^E)",
                "optimal": True
            },
            {
                "name": "branch_bound",
                "description": "Branch and bound with greedy bounds",
                "complexity": "O(2^E) with pruning",
                "optimal": True
            },
            {
                "name": "divide_conquer",
                "description": "Graph partitioning approach",
                "complexity": "O(V * E)",
                "optimal": False
            }
        ]
    }

