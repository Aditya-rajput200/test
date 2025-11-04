# Quick Start Guide - Job Search System

## 🚀 Get Started in 3 Steps

### Step 1: Configure Backend API
Create a `.env.local` file in the project root:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Or copy from example:
```bash
copy env.example .env.local
```

Then edit `.env.local` and set your backend URL.

### Step 2: Install & Run
```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

### Step 3: Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## ✨ Features Overview

### Search Bar
- **Left Input**: Job title, keywords, skills, or advanced syntax
- **Right Input**: Location (city, state, zip code, or "remote")
- **Search Button**: Execute search

### Advanced Search Syntax
Type directly in the search box:
- `React Developer salary>50000` - Jobs with salary above ₹50k
- `Python experience<=3` - Jobs with max 3 years experience
- `Full Stack remote:true` - Remote full-stack jobs
- `Developer type:Full-time` - Full-time developer positions

### Filters (Left Sidebar)
- **Experience**: Set min/max years
- **Salary**: Set min/max annual salary
- **Job Type**: Full-time, Part-time, Contract, Internship
- **Location Type**: Fully Remote, Hybrid, On-site
- **Posted Within**: Last 24h, 7 days, 15 days, 30 days, 60 days
- **Skills**: Multi-select from available skills

### Save & Load Searches
1. Perform a search
2. Click "Save Search" button
3. Find it in "Saved Searches" sidebar
4. Click to reload that search anytime

## 🔧 Backend Requirements

Your backend must be running and expose:
```
POST /api/jobseeker/searchJobs
```

Expected request format:
```json
{
  "searchQuery": "React Developer",
  "address": "Bangalore",
  "minPay": 50000,
  "maxPay": 100000,
  "minExperience": 0,
  "maxExperience": 5,
  "jobType": "Full-time",
  "jobLocationType": "Fully Remote",
  "skills": ["React", "Node.js"],
  "postedWithin": "7days",
  "page": 1,
  "limit": 10,
  "candidateId": "user123"
}
```

Expected response format:
```json
{
  "success": true,
  "message": "Jobs fetched successfully",
  "totalJobs": 150,
  "totalPages": 15,
  "currentPage": 1,
  "data": [
    {
      "_id": "job123",
      "title": "React Developer",
      "companyName": "Tech Corp",
      "jobType": "Full-time",
      "jobLocationType": "Hybrid",
      "experience": 3,
      "payRange": { "min": 60000, "max": 100000 },
      "location": {
        "city": "Bangalore",
        "state": "Karnataka",
        "postalCode": "560001",
        "country": "India"
      },
      "skills": ["React", "TypeScript", "Node.js"],
      "hasApplied": false,
      "createdAt": "2025-11-01T10:00:00Z"
    }
  ],
  "uniqueSkills": ["React", "Node.js", "Python", "Java"]
}
```

## 📁 Project Structure

```
my-app/
├── app/
│   ├── page.tsx              # Main search page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── FilterPanel.tsx       # Filters sidebar
│   ├── JobCard.tsx           # Individual job card
│   └── SearchTips.tsx        # Advanced search help
├── lib/
│   └── api.ts                # API integration & utilities
├── .env.local                # Environment variables (create this)
├── env.example               # Environment template
└── SEARCH_SYSTEM.md          # Full documentation
```

## 🎯 Usage Examples

### Example 1: Basic Search
1. Type "React Developer" in search box
2. Type "Bangalore" in location box
3. Click "Search Jobs"

### Example 2: Advanced Syntax
Type in search box:
```
React Developer salary>50000 experience<=3 remote:true
```
Then click "Search Jobs"

### Example 3: Using Filters
1. Search for "Developer"
2. Open filters sidebar
3. Set Experience: Min=2, Max=5
4. Set Salary: Min=60000, Max=150000
5. Select Job Type: Full-time
6. Select Skills: React, Node.js
7. Results auto-update

### Example 4: Save Search
1. Configure your filters
2. Click "Save Search" button (top right)
3. Search is saved to localStorage
4. Later, click on saved search in sidebar to reload it

## 🐛 Troubleshooting

### "No jobs found"
- Ensure backend is running
- Check browser console for errors
- Try broader search terms
- Clear all filters

### API Connection Error
- Verify backend URL in `.env.local`
- Ensure backend is running on specified port
- Check CORS configuration on backend
- Look at Network tab in browser DevTools

### Filters Not Working
- Clear browser cache and reload
- Check if values are being sent in Network tab
- Verify backend is processing filter parameters

### Saved Searches Missing
- Saved searches use localStorage
- Clearing browser data removes them
- Each browser/device has its own saved searches

## 📝 Notes

- **Debouncing**: Filter changes auto-search after 500ms pause
- **Pagination**: 10 jobs per page (configurable)
- **Responsive**: Works on mobile, tablet, and desktop
- **Dark Mode**: Supports system dark mode preference
- **localStorage**: Saved searches persist across sessions

## 🚦 Next Steps

1. ✅ Start the application
2. ✅ Test basic search
3. ✅ Try advanced syntax
4. ✅ Experiment with filters
5. ✅ Save your first search
6. 📖 Read `SEARCH_SYSTEM.md` for complete documentation

## 💡 Tips

- **Tip 1**: Click "Advanced Search Tips" in header for quick syntax reference
- **Tip 2**: Use filters for easier searching instead of typing syntax
- **Tip 3**: Save common searches to quickly access them later
- **Tip 4**: Combine search box with filters for best results

## 📞 Need Help?

Refer to `SEARCH_SYSTEM.md` for:
- Complete feature documentation
- Backend integration details
- Architecture overview
- Future enhancement roadmap
- API reference
