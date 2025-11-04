# Job Search System Documentation

## Overview
This is a comprehensive job search system with advanced filtering capabilities, similar to LinkedIn, Indeed, and Naukri.

## Features Implemented

### 1. **Advanced Search Box**
- Free text search supporting job titles, skills, company names, and keywords
- Advanced query parsing with operators:
  - `salary>50000` - Filter by minimum salary
  - `salary<100000` - Filter by maximum salary
  - `experience<=3` - Filter by experience
  - `remote:true` - Filter remote jobs
  - `type:Full-time` - Filter by job type
- Phrase search (implicit in text search)
- Debounced search (500ms delay to reduce API calls)

### 2. **Location Search**
- City, state, postal code, or "Remote" keyword support
- Location field integrates with backend geo-filtering
- Future enhancement: Add geolocation detection and radius filtering

### 3. **Advanced Filters (Side Panel)**
- **Experience Range**: Min/Max years filter
- **Salary Range**: Min/Max annual salary filter
- **Job Type**: Full-time, Part-time, Contract, Internship
- **Location Type**: Fully Remote, Hybrid, On-site
- **Posted Within**: Last 24h, 7 days, 15 days, 30 days, 60 days
- **Skills**: Multi-select checkbox list (auto-populated from available jobs)
- **Clear All Filters**: Reset all filters to default

### 4. **Search Query Parsing**
The system parses advanced search syntax:
```typescript
// Example queries:
"React Developer salary>50000 experience<=3"
"Python remote:true"
"Full Stack type:Full-time"
```

### 5. **Results Display**
- Job cards with comprehensive information:
  - Job title, company name, location
  - Job type, experience required, salary range
  - Skills (showing first 5 with "+X more")
  - Application status (Applied/Not Applied)
  - Posted date (relative: "2 days ago")
- Loading states with spinner
- Empty state with helpful message
- Responsive grid layout

### 6. **Pagination**
- Smart pagination with page numbers
- Previous/Next navigation
- Smooth scroll to top on page change
- Shows up to 5 page numbers with smart positioning

### 7. **Save Search & Alerts**
- Save current search criteria
- View saved searches in sidebar
- Load saved searches with one click
- Delete saved searches
- Stored in localStorage for persistence

### 8. **User Flow**
1. User enters keywords and/or location
2. Results appear with debounce (auto-search after 500ms pause)
3. User can apply filters from sidebar
4. Results auto-refresh as filters change
5. Pagination for browsing multiple pages
6. Save search for future reference

## Architecture

### Frontend Components

#### `app/page.tsx`
Main search page with:
- Search form with keyword and location inputs
- Filter sidebar integration
- Results display with pagination
- Saved searches management
- Loading and empty states

#### `components/FilterPanel.tsx`
Side panel with all filters:
- Experience range inputs
- Salary range inputs
- Job type radio buttons
- Location type radio buttons
- Posted within dropdown
- Skills multi-select checkboxes
- Clear all filters button

#### `components/JobCard.tsx`
Individual job display card:
- Job information display
- Skills tags
- Apply button with status
- View details button
- Responsive design

#### `components/SearchTips.tsx`
Collapsible help panel showing:
- Advanced search syntax examples
- Operator usage guide
- Combined search examples

#### `lib/api.ts`
API integration utilities:
- TypeScript interfaces for type safety
- `searchJobs()` - Main search API call
- `parseSearchQuery()` - Advanced query parser
- `debounce()` - Debounce utility function

### Backend Integration

The frontend connects to your existing backend at:
```
POST /api/jobseeker/searchJobs
```

Request payload matches `SearchFilters` interface:
```typescript
{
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
```

Response format:
```typescript
{
  success: boolean;
  message: string;
  totalJobs: number;
  totalPages: number;
  currentPage: number;
  data: Job[];
  uniqueSkills: string[];
}
```

## Backend Query Logic

Your backend (`jobseekerController.js` - `searchJobs` function) already implements:

1. **Text Search**: Searches across title, jobType, jobLocationType, location fields, skills
2. **Range Filters**: Experience and salary range filtering
3. **Location Filtering**: City, state, postal code, country with regex matching
4. **Skills Matching**: Array matching with `$all` operator
5. **Date Filtering**: Posted within filters
6. **Pagination**: Skip/limit with page numbers
7. **Application Status**: Checks if candidate has applied via `$lookup`

### Recommended Backend Enhancements

For production-ready search, consider:

1. **Elasticsearch Integration**
   - Full-text search with relevance scoring
   - Fuzzy matching for typos
   - Synonym support
   - Better performance at scale

2. **Geo-Distance Filtering**
   ```javascript
   // Add to Job schema
   location: {
     type: { type: String, default: 'Point' },
     coordinates: [Number], // [longitude, latitude]
     city: String,
     state: String,
     // ...
   }
   
   // Create geospatial index
   jobSchema.index({ 'location': '2dsphere' });
   
   // Query with radius
   $geoNear: {
     near: { type: "Point", coordinates: [lng, lat] },
     distanceField: "distance",
     maxDistance: 25000, // 25km in meters
     spherical: true
   }
   ```

3. **Search Analytics**
   - Track popular searches
   - Log search queries for improvement
   - A/B test search algorithms

4. **Caching**
   - Redis for frequently searched queries
   - Cache popular filter combinations
   - Invalidate on new job postings

## Setup Instructions

### 1. Install Dependencies
```bash
cd d:\Work-Delhi\search-test\my-app
npm install
```

### 2. Configure Environment
Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run Development Server
```bash
npm run dev
```

Visit: `http://localhost:3000`

### 4. Backend Setup
Ensure your backend is running on port 8000:
```bash
# In your backend directory
cd d:\Work-Delhi\backend
npm start
```

## Advanced Search Examples

### Basic Search
```
React Developer
```
Searches for "React Developer" across all fields.

### With Salary Filter
```
React Developer salary>50000
```
React Developer jobs with salary above ₹50,000.

### With Experience
```
Python Developer experience<=3
```
Python Developer jobs requiring 3 years or less experience.

### Remote Jobs
```
Full Stack remote:true
```
Full Stack remote positions.

### Combined Filters
```
React Developer salary>60000 experience<=5 remote:true
```
React Developer, remote, salary above ₹60k, max 5 years experience.

## Future Enhancements

### Priority 1
- [ ] Geolocation detection (browser API)
- [ ] Radius filter for location search
- [ ] Email alerts for saved searches
- [ ] Boolean operators (AND, OR, NOT)
- [ ] Fuzzy search on backend

### Priority 2
- [ ] Sort options (relevance, date, salary)
- [ ] Job comparison feature
- [ ] Recently viewed jobs
- [ ] Job recommendations based on profile
- [ ] Export search results

### Priority 3
- [ ] Voice search
- [ ] AI-powered search suggestions
- [ ] Salary insights and trends
- [ ] Company reviews integration
- [ ] Application tracking

## API Reference

### Search Query Syntax

| Syntax | Description | Example |
|--------|-------------|---------|
| `salary>X` | Minimum salary | `salary>50000` |
| `salary<X` | Maximum salary | `salary<100000` |
| `experience<=X` | Max experience | `experience<=3` |
| `experience>=X` | Min experience | `experience>=5` |
| `remote:true` | Remote only | `remote:true` |
| `type:X` | Job type | `type:Full-time` |

### Filter Parameters

All filters can be used together. Filters are cumulative (AND logic).

## Troubleshooting

### No Results Found
- Check if backend is running
- Verify API URL in `.env.local`
- Check browser console for errors
- Try broader search terms
- Clear some filters

### Slow Search
- Backend may be processing large dataset
- Consider adding database indexes
- Implement caching strategy
- Use pagination with smaller page size

### Filters Not Working
- Clear browser cache
- Check network tab for API calls
- Verify filter values are being sent
- Check backend logs for errors

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **MongoDB** - Database (backend)
- **Mongoose** - ODM (backend)

## Performance Optimization

1. **Debouncing**: 500ms delay prevents excessive API calls
2. **Pagination**: Limits results per page for faster loading
3. **Lazy Loading**: Components load only when needed
4. **Local Storage**: Saved searches don't require API calls

## Security Considerations

- All API calls should be authenticated (add auth token)
- Sanitize user input before sending to backend
- Implement rate limiting on backend
- Use HTTPS in production
- Validate all filter parameters on backend

## License

Proprietary - Internal Use Only
