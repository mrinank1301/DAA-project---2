from fastapi import APIRouter, HTTPException
from models import KnapsackRequest, KnapsackResponse, AlgorithmType, PerformanceMetrics
from algorithms.knapsack import KnapsackSolver
import time
import tracemalloc

router = APIRouter()

@router.post("/solve", response_model=KnapsackResponse)
async def solve_knapsack(request: KnapsackRequest):
    """Solve Knapsack problem using specified algorithm"""
    try:
        # Validate input
        if len(request.weights) != len(request.values):
            raise HTTPException(status_code=400, detail="Weights and values must have same length")
        
        if request.capacity <= 0:
            raise HTTPException(status_code=400, detail="Capacity must be positive")
        
        if any(w <= 0 for w in request.weights):
            raise HTTPException(status_code=400, detail="All weights must be positive")
        
        # Create solver
        solver = KnapsackSolver(request.weights, request.values, request.capacity)
        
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
            solution_quality=result['value'],
            iterations=result.get('iterations')
        )
        
        return KnapsackResponse(
            selected_items=result['selected'],
            total_value=result['value'],
            total_weight=result['weight'],
            algorithm=request.algorithm.value,
            metrics=metrics
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/algorithms")
async def get_algorithms():
    """Get list of available Knapsack algorithms"""
    return {
        "algorithms": [
            {
                "name": "greedy",
                "description": "Greedy algorithm based on value-to-weight ratio",
                "complexity": "O(n log n)",
                "optimal": False
            },
            {
                "name": "dynamic_programming",
                "description": "Classic DP solution for 0/1 Knapsack",
                "complexity": "O(n * W)",
                "optimal": True
            },
            {
                "name": "backtracking",
                "description": "Exhaustive search with bound pruning",
                "complexity": "O(2^n) with pruning",
                "optimal": True
            },
            {
                "name": "branch_bound",
                "description": "Branch and bound with fractional bounds",
                "complexity": "O(2^n) with aggressive pruning",
                "optimal": True
            },
            {
                "name": "divide_conquer",
                "description": "Divide and conquer with capacity splitting",
                "complexity": "O(n * W²)",
                "optimal": True
            }
        ]
    }

