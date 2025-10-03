import time
import tracemalloc
from functools import wraps
from typing import Callable, Tuple, Any
from models import PerformanceMetrics

def measure_performance(func: Callable) -> Callable:
    """Decorator to measure execution time and memory usage of a function"""
    @wraps(func)
    def wrapper(*args, **kwargs) -> Tuple[Any, PerformanceMetrics]:
        # Start measuring
        tracemalloc.start()
        start_time = time.time()
        
        # Execute function
        result = func(*args, **kwargs)
        
        # Stop measuring
        end_time = time.time()
        current, peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        
        # Calculate metrics
        execution_time = end_time - start_time
        memory_used = peak / 1024 / 1024  # Convert to MB
        
        # Extract solution quality based on result type
        solution_quality = 0.0
        iterations = None
        
        if isinstance(result, dict):
            solution_quality = result.get('quality', 0.0)
            iterations = result.get('iterations', None)
        
        metrics = PerformanceMetrics(
            execution_time=execution_time,
            memory_used=memory_used,
            solution_quality=solution_quality,
            iterations=iterations
        )
        
        return result, metrics
    
    return wrapper

def calculate_quality_score(optimal_value: float, achieved_value: float) -> float:
    """Calculate quality score as percentage of optimal solution"""
    if optimal_value == 0:
        return 100.0
    return (achieved_value / optimal_value) * 100.0

def validate_distance_matrix(matrix: list) -> bool:
    """Validate if distance matrix is square and symmetric"""
    n = len(matrix)
    if n == 0:
        return False
    
    for row in matrix:
        if len(row) != n:
            return False
    
    # Check symmetry (optional for directed graphs)
    for i in range(n):
        for j in range(i + 1, n):
            if matrix[i][j] != matrix[j][i]:
                return False
    
    return True

def validate_knapsack_input(weights: list, values: list, capacity: float) -> bool:
    """Validate knapsack problem input"""
    if len(weights) != len(values):
        return False
    if capacity <= 0:
        return False
    if any(w <= 0 for w in weights):
        return False
    if any(v < 0 for v in values):
        return False
    return True

