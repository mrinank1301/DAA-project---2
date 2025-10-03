"""
Configuration settings for the API
"""

# Server Configuration
HOST = "0.0.0.0"
PORT = 8000
RELOAD = True

# CORS Settings
CORS_ORIGINS = ["*"]  # In production, specify exact origins
CORS_ALLOW_CREDENTIALS = True
CORS_ALLOW_METHODS = ["*"]
CORS_ALLOW_HEADERS = ["*"]

# Algorithm Limits
MAX_TSP_SIZE_FOR_OPTIMAL = 15  # Maximum cities for optimal algorithms
MAX_KNAPSACK_SIZE_FOR_OPTIMAL = 30  # Maximum items for optimal algorithms
MAX_GRAPH_SIZE_FOR_OPTIMAL = 20  # Maximum vertices for optimal algorithms

# Performance Settings
MAX_EXECUTION_TIME = 30  # Maximum execution time in seconds
MAX_MEMORY_MB = 512  # Maximum memory usage in MB

# Logging
LOG_LEVEL = "INFO"
LOG_FORMAT = "%(asctime)s - %(name)s - %(levelname)s - %(message)s"

# API Metadata
API_TITLE = "Combinatorial Optimization API"
API_DESCRIPTION = """
Multi-Strategy Approach for solving combinatorial optimization problems including:
- Traveling Salesman Problem (TSP)
- 0/1 Knapsack Problem
- Maximum Graph Matching

Each problem can be solved using multiple algorithms:
- Greedy Heuristics
- Dynamic Programming
- Backtracking
- Branch and Bound
- Divide and Conquer
"""
API_VERSION = "1.0.0"
API_CONTACT = {
    "name": "DAA Project Team",
    "email": "daa-project@example.com"
}

