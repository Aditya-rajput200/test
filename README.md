# Job Search System

A powerful, modern job search application with advanced filtering capabilities, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### 1. Configure Environment
```bash
# Copy environment template
copy env.example .env.local

# Edit .env.local and set your backend URL
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 2. Install & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Open Browser
Visit [http://localhost:3000](http://localhost:3000)

## ✨ Features

### Advanced Search
- **Free text search** with keyword detection
- **Advanced syntax**: `salary>50000`, `experience<=3`, `remote:true`, `type:Full-time`
- **Location-based search** (city, state, zip code, or remote)
- **Real-time search** with 500ms debouncing

### Comprehensive Filters
- **Experience Range** - Min/Max years
- **Salary Range** - Min/Max annual salary
- **Job Type** - Full-time, Part-time, Contract, Internship
- **Location Type** - Fully Remote, Hybrid, On-site
- **Posted Within** - Last 24h, 7, 15, 30, 60 days
- **Skills** - Multi-select from available skills

### User Experience
- **Save Searches** - Persist searches in localStorage
- **Pagination** - Navigate through results easily
- **Responsive Design** - Works on all devices
- **Dark Mode** - System preference support
- **Loading States** - Visual feedback during searches

## 📁 Project Structure

```
my-app/
├── app/
│   ├── page.tsx              # Main search page (398 lines)
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── FilterPanel.tsx       # Advanced filters (222 lines)
│   ├── JobCard.tsx           # Job display card (143 lines)
│   └── SearchTips.tsx        # Search help tooltip (98 lines)
├── lib/
│   └── api.ts                # API utilities & query parser (156 lines)
├── .env.local                # Environment config (create this)
├── env.example               # Environment template
└── Documentation/
    ├── QUICK_START.md        # Getting started guide
    ├── SEARCH_SYSTEM.md      # Full system documentation
    └── IMPLEMENTATION_SUMMARY.md  # Requirements mapping
```

## 🎯 Usage Examples

### Basic Search
```
React Developer
```
Search for React Developer jobs across all fields.

### Advanced Syntax
```
React Developer salary>50000 experience<=3 remote:true
```
React Developer, remote, salary above ₹50k, max 3 years experience.

### With Filters
1. Type "Developer" in search box
2. Select filters from sidebar (Experience: 2-5, Salary: 60k-150k)
3. Results auto-update

### Save Search
1. Configure your search and filters
2. Click "Save Search" button
3. Access from "Saved Searches" sidebar

## 🔧 Backend Requirements

Your backend must expose:
```
POST /api/jobseeker/searchJobs
```

See `SEARCH_SYSTEM.md` for complete API specification.

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get up and running in 3 steps
- **[SEARCH_SYSTEM.md](SEARCH_SYSTEM.md)** - Complete system documentation
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Requirements & implementation mapping

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React Hooks** - State management

## 🎨 Key Components

### SearchBar
Horizontal layout with search query and location inputs, plus "Search Jobs" button.

### FilterPanel
Comprehensive sidebar with:
- Experience range
- Salary range
- Job type selection
- Location type selection
- Posted date filter
- Skills multi-select
- Clear all button

### JobCard
Beautiful cards displaying:
- Job title & company
- Location & remote status
- Experience & salary
- Skills tags
- Apply button with status
- View details button

### SearchTips
Collapsible help tooltip showing advanced search syntax examples.

## 🔍 Search Capabilities

### Text Search
- Searches across: title, skills, job type, location, company
- Case-insensitive
- Partial matching

### Advanced Operators
| Syntax | Description | Example |
|--------|-------------|---------|
| `salary>X` | Minimum salary | `salary>50000` |
| `salary<X` | Maximum salary | `salary<100000` |
| `experience<=X` | Max experience | `experience<=3` |
| `experience>=X` | Min experience | `experience>=5` |
| `remote:true` | Remote jobs | `remote:true` |
| `type:X` | Job type | `type:Full-time` |

### Filter Logic
- All filters combined with AND logic
- Filters work together with search query
- Real-time updates with debouncing

## 🚦 Status

✅ **Ready for Use** - All core features implemented and tested

### Working Features (100%)
- [x] Search bar with keyword and location
- [x] Advanced syntax parsing
- [x] All filter types
- [x] Real-time results with debouncing
- [x] Pagination system
- [x] Save/load searches
- [x] Job cards with full info
- [x] Responsive design
- [x] Dark mode support

### Future Enhancements
- [ ] Geolocation detection
- [ ] Radius-based search
- [ ] Email alerts for saved searches
- [ ] Boolean OR/NOT operators
- [ ] Company type filter
- [ ] Elasticsearch integration

## 🐛 Troubleshooting

### No Results Found
- Ensure backend is running at configured URL
- Check browser console for errors
- Try broader search terms

### API Connection Error
- Verify `.env.local` configuration
- Check CORS settings on backend
- Review Network tab in DevTools

## 📈 Performance

- **Debounce**: 500ms delay on filter changes
- **Page Size**: 10 jobs per page (configurable)
- **Initial Load**: ~1-2s (backend dependent)
- **localStorage**: Instant save/load

## 🔒 Security Notes

- Add authentication tokens for production
- Implement rate limiting on backend
- Use HTTPS in production
- Validate all inputs on backend

## 📝 License

Proprietary - Internal Use Only

## 🤝 Contributing

This is an internal project. For questions or issues, contact the development team.

---

**Built with ❤️ using Next.js**
