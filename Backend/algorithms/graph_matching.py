from typing import List, Dict, Set, Tuple

class GraphMatchingSolver:
    """Collection of Graph Matching algorithms (Maximum Matching)"""
    
    def __init__(self, graph: List[List[int]]):
        self.graph = graph
        self.n = len(graph)
        self.iterations = 0
    
    def greedy(self) -> Dict:
        """Greedy maximum matching"""
        self.iterations = 0
        matching = []
        matched = set()
        
        # Create edge list sorted by some criteria (could be degree)
        edges = []
        for i in range(self.n):
            for j in range(i + 1, self.n):
                if self.graph[i][j] == 1:
                    edges.append((i, j))
        
        # Greedily add edges
        for u, v in edges:
            self.iterations += 1
            if u not in matched and v not in matched:
                matching.append((u, v))
                matched.add(u)
                matched.add(v)
        
        return {
            'matching': matching,
            'size': len(matching),
            'iterations': self.iterations,
            'quality': len(matching)
        }
    
    def dynamic_programming(self) -> Dict:
        """DP approach using bitmask for maximum matching"""
        self.iterations = 0
        
        if self.n > 20:
            return self.greedy()
        
        # Create edge list
        edges = []
        for i in range(self.n):
            for j in range(i + 1, self.n):
                if self.graph[i][j] == 1:
                    edges.append((i, j))
        
        memo = {}
        
        def dp(mask: int, edge_idx: int) -> int:
            """Find max matching for vertices not in mask, considering edges from edge_idx"""
            self.iterations += 1
            
            if edge_idx >= len(edges):
                return 0
            
            if (mask, edge_idx) in memo:
                return memo[(mask, edge_idx)]
            
            u, v = edges[edge_idx]
            
            # Option 1: Don't include this edge
            result = dp(mask, edge_idx + 1)
            
            # Option 2: Include this edge if both vertices are unmatched
            if not (mask & (1 << u)) and not (mask & (1 << v)):
                new_mask = mask | (1 << u) | (1 << v)
                result = max(result, 1 + dp(new_mask, edge_idx + 1))
            
            memo[(mask, edge_idx)] = result
            return result
        
        max_matching_size = dp(0, 0)
        
        # Reconstruct matching
        matching = []
        mask = 0
        edge_idx = 0
        
        while edge_idx < len(edges) and len(matching) < max_matching_size:
            u, v = edges[edge_idx]
            
            if not (mask & (1 << u)) and not (mask & (1 << v)):
                new_mask = mask | (1 << u) | (1 << v)
                with_edge = 1 + memo.get((new_mask, edge_idx + 1), 0)
                without_edge = memo.get((mask, edge_idx + 1), 0)
                
                if with_edge >= without_edge:
                    matching.append((u, v))
                    mask = new_mask
            
            edge_idx += 1
        
        return {
            'matching': matching,
            'size': len(matching),
            'iterations': self.iterations,
            'quality': len(matching)
        }
    
    def backtracking(self) -> Dict:
        """Backtracking for maximum matching"""
        self.iterations = 0
        
        # Create edge list
        edges = []
        for i in range(self.n):
            for j in range(i + 1, self.n):
                if self.graph[i][j] == 1:
                    edges.append((i, j))
        
        best_matching = []
        
        def backtrack(edge_idx: int, current_matching: List[Tuple], matched: Set[int]):
            nonlocal best_matching
            self.iterations += 1
            
            if edge_idx == len(edges):
                if len(current_matching) > len(best_matching):
                    best_matching = current_matching[:]
                return
            
            # Pruning: if we can't possibly beat best, return
            remaining_edges = len(edges) - edge_idx
            if len(current_matching) + remaining_edges <= len(best_matching):
                return
            
            u, v = edges[edge_idx]
            
            # Try including this edge
            if u not in matched and v not in matched:
                current_matching.append((u, v))
                matched.add(u)
                matched.add(v)
                
                backtrack(edge_idx + 1, current_matching, matched)
                
                current_matching.pop()
                matched.remove(u)
                matched.remove(v)
            
            # Try excluding this edge
            backtrack(edge_idx + 1, current_matching, matched)
        
        backtrack(0, [], set())
        
        return {
            'matching': best_matching,
            'size': len(best_matching),
            'iterations': self.iterations,
            'quality': len(best_matching)
        }
    
    def branch_and_bound(self) -> Dict:
        """Branch and bound for maximum matching"""
        self.iterations = 0
        
        # Create edge list sorted by vertex degrees (higher first)
        vertex_degrees = [sum(self.graph[i]) for i in range(self.n)]
        edges = []
        for i in range(self.n):
            for j in range(i + 1, self.n):
                if self.graph[i][j] == 1:
                    priority = vertex_degrees[i] + vertex_degrees[j]
                    edges.append((priority, i, j))
        
        edges.sort(reverse=True)
        edges = [(u, v) for _, u, v in edges]
        
        best_matching = []
        
        def calculate_upper_bound(edge_idx: int, matched: Set[int]) -> int:
            """Calculate upper bound on remaining matching size"""
            unmatched = set(range(self.n)) - matched
            remaining_edges = []
            
            for i in range(edge_idx, len(edges)):
                u, v = edges[i]
                if u in unmatched and v in unmatched:
                    remaining_edges.append((u, v))
            
            # Greedy upper bound
            temp_matched = set()
            count = 0
            for u, v in remaining_edges:
                if u not in temp_matched and v not in temp_matched:
                    temp_matched.add(u)
                    temp_matched.add(v)
                    count += 1
            
            return count
        
        def branch_bound(edge_idx: int, current_matching: List[Tuple], matched: Set[int]):
            nonlocal best_matching
            self.iterations += 1
            
            if edge_idx == len(edges):
                if len(current_matching) > len(best_matching):
                    best_matching = current_matching[:]
                return
            
            # Calculate bound
            upper_bound = len(current_matching) + calculate_upper_bound(edge_idx, matched)
            if upper_bound <= len(best_matching):
                return
            
            u, v = edges[edge_idx]
            
            # Branch: include edge
            if u not in matched and v not in matched:
                current_matching.append((u, v))
                matched.add(u)
                matched.add(v)
                
                branch_bound(edge_idx + 1, current_matching, matched)
                
                current_matching.pop()
                matched.remove(u)
                matched.remove(v)
            
            # Branch: exclude edge
            branch_bound(edge_idx + 1, current_matching, matched)
        
        branch_bound(0, [], set())
        
        return {
            'matching': best_matching,
            'size': len(best_matching),
            'iterations': self.iterations,
            'quality': len(best_matching)
        }
    
    def divide_and_conquer(self) -> Dict:
        """Divide and conquer approach using graph partitioning"""
        self.iterations = 0
        
        def solve_subgraph(vertices: List[int]) -> List[Tuple]:
            """Find matching in subgraph induced by vertices"""
            self.iterations += 1
            
            if len(vertices) <= 2:
                # Base case
                if len(vertices) == 2 and self.graph[vertices[0]][vertices[1]] == 1:
                    return [(vertices[0], vertices[1])]
                return []
            
            # Divide vertices into two groups
            mid = len(vertices) // 2
            left_vertices = vertices[:mid]
            right_vertices = vertices[mid:]
            
            # Find matchings in subgraphs
            left_matching = solve_subgraph(left_vertices)
            right_matching = solve_subgraph(right_vertices)
            
            # Find cross edges (edges between left and right)
            left_matched = set()
            right_matched = set()
            
            for u, v in left_matching:
                left_matched.add(u)
                left_matched.add(v)
            
            for u, v in right_matching:
                right_matched.add(u)
                right_matched.add(v)
            
            cross_edges = []
            for u in left_vertices:
                if u not in left_matched:
                    for v in right_vertices:
                        if v not in right_matched and self.graph[u][v] == 1:
                            cross_edges.append((u, v))
            
            # Greedily add cross edges
            combined_matching = left_matching + right_matching
            for u, v in cross_edges:
                if u not in left_matched and v not in right_matched:
                    combined_matching.append((u, v))
                    left_matched.add(u)
                    right_matched.add(v)
            
            return combined_matching
        
        all_vertices = list(range(self.n))
        matching = solve_subgraph(all_vertices)
        
        return {
            'matching': matching,
            'size': len(matching),
            'iterations': self.iterations,
            'quality': len(matching)
        }

