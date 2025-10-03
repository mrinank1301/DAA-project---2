'use client';

import { useState } from 'react';
import { solveTSP, TSPResponse } from '@/lib/api';

export default function TSPPage() {
  const [distanceMatrix, setDistanceMatrix] = useState<string>('');
  const [algorithm, setAlgorithm] = useState('greedy');
  const [startCity, setStartCity] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TSPResponse | null>(null);
  const [error, setError] = useState<string>('');

  const algorithms = [
    { value: 'greedy', label: 'Greedy (Fast)', desc: 'O(n²)' },
    { value: 'dynamic_programming', label: 'Dynamic Programming (Optimal)', desc: 'O(2ⁿ×n²)' },
    { value: 'backtracking', label: 'Backtracking (Optimal)', desc: 'O(n!)' },
    { value: 'branch_bound', label: 'Branch & Bound (Optimal)', desc: 'O(n!)*' },
    { value: 'divide_conquer', label: 'Divide & Conquer', desc: 'O(n²log n)' },
  ];

  const examples = {
    small: '0,10,15,20\n10,0,35,25\n15,35,0,30\n20,25,30,0',
    medium: '0,29,20,21,16,31\n29,0,15,29,28,40\n20,15,0,15,14,25\n21,29,15,0,4,12\n16,28,14,4,0,16\n31,40,25,12,16,0',
  };

  const loadExample = (size: 'small' | 'medium') => {
    setDistanceMatrix(examples[size]);
    setStartCity(0);
  };

  const handleSolve = async () => {
    setError('');
    setResult(null);
    setLoading(true);

    try {
      // Parse distance matrix
      const rows = distanceMatrix.trim().split('\n');
      const matrix = rows.map(row => 
        row.split(',').map(val => parseFloat(val.trim()))
      );

      // Validate
      if (matrix.length === 0 || matrix.some(row => row.length !== matrix.length)) {
        throw new Error('Invalid distance matrix. Must be square.');
      }

      const response = await solveTSP({
        distance_matrix: matrix,
        algorithm,
        start_city: startCity,
      });

      setResult(response);
    } catch (err: any) {
      setError(err.message || 'Failed to solve TSP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🗺️ Traveling Salesman Problem
          </h1>
          <p className="text-gray-600">
            Find the shortest route that visits all cities exactly once and returns to the start.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Input</h2>

            {/* Distance Matrix */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Distance Matrix (comma-separated, one row per line)
              </label>
              <textarea
                value={distanceMatrix}
                onChange={(e) => setDistanceMatrix(e.target.value)}
                rows={6}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none font-mono text-sm bg-white text-gray-900 placeholder-gray-400"
                placeholder="0,10,15,20&#10;10,0,35,25&#10;15,35,0,30&#10;20,25,30,0"
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => loadExample('small')}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Load Small Example (4 cities)
                </button>
                <button
                  onClick={() => loadExample('medium')}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Load Medium Example (6 cities)
                </button>
              </div>
            </div>

            {/* Algorithm Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Algorithm
              </label>
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none bg-white text-gray-900"
              >
                {algorithms.map((algo) => (
                  <option key={algo.value} value={algo.value}>
                    {algo.label} - {algo.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Start City */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Starting City Index
              </label>
              <input
                type="number"
                value={startCity}
                onChange={(e) => setStartCity(parseInt(e.target.value) || 0)}
                min={0}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none bg-white text-gray-900"
              />
            </div>

            {/* Solve Button */}
            <button
              onClick={handleSolve}
              disabled={loading || !distanceMatrix}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Solving...' : 'Solve TSP'}
            </button>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Results</h2>

            {result ? (
              <div className="space-y-4">
                {/* Tour */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-2">Optimal Tour</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.tour.map((city, idx) => (
                      <span key={idx}>
                        <span className="inline-block px-3 py-1 bg-blue-600 text-white font-mono rounded-lg">
                          {city}
                        </span>
                        {idx < result.tour.length - 1 && (
                          <span className="mx-2 text-gray-400">→</span>
                        )}
                      </span>
                    ))}
                    <span className="mx-2 text-gray-400">→</span>
                    <span className="inline-block px-3 py-1 bg-blue-600 text-white font-mono rounded-lg">
                      {result.tour[0]}
                    </span>
                  </div>
                </div>

                {/* Total Distance */}
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-2">Total Distance</h3>
                  <div className="text-3xl font-bold text-green-600">
                    {result.total_distance.toFixed(2)}
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-3">Performance Metrics</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Algorithm:</span>
                      <span className="font-mono font-bold">{result.algorithm}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Execution Time:</span>
                      <span className="font-mono">{(result.metrics.execution_time * 1000).toFixed(2)} ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Memory Used:</span>
                      <span className="font-mono">{result.metrics.memory_used.toFixed(2)} MB</span>
                    </div>
                    {result.metrics.iterations && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Iterations:</span>
                        <span className="font-mono">{result.metrics.iterations}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Algorithm Info */}
                <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-2">Algorithm Used</h3>
                  <p className="text-sm text-gray-600">
                    {algorithms.find(a => a.value === result.algorithm)?.desc}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <div className="text-6xl mb-4">🗺️</div>
                <p>Enter a distance matrix and click solve to see results</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

