"""
Test script to verify API functionality
Run the server first: python main.py
Then run this script: python test_api.py
"""

import requests
import json

BASE_URL = "http://localhost:8000"

def test_tsp():
    """Test TSP endpoint"""
    print("\n" + "="*50)
    print("Testing TSP Solver")
    print("="*50)
    
    # Small test case
    data = {
        "distance_matrix": [
            [0, 10, 15, 20],
            [10, 0, 35, 25],
            [15, 35, 0, 30],
            [20, 25, 30, 0]
        ],
        "algorithm": "greedy",
        "start_city": 0
    }
    
    response = requests.post(f"{BASE_URL}/api/tsp/solve", json=data)
    result = response.json()
    
    print(f"Algorithm: {result['algorithm']}")
    print(f"Tour: {result['tour']}")
    print(f"Total Distance: {result['total_distance']}")
    print(f"Execution Time: {result['metrics']['execution_time']:.6f}s")
    print(f"Memory Used: {result['metrics']['memory_used']:.2f} MB")
    print(f"Iterations: {result['metrics']['iterations']}")

def test_knapsack():
    """Test Knapsack endpoint"""
    print("\n" + "="*50)
    print("Testing Knapsack Solver")
    print("="*50)
    
    data = {
        "weights": [2, 3, 4, 5, 9],
        "values": [3, 4, 8, 8, 10],
        "capacity": 20,
        "algorithm": "dynamic_programming"
    }
    
    response = requests.post(f"{BASE_URL}/api/knapsack/solve", json=data)
    result = response.json()
    
    print(f"Algorithm: {result['algorithm']}")
    print(f"Selected Items: {result['selected_items']}")
    print(f"Total Value: {result['total_value']}")
    print(f"Total Weight: {result['total_weight']}")
    print(f"Execution Time: {result['metrics']['execution_time']:.6f}s")
    print(f"Memory Used: {result['metrics']['memory_used']:.2f} MB")

def test_graph_matching():
    """Test Graph Matching endpoint"""
    print("\n" + "="*50)
    print("Testing Graph Matching Solver")
    print("="*50)
    
    data = {
        "graph": [
            [0, 1, 1, 0, 0],
            [1, 0, 1, 1, 0],
            [1, 1, 0, 1, 1],
            [0, 1, 1, 0, 1],
            [0, 0, 1, 1, 0]
        ],
        "algorithm": "branch_bound"
    }
    
    response = requests.post(f"{BASE_URL}/api/graph-matching/solve", json=data)
    result = response.json()
    
    print(f"Algorithm: {result['algorithm']}")
    print(f"Matching: {result['matching']}")
    print(f"Matching Size: {result['matching_size']}")
    print(f"Execution Time: {result['metrics']['execution_time']:.6f}s")
    print(f"Memory Used: {result['metrics']['memory_used']:.2f} MB")

def test_comparison():
    """Test algorithm comparison"""
    print("\n" + "="*50)
    print("Testing Algorithm Comparison")
    print("="*50)
    
    data = {
        "problem_type": "tsp",
        "problem_data": {
            "distance_matrix": [
                [0, 10, 15, 20],
                [10, 0, 35, 25],
                [15, 35, 0, 30],
                [20, 25, 30, 0]
            ],
            "start_city": 0
        },
        "algorithms": ["greedy", "dynamic_programming", "branch_bound"]
    }
    
    response = requests.post(f"{BASE_URL}/api/comparison/compare", json=data)
    result = response.json()
    
    print(f"Problem Type: {result['problem_type']}")
    print(f"Best Algorithm: {result['best_algorithm']}")
    print(f"Fastest Algorithm: {result['comparison_metrics']['fastest_algorithm']}")
    print(f"Most Memory Efficient: {result['comparison_metrics']['most_memory_efficient']}")
    
    print("\nDetailed Results:")
    for algo, metrics in result['results'].items():
        if 'error' not in metrics:
            print(f"  {algo}:")
            print(f"    Distance: {metrics['solution_value']}")
            print(f"    Time: {metrics['execution_time']:.6f}s")
            print(f"    Memory: {metrics['memory_used']:.2f} MB")

def test_health():
    """Test health endpoint"""
    response = requests.get(f"{BASE_URL}/health")
    print(f"\nHealth Check: {response.json()}")

if __name__ == "__main__":
    try:
        # Test health first
        test_health()
        
        # Run all tests
        test_tsp()
        test_knapsack()
        test_graph_matching()
        test_comparison()
        
        print("\n" + "="*50)
        print("All tests completed successfully!")
        print("="*50)
        
    except requests.exceptions.ConnectionError:
        print("\nError: Could not connect to the API server.")
        print("Please make sure the server is running:")
        print("  python main.py")
    except Exception as e:
        print(f"\nError: {e}")

