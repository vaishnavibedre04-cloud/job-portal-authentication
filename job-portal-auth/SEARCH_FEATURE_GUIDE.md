# Job Search Feature Guide

## Overview
A complete job search system for job seekers to find and filter job listings by keyword, location, and job type.

## Features Implemented

### 1. **Search Filters**
- **Keyword Search**: Search by job title, company name, skills, or job description
- **Location Filter**: Filter jobs by city, state, or region  
- **Job Type Filter**: Filter by job category (Software, Marketing, Design, Finance, Sales, Operations)

### 2. **Dynamic Search Results Page** (`jobs.html`)
- Displays filtered job listings based on search criteria
- Shows result count
- Responsive grid layout with job cards
- Dark mode support with theme toggle

### 3. **Job Card Display**
Each job listing shows:
- Job title and company name
- Job description preview
- Category with emoji icon
- Location information
- Salary range with color-coded badge
- Deadline
- Recruiter name
- Link to detailed job view

### 4. **Advanced Filtering**
- Real-time filter updates
- URL parameter handling (bookmarkable searches)
- Case-insensitive keyword matching
- Multi-filter support (keyword + location + job type)

## How to Use

### From Homepage
1. Enter job title or keywords in the search field
2. (Optional) Add location
3. (Optional) Select a job type/sector
4. Click "Find Job" button
5. Results appear on `/jobs.html` with applied filters

### Direct URL Access
```
/jobs.html?keyword=software
/jobs.html?location=San%20Francisco
/jobs.html?sector=Marketing
/jobs.html?keyword=developer&sector=Software&location=Austin
```

### On Search Results Page
1. Use the sidebar filters to refine results
2. Update any filter field and click "Apply Filters"
3. Results update instantly
4. URL updates automatically (results are bookmarkable)

## Technical Details

### Files Created/Modified

**New Files:**
- `js/search.js` - Core search and filter logic
- `jobs.html` - Search results page template
- `SEARCH_FEATURE_GUIDE.md` - This guide

**Modified Files:**
- `js/job-data.js` - Enhanced with `searchJobs()` function and location data
- `job-data.js` objects now include: `location` field for each job

### Search Algorithm

The `searchJobs()` function in `js/job-data.js`:
```javascript
function searchJobs(filters = {}) {
    // Filters by exact match (sector)
    // Partial match with toLowerCase() for keyword and location
    // Returns matching jobs array
}
```

### Database Structure

Each job object now includes:
```javascript
{
    id: number,
    recruiterName: string,
    company: string,
    role: string,
    salary: string,
    deadline: string,
    category: string,
    location: string,      // NEW
    logo: string (emoji),
    description: string,
    details: string
}
```

Current job database has 8 sample jobs across 6 categories:
- Software (3 jobs): San Francisco, Seattle
- Marketing (2 jobs): New York, Boston
- Design (1 job): Austin
- Finance (1 job): Chicago
- Sales (1 job): Denver

## Styling Features

- **Responsive Design**
  - Desktop: 3-column grid
  - Tablet: 2-column grid
  - Mobile: 1 column with collapsible filters
  
- **Dark Mode Support**
  - Automatic theme detection
  - CSS variables for easy theme switching
  - Theme toggle button (🌙) in navbar

- **Color-Coded Salary**
  - Green (≥$7,000): High salary
  - Blue ($5,000-$6,999): Mid salary
  - Amber (<$5,000): Lower salary

## Testing Scenarios

### Test Case 1: Keyword Search
- Navigate to homepage
- Type "Software Engineer" in keyword field
- Click "Find Job"
- **Expected**: 5 results (3 from Software category + matches in descriptions)

### Test Case 2: Location Filter
- Visit `/jobs.html?location=San%20Francisco`
- **Expected**: 2 results (Senior Software Engineer, Frontend Developer)

### Test Case 3: Job Type Filter
- Visit `/jobs.html?sector=Marketing`
- **Expected**: 2 results (Digital Marketing Manager, Growth Marketing Specialist)

### Test Case 4: Combined Filters
- Visit `/jobs.html?keyword=developer&sector=Software`
- Click "Apply Filters"
- **Expected**: 1 result (Frontend Developer)

### Test Case 5: Dark Mode
- Click theme toggle (🌙) on search results page
- **Expected**: Page switches to dark theme, preference persists

## Future Enhancement Ideas

1. **Advanced Filters**
   - Salary range slider
   - Company filter
   - Recently posted jobs
   - Job type (Full-time, Part-time, Contract)

2. **Search Improvements**
   - Autocomplete suggestions
   - Popular searches
   - Search history
   - Trending keywords

3. **Results Features**
   - Sort options (salary, date, relevance)
   - Save favorite jobs
   - Apply from search results
   - Email job alerts

4. **Performance**
   - Search result caching
   - Pagination for large result sets
   - Search analytics

## Browser Compatibility
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Notes
- Current job database: 8 jobs (easily scales to thousands)
- Filter operations: O(n) complexity (fast for typical use)
- No server calls required (client-side filtering)
- Page loads instantly with instant filter updates
