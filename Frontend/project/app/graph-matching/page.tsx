'use client';

import { useState } from 'react';
import { solveGraphMatching, GraphMatchingResponse } from '@/lib/api';

export default function GraphMatchingPage() {
  const [graphMatrix, setGraphMatrix] = useState<string>('');
  const [algorithm, setAlgorithm] = useState('greedy');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GraphMatchingResponse | null>(null);
  const [error, setError] = useState<string>('');

  const algorithms = [
    { value: 'greedy', label: 'Greedy (Fast)', desc: 'O(E)' },
    { value: 'dynamic_programming', label: 'Dynamic Programming (Optimal)', desc: 'O(2ⁿ×E)' },
    { value: 'backtracking', label: 'Backtracking (Optimal)', desc: 'O(2ᴱ)' },
    { value: 'branch_bound', label: 'Branch & Bound (Optimal)', desc: 'O(2ᴱ)*' },
    { value: 'divide_conquer', label: 'Divide & Conquer', desc: 'O(V×E)' },
  ];

  const examples = {
    simple: '0,1,0,0\n1,0,1,0\n0,1,0,1\n0,0,1,0',
    complete: '0,1,1,1\n1,0,1,1\n1,1,0,1\n1,1,1,0',
    medium: '0,1,1,0,0\n1,0,1,1,0\n1,1,0,1,1\n0,1,1,0,1\n0,0,1,1,0',
  };

  const loadExample = (name: 'simple' | 'complete' | 'medium') => {
    setGraphMatrix(examples[name]);
  };

  const handleSolve = async () => {
    setError('');
    setResult(null);
    setLoading(true);

    try {
      // Parse graph matrix
      const rows = graphMatrix.trim().split('\n');
      const matrix = rows.map(row => 
        row.split(',').map(val => parseInt(val.trim()))
      );

      // Validate
      if (matrix.length === 0 || matrix.some(row => row.length !== matrix.length)) {
        throw new Error('Invalid adjacency matrix. Must be square.');
      }

      // Check symmetry
      for (let i = 0; i < matrix.length; i++) {
        for (let j = i + 1; j < matrix.length; j++) {
          if (matrix[i][j] !== matrix[j][i]) {
            throw new Error('Graph must be undirected (symmetric matrix)');
          }
        }
      }

      const response = await solveGraphMatching({
        graph: matrix,
        algorithm,
      });

      setResult(response);
    } catch (err: any) {
      setError(err.message || 'Failed to solve Graph Matching');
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
            🔗 Maximum Graph Matching
          </h1>
          <p className="text-gray-600">
            Find the maximum set of edges with no common vertices in an undirected graph.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Input</h2>

            {/* Adjacency Matrix */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adjacency Matrix (0 or 1, comma-separated, one row per line)
              </label>
              <textarea
                value={graphMatrix}
                onChange={(e) => setGraphMatrix(e.target.value)}
                rows={6}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none font-mono text-sm bg-white text-gray-900 placeholder-gray-400"
                placeholder="0,1,1,0&#10;1,0,1,1&#10;1,1,0,1&#10;0,1,1,0"
              />
              <p className="text-xs text-gray-500 mt-1">
                1 = edge exists, 0 = no edge. Matrix must be symmetric.
              </p>
            </div>

            {/* Examples */}
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">Load Example:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => loadExample('simple')}
                  className="text-sm px-3 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
                >
                  Simple Path (4 vertices)
                </button>
                <button
                  onClick={() => loadExample('complete')}
                  className="text-sm px-3 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
                >
                  Complete K4
                </button>
                <button
                  onClick={() => loadExample('medium')}
                  className="text-sm px-3 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
                >
                  Medium (5 vertices)
                </button>
              </div>
            </div>

            {/* Algorithm Selection */}
            <div className="mb-6">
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

            {/* Solve Button */}
            <button
              onClick={handleSolve}
              disabled={loading || !graphMatrix}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Solving...' : 'Find Maximum Matching'}
            </button>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

            {/* Info Box */}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <h3 className="font-bold text-blue-800 mb-2">💡 What is Matching?</h3>
              <p className="text-sm text-blue-700">
                A matching is a set of edges where no two edges share a common vertex. 
                Maximum matching finds the largest such set.
              </p>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Results</h2>

            {result ? (
              <div className="space-y-4">
                {/* Matching Size */}
                <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <h3 className="text-sm font-bold text-gray-600 mb-1">Matching Size</h3>
                  <div className="text-4xl font-bold text-purple-600">
                    {result.matching_size}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {result.matching_size * 2} vertices matched
                  </p>
                </div>

                {/* Matched Edges */}
                <div className="p-4 bg-pink-50 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-3">Matched Edges</h3>
                  {result.matching.length > 0 ? (
                    <div className="space-y-2">
                      {result.matching.map((edge, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-center gap-3 bg-white p-3 rounded border-2 border-pink-200"
                        >
                          <span className="inline-block px-3 py-1 bg-purple-600 text-white font-mono rounded-lg">
                            {edge[0]}
                          </span>
                          <span className="text-2xl text-pink-500">⟷</span>
                          <span className="inline-block px-3 py-1 bg-purple-600 text-white font-mono rounded-lg">
                            {edge[1]}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">No matching found</p>
                  )}
                </div>

                {/* Performance Metrics */}
                <div className="p-4 bg-gray-50 rounded-lg">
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

                {/* Graph Info */}
                <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <h3 className="font-bold text-gray-800 mb-2">Graph Statistics</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Vertices:</span>
                      <span className="font-mono">{graphMatrix.split('\n').length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Matched Vertices:</span>
                      <span className="font-mono">{result.matching_size * 2}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Coverage:</span>
                      <span className="font-mono">
                        {((result.matching_size * 2 / graphMatrix.split('\n').length) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <div className="text-6xl mb-4">🔗</div>
                <p>Enter an adjacency matrix and click solve to see results</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

