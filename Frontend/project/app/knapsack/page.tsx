'use client';

import { useState } from 'react';
import { solveKnapsack, KnapsackResponse } from '@/lib/api';

export default function KnapsackPage() {
  const [weights, setWeights] = useState<string>('');
  const [values, setValues] = useState<string>('');
  const [capacity, setCapacity] = useState<number>(0);
  const [algorithm, setAlgorithm] = useState('greedy');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<KnapsackResponse | null>(null);
  const [error, setError] = useState<string>('');

  const algorithms = [
    { value: 'greedy', label: 'Greedy (Fast)', desc: 'O(n log n)' },
    { value: 'dynamic_programming', label: 'Dynamic Programming (Optimal)', desc: 'O(n×W)' },
    { value: 'backtracking', label: 'Backtracking (Optimal)', desc: 'O(2ⁿ)' },
    { value: 'branch_bound', label: 'Branch & Bound (Optimal)', desc: 'O(2ⁿ)*' },
    { value: 'divide_conquer', label: 'Divide & Conquer', desc: 'O(n×W²)' },
  ];

  const examples = {
    simple: { weights: '2,3,4,5', values: '3,4,5,6', capacity: 8 },
    classic: { weights: '10,20,30', values: '60,100,120', capacity: 50 },
    complex: { weights: '2,3,4,5,9,6,7,8', values: '3,4,8,8,10,11,7,9', capacity: 30 },
  };

  const loadExample = (name: 'simple' | 'classic' | 'complex') => {
    const ex = examples[name];
    setWeights(ex.weights);
    setValues(ex.values);
    setCapacity(ex.capacity);
  };

  const handleSolve = async () => {
    setError('');
    setResult(null);
    setLoading(true);

    try {
      // Parse inputs
      const weightsArray = weights.split(',').map(w => parseFloat(w.trim()));
      const valuesArray = values.split(',').map(v => parseFloat(v.trim()));

      // Validate
      if (weightsArray.length !== valuesArray.length) {
        throw new Error('Weights and values must have the same length');
      }
      if (weightsArray.some(w => isNaN(w) || w <= 0)) {
        throw new Error('All weights must be positive numbers');
      }
      if (valuesArray.some(v => isNaN(v) || v < 0)) {
        throw new Error('All values must be non-negative numbers');
      }
      if (capacity <= 0) {
        throw new Error('Capacity must be positive');
      }

      const response = await solveKnapsack({
        weights: weightsArray,
        values: valuesArray,
        capacity,
        algorithm,
      });

      setResult(response);
    } catch (err: any) {
      setError(err.message || 'Failed to solve Knapsack');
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
            🎒 0/1 Knapsack Problem
          </h1>
          <p className="text-gray-600">
            Maximize the total value of items without exceeding the weight capacity.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Input</h2>

            {/* Weights */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Weights (comma-separated)
              </label>
              <input
                type="text"
                value={weights}
                onChange={(e) => setWeights(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none font-mono bg-white text-gray-900 placeholder-gray-400"
                placeholder="2,3,4,5"
              />
            </div>

            {/* Values */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Values (comma-separated)
              </label>
              <input
                type="text"
                value={values}
                onChange={(e) => setValues(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none font-mono bg-white text-gray-900 placeholder-gray-400"
                placeholder="3,4,5,6"
              />
            </div>

            {/* Capacity */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Knapsack Capacity
              </label>
              <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(parseFloat(e.target.value) || 0)}
                min={0}
                step={0.1}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none bg-white text-gray-900"
                placeholder="8"
              />
            </div>

            {/* Examples */}
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">Load Example:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => loadExample('simple')}
                  className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  Simple (4 items)
                </button>
                <button
                  onClick={() => loadExample('classic')}
                  className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  Classic (3 items)
                </button>
                <button
                  onClick={() => loadExample('complex')}
                  className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  Complex (8 items)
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
              disabled={loading || !weights || !values || capacity <= 0}
              className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Solving...' : 'Solve Knapsack'}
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
                {/* Selected Items */}
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-3">Selected Items</h3>
                  {result.selected_items.length > 0 ? (
                    <div className="space-y-2">
                      {result.selected_items.map((itemIdx) => {
                        const weightsArray = weights.split(',').map(w => parseFloat(w.trim()));
                        const valuesArray = values.split(',').map(v => parseFloat(v.trim()));
                        return (
                          <div
                            key={itemIdx}
                            className="flex justify-between items-center bg-white p-3 rounded border-2 border-green-200"
                          >
                            <span className="font-bold text-green-600">Item {itemIdx}</span>
                            <div className="text-sm">
                              <span className="text-gray-600">Weight:</span>{' '}
                              <span className="font-mono">{weightsArray[itemIdx]}</span>
                              {' | '}
                              <span className="text-gray-600">Value:</span>{' '}
                              <span className="font-mono">{valuesArray[itemIdx]}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500">No items selected</p>
                  )}
                </div>

                {/* Summary */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="text-sm font-bold text-gray-600 mb-1">Total Value</h3>
                    <div className="text-2xl font-bold text-blue-600">
                      {result.total_value.toFixed(2)}
                    </div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h3 className="text-sm font-bold text-gray-600 mb-1">Total Weight</h3>
                    <div className="text-2xl font-bold text-purple-600">
                      {result.total_weight.toFixed(2)} / {capacity}
                    </div>
                  </div>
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

                {/* Efficiency */}
                <div className="p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                  <h3 className="font-bold text-gray-800 mb-2">Capacity Usage</h3>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all"
                      style={{ width: `${Math.min((result.total_weight / capacity) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {((result.total_weight / capacity) * 100).toFixed(1)}% capacity used
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <div className="text-6xl mb-4">🎒</div>
                <p>Enter items and capacity, then click solve to see results</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

