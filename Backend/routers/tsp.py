from fastapi import APIRouter, HTTPException
from models import TSPRequest, TSPResponse, AlgorithmType, PerformanceMetrics
from algorithms.tsp import TSPSolver
from utils import measure_performance
import time
import tracemalloc

router = APIRouter()

@router.post("/solve", response_model=TSPResponse)
async def solve_tsp(request: TSPRequest):
    """Solve TSP using specified algorithm"""
    try:
        # Validate input
        n = len(request.distance_matrix)
        if n == 0:
            raise HTTPException(status_code=400, detail="Empty distance matrix")
        
        for row in request.distance_matrix:
            if len(row) != n:
                raise HTTPException(status_code=400, detail="Distance matrix must be square")
        
        if request.start_city < 0 or request.start_city >= n:
            raise HTTPException(status_code=400, detail="Invalid start city")
        
        # Create solver
        solver = TSPSolver(request.distance_matrix)
        
        # Measure performance
        tracemalloc.start()
        start_time = time.time()
        
        # Solve using specified algorithm
        if request.algorithm == AlgorithmType.GREEDY:
            result = solver.greedy(request.start_city)
        elif request.algorithm == AlgorithmType.DYNAMIC_PROGRAMMING:
            result = solver.dynamic_programming(request.start_city)
        elif request.algorithm == AlgorithmType.BACKTRACKING:
            result = solver.backtracking(request.start_city)
        elif request.algorithm == AlgorithmType.BRANCH_BOUND:
            result = solver.branch_and_bound(request.start_city)
        elif request.algorithm == AlgorithmType.DIVIDE_CONQUER:
            result = solver.divide_and_conquer(request.start_city)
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
            solution_quality=result['distance'],
            iterations=result.get('iterations')
        )
        
        return TSPResponse(
            tour=result['tour'],
            total_distance=result['distance'],
            algorithm=request.algorithm.value,
            metrics=metrics
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/algorithms")
async def get_algorithms():
    """Get list of available TSP algorithms"""
    return {
        "algorithms": [
            {
                "name": "greedy",
                "description": "Greedy nearest neighbor heuristic - fast but not optimal",
                "complexity": "O(n²)",
                "optimal": False
            },
            {
                "name": "dynamic_programming",
                "description": "Held-Karp algorithm - optimal but exponential time",
                "complexity": "O(2^n * n²)",
                "optimal": True
            },
            {
                "name": "backtracking",
                "description": "Exhaustive search with pruning",
                "complexity": "O(n!)",
                "optimal": True
            },
            {
                "name": "branch_bound",
                "description": "Branch and bound with MST lower bounds",
                "complexity": "O(n!) with pruning",
                "optimal": True
            },
            {
                "name": "divide_conquer",
                "description": "Divide and conquer approach",
                "complexity": "O(n² log n)",
                "optimal": False
            }
        ]
    }

