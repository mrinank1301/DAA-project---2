'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { checkHealth } from '@/lib/api';

export default function Home() {
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'));
  }, []);

  const problems = [
    {
      title: 'Traveling Salesman Problem',
      description: 'Find the shortest route that visits all cities exactly once',
      href: '/tsp',
      icon: '🗺️',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: '0/1 Knapsack Problem',
      description: 'Maximize value within weight capacity constraints',
      href: '/knapsack',
      icon: '🎒',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Maximum Graph Matching',
      description: 'Find maximum matching in an undirected graph',
      href: '/graph-matching',
      icon: '🔗',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const algorithms = [
    { name: 'Greedy', description: 'Fast heuristic approach', complexity: 'O(n²)' },
    { name: 'Dynamic Programming', description: 'Optimal with memoization', complexity: 'O(2ⁿ)' },
    { name: 'Backtracking', description: 'Exhaustive with pruning', complexity: 'O(n!)' },
    { name: 'Branch & Bound', description: 'Intelligent pruning', complexity: 'O(n!)*' },
    { name: 'Divide & Conquer', description: 'Recursive decomposition', complexity: 'O(n²log n)' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Combinatorial Optimization
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Multi-Strategy Approach for Solving Complex Problems
        </p>
        
        {/* API Status */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow">
          <div className={`w-3 h-3 rounded-full ${
            apiStatus === 'online' ? 'bg-green-500 animate-pulse' :
            apiStatus === 'offline' ? 'bg-red-500' :
            'bg-yellow-500 animate-pulse'
          }`} />
          <span className="text-sm font-medium">
            API Status: {apiStatus === 'online' ? 'Online' : apiStatus === 'offline' ? 'Offline' : 'Checking...'}
          </span>
        </div>
      </div>

      {/* Problem Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {problems.map((problem) => (
          <Link
            key={problem.href}
            href={problem.href}
            className="group block bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300 transform hover:-translate-y-1"
          >
            <div className={`h-3 bg-gradient-to-r ${problem.color}`} />
            <div className="p-8">
              <div className="text-6xl mb-5">{problem.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition">
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{problem.description}</p>
              <div className="mt-6 inline-flex items-center text-blue-600 font-semibold group-hover:gap-2 transition-all">
                Solve Now
                <span className="ml-1 group-hover:ml-3 transition-all text-xl">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Algorithms Section */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          5 Algorithmic Strategies
        </h2>
        <div className="grid md:grid-cols-5 gap-4">
          {algorithms.map((algo, index) => (
            <div
              key={index}
              className="p-5 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-200 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {index + 1}
              </div>
              <h4 className="font-bold text-gray-900 mb-2">{algo.name}</h4>
              <p className="text-sm text-gray-600 mb-3 leading-relaxed">{algo.description}</p>
              <code className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded font-mono">
                {algo.complexity}
              </code>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold text-gray-900 mb-5">
            ⚡ Performance Tracking
          </h3>
          <ul className="space-y-3 text-gray-800">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2 text-lg">✓</span>
              <span>Execution time measurement</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2 text-lg">✓</span>
              <span>Memory usage tracking</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2 text-lg">✓</span>
              <span>Iteration counting</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2 text-lg">✓</span>
              <span>Solution quality metrics</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold text-gray-900 mb-5">
            📊 Algorithm Comparison
          </h3>
          <ul className="space-y-3 text-gray-800">
            <li className="flex items-start">
              <span className="text-purple-600 mr-2 text-lg">✓</span>
              <span>Side-by-side analysis</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2 text-lg">✓</span>
              <span>Best algorithm selection</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2 text-lg">✓</span>
              <span>Detailed metric breakdown</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2 text-lg">✓</span>
              <span>Visual performance charts</span>
            </li>
          </ul>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-10 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Ready to Optimize?</h2>
        <p className="text-xl mb-8 text-blue-50">
          Choose a problem to solve or compare multiple algorithms
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            href="/tsp"
            className="px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Solving
          </Link>
          <Link
            href="/comparison"
            className="px-10 py-4 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-400 transition-all transform hover:scale-105 border-2 border-white shadow-lg"
          >
            Compare Algorithms
          </Link>
        </div>
      </div>
    </div>
  );
}
