# Job Portal - Features & Usage Guide

## 📋 Table of Contents
1. [Navigation & Layout](#navigation--layout)
2. [Homepage Features](#homepage-features)
3. [User Authentication](#user-authentication)
4. [Job Seeker Features](#job-seeker-features)
5. [Employer Features](#employer-features)
6. [Admin Features](#admin-features)
7. [Technical Details](#technical-details)

---

## Navigation & Layout

### Sticky Navigation Bar
The navigation bar remains visible as you scroll through the page.

**Components:**
- **Logo**: "JOB-PORTAL." with briefcase icon
- **Menu Items**: 
  - Home
  - View Jobs
  - Post Jobs
  - Posted Jobs
  - Dashboard
  - Contact
- **Auth Buttons**: 
  - Login (Outlined button)
  - Register (Solid button)
- **Mobile Menu**: Hamburger menu on screens < 992px

**Features:**
- Smooth scrolling navigation
- Active link highlighting
- Responsive design
- Gradient background (Purple to Blue)

---

## Homepage Features

### 1. Hero Section

**Search Bar**
```html
<input placeholder="Search jobs e.g. software engineer...">
<button>Search</button>
```

**Functionality:**
- Real-time job filtering
- Search by job title, company, or category
- Highlighted suggested tags
- Smooth scrolling to results

**Suggested Tags:**
- Software Engineer
- Marketing Manager
- UI/UX Designer

**Illustration:**
- Animated floating circles
- Laptop icon with bounce animation
- Professional imagery space

### 2. Job Listings Grid

**Layout:**
- 2 columns on desktop (1200px+)
- 2 columns on tablet (768px - 1199px)
- 1 column on mobile (< 768px)

**Job Card Components:**
```
┌─────────────────────────┐
│ [Avatar] Name  Company  │
├─────────────────────────┤
│ Job Title               │
│ $ Salary  📅 Deadline   │
│ [Category Badge]        │
├─────────────────────────┤
│ View Details →          │
└─────────────────────────┘
```

**Card Features:**
- Hover animation (lift + shadow)
- Color transition on hover
- Gradient badges
- Smooth transitions
- Click to view details

### 3. Footer

**Sections:**
1. **About**: Company description
2. **Quick Links**: Navigation links
3. **Contact**: Email, phone, social links

**Social Links:**
- Facebook
- Twitter
- LinkedIn

---

## User Authentication

### Login Page

**URL:** `http://localhost:8000/index.html`

**Role Selection:**
Three role options:
1. **Job Seeker** 👤 - Apply for jobs
2. **Employer** 🏢 - Post and manage jobs
3. **Admin** 🛡️ - System management

**Form Fields:**
- Email address (validated)
- Password (toggle visibility)
- Remember me (optional)

**Features:**
- Real-time validation
- Error messages
- Loading states
- Demo credentials display
- Create test users button

### Registration Page

**URL:** `http://localhost:8000/create-account.html`

**Required Fields:**
- Full Name
- Email Address
- Contact Number (10 digits)
- Gender (Male/Female/Other)
- Password (8+ chars, uppercase, lowercase, number, special char)
- Confirm Password
- Role Selection

**Validation:**
```javascript
// Email format
user@example.com ✓
invalid.email ✗

// Password requirements
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character (@$!%*?&)

// Contact number
10 digits only (9876543210) ✓
```

### Demo Credentials

**Admin:**
```
Email: admin@jobportal.com
Password: admin123
```

**Job Seeker:**
```
Email: candidate@test.com
Password: Password@123
```

**Employer:**
```
Email: employer@test.com
Password: Password@123
```

---

## Job Seeker Features

### Dashboard

**URL:** `http://localhost:8000/dashboard-jobseeker.html`

**Components:**
1. **Profile Overview**
   - Name and contact info
   - Profile completeness indicator
   - Edit profile button

2. **My Applications**
   - List of applied jobs
   - Application status
   - Company information
   - Applied date
   - View job details link

3. **Saved Jobs**
   - Bookmark important jobs
   - Quick access to saved listings
   - Sort and filter options

4. **Job Recommendations**
   - Suggested jobs based on profile
   - Quick apply button
   - Skill match percentage

### Profile Page

**URL:** `http://localhost:8000/profile-jobseeker.html`

**Editable Fields:**
- Full Name
- Email Address
- Phone Number
- Gender
- Bio/Summary
- Skills (multi-select)
- Education
- Experience
- Resume upload

**Features:**
- Avatar customization
- Save changes functionality
- Validation on save
- Success notifications

### Job Search & Filtering

**Search Options:**
1. **Search Bar**
   - Keyword search
   - Real-time results
   - Clear search button

2. **Filters**
   - By Category
   - By Salary Range
   - By Company
   - By Location
   - By Job Type (Full-time, Part-time, Contract)

3. **Sorting**
   - Most Recent
   - Salary: High to Low
   - Salary: Low to High
   - Most Applied

### Job Application

**Steps:**
1. Click "View Details" on job card
2. Review job information
3. Click "Apply Now"
4. Confirm application
5. View application status

**Application Status:**
- Pending ⏳
- Reviewed ✓
- Shortlisted ⭐
- Rejected ✗
- Offered 🎉

---

## Employer Features

### Dashboard

**URL:** `http://localhost:8000/dashboard-employer.html`

**Components:**
1. **Posted Jobs**
   - List of all posted jobs
   - View count
   - Application count
   - Edit/Delete options

2. **Statistics**
   - Total jobs posted
   - Total applications
   - Total views
   - Profile views

3. **Applications**
   - View all applications
   - Filter by status
   - Accept/Reject functionality
   - Send message to candidate

### Post a Job

**URL:** `http://localhost:8000/post-job.html`

**Job Details Form:**
```
Job Title*           [Text input]
Company Name*        [Text input]
Category*            [Dropdown]
  - Software
  - Marketing
  - Design
  - Finance
  - Other

Job Type*            [Radio buttons]
  - Full-time
  - Part-time
  - Contract

Salary*              [Number input]
Deadline*            [Date input]
Location             [Text input]
Description*         [Rich text editor]
Responsibilities     [Text area]
Requirements*        [Text area]
```

**Features:**
- Save as draft
- Preview job posting
- Publish immediately
- Schedule posting

### Manage Jobs

**URL:** `http://localhost:8000/manage-jobs.html`

**Actions:**
- View job details
- Edit job
- Delete job
- View applications
- Mark as filled/closed
- Repost job

**Filters:**
- Active jobs
- Closed jobs
- Draft jobs
- Expired jobs

### View Applications

**URL:** `http://localhost:8000/view-applications.html`

**Application Details:**
- Candidate name
- Candidate email
- Applied date
- Application status
- Candidate profile link
- Message feature

**Actions:**
- Accept application
- Shortlist candidate
- Reject application
- Send message
- Schedule interview

---

## Admin Features

### Admin Dashboard

**URL:** `http://localhost:8000/dashboard-admin.html`

**Statistics:**
- Total users
- Total job seekers
- Total employers
- Total jobs posted
- Total applications
- Pending applications

**Overview:**
- Recent registrations
- Popular job categories
- Most active employers
- Top applicants

### User Management

**URL:** `http://localhost:8000/manage-users.html`

**Features:**
1. **View Users**
   - List of all registered users
   - User role
   - Registration date
   - Status (Active/Inactive)

2. **User Actions**
   - View user profile
   - Send message
   - Deactivate account
   - Delete account
   - Reset password

3. **Filters**
   - By role
   - By status
   - By registration date

### Site Statistics

**URL:** `http://localhost:8000/site-statistics.html`

**Charts & Graphs:**
- User growth over time
- Job posting trends
- Application funnel
- Category popularity
- Success metrics

**Export Options:**
- Export users as CSV
- Export jobs as CSV
- Generate reports

---

## Technical Details

### Data Structure

**User Object:**
```javascript
{
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  contact: "9876543210",
  gender: "Male",
  password: "hashed_password",
  role: "candidate", // "candidate", "employer", "admin"
  registeredDate: "2024-01-15T10:30:00Z",
  profile: {
    bio: "...",
    skills: ["JavaScript", "React"],
    education: "Bachelor's in CS"
  }
}
```

**Job Object:**
```javascript
{
  id: 1,
  title: "Senior Developer",
  company: "Tech Corp",
  category: "Software",
  jobType: "Full-time",
  salary: 8000,
  location: "San Francisco, CA",
  deadline: "2024-02-28",
  description: "...",
  responsibilities: ["..."],
  requirements: ["..."],
  createdBy: "employer@example.com",
  createdDate: "2024-01-15T10:30:00Z"
}
```

**Application Object:**
```javascript
{
  id: 1,
  jobId: 1,
  appliedBy: "candidate@example.com",
  appliedDate: "2024-01-15T10:30:00Z",
  status: "pending", // "pending", "reviewed", "shortlisted", "rejected", "offered"
  notes: "..."
}
```

### Storage

**LocalStorage Keys:**
- `users` - All registered users
- `jobs` - All job postings
- `applications` - All job applications
- `savedJobs` - Saved jobs by users

**SessionStorage:**
- `currentUser` - Currently logged-in user data

### CSS Classes & Variables

**Primary Colors:**
```css
--primary-color: #667eea;
--secondary-color: #764ba2;
--success-color: #11998e;
--danger-color: #dc3545;
```

**Shadows:**
```css
--shadow-sm: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-md: 0 10px 30px rgba(0, 0, 0, 0.15);
--shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.2);
```

**Breakpoints:**
- Mobile: < 576px
- Tablet: 576px - 991px
- Desktop: 992px - 1199px
- Large Desktop: 1200px+

### JavaScript Functions

**User Management:**
```javascript
getUsers()              // Get all users
saveUsers(users)        // Save users
getCurrentUser()        // Get logged-in user
setCurrentUser(user)    // Set logged-in user
logout()                // Logout user
```

**Job Management:**
```javascript
getJobs()               // Get all jobs
createJob(jobData)      // Create new job
updateJob(id, data)     // Update job
deleteJob(id)           // Delete job
searchJobs(query)       // Search jobs
```

**Application Management:**
```javascript
applyForJob(jobId)      // Apply for job
getApplications()       // Get all applications
getApplicationsByUser() // Get user's applications
```

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Submit form |
| `Escape` | Close modal |
| `Ctrl+S` | Save changes |
| `Tab` | Navigate form fields |
| `Alt+L` | Go to login |
| `Alt+H` | Go to home |

---

## Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✓ Full |
| Firefox | 88+ | ✓ Full |
| Safari | 14+ | ✓ Full |
| Edge | 90+ | ✓ Full |
| IE | 11 | ✗ Not supported |

---

## Troubleshooting

### Login Issues

**Problem:** Cannot login
**Solution:** 
1. Check email spelling
2. Verify password (case-sensitive)
3. Ensure correct role is selected
4. Clear browser cache
5. Try demo credentials

### Job Not Showing

**Problem:** Posted job doesn't appear
**Solution:**
1. Refresh the page
2. Check job expiration date
3. Verify job is published (not draft)
4. Check category filter

### Application Not Submitted

**Problem:** Application fails to submit
**Solution:**
1. Ensure you're logged in
2. Check if already applied
3. Verify job is still active
4. Try refreshing page

---

## Best Practices

### For Job Seekers
1. Complete your profile (more visibility)
2. Customize resume for each application
3. Save jobs for later review
4. Check application status regularly
5. Use filters to narrow job search

### For Employers
1. Write detailed job descriptions
2. Set realistic deadlines
3. Review applications promptly
4. Provide feedback to candidates
5. Keep job postings updated

### For Security
1. Never share your password
2. Logout after each session
3. Use strong passwords
4. Clear browser cache regularly
5. Report suspicious activities

---

## Support & Feedback

For support or feature requests:
- Email: support@jobportal.com
- Phone: +1 (800) 123-4567
- Website: www.jobportal.com

---

**Last Updated:** January 2024
**Version:** 1.0.0
