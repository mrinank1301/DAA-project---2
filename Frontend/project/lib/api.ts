// API utility functions for backend communication

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface PerformanceMetrics {
  execution_time: number;
  memory_used: number;
  solution_quality: number;
  iterations?: number;
}

export interface TSPRequest {
  distance_matrix: number[][];
  algorithm: string;
  start_city: number;
}

export interface TSPResponse {
  tour: number[];
  total_distance: number;
  algorithm: string;
  metrics: PerformanceMetrics;
}

export interface KnapsackRequest {
  weights: number[];
  values: number[];
  capacity: number;
  algorithm: string;
}

export interface KnapsackResponse {
  selected_items: number[];
  total_value: number;
  total_weight: number;
  algorithm: string;
  metrics: PerformanceMetrics;
}

export interface GraphMatchingRequest {
  graph: number[][];
  algorithm: string;
}

export interface GraphMatchingResponse {
  matching: [number, number][];
  matching_size: number;
  algorithm: string;
  metrics: PerformanceMetrics;
}

export interface ComparisonRequest {
  problem_type: string;
  problem_data: any;
  algorithms: string[];
}

export interface ComparisonResponse {
  problem_type: string;
  results: Record<string, any>;
  best_algorithm: string;
  comparison_metrics: {
    fastest_algorithm: string;
    most_memory_efficient: string;
    solution_quality_comparison: Record<string, number>;
    execution_time_comparison: Record<string, number>;
    memory_usage_comparison: Record<string, number>;
  };
}

// TSP API calls
export async function solveTSP(data: TSPRequest): Promise<TSPResponse> {
  const response = await fetch(`${API_BASE_URL}/api/tsp/solve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  
  return response.json();
}

export async function getTSPAlgorithms() {
  const response = await fetch(`${API_BASE_URL}/api/tsp/algorithms`);
  if (!response.ok) throw new Error('Failed to fetch TSP algorithms');
  return response.json();
}

// Knapsack API calls
export async function solveKnapsack(data: KnapsackRequest): Promise<KnapsackResponse> {
  const response = await fetch(`${API_BASE_URL}/api/knapsack/solve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  
  return response.json();
}

export async function getKnapsackAlgorithms() {
  const response = await fetch(`${API_BASE_URL}/api/knapsack/algorithms`);
  if (!response.ok) throw new Error('Failed to fetch Knapsack algorithms');
  return response.json();
}

// Graph Matching API calls
export async function solveGraphMatching(data: GraphMatchingRequest): Promise<GraphMatchingResponse> {
  const response = await fetch(`${API_BASE_URL}/api/graph-matching/solve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  
  return response.json();
}

export async function getGraphMatchingAlgorithms() {
  const response = await fetch(`${API_BASE_URL}/api/graph-matching/algorithms`);
  if (!response.ok) throw new Error('Failed to fetch Graph Matching algorithms');
  return response.json();
}

// Comparison API calls
export async function compareAlgorithms(data: ComparisonRequest): Promise<ComparisonResponse> {
  const response = await fetch(`${API_BASE_URL}/api/comparison/compare`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  
  return response.json();
}

// Health check
export async function checkHealth() {
  const response = await fetch(`${API_BASE_URL}/health`);
  if (!response.ok) throw new Error('API is not healthy');
  return response.json();
}

