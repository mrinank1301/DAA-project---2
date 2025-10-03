from fastapi import APIRouter, HTTPException
from models import ComparisonRequest, ComparisonResponse, AlgorithmType
from algorithms.tsp import TSPSolver
from algorithms.knapsack import KnapsackSolver
from algorithms.graph_matching import GraphMatchingSolver
import time
import tracemalloc

router = APIRouter()

@router.post("/compare", response_model=ComparisonResponse)
async def compare_algorithms(request: ComparisonRequest):
    """Compare performance of multiple algorithms on the same problem"""
    try:
        results = {}
        problem_type = request.problem_type.lower()
        
        # Solve using each algorithm
        for algorithm in request.algorithms:
            try:
                tracemalloc.start()
                start_time = time.time()
                
                if problem_type == "tsp":
                    solver = TSPSolver(request.problem_data['distance_matrix'])
                    start_city = request.problem_data.get('start_city', 0)
                    
                    if algorithm == AlgorithmType.GREEDY:
                        result = solver.greedy(start_city)
                    elif algorithm == AlgorithmType.DYNAMIC_PROGRAMMING:
                        result = solver.dynamic_programming(start_city)
                    elif algorithm == AlgorithmType.BACKTRACKING:
                        result = solver.backtracking(start_city)
                    elif algorithm == AlgorithmType.BRANCH_BOUND:
                        result = solver.branch_and_bound(start_city)
                    elif algorithm == AlgorithmType.DIVIDE_CONQUER:
                        result = solver.divide_and_conquer(start_city)
                    
                    solution_value = result['distance']
                    
                elif problem_type == "knapsack":
                    solver = KnapsackSolver(
                        request.problem_data['weights'],
                        request.problem_data['values'],
                        request.problem_data['capacity']
                    )
                    
                    if algorithm == AlgorithmType.GREEDY:
                        result = solver.greedy()
                    elif algorithm == AlgorithmType.DYNAMIC_PROGRAMMING:
                        result = solver.dynamic_programming()
                    elif algorithm == AlgorithmType.BACKTRACKING:
                        result = solver.backtracking()
                    elif algorithm == AlgorithmType.BRANCH_BOUND:
                        result = solver.branch_and_bound()
                    elif algorithm == AlgorithmType.DIVIDE_CONQUER:
                        result = solver.divide_and_conquer()
                    
                    solution_value = result['value']
                    
                elif problem_type == "graph_matching":
                    solver = GraphMatchingSolver(request.problem_data['graph'])
                    
                    if algorithm == AlgorithmType.GREEDY:
                        result = solver.greedy()
                    elif algorithm == AlgorithmType.DYNAMIC_PROGRAMMING:
                        result = solver.dynamic_programming()
                    elif algorithm == AlgorithmType.BACKTRACKING:
                        result = solver.backtracking()
                    elif algorithm == AlgorithmType.BRANCH_BOUND:
                        result = solver.branch_and_bound()
                    elif algorithm == AlgorithmType.DIVIDE_CONQUER:
                        result = solver.divide_and_conquer()
                    
                    solution_value = result['size']
                    
                else:
                    raise HTTPException(status_code=400, detail="Invalid problem type")
                
                end_time = time.time()
                current, peak = tracemalloc.get_traced_memory()
                tracemalloc.stop()
                
                results[algorithm.value] = {
                    "solution_value": solution_value,
                    "execution_time": end_time - start_time,
                    "memory_used": peak / 1024 / 1024,
                    "iterations": result.get('iterations', 0),
                    "solution": result
                }
                
            except Exception as e:
                results[algorithm.value] = {
                    "error": str(e),
                    "execution_time": 0,
                    "memory_used": 0
                }
        
        # Determine best algorithm based on multiple criteria
        valid_results = {k: v for k, v in results.items() if 'error' not in v}
        
        if not valid_results:
            raise HTTPException(status_code=500, detail="All algorithms failed")
        
        # For minimization problems (TSP), find minimum
        # For maximization problems (Knapsack, Matching), find maximum
        if problem_type == "tsp":
            best_algorithm = min(valid_results.keys(), 
                               key=lambda k: valid_results[k]['solution_value'])
        else:
            best_algorithm = max(valid_results.keys(), 
                               key=lambda k: valid_results[k]['solution_value'])
        
        # Calculate comparative metrics
        comparison_metrics = {
            "fastest_algorithm": min(valid_results.keys(), 
                                   key=lambda k: valid_results[k]['execution_time']),
            "most_memory_efficient": min(valid_results.keys(), 
                                        key=lambda k: valid_results[k]['memory_used']),
            "solution_quality_comparison": {
                k: v['solution_value'] for k, v in valid_results.items()
            },
            "execution_time_comparison": {
                k: v['execution_time'] for k, v in valid_results.items()
            },
            "memory_usage_comparison": {
                k: v['memory_used'] for k, v in valid_results.items()
            }
        }
        
        return ComparisonResponse(
            problem_type=problem_type,
            results=results,
            best_algorithm=best_algorithm,
            comparison_metrics=comparison_metrics
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/metrics")
async def get_comparison_metrics():
    """Get information about comparison metrics"""
    return {
        "metrics": [
            {
                "name": "execution_time",
                "description": "Time taken to solve the problem (seconds)",
                "unit": "seconds"
            },
            {
                "name": "memory_used",
                "description": "Peak memory usage during execution",
                "unit": "MB"
            },
            {
                "name": "solution_quality",
                "description": "Quality of the solution (problem-specific)",
                "unit": "varies"
            },
            {
                "name": "iterations",
                "description": "Number of iterations/recursive calls",
                "unit": "count"
            }
        ]
    }

