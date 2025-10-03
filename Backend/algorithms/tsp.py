import math
import sys
from typing import List, Tuple, Dict
from itertools import permutations

class TSPSolver:
    """Collection of TSP solving algorithms"""
    
    def __init__(self, distance_matrix: List[List[float]]):
        self.distance_matrix = distance_matrix
        self.n = len(distance_matrix)
        self.iterations = 0
    
    def calculate_tour_distance(self, tour: List[int]) -> float:
        """Calculate total distance of a tour"""
        distance = 0
        for i in range(len(tour) - 1):
            distance += self.distance_matrix[tour[i]][tour[i + 1]]
        distance += self.distance_matrix[tour[-1]][tour[0]]  # Return to start
        return distance
    
    def greedy(self, start: int = 0) -> Dict:
        """Greedy nearest neighbor heuristic"""
        self.iterations = 0
        tour = [start]
        unvisited = set(range(self.n))
        unvisited.remove(start)
        
        current = start
        while unvisited:
            self.iterations += 1
            # Find nearest unvisited city
            nearest = min(unvisited, key=lambda city: self.distance_matrix[current][city])
            tour.append(nearest)
            unvisited.remove(nearest)
            current = nearest
        
        total_distance = self.calculate_tour_distance(tour)
        return {
            'tour': tour,
            'distance': total_distance,
            'iterations': self.iterations,
            'quality': total_distance
        }
    
    def dynamic_programming(self, start: int = 0) -> Dict:
        """DP approach using Held-Karp algorithm (optimal but O(2^n * n^2))"""
        if self.n > 20:
            # Fall back to greedy for large instances
            return self.greedy(start)
        
        self.iterations = 0
        # memo[mask][i] = min cost to visit all cities in mask ending at city i
        memo = {}
        
        def dp(mask: int, pos: int) -> float:
            self.iterations += 1
            if mask == (1 << self.n) - 1:
                # All cities visited, return to start
                return self.distance_matrix[pos][start]
            
            if (mask, pos) in memo:
                return memo[(mask, pos)]
            
            min_cost = float('inf')
            for city in range(self.n):
                if not (mask & (1 << city)):  # City not visited
                    new_mask = mask | (1 << city)
                    cost = self.distance_matrix[pos][city] + dp(new_mask, city)
                    min_cost = min(min_cost, cost)
            
            memo[(mask, pos)] = min_cost
            return min_cost
        
        # Calculate minimum distance
        initial_mask = 1 << start
        min_distance = dp(initial_mask, start)
        
        # Reconstruct path
        tour = [start]
        mask = initial_mask
        current = start
        
        while mask != (1 << self.n) - 1:
            best_next = -1
            best_cost = float('inf')
            
            for city in range(self.n):
                if not (mask & (1 << city)):
                    new_mask = mask | (1 << city)
                    cost = self.distance_matrix[current][city] + memo.get((new_mask, city), 0)
                    if cost < best_cost:
                        best_cost = cost
                        best_next = city
            
            tour.append(best_next)
            mask |= (1 << best_next)
            current = best_next
        
        return {
            'tour': tour,
            'distance': min_distance,
            'iterations': self.iterations,
            'quality': min_distance
        }
    
    def backtracking(self, start: int = 0) -> Dict:
        """Backtracking with pruning"""
        self.iterations = 0
        best_tour = None
        best_distance = float('inf')
        
        def backtrack(tour: List[int], current_distance: float, unvisited: set):
            nonlocal best_tour, best_distance
            self.iterations += 1
            
            if not unvisited:
                # Complete the tour by returning to start
                total = current_distance + self.distance_matrix[tour[-1]][start]
                if total < best_distance:
                    best_distance = total
                    best_tour = tour[:]
                return
            
            # Pruning: if current distance already exceeds best, stop
            if current_distance >= best_distance:
                return
            
            current = tour[-1]
            for city in list(unvisited):
                tour.append(city)
                unvisited.remove(city)
                
                backtrack(
                    tour,
                    current_distance + self.distance_matrix[current][city],
                    unvisited
                )
                
                tour.pop()
                unvisited.add(city)
        
        # For large instances, limit search
        if self.n > 15:
            return self.greedy(start)
        
        initial_unvisited = set(range(self.n))
        initial_unvisited.remove(start)
        backtrack([start], 0, initial_unvisited)
        
        return {
            'tour': best_tour if best_tour else [start],
            'distance': best_distance if best_distance != float('inf') else 0,
            'iterations': self.iterations,
            'quality': best_distance if best_distance != float('inf') else 0
        }
    
    def branch_and_bound(self, start: int = 0) -> Dict:
        """Branch and bound with MST lower bound"""
        self.iterations = 0
        
        def calculate_lower_bound(tour: List[int], unvisited: set) -> float:
            """Calculate lower bound using MST of unvisited cities"""
            if not unvisited:
                return 0
            
            # Simplified lower bound: minimum outgoing edges
            bound = 0
            all_remaining = list(unvisited) + [tour[-1]]
            
            for city in all_remaining:
                min_edge = float('inf')
                for other in all_remaining:
                    if city != other:
                        min_edge = min(min_edge, self.distance_matrix[city][other])
                if min_edge != float('inf'):
                    bound += min_edge
            
            return bound / 2  # MST approximation
        
        best_tour = None
        best_distance = float('inf')
        
        def branch_bound(tour: List[int], current_distance: float, unvisited: set):
            nonlocal best_tour, best_distance
            self.iterations += 1
            
            if not unvisited:
                total = current_distance + self.distance_matrix[tour[-1]][start]
                if total < best_distance:
                    best_distance = total
                    best_tour = tour[:]
                return
            
            # Calculate lower bound
            lower_bound = current_distance + calculate_lower_bound(tour, unvisited)
            if lower_bound >= best_distance:
                return
            
            current = tour[-1]
            # Sort cities by distance (best-first search)
            sorted_cities = sorted(unvisited, key=lambda c: self.distance_matrix[current][c])
            
            for city in sorted_cities[:min(10, len(sorted_cities))]:  # Limit branching
                tour.append(city)
                unvisited.remove(city)
                
                branch_bound(
                    tour,
                    current_distance + self.distance_matrix[current][city],
                    unvisited
                )
                
                tour.pop()
                unvisited.add(city)
        
        # For large instances, use greedy
        if self.n > 15:
            return self.greedy(start)
        
        initial_unvisited = set(range(self.n))
        initial_unvisited.remove(start)
        branch_bound([start], 0, initial_unvisited)
        
        return {
            'tour': best_tour if best_tour else [start],
            'distance': best_distance if best_distance != float('inf') else 0,
            'iterations': self.iterations,
            'quality': best_distance if best_distance != float('inf') else 0
        }
    
    def divide_and_conquer(self, start: int = 0) -> Dict:
        """Divide and conquer approach for TSP"""
        self.iterations = 0
        
        def solve_subproblem(cities: List[int]) -> Tuple[List[int], float]:
            """Solve TSP for a subset of cities"""
            self.iterations += 1
            
            if len(cities) <= 3:
                # Base case: solve optimally with brute force
                if len(cities) == 1:
                    return cities, 0
                if len(cities) == 2:
                    return cities, self.distance_matrix[cities[0]][cities[1]]
                
                # Try all permutations for 3 cities
                best = None
                best_dist = float('inf')
                for perm in permutations(cities):
                    dist = sum(self.distance_matrix[perm[i]][perm[i+1]] 
                             for i in range(len(perm)-1))
                    if dist < best_dist:
                        best_dist = dist
                        best = list(perm)
                return best, best_dist
            
            # Divide: split cities into two groups
            mid = len(cities) // 2
            left_cities = cities[:mid]
            right_cities = cities[mid:]
            
            # Conquer: solve subproblems
            left_tour, left_dist = solve_subproblem(left_cities)
            right_tour, right_dist = solve_subproblem(right_cities)
            
            # Combine: find best way to merge tours
            best_tour = None
            best_distance = float('inf')
            
            # Try different merge points
            for i in range(len(left_tour)):
                for j in range(len(right_tour)):
                    # Create merged tour
                    tour = left_tour[i:] + left_tour[:i] + right_tour[j:] + right_tour[:j]
                    dist = self.calculate_tour_distance(tour)
                    if dist < best_distance:
                        best_distance = dist
                        best_tour = tour
            
            return best_tour, best_distance
        
        # Solve for all cities
        all_cities = list(range(self.n))
        # Start from the specified start city
        if start != 0:
            all_cities.remove(start)
            all_cities.insert(0, start)
        
        tour, distance = solve_subproblem(all_cities)
        
        return {
            'tour': tour,
            'distance': distance,
            'iterations': self.iterations,
            'quality': distance
        }

