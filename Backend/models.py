from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from enum import Enum

class AlgorithmType(str, Enum):
    GREEDY = "greedy"
    DIVIDE_CONQUER = "divide_conquer"
    DYNAMIC_PROGRAMMING = "dynamic_programming"
    BACKTRACKING = "backtracking"
    BRANCH_BOUND = "branch_bound"

class TSPRequest(BaseModel):
    distance_matrix: List[List[float]] = Field(..., description="Distance matrix between cities")
    algorithm: AlgorithmType = Field(..., description="Algorithm to use")
    start_city: Optional[int] = Field(0, description="Starting city index")

class KnapsackRequest(BaseModel):
    weights: List[float] = Field(..., description="Item weights")
    values: List[float] = Field(..., description="Item values")
    capacity: float = Field(..., description="Knapsack capacity")
    algorithm: AlgorithmType = Field(..., description="Algorithm to use")

class GraphMatchingRequest(BaseModel):
    graph: List[List[int]] = Field(..., description="Adjacency matrix of the graph")
    algorithm: AlgorithmType = Field(..., description="Algorithm to use")

class PerformanceMetrics(BaseModel):
    execution_time: float = Field(..., description="Execution time in seconds")
    memory_used: float = Field(..., description="Memory used in MB")
    solution_quality: float = Field(..., description="Quality of solution (problem-specific)")
    iterations: Optional[int] = Field(None, description="Number of iterations/recursive calls")

class TSPResponse(BaseModel):
    tour: List[int] = Field(..., description="Optimal tour as list of city indices")
    total_distance: float = Field(..., description="Total distance of the tour")
    algorithm: str = Field(..., description="Algorithm used")
    metrics: PerformanceMetrics

class KnapsackResponse(BaseModel):
    selected_items: List[int] = Field(..., description="Indices of selected items")
    total_value: float = Field(..., description="Total value achieved")
    total_weight: float = Field(..., description="Total weight of selected items")
    algorithm: str = Field(..., description="Algorithm used")
    metrics: PerformanceMetrics

class GraphMatchingResponse(BaseModel):
    matching: List[tuple] = Field(..., description="Matched pairs of vertices")
    matching_size: int = Field(..., description="Size of the matching")
    algorithm: str = Field(..., description="Algorithm used")
    metrics: PerformanceMetrics

class ComparisonRequest(BaseModel):
    problem_type: str = Field(..., description="Type of problem: tsp, knapsack, or graph_matching")
    problem_data: Dict[str, Any] = Field(..., description="Problem-specific data")
    algorithms: List[AlgorithmType] = Field(..., description="Algorithms to compare")

class ComparisonResponse(BaseModel):
    problem_type: str
    results: Dict[str, Any] = Field(..., description="Results from each algorithm")
    best_algorithm: str = Field(..., description="Best performing algorithm")
    comparison_metrics: Dict[str, Any] = Field(..., description="Comparative analysis")

