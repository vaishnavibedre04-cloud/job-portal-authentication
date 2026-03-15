# 💼 Job Portal - Complete Web Application

A modern, fully-featured job portal web application with separate dashboards for job seekers, employers, and administrators.

## 🚀 Features

### For Job Seekers (Candidates)
- ✅ **User Registration & Login** - Create account and secure login
- ✅ **Profile Management** - Complete professional profile with:
  - Personal information and contact details
  - Professional headline and summary
  - Skills and experience
  - Resume upload
  - Social media links (LinkedIn, GitHub, Portfolio)
- ✅ **Browse Job Listings** - Search and filter available jobs
- ✅ **Apply for Jobs** - Submit applications directly
- ✅ **Track Applications** - Monitor application status and history
- ✅ **Dashboard** - Overview of applied jobs and statistics

### For Employers
- ✅ **Company Registration & Login** - Create employer account
- ✅ **Company Profile** - Complete company information including:
  - Company details and industry
  - Contact information and location
  - Social media links
  - Website and company size
- ✅ **Post Jobs** - Create and publish job listings with:
  - Job title, description, qualifications
  - Salary range and location
  - Required skills and experience
  - Application deadline
- ✅ **Manage Jobs** - Edit, activate/deactivate, or delete job postings
- ✅ **Review Applications** - View and manage candidate applications
- ✅ **Dashboard** - Overview of jobs and applications

### For Administrators
- ✅ **Admin Dashboard** - System overview and statistics
- ✅ **User Management** - View, edit, and delete users
- ✅ **Site Statistics** - Detailed analytics including:
  - Total users, jobs, and applications
  - User breakdown (candidates vs employers)
  - Application status breakdown
  - Top employers
  - Recent activity logs

## 📁 File Structure

```
job-portal-auth/
├── index.html                 # Login page
├── register.html              # Registration page
├── dashboard-jobseeker.html   # Job seeker dashboard
├── dashboard-employer.html    # Employer dashboard
├── dashboard-admin.html       # Admin dashboard
├── profile-jobseeker.html     # Job seeker profile management
├── profile-employer.html      # Employer profile management
├── job-listings.html          # Browse all jobs
├── my-applications.html       # Track applications
├── post-job.html              # Post new job
├── manage-jobs.html           # Manage job postings
├── view-applications.html     # View candidate applications
├── manage-users.html          # Admin user management
├── site-statistics.html       # Admin statistics
├── script.js                  # Main JavaScript file
├── style.css                  # Custom styling
└── README.md                  # This file
```

## 🔐 Demo Credentials

### Admin Account
- **Email:** admin@jobportal.com
- **Password:** admin123
- **Role:** Admin

### Test Accounts
You can create new test accounts during registration for:
- Job Seekers (Candidates)
- Employers

## 🎨 Design Highlights

- **Modern UI** - Gradient backgrounds and smooth animations
- **Responsive Design** - Works on all devices (mobile, tablet, desktop)
- **Bootstrap 5** - Professional UI framework
- **Interactive Components** - Modals, forms, and dynamic content
- **Color-Coded Elements** - Easy identification of different user roles and statuses

## 💾 Data Storage

All data is stored in **LocalStorage** and **SessionStorage**:
- **Users** - Registration and login data
- **Jobs** - Job postings and details
- **Applications** - Job applications and status
- **Profiles** - User profile information
- **Current Session** - Active user session data

## 🚀 How to Run

1. **Start the local server:**
   ```bash
   python -m http.server 8000
   ```

2. **Access the application:**
   - Open your browser and navigate to: `http://localhost:8000`
   - Or click the provided host link

3. **Log in or Register:**
   - Use admin credentials to access admin panel
   - Register as a candidate or employer
   - Log in with your credentials

## 📋 User Workflows

### Job Seeker Workflow
1. Register as a Job Seeker
2. Complete your profile with personal, professional, and contact information
3. Upload your resume
4. Browse available job listings
5. Search and filter jobs by location and keywords
6. Apply for jobs that match your profile
7. Track application status in "My Applications"
8. Update your profile anytime

### Employer Workflow
1. Register as an Employer
2. Complete your company profile with company information and social links
3. Post new job listings with detailed requirements
4. Manage your job postings (edit, deactivate, delete)
5. View applications from candidates
6. Review candidate profiles and applications
7. Accept or reject applications
8. Track total applications and statistics

### Admin Workflow
1. Log in with admin credentials
2. View dashboard with system statistics
3. Manage all users (view, edit, delete)
4. Access detailed site statistics
5. Monitor recent user registrations and activities
6. Track job postings and application trends

## 🎯 Key Features Implemented

✅ User Authentication (Role-based)
✅ Separate Dashboards for all user types
✅ Complete Profile Management
✅ Job Posting & Management
✅ Application Tracking
✅ Search & Filter Functionality
✅ Admin Controls & Statistics
✅ Responsive Design
✅ Data Persistence (LocalStorage)
✅ Form Validation
✅ Error Handling
✅ Success Messages
✅ Modern UI/UX

## 🔧 Technologies Used

- **HTML5** - Page structure
- **CSS3** - Custom styling and animations
- **Bootstrap 5** - UI framework
- **JavaScript (Vanilla)** - Interactivity and logic
- **LocalStorage API** - Data persistence

## 📝 Notes

- All data is stored locally in your browser
- Clearing browser data will reset the application
- Passwords are stored in plaintext for demo purposes (use encryption in production)
- This is a frontend demo without backend server

## 🛠️ Future Enhancements

- Backend API integration
- Database implementation
- Email notifications
- Advanced search filters
- Payment gateway for premium features
- Video interviews
- Real-time notifications
- Chat system between employers and candidates

## 📞 Support

For any issues or questions, please check the browser console for error messages.

---

**Happy Job Hunting! 🎉**
