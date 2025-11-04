// API utility for job search
export interface SearchFilters {
  searchQuery?: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  jobType?: string;
  jobLocationType?: string;
  minExperience?: number;
  maxExperience?: number;
  minPay?: number;
  maxPay?: number;
  skills?: string[];
  postedWithin?: "1day" | "7days" | "15days" | "30days" | "60days";
  page?: number;
  limit?: number;
  candidateId?: string;
}

export interface Job {
  _id: string;
  employerId: string;
  title: string;
  jobType: string;
  jobLocationType: string;
  experience: number;
  payRange: {
    min: number;
    max: number;
  };
  location: {
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  skills: string[];
  hasApplied: boolean;
  createdAt: string;
  companyName?: string;
  description?: string;
}

export interface SearchResponse {
  success: boolean;
  message: string;
  totalJobs: number;
  totalPages: number;
  currentPage: number;
  data: Job[];
  uniqueSkills: string[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000";

/**
 * Unified search - handles both simple and complex searches automatically
 * Use this for the main search box!
 */
export async function unifiedSearch(query: string, filters?: Omit<SearchFilters, 'searchQuery'>): Promise<SearchResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/jobs/unified-search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        ...filters,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in unified search:", error);
    throw error;
  }
}

/**
 * Regular search with filters (for backward compatibility)
 */
export async function searchJobs(filters: SearchFilters): Promise<SearchResponse> {
  try {
    // Use unified search if searchQuery is provided
    if (filters.searchQuery) {
      const { searchQuery, ...restFilters } = filters;
      return unifiedSearch(searchQuery, restFilters);
    }

    // Fallback to regular search endpoint
    const response = await fetch(`${API_BASE_URL}/api/jobs/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error searching jobs:", error);
    throw error;
  }
}

// Parse advanced search query
// Example: "React Developer salary>50000 experience<=3 remote:true"
export function parseSearchQuery(query: string): Partial<SearchFilters> {
  const filters: Partial<SearchFilters> = {};
  
  // Extract operators and special syntax
  const patterns = {
    salary: /salary\s*([><=]+)\s*(\d+)/gi,
    minPay: /minPay\s*([><=]+)\s*(\d+)/gi,
    maxPay: /maxPay\s*([><=]+)\s*(\d+)/gi,
    experience: /experience\s*([><=]+)\s*(\d+)/gi,
    remote: /remote\s*:\s*(true|false|yes|no)/gi,
    jobType: /type\s*:\s*(["\']?)([^"'\s]+)\1/gi,
  };

  let cleanQuery = query;

  // Parse salary
  let match = patterns.salary.exec(query);
  if (match) {
    const operator = match[1];
    const value = parseInt(match[2]);
    if (operator.includes(">")) filters.minPay = value;
    if (operator.includes("<")) filters.maxPay = value;
    cleanQuery = cleanQuery.replace(match[0], "");
  }

  // Parse experience
  patterns.experience.lastIndex = 0;
  match = patterns.experience.exec(query);
  if (match) {
    const operator = match[1];
    const value = parseInt(match[2]);
    if (operator.includes(">") || operator === ">=") filters.minExperience = value;
    if (operator.includes("<") || operator === "<=") filters.maxExperience = value;
    cleanQuery = cleanQuery.replace(match[0], "");
  }

  // Parse remote
  patterns.remote.lastIndex = 0;
  match = patterns.remote.exec(query);
  if (match) {
    const isRemote = ["true", "yes"].includes(match[2].toLowerCase());
    if (isRemote) filters.jobLocationType = "Fully Remote";
    cleanQuery = cleanQuery.replace(match[0], "");
  }

  // Parse job type
  patterns.jobType.lastIndex = 0;
  match = patterns.jobType.exec(query);
  if (match) {
    filters.jobType = match[2];
    cleanQuery = cleanQuery.replace(match[0], "");
  }

  // Remaining text is the search query
  filters.searchQuery = cleanQuery.trim();

  return filters;
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
