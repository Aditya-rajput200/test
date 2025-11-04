# Job Search System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                      (Browser - Port 3000)                      │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (Next.js 14)                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  app/page.tsx - Main Search Page                          │  │
│  │  • Search form (keyword + location)                       │  │
│  │  • State management (useState, useEffect)                 │  │
│  │  • Search logic & pagination                              │  │
│  │  • Save/load searches (localStorage)                      │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                │                                 │
│     ┌──────────────────────────┼──────────────────────────┐     │
│     ▼                          ▼                          ▼     │
│  ┌─────────┐            ┌─────────────┐         ┌────────────┐ │
│  │ Filter  │            │   JobCard   │         │  Search    │ │
│  │ Panel   │            │  Component  │         │   Tips     │ │
│  └─────────┘            └─────────────┘         └────────────┘ │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  lib/api.ts - API Integration Layer                       │  │
│  │  • searchJobs() - API call function                       │  │
│  │  • parseSearchQuery() - Advanced syntax parser           │  │
│  │  • debounce() - Performance optimization                 │  │
│  │  • TypeScript interfaces for type safety                 │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP POST
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Port 8000)                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  POST /api/jobseeker/searchJobs                           │  │
│  │  • Receives SearchFilters object                          │  │
│  │  • Validates input parameters                             │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                │                                 │
│                                ▼                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  jobseekerController.js - searchJobs()                    │  │
│  │  • Build MongoDB aggregation pipeline                     │  │
│  │  • Text search (regex matching)                           │  │
│  │  • Range filters (experience, salary)                     │  │
│  │  • Array matching (skills)                                │  │
│  │  • Location filtering                                     │  │
│  │  • Date filtering (postedWithin)                          │  │
│  │  • Pagination (skip/limit)                                │  │
│  │  • Join with jobsapplieds (application status)            │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE (MongoDB)                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Collections:                                             │  │
│  │  • jobs - Job postings                                    │  │
│  │  • jobsapplieds - Application tracking                    │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Component Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│  User Action: Types in Search Box                               │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  onChange Event                                                  │
│  • Updates searchQuery state                                     │
│  • Updates location state                                        │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  User Action: Clicks "Search Jobs" Button                       │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  handleSearch()                                                  │
│  • Prevent default form submission                               │
│  • Call parseSearchQuery(searchQuery)                            │
│  • Merge with existing filters                                   │
│  • Set page to 1                                                 │
│  • Call performSearch()                                          │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  parseSearchQuery()                                              │
│  • Extract salary>X, salary<X                                    │
│  • Extract experience>=X, experience<=X                          │
│  • Extract remote:true/false                                     │
│  • Extract type:Full-time                                        │
│  • Return parsed filters object                                  │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  performSearch(filters)                                          │
│  • Set loading = true                                            │
│  • Call searchJobs(filters) API                                  │
│  • Update jobs state                                             │
│  • Update pagination state                                       │
│  • Update available skills                                       │
│  • Set loading = false                                           │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  searchJobs() - API Call                                         │
│  • POST to /api/jobseeker/searchJobs                             │
│  • Send SearchFilters as JSON body                               │
│  • Return SearchResponse                                         │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  Backend Processing                                              │
│  • Build MongoDB query                                           │
│  • Execute aggregation pipeline                                  │
│  • Return results with metadata                                  │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  UI Update                                                       │
│  • Render JobCard for each job                                   │
│  • Show pagination controls                                      │
│  • Update "X jobs found"                                         │
└──────────────────────────────────────────────────────────────────┘
```

## Filter Flow

```
┌──────────────────────────────────────────────────────────────────┐
│  User Action: Changes Filter in FilterPanel                     │
│  (e.g., sets minExperience to 2)                                │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  FilterPanel calls onFilterChange({ minExperience: 2 })         │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  handleFilterChange()                                            │
│  • Merge new filter with existing filters                        │
│  • Set page to 1 (reset pagination)                              │
│  • Call debouncedSearch()                                        │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  debounce() - Wait 500ms                                         │
│  • If another change comes within 500ms, reset timer             │
│  • After 500ms of inactivity, execute search                     │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│  performSearch() → API Call → Results Update                    │
└──────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
┌─────────────────┐
│  User Input     │
│  • searchQuery  │
│  • location     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│  Parse Advanced Syntax  │
│  salary>50000           │ ──┐
│  experience<=3          │   │
│  remote:true            │   │
└─────────────────────────┘   │
                              │
┌─────────────────────────┐   │
│  Filter Panel Values    │   │
│  • minExperience: 2     │   │
│  • maxExperience: 5     │   │
│  • minPay: 60000        │ ──┤
│  • jobType: "Full-time" │   │
│  • skills: ["React"]    │   │
└─────────────────────────┘   │
                              │
                              ▼
                    ┌──────────────────┐
                    │  Merged Filters  │
                    │  (SearchFilters) │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   API Request    │
                    │  JSON Payload    │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │  Backend Query   │
                    │  MongoDB Pipeline│
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   API Response   │
                    │ • data: Job[]    │
                    │ • totalJobs      │
                    │ • totalPages     │
                    │ • currentPage    │
                    │ • uniqueSkills   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   State Update   │
                    │ • setJobs()      │
                    │ • setTotalJobs() │
                    │ • setCurrentPage()
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   UI Render      │
                    │ • Job Cards      │
                    │ • Pagination     │
                    └──────────────────┘
```

## State Management

```
┌──────────────────────────────────────────────────────────────────┐
│                    app/page.tsx State                            │
├──────────────────────────────────────────────────────────────────┤
│  Search State:                                                   │
│  • searchQuery: string                                           │
│  • location: string                                              │
│                                                                  │
│  Filter State:                                                   │
│  • filters: SearchFilters {                                      │
│      searchQuery, address, city, state, postalCode,              │
│      jobType, jobLocationType, minExperience, maxExperience,     │
│      minPay, maxPay, skills, postedWithin, page, limit           │
│    }                                                             │
│                                                                  │
│  Results State:                                                  │
│  • jobs: Job[]                                                   │
│  • loading: boolean                                              │
│  • totalJobs: number                                             │
│  • totalPages: number                                            │
│  • currentPage: number                                           │
│  • availableSkills: string[]                                     │
│                                                                  │
│  UI State:                                                       │
│  • showFilters: boolean                                          │
│                                                                  │
│  Persistence:                                                    │
│  • savedSearches: SearchFilters[] (localStorage)                 │
└──────────────────────────────────────────────────────────────────┘
```

## API Request/Response Flow

```
Frontend Request:
┌────────────────────────────────────────┐
│ POST /api/jobseeker/searchJobs         │
│ Content-Type: application/json         │
│                                        │
│ {                                      │
│   "searchQuery": "React Developer",   │
│   "address": "Bangalore",              │
│   "minPay": 50000,                     │
│   "maxPay": 100000,                    │
│   "minExperience": 0,                  │
│   "maxExperience": 5,                  │
│   "jobType": "Full-time",              │
│   "jobLocationType": "Hybrid",         │
│   "skills": ["React", "TypeScript"],   │
│   "postedWithin": "7days",             │
│   "page": 1,                           │
│   "limit": 10                          │
│ }                                      │
└────────────────────────────────────────┘
                 │
                 ▼
Backend Response:
┌────────────────────────────────────────┐
│ {                                      │
│   "success": true,                     │
│   "message": "Jobs fetched",           │
│   "totalJobs": 150,                    │
│   "totalPages": 15,                    │
│   "currentPage": 1,                    │
│   "data": [                            │
│     {                                  │
│       "_id": "abc123",                 │
│       "title": "React Developer",      │
│       "companyName": "Tech Corp",      │
│       "experience": 3,                 │
│       "payRange": {                    │
│         "min": 60000,                  │
│         "max": 100000                  │
│       },                               │
│       "location": {...},               │
│       "skills": ["React", "Node.js"],  │
│       "hasApplied": false,             │
│       "createdAt": "2025-11-01..."     │
│     }                                  │
│   ],                                   │
│   "uniqueSkills": ["React", "Node"]   │
│ }                                      │
└────────────────────────────────────────┘
```

## Performance Optimizations

```
1. Debouncing (500ms)
   ┌──────────────────────────────────────┐
   │  Filter Change → Wait 500ms          │
   │  Another Change? → Reset Timer       │
   │  No Change for 500ms? → Execute      │
   └──────────────────────────────────────┘

2. Pagination
   ┌──────────────────────────────────────┐
   │  Load 10 jobs per page               │
   │  Prevents loading entire dataset     │
   └──────────────────────────────────────┘

3. localStorage
   ┌──────────────────────────────────────┐
   │  Saved searches stored locally       │
   │  No API call needed to reload        │
   └──────────────────────────────────────┘

4. Conditional Rendering
   ┌──────────────────────────────────────┐
   │  Show loading spinner during search  │
   │  Show empty state when no results    │
   │  Optimize re-renders with React keys │
   └──────────────────────────────────────┘
```

## Security Flow

```
┌──────────────────────────────────────────┐
│  User Input (Potentially Malicious)      │
└──────────────┬───────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│  Frontend Validation                     │
│  • Type checking (TypeScript)            │
│  • Numeric validation for numbers        │
│  • String sanitization (future)          │
└──────────────┬───────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│  API Call with JSON                      │
│  • Content-Type validation               │
│  • CORS check (browser)                  │
└──────────────┬───────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│  Backend Validation                      │
│  • Input sanitization                    │
│  • MongoDB injection prevention          │
│  • Rate limiting (recommended)           │
│  • Authentication (recommended)          │
└──────────────┬───────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│  Safe Database Query                     │
└──────────────────────────────────────────┘
```

## Technology Stack Layers

```
┌────────────────────────────────────────────────────────────┐
│  Presentation Layer                                        │
│  • React Components (JSX/TSX)                              │
│  • Tailwind CSS (Styling)                                  │
│  • SVG Icons                                               │
└────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌────────────────────────────────────────────────────────────┐
│  Application Layer                                         │
│  • Next.js App Router                                      │
│  • React Hooks (useState, useEffect, useCallback)          │
│  • TypeScript (Type Safety)                                │
└────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌────────────────────────────────────────────────────────────┐
│  Business Logic Layer                                      │
│  • Query Parser (parseSearchQuery)                         │
│  • Debounce Utility                                        │
│  • Filter Merging Logic                                    │
│  • State Management                                        │
└────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌────────────────────────────────────────────────────────────┐
│  Data Access Layer                                         │
│  • API Client (searchJobs)                                 │
│  • HTTP Fetch API                                          │
│  • localStorage (Saved Searches)                           │
└────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌────────────────────────────────────────────────────────────┐
│  Backend API Layer                                         │
│  • Express.js Routes                                       │
│  • Controller Functions                                    │
│  • Mongoose ODM                                            │
└────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌────────────────────────────────────────────────────────────┐
│  Database Layer                                            │
│  • MongoDB                                                 │
│  • Collections: jobs, jobsapplieds                         │
└────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
└── page.tsx (Main Search Page)
    ├── Header Section
    │   ├── Title
    │   ├── Search Form
    │   │   ├── Search Input (with icon)
    │   │   ├── Location Input (with icon)
    │   │   └── Search Button
    │   └── Toolbar
    │       ├── SearchTips (Collapsible help)
    │       ├── Show/Hide Filters (mobile)
    │       └── Save Search Button
    │
    └── Content Section (Grid Layout)
        ├── Sidebar (1/4 width)
        │   ├── FilterPanel
        │   │   ├── Experience Filter
        │   │   ├── Salary Filter
        │   │   ├── Job Type Filter
        │   │   ├── Location Type Filter
        │   │   ├── Posted Within Filter
        │   │   ├── Skills Filter
        │   │   └── Clear Filters Button
        │   │
        │   └── Saved Searches Panel
        │       └── Saved Search Items (list)
        │           ├── Load Button
        │           └── Delete Button
        │
        └── Main Content (3/4 width)
            ├── Results Header ("X jobs found")
            │
            ├── Loading State (Spinner)
            │
            ├── Empty State (No Results)
            │
            ├── Job List
            │   └── JobCard (repeated)
            │       ├── Job Title & Company
            │       ├── Location & Date
            │       ├── Tags (Type, Experience, Salary)
            │       ├── Skills List
            │       ├── Description Preview
            │       └── Actions
            │           ├── Apply Button
            │           └── View Details Button
            │
            └── Pagination
                ├── Previous Button
                ├── Page Numbers (1-5 visible)
                └── Next Button
```

## File Dependencies

```
app/page.tsx
├── imports from "@/lib/api"
│   ├── searchJobs
│   ├── SearchFilters (interface)
│   ├── Job (interface)
│   ├── parseSearchQuery
│   └── debounce
│
├── imports from "@/components/FilterPanel"
│   └── FilterPanel component
│
├── imports from "@/components/JobCard"
│   └── JobCard component
│
└── imports from "@/components/SearchTips"
    └── SearchTips component

lib/api.ts
├── depends on process.env.NEXT_PUBLIC_API_URL
└── exports interfaces and functions

components/FilterPanel.tsx
└── imports from "@/lib/api"
    └── SearchFilters (interface)

components/JobCard.tsx
└── imports from "@/lib/api"
    └── Job (interface)

components/SearchTips.tsx
└── standalone (no major dependencies)
```
