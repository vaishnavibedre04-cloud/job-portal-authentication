# Job Portal - Modern Hiring Platform

A responsive, modern Job Portal web application built with HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript. This platform connects job seekers with employers for an optimal hiring experience.

## 🎨 Features

### 1. **Responsive Navigation Bar**
- Logo branding with "JOB-PORTAL." text
- Sticky navbar that stays at the top while scrolling
- Navigation menu items:
  - Home
  - View Jobs
  - Post Jobs
  - Posted Jobs
  - Dashboard
  - Contact
- Authentication buttons (Login & Register)
- Mobile-friendly hamburger menu
- Modern gradient background (Purple to Blue)

### 2. **Hero Section**
- Eye-catching headline: "Find Your Perfect Job"
- Professional search bar with:
  - Job search input field
  - Search button with icon
  - Real-time filtering capability
- Suggested job categories:
  - Software
  - Marketing
  - UI/UX Design
- Decorative illustration section with:
  - Animated floating circles
  - Laptop icon with animation
  - Professional imagery placeholder
- Responsive layout for all screen sizes

### 3. **Job Listings Section**
- Grid layout displaying job cards (2 columns on desktop)
- Each job card includes:
  - **Company Avatar**: Emoji avatar with background
  - **Recruiter Name**: Person responsible for hiring
  - **Company Name**: Organization name
  - **Job Title**: Position title
  - **Salary**: Monthly compensation
  - **Deadline**: Application deadline
  - **Category Badge**: Job category with gradient background
  - **View Details Button**: Link to job details page
- **Interactive Features**:
  - Hover effects with smooth animations
  - Shadow transitions
  - Cards lift up on hover
  - Click to view full job details
- **Search Functionality**:
  - Filter jobs by keyword
  - Search by job title, company, or category
  - Real-time filtering results
- Load More functionality for pagination

### 4. **Job Details Page**
- Full job information display
- Company and recruiter information
- Job specifications (salary, deadline, location, type)
- Detailed job description
- Responsibilities list
- Requirements checklist
- Apply and Save buttons
- Recruiter contact information
- Social sharing options

### 5. **User Authentication**
- **Login Page** with:
  - Role selection (Job Seeker, Employer, Admin)
  - Email and password fields
  - Password visibility toggle
  - Form validation
  - Demo credentials display
  - Create test users functionality
  - Professional gradient background
  - Animated card entrance

### 6. **Dashboard Features**
- **Job Seeker Dashboard**: View applications, saved jobs, profile
- **Employer Dashboard**: Post jobs, manage listings, view applications
- **Admin Dashboard**: User management, statistics, system management

### 7. **Footer**
- Company information section
- Quick links navigation
- Contact information
- Social media links
- Social icons with hover effects
- Copyright information
- Professional dark gradient background

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: Bootstrap 5.3.2
- **Icons**: Font Awesome 6.4.0
- **Styling**: 
  - CSS3 Flexbox & Grid
  - Gradient backgrounds
  - CSS animations & transitions
  - CSS variables for consistent theming
- **Storage**: LocalStorage (for demo data)
- **Server**: Python HTTP Server

## 📁 Project Structure

```
job-portal-auth/
├── index.html                 # Login page
├── home.html                  # Home page with job listings
├── job-detail.html            # Job details page
├── create-account.html        # Registration page
├── dashboard-admin.html       # Admin dashboard
├── dashboard-employer.html    # Employer dashboard
├── dashboard-jobseeker.html   # Job seeker dashboard
├── post-job.html              # Post a new job
├── manage-jobs.html           # Manage posted jobs
├── manage-users.html          # User management
├── my-applications.html       # My job applications
├── profile-employer.html      # Employer profile
├── profile-jobseeker.html     # Job seeker profile
├── view-applications.html     # View job applications
├── site-statistics.html       # Statistics page
├── style.css                  # Main stylesheet
├── style-home.css             # Home page specific styles
├── script.js                  # Main JavaScript file
└── README.md                  # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for running local server)

### Installation & Setup

1. **Clone or Download the Project**
   ```bash
   git clone <repository-url>
   cd job-portal-auth
   ```

2. **Start Local Server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Python 2
   python -m SimpleHTTPServer 8000
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:8000`
   - Or go directly to `http://localhost:8000/home.html` for the home page

### Demo Credentials

**Admin Account:**
- Email: `admin@jobportal.com`
- Password: `admin123`

**Job Seeker Account:**
- Email: `candidate@test.com`
- Password: `Password@123`

**Employer Account:**
- Email: `employer@test.com`
- Password: `Password@123`

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

### Mobile-Specific Features:
- Hamburger menu for navigation
- Stack layout for job cards
- Touch-friendly button sizes
- Optimized typography
- Responsive images

## 🎯 Key Features Explained

### Search Functionality
```javascript
// Filter jobs by keyword
filterJobs('Software') // Returns all software-related jobs
```

### Job Data Structure
```javascript
{
  id: 1,
  companyLogo: "👨‍💼",
  recruiterName: "John Smith",
  companyName: "Tech Corp",
  jobTitle: "Senior Software Engineer",
  salary: "$8000 / month",
  deadline: "2024-02-28",
  category: "Software"
}
```

### Interactive Features
- **Hover Effects**: Cards lift and shadow increases
- **Smooth Transitions**: All animations use CSS transitions
- **Form Validation**: Real-time input validation
- **Loading States**: Visual feedback during operations
- **Password Toggle**: Show/hide password functionality

## 🎨 Color Scheme

- **Primary**: `#667eea` (Blue-Purple)
- **Secondary**: `#764ba2` (Deep Purple)
- **Success**: `#11998e` (Teal)
- **Background**: `#f8f9fa` (Light Gray)
- **Text**: `#2c3e50` (Dark Blue-Gray)
- **Muted**: `#6c757d` (Medium Gray)

## 💾 Data Management

The application uses:
- **LocalStorage**: For storing user accounts and job data
- **SessionStorage**: For storing current user session
- **Demo Data**: Sample jobs and users included

## 🔐 Security Features

- Password validation (8+ characters, uppercase, lowercase, number, special char)
- Contact number validation (10 digits)
- Email format validation
- XSS protection through innerHTML safety
- Role-based access control

## 🎬 Animations & Effects

- **Fade In**: Page elements fade in on load
- **Slide Up**: Cards animate upward on appearance
- **Float**: Decorative circles float up and down
- **Bounce**: Icons bounce on hover
- **Hover Lift**: Cards lift on hover with shadow increase
- **Smooth Transitions**: All color and transform changes are smooth

## 🔧 Customization

### Change Primary Color
Edit the CSS variable in `style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

### Add More Jobs
Edit the `jobListings` array in `home.html`:
```javascript
const jobListings = [
    {
        id: 1,
        companyLogo: "👨‍💼",
        // ... rest of job data
    }
];
```

### Modify Navigation Links
Edit the navbar in `home.html` or other pages to match your routing.

## 📊 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚧 Future Enhancements

- [ ] Backend integration with Node.js/Express or Django
- [ ] Database implementation (MongoDB, PostgreSQL)
- [ ] User authentication with JWT tokens
- [ ] Email notifications
- [ ] Advanced job filtering and sorting
- [ ] User profile customization
- [ ] Job recommendations based on skills
- [ ] Application status tracking
- [ ] Interview scheduling
- [ ] Payment integration for job postings
- [ ] React/Next.js version

## 📝 Code Quality

- Clean, readable, well-commented code
- Semantic HTML5 markup
- CSS variables for consistency
- Vanilla JavaScript (no dependencies except Bootstrap)
- Accessibility considerations (ARIA labels, semantic HTML)
- Mobile-first responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support, please contact:
- Email: support@jobportal.com
- Phone: +1 (800) 123-4567

## 👨‍💻 Author

**Job Portal Development Team**
- Created: January 2024
- Version: 1.0.0

---

**Happy Job Hunting! 🎉**

## Screenshots & Preview

### Home Page
- Modern hero section with search functionality
- Job listings in responsive grid
- Featured job opportunities
- Professional footer

### Job Details Page
- Complete job information
- Recruiter details
- Apply and save options
- Share functionality

### Login Page
- Role-based login (Job Seeker, Employer, Admin)
- Professional gradient background
- Demo credentials display
- Form validation

### Responsive Design
- Mobile hamburger menu
- Stack layout on tablets
- Full responsive experience

## Performance

- Optimized for fast loading
- Minimal dependencies
- Efficient CSS selectors
- Smooth animations using CSS (not JavaScript)
- Fast search and filtering

## Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast ratios
- Screen reader friendly
- Focus states on interactive elements

---

**Start your career journey with Job Portal today!** 🚀
