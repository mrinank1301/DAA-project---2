from typing import List, Dict, Tuple

class KnapsackSolver:
    """Collection of Knapsack solving algorithms"""
    
    def __init__(self, weights: List[float], values: List[float], capacity: float):
        self.weights = weights
        self.values = values
        self.capacity = capacity
        self.n = len(weights)
        self.iterations = 0
    
    def greedy(self) -> Dict:
        """Greedy algorithm based on value-to-weight ratio"""
        self.iterations = 0
        
        # Calculate value-to-weight ratios
        items = [(i, self.values[i] / self.weights[i]) for i in range(self.n)]
        items.sort(key=lambda x: x[1], reverse=True)
        
        selected = []
        total_weight = 0
        total_value = 0
        
        for idx, ratio in items:
            self.iterations += 1
            if total_weight + self.weights[idx] <= self.capacity:
                selected.append(idx)
                total_weight += self.weights[idx]
                total_value += self.values[idx]
        
        return {
            'selected': selected,
            'value': total_value,
            'weight': total_weight,
            'iterations': self.iterations,
            'quality': total_value
        }
    
    def dynamic_programming(self) -> Dict:
        """Classic DP solution for 0/1 Knapsack"""
        self.iterations = 0
        
        # Convert capacity to integer for DP table (multiply by 100 for precision)
        scale = 100
        int_capacity = int(self.capacity * scale)
        int_weights = [int(w * scale) for w in self.weights]
        
        # Create DP table
        dp = [[0 for _ in range(int_capacity + 1)] for _ in range(self.n + 1)]
        
        # Fill DP table
        for i in range(1, self.n + 1):
            for w in range(int_capacity + 1):
                self.iterations += 1
                # Don't include item i-1
                dp[i][w] = dp[i-1][w]
                
                # Include item i-1 if it fits
                if int_weights[i-1] <= w:
                    dp[i][w] = max(dp[i][w], 
                                  dp[i-1][w - int_weights[i-1]] + self.values[i-1])
        
        # Backtrack to find selected items
        selected = []
        w = int_capacity
        for i in range(self.n, 0, -1):
            if dp[i][w] != dp[i-1][w]:
                selected.append(i-1)
                w -= int_weights[i-1]
        
        selected.reverse()
        total_value = dp[self.n][int_capacity]
        total_weight = sum(self.weights[i] for i in selected)
        
        return {
            'selected': selected,
            'value': total_value,
            'weight': total_weight,
            'iterations': self.iterations,
            'quality': total_value
        }
    
    def backtracking(self) -> Dict:
        """Backtracking with pruning"""
        self.iterations = 0
        best_value = 0
        best_selection = []
        
        def backtrack(index: int, current_weight: float, current_value: float, 
                     current_selection: List[int]):
            nonlocal best_value, best_selection
            self.iterations += 1
            
            # Base case: all items considered
            if index == self.n:
                if current_value > best_value:
                    best_value = current_value
                    best_selection = current_selection[:]
                return
            
            # Pruning: calculate upper bound (greedy fractional knapsack)
            remaining_capacity = self.capacity - current_weight
            upper_bound = current_value
            temp_weight = 0
            
            for i in range(index, self.n):
                if temp_weight + self.weights[i] <= remaining_capacity:
                    temp_weight += self.weights[i]
                    upper_bound += self.values[i]
                else:
                    fraction = (remaining_capacity - temp_weight) / self.weights[i]
                    upper_bound += self.values[i] * fraction
                    break
            
            # Prune if upper bound doesn't exceed current best
            if upper_bound <= best_value:
                return
            
            # Try including current item
            if current_weight + self.weights[index] <= self.capacity:
                current_selection.append(index)
                backtrack(index + 1, 
                         current_weight + self.weights[index],
                         current_value + self.values[index],
                         current_selection)
                current_selection.pop()
            
            # Try excluding current item
            backtrack(index + 1, current_weight, current_value, current_selection)
        
        backtrack(0, 0, 0, [])
        total_weight = sum(self.weights[i] for i in best_selection)
        
        return {
            'selected': best_selection,
            'value': best_value,
            'weight': total_weight,
            'iterations': self.iterations,
            'quality': best_value
        }
    
    def branch_and_bound(self) -> Dict:
        """Branch and bound algorithm"""
        self.iterations = 0
        
        # Sort items by value-to-weight ratio (descending)
        items = [(i, self.values[i] / self.weights[i]) for i in range(self.n)]
        items.sort(key=lambda x: x[1], reverse=True)
        sorted_indices = [item[0] for item in items]
        
        best_value = 0
        best_selection = []
        
        def calculate_bound(index: int, current_weight: float, current_value: float) -> float:
            """Calculate upper bound using fractional knapsack"""
            if current_weight >= self.capacity:
                return 0
            
            bound = current_value
            total_weight = current_weight
            
            for i in range(index, self.n):
                idx = sorted_indices[i]
                if total_weight + self.weights[idx] <= self.capacity:
                    total_weight += self.weights[idx]
                    bound += self.values[idx]
                else:
                    fraction = (self.capacity - total_weight) / self.weights[idx]
                    bound += self.values[idx] * fraction
                    break
            
            return bound
        
        def branch_bound(index: int, current_weight: float, current_value: float,
                        current_selection: List[int]):
            nonlocal best_value, best_selection
            self.iterations += 1
            
            if index == self.n:
                if current_value > best_value:
                    best_value = current_value
                    best_selection = current_selection[:]
                return
            
            idx = sorted_indices[index]
            
            # Calculate bound
            bound = calculate_bound(index, current_weight, current_value)
            if bound <= best_value:
                return
            
            # Branch: include item
            if current_weight + self.weights[idx] <= self.capacity:
                current_selection.append(idx)
                branch_bound(index + 1,
                           current_weight + self.weights[idx],
                           current_value + self.values[idx],
                           current_selection)
                current_selection.pop()
            
            # Branch: exclude item
            branch_bound(index + 1, current_weight, current_value, current_selection)
        
        branch_bound(0, 0, 0, [])
        total_weight = sum(self.weights[i] for i in best_selection)
        
        return {
            'selected': best_selection,
            'value': best_value,
            'weight': total_weight,
            'iterations': self.iterations,
            'quality': best_value
        }
    
    def divide_and_conquer(self) -> Dict:
        """Divide and conquer approach"""
        self.iterations = 0
        
        def solve_subproblem(items_indices: List[int], cap: float) -> Tuple[List[int], float, float]:
            """Solve knapsack for subset of items"""
            self.iterations += 1
            
            if not items_indices or cap <= 0:
                return [], 0, 0
            
            if len(items_indices) == 1:
                idx = items_indices[0]
                if self.weights[idx] <= cap:
                    return [idx], self.values[idx], self.weights[idx]
                return [], 0, 0
            
            # Divide items into two halves
            mid = len(items_indices) // 2
            left_items = items_indices[:mid]
            right_items = items_indices[mid:]
            
            # Try different capacity splits
            best_selection = []
            best_value = 0
            best_weight = 0
            
            # Try all possible capacity distributions
            for left_cap in range(0, int(cap) + 1):
                right_cap = cap - left_cap
                
                left_sel, left_val, left_wt = solve_subproblem(left_items, left_cap)
                right_sel, right_val, right_wt = solve_subproblem(right_items, right_cap)
                
                total_value = left_val + right_val
                total_weight = left_wt + right_wt
                
                if total_weight <= cap and total_value > best_value:
                    best_value = total_value
                    best_weight = total_weight
                    best_selection = left_sel + right_sel
            
            return best_selection, best_value, best_weight
        
        # Solve for all items (limit for performance)
        if self.n > 20:
            return self.greedy()
        
        all_items = list(range(self.n))
        selected, value, weight = solve_subproblem(all_items, self.capacity)
        
        return {
            'selected': selected,
            'value': value,
            'weight': weight,
            'iterations': self.iterations,
            'quality': value
        }

