'use client';

import { useState } from 'react';
import { compareAlgorithms, ComparisonResponse } from '@/lib/api';

export default function ComparisonPage() {
  const [problemType, setProblemType] = useState<'tsp' | 'knapsack' | 'graph_matching'>('tsp');
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<string[]>(['greedy', 'dynamic_programming']);
  const [problemData, setProblemData] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ComparisonResponse | null>(null);
  const [error, setError] = useState<string>('');

  const algorithms = [
    { value: 'greedy', label: 'Greedy', color: 'bg-blue-500' },
    { value: 'dynamic_programming', label: 'Dynamic Programming', color: 'bg-green-500' },
    { value: 'backtracking', label: 'Backtracking', color: 'bg-yellow-500' },
    { value: 'branch_bound', label: 'Branch & Bound', color: 'bg-purple-500' },
    { value: 'divide_conquer', label: 'Divide & Conquer', color: 'bg-pink-500' },
  ];

  const problemExamples = {
    tsp: JSON.stringify({
      distance_matrix: [[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]],
      start_city: 0
    }, null, 2),
    knapsack: JSON.stringify({
      weights: [2,3,4,5],
      values: [3,4,5,6],
      capacity: 8
    }, null, 2),
    graph_matching: JSON.stringify({
      graph: [[0,1,1,0],[1,0,1,1],[1,1,0,1],[0,1,1,0]]
    }, null, 2),
  };

  const toggleAlgorithm = (algo: string) => {
    if (selectedAlgorithms.includes(algo)) {
      setSelectedAlgorithms(selectedAlgorithms.filter(a => a !== algo));
    } else {
      setSelectedAlgorithms([...selectedAlgorithms, algo]);
    }
  };

  const loadExample = () => {
    setProblemData(problemExamples[problemType]);
  };

  const handleCompare = async () => {
    setError('');
    setResult(null);
    setLoading(true);

    try {
      if (selectedAlgorithms.length < 2) {
        throw new Error('Please select at least 2 algorithms to compare');
      }

      const data = JSON.parse(problemData);

      const response = await compareAlgorithms({
        problem_type: problemType,
        problem_data: data,
        algorithms: selectedAlgorithms,
      });

      setResult(response);
    } catch (err: any) {
      setError(err.message || 'Failed to compare algorithms');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📊 Algorithm Comparison
          </h1>
          <p className="text-gray-600">
            Compare multiple algorithms side-by-side on the same problem instance.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Configuration</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Problem Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Problem Type
              </label>
              <select
                value={problemType}
                onChange={(e) => {
                  setProblemType(e.target.value as any);
                  setProblemData(problemExamples[e.target.value as keyof typeof problemExamples]);
                }}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none bg-white text-gray-900"
              >
                <option value="tsp">Traveling Salesman Problem</option>
                <option value="knapsack">0/1 Knapsack Problem</option>
                <option value="graph_matching">Maximum Graph Matching</option>
              </select>
            </div>

            {/* Algorithm Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Algorithms (min 2)
              </label>
              <div className="flex flex-wrap gap-2">
                {algorithms.map((algo) => (
                  <button
                    key={algo.value}
                    onClick={() => toggleAlgorithm(algo.value)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      selectedAlgorithms.includes(algo.value)
                        ? `${algo.color} text-white`
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {algo.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Problem Data */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Problem Data (JSON)
            </label>
            <textarea
              value={problemData}
              onChange={(e) => setProblemData(e.target.value)}
              rows={8}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none font-mono text-sm bg-white text-gray-900 placeholder-gray-400"
              placeholder="Enter problem data as JSON..."
            />
            <button
              onClick={loadExample}
              className="mt-2 text-sm text-blue-600 hover:underline"
            >
              Load Example for {problemType.replace('_', ' ')}
            </button>
          </div>

          {/* Compare Button */}
          <button
            onClick={handleCompare}
            disabled={loading || selectedAlgorithms.length < 2 || !problemData}
            className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Comparing...' : `Compare ${selectedAlgorithms.length} Algorithms`}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6">
            {/* Winner Banner */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl shadow-lg p-6 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">🏆 Best Overall</h2>
              <div className="text-4xl font-bold text-white">
                {algorithms.find(a => a.value === result.best_algorithm)?.label || result.best_algorithm}
              </div>
              <div className="mt-4 flex justify-center gap-4 text-sm">
                <div className="bg-white/20 px-4 py-2 rounded-lg">
                  <span className="text-white font-semibold">Fastest: </span>
                  <span className="text-gray-800 font-bold">
                    {algorithms.find(a => a.value === result.comparison_metrics.fastest_algorithm)?.label}
                  </span>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-lg">
                  <span className="text-white font-semibold">Most Efficient: </span>
                  <span className="text-gray-800 font-bold">
                    {algorithms.find(a => a.value === result.comparison_metrics.most_memory_efficient)?.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Detailed Comparison */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(result.results).map(([algoName, algoResult]: [string, any]) => {
                if (algoResult.error) {
                  return (
                    <div key={algoName} className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                      <h3 className="font-bold text-red-800 mb-2">
                        {algorithms.find(a => a.value === algoName)?.label || algoName}
                      </h3>
                      <p className="text-sm text-red-600">Error: {algoResult.error}</p>
                    </div>
                  );
                }

                const isWinner = algoName === result.best_algorithm;
                const isFastest = algoName === result.comparison_metrics.fastest_algorithm;
                const isMemoryEfficient = algoName === result.comparison_metrics.most_memory_efficient;

                return (
                  <div
                    key={algoName}
                    className={`bg-white rounded-xl shadow-lg p-4 ${
                      isWinner ? 'ring-4 ring-yellow-400' : ''
                    }`}
                  >
                    {/* Algorithm Name */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-gray-800">
                        {algorithms.find(a => a.value === algoName)?.label || algoName}
                      </h3>
                      {isWinner && <span className="text-2xl">🏆</span>}
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {isFastest && (
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                          ⚡ Fastest
                        </span>
                      )}
                      {isMemoryEfficient && (
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                          💾 Memory Efficient
                        </span>
                      )}
                    </div>

                    {/* Metrics */}
                    <div className="space-y-2">
                      <div className="p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600">Solution Quality</div>
                        <div className="text-lg font-bold text-gray-800">
                          {algoResult.solution_value.toFixed(2)}
                        </div>
                      </div>
                      <div className="p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600">Execution Time</div>
                        <div className="text-sm font-mono">
                          {(algoResult.execution_time * 1000).toFixed(2)} ms
                        </div>
                      </div>
                      <div className="p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600">Memory Used</div>
                        <div className="text-sm font-mono">
                          {algoResult.memory_used.toFixed(2)} MB
                        </div>
                      </div>
                      {algoResult.iterations > 0 && (
                        <div className="p-2 bg-gray-50 rounded">
                          <div className="text-xs text-gray-600">Iterations</div>
                          <div className="text-sm font-mono">
                            {algoResult.iterations.toLocaleString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Charts Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Performance Comparison</h2>
              
              <div className="space-y-6">
                {/* Execution Time Comparison */}
                <div>
                  <h3 className="font-bold text-gray-700 mb-2">⏱️ Execution Time</h3>
                  {Object.entries(result.comparison_metrics.execution_time_comparison).map(([algo, time]: [string, any]) => {
                    const maxTime = Math.max(...Object.values(result.comparison_metrics.execution_time_comparison) as number[]);
                    const percentage = (time / maxTime) * 100;
                    const algoInfo = algorithms.find(a => a.value === algo);
                    
                    return (
                      <div key={algo} className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{algoInfo?.label || algo}</span>
                          <span className="font-mono">{(time * 1000).toFixed(2)} ms</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div
                            className={`${algoInfo?.color || 'bg-gray-500'} h-full transition-all`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Memory Usage Comparison */}
                <div>
                  <h3 className="font-bold text-gray-700 mb-2">💾 Memory Usage</h3>
                  {Object.entries(result.comparison_metrics.memory_usage_comparison).map(([algo, memory]: [string, any]) => {
                    const maxMemory = Math.max(...Object.values(result.comparison_metrics.memory_usage_comparison) as number[]);
                    const percentage = (memory / maxMemory) * 100;
                    const algoInfo = algorithms.find(a => a.value === algo);
                    
                    return (
                      <div key={algo} className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{algoInfo?.label || algo}</span>
                          <span className="font-mono">{memory.toFixed(2)} MB</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div
                            className={`${algoInfo?.color || 'bg-gray-500'} h-full transition-all`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

