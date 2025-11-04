"use client";

import { useState } from "react";
import { SearchFilters } from "@/lib/api";

interface FilterPanelProps {
  filters: SearchFilters;
  onFilterChange: (filters: Partial<SearchFilters>) => void;
  availableSkills: string[];
}

export default function FilterPanel({
  filters,
  onFilterChange,
  availableSkills,
}: FilterPanelProps) {
  const [showAllSkills, setShowAllSkills] = useState(false);
  
  // Safety check: ensure availableSkills is an array
  const safeSkills = availableSkills || [];
  const displayedSkills = showAllSkills
    ? safeSkills
    : safeSkills.slice(0, 10);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Filters
      </h2>

      {/* Experience Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Experience (Years)
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={filters.minExperience || ""}
            onChange={(e) =>
              onFilterChange({
                minExperience: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxExperience || ""}
            onChange={(e) =>
              onFilterChange({
                maxExperience: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Salary Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Annual Salary (₹)
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPay || ""}
            onChange={(e) =>
              onFilterChange({
                minPay: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPay || ""}
            onChange={(e) =>
              onFilterChange({
                maxPay: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Job Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Job Type
        </label>
        <div className="space-y-2">
          {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="jobType"
                checked={filters.jobType === type}
                onChange={() => onFilterChange({ jobType: type })}
                className="mr-2"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {type}
              </span>
            </label>
          ))}
          <label className="flex items-center">
            <input
              type="radio"
              name="jobType"
              checked={!filters.jobType}
              onChange={() => onFilterChange({ jobType: undefined })}
              className="mr-2"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Any</span>
          </label>
        </div>
      </div>

      {/* Location Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Location Type
        </label>
        <div className="space-y-2">
          {["Fully Remote", "Hybrid", "On-site"].map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="jobLocationType"
                checked={filters.jobLocationType === type}
                onChange={() => onFilterChange({ jobLocationType: type })}
                className="mr-2"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {type}
              </span>
            </label>
          ))}
          <label className="flex items-center">
            <input
              type="radio"
              name="jobLocationType"
              checked={!filters.jobLocationType}
              onChange={() => onFilterChange({ jobLocationType: undefined })}
              className="mr-2"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Any</span>
          </label>
        </div>
      </div>

      {/* Posted Within */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Posted Within
        </label>
        <select
          value={filters.postedWithin || ""}
          onChange={(e) =>
            onFilterChange({
              postedWithin: e.target.value as any || undefined,
            })
          }
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
        >
          <option value="">Any time</option>
          <option value="1day">Last 24 hours</option>
          <option value="7days">Last 7 days</option>
          <option value="15days">Last 15 days</option>
          <option value="30days">Last 30 days</option>
          <option value="60days">Last 60 days</option>
        </select>
      </div>

      {/* Skills */}
      {safeSkills.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Skills
          </label>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {displayedSkills.map((skill) => (
              <label key={skill} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.skills?.includes(skill) || false}
                  onChange={(e) => {
                    const currentSkills = filters.skills || [];
                    const newSkills = e.target.checked
                      ? [...currentSkills, skill]
                      : currentSkills.filter((s) => s !== skill);
                    onFilterChange({ skills: newSkills });
                  }}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {skill}
                </span>
              </label>
            ))}
          </div>
          {safeSkills.length > 10 && (
            <button
              onClick={() => setShowAllSkills(!showAllSkills)}
              className="text-sm text-blue-600 hover:text-blue-700 mt-2"
            >
              {showAllSkills ? "Show Less" : `Show All (${safeSkills.length})`}
            </button>
          )}
        </div>
      )}

      {/* Clear Filters */}
      <button
        onClick={() =>
          onFilterChange({
            minExperience: undefined,
            maxExperience: undefined,
            minPay: undefined,
            maxPay: undefined,
            jobType: undefined,
            jobLocationType: undefined,
            postedWithin: undefined,
            skills: [],
          })
        }
        className="w-full py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
}
