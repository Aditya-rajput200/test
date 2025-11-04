"use client";

import { useState } from "react";

export default function SearchTips() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Advanced Search Tips
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-2 w-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Search Syntax
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                Salary Filtering:
              </p>
              <code className="block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs">
                salary&gt;50000
              </code>
              <code className="block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs mt-1">
                salary&lt;100000
              </code>
            </div>

            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                Experience:
              </p>
              <code className="block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs">
                experience&lt;=3
              </code>
            </div>

            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                Remote Jobs:
              </p>
              <code className="block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs">
                remote:true
              </code>
            </div>

            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                Job Type:
              </p>
              <code className="block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs">
                type:Full-time
              </code>
            </div>

            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                Combined Search:
              </p>
              <code className="block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs">
                React Developer salary&gt;50000 experience&lt;=3
              </code>
            </div>

            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                💡 Tip: Use filters in the sidebar for easier searching
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
