// ==========================================
// JOB PORTAL - MAIN JAVASCRIPT FILE
// ==========================================

/**
 * Admin Credentials (Fixed)
 * Email: admin@jobportal.com
 * Password: admin123
 */
const adminEmail = "admin@jobportal.com";
const adminPassword = "admin123";

/**
 * ==========================================
 * STORAGE MANAGEMENT
 * ==========================================
 */

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem("currentUser"));
}

function setCurrentUser(user) {
    sessionStorage.setItem("currentUser", JSON.stringify(user));
}

function clearCurrentUser() {
    sessionStorage.removeItem("currentUser");
}

/**
 * ==========================================
 * FORM VALIDATION
 * ==========================================
 */

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return re.test(password);
}

function validateContact(contact) {
    return /^\d{10}$/.test(contact);
}

/**
 * ==========================================
 * ALERT MESSAGES
 * ==========================================
 */

function showError(message) {
    const alertDiv = document.getElementById("messageAlert") || document.getElementById("errorMessage");
    if (alertDiv) {
        alertDiv.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <i class="fas fa-exclamation-circle me-2"></i>
                <strong>Error:</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        console.error('Error:', message);
    }
}

function showSuccess(message) {
    const alertDiv = document.getElementById("messageAlert") || document.getElementById("successMessage");
    if (alertDiv) {
        alertDiv.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <i class="fas fa-check-circle me-2"></i>
                <strong>Success:</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        console.log('Success:', message);
    }
}

function showWarning(message) {
    const alertDiv = document.getElementById("messageAlert") || document.getElementById("warningMessage");
    if (alertDiv) {
        alertDiv.innerHTML = `
            <div class="alert alert-warning alert-dismissible fade show" role="alert">
                <i class="fas fa-exclamation-triangle me-2"></i>
                <strong>Warning:</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    }
}

/**
 * ==========================================
 * REGISTRATION HANDLER
 * ==========================================
 */

const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const contact = document.getElementById("regContact").value.trim();
        const gender = document.getElementById("regGender").value;
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("regConfirmPassword").value;
        const role = document.getElementById("regRole").value;

        // Validation
        if (!name) {
            showError("Name is required!");
            return;
        }

        if (!validateEmail(email)) {
            showError("Please enter a valid email!");
            return;
        }

        if (!validateContact(contact)) {
            showError("Contact number must be 10 digits!");
            return;
        }

        if (!gender) {
            showError("Please select a gender!");
            return;
        }

        if (!validatePassword(password)) {
            showError("Password must contain at least 8 characters, including uppercase, lowercase, number, and special character!");
            return;
        }

        if (password !== confirmPassword) {
            showError("Passwords do not match!");
            return;
        }

        if (!role) {
            showError("Please select a role!");
            return;
        }

        // Check if email already exists
        let users = getUsers();
        if (users.some(u => u.email === email)) {
            showError("Email already registered! Please login instead.");
            return;
        }

        // Add new user
        users.push({
            name: name,
            email: email,
            contact: contact,
            gender: gender,
            password: password,
            role: role,
            registeredDate: new Date().toISOString()
        });

        saveUsers(users);
        showSuccess("Registration successful! Redirecting to login...");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 2000);
    });
}

/**
 * ==========================================
 * LOGIN HANDLER
 * ==========================================
 */

const loginForm = document.getElementById("loginForm");
let selectedRole = "candidate";

if (loginForm) {
    // Role selection
    document.querySelectorAll(".role-btn").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelectorAll(".role-btn").forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            selectedRole = this.dataset.role;
        });
    });

    // Password toggle
    const togglePasswordBtn = document.getElementById("togglePassword");
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const input = document.getElementById("loginPassword");
            const icon = this.querySelector("i");

            if (input.type === "password") {
                input.type = "text";
                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");
            } else {
                input.type = "password";
                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");
            }
        });
    }

    // Form submission
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!email || !password) {
            showError("Please fill in all fields!");
            return;
        }

        if (!validateEmail(email)) {
            showError("Please enter a valid email!");
            return;
        }

        // Admin login
        if (selectedRole === "admin") {
            if (email === adminEmail && password === adminPassword) {
                setCurrentUser({
                    email: email,
                    name: "Admin",
                    role: "admin"
                });
                showSuccess("Admin login successful! Redirecting...");
                setTimeout(() => {
                    window.location.href = "dashboard-admin.html";
                }, 1500);
            } else {
                showError("Invalid admin credentials!");
            }
            return;
        }

        // Job Seeker / Employer login
        let users = getUsers();
        const user = users.find(u =>
            u.email === email &&
            u.password === password &&
            u.role === selectedRole
        );

        if (user) {
            setCurrentUser({
                email: user.email,
                name: user.name,
                role: user.role,
                contact: user.contact,
                gender: user.gender
            });

            const roleText = selectedRole === "candidate" ? "Job Seeker" : "Employer";
            showSuccess(`Welcome ${user.name}! Redirecting...`);

            setTimeout(() => {
                const dashboardUrl = selectedRole === "candidate"
                    ? "dashboard-jobseeker.html"
                    : "dashboard-employer.html";
                window.location.href = dashboardUrl;
            }, 1500);
        } else {
            showError("Invalid email or password!");
        }
    });
}

/**
 * ==========================================
 * CREATE TEST USERS
 * ==========================================
 */

function createTestUsers() {
    const testUsers = [
        {
            name: "John Candidate",
            email: "candidate@test.com",
            contact: "9876543210",
            gender: "Male",
            password: "Password@123",
            role: "candidate",
            registeredDate: new Date().toISOString()
        },
        {
            name: "Sarah Employer",
            email: "employer@test.com",
            contact: "9876543211",
            gender: "Female",
            password: "Password@123",
            role: "employer",
            registeredDate: new Date().toISOString()
        }
    ];

    let users = getUsers();

    testUsers.forEach(testUser => {
        if (!users.some(u => u.email === testUser.email)) {
            users.push(testUser);
        }
    });

    saveUsers(users);
    showSuccess("Test users created successfully! You can now login with the demo credentials.");
}

/**
 * ==========================================
 * LOGOUT FUNCTIONALITY
 * ==========================================
 */

function logout() {
    clearCurrentUser();
    showSuccess("Logged out successfully!");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
}

/**
 * ==========================================
 * PROFILE & USER MANAGEMENT
 * ==========================================
 */

function updateUserProfile(updatedData) {
    let users = getUsers();
    const userIndex = users.findIndex(u => u.email === getCurrentUser().email);

    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedData };
        saveUsers(users);

        // Update session
        const currentUser = getCurrentUser();
        setCurrentUser({ ...currentUser, ...updatedData });

        return true;
    }
    return false;
}

function getUserProfile(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

/**
 * ==========================================
 * JOB MANAGEMENT
 * ==========================================
 */

function getJobs() {
    return JSON.parse(localStorage.getItem("jobs")) || [];
}

function saveJobs(jobs) {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

function createJob(jobData) {
    let jobs = getJobs();
    const newJob = {
        id: Date.now(),
        ...jobData,
        createdBy: getCurrentUser().email,
        createdDate: new Date().toISOString()
    };
    jobs.push(newJob);
    saveJobs(jobs);
    return newJob;
}

function updateJob(jobId, updatedData) {
    let jobs = getJobs();
    const jobIndex = jobs.findIndex(j => j.id === jobId);

    if (jobIndex !== -1) {
        jobs[jobIndex] = { ...jobs[jobIndex], ...updatedData };
        saveJobs(jobs);
        return true;
    }
    return false;
}

function deleteJob(jobId) {
    let jobs = getJobs();
    const filteredJobs = jobs.filter(j => j.id !== jobId);
    saveJobs(filteredJobs);
    return true;
}

function getJobsByEmployer(employerEmail) {
    const jobs = getJobs();
    return jobs.filter(j => j.createdBy === employerEmail);
}

/**
 * ==========================================
 * JOB APPLICATIONS
 * ==========================================
 */

function getApplications() {
    return JSON.parse(localStorage.getItem("applications")) || [];
}

function saveApplications(applications) {
    localStorage.setItem("applications", JSON.stringify(applications));
}

function applyForJob(jobId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showError("Please login to apply for jobs!");
        return false;
    }

    let applications = getApplications();

    // Check if already applied
    if (applications.some(app => app.jobId === jobId && app.appliedBy === currentUser.email)) {
        showWarning("You have already applied for this job!");
        return false;
    }

    const newApplication = {
        id: Date.now(),
        jobId: jobId,
        appliedBy: currentUser.email,
        appliedDate: new Date().toISOString(),
        status: "pending"
    };

    applications.push(newApplication);
    saveApplications(applications);
    showSuccess("Application submitted successfully!");
    return true;
}

function getApplicationsByUser(userEmail) {
    const applications = getApplications();
    return applications.filter(app => app.appliedBy === userEmail);
}

function getApplicationsForJob(jobId) {
    const applications = getApplications();
    return applications.filter(app => app.jobId === jobId);
}

/**
 * ==========================================
 * SAVED JOBS
 * ==========================================
 */

function getSavedJobs() {
    return JSON.parse(localStorage.getItem("savedJobs")) || [];
}

function saveSavedJobs(jobs) {
    localStorage.setItem("savedJobs", JSON.stringify(jobs));
}

function saveJob(jobId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showError("Please login to save jobs!");
        return false;
    }

    let savedJobs = getSavedJobs();

    if (savedJobs.some(sj => sj.jobId === jobId && sj.savedBy === currentUser.email)) {
        // Remove if already saved
        savedJobs = savedJobs.filter(sj => !(sj.jobId === jobId && sj.savedBy === currentUser.email));
        showSuccess("Job removed from saved!");
    } else {
        // Add new saved job
        savedJobs.push({
            jobId: jobId,
            savedBy: currentUser.email,
            savedDate: new Date().toISOString()
        });
        showSuccess("Job saved successfully!");
    }

    saveSavedJobs(savedJobs);
    return true;
}

function getSavedJobsByUser(userEmail) {
    const savedJobs = getSavedJobs();
    return savedJobs.filter(sj => sj.savedBy === userEmail);
}

/**
 * ==========================================
 * STATISTICS
 * ==========================================
 */

function getStatistics() {
    const users = getUsers();
    const jobs = getJobs();
    const applications = getApplications();

    return {
        totalUsers: users.length,
        totalJobSeekers: users.filter(u => u.role === "candidate").length,
        totalEmployers: users.filter(u => u.role === "employer").length,
        totalJobs: jobs.length,
        totalApplications: applications.length,
        pendingApplications: applications.filter(a => a.status === "pending").length,
        approvedApplications: applications.filter(a => a.status === "approved").length,
        rejectedApplications: applications.filter(a => a.status === "rejected").length
    };
}

/**
 * ==========================================
 * UTILITY FUNCTIONS
 * ==========================================
 */

function formatDate(dateString) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;

    return formatDate(dateString);
}

/**
 * ==========================================
 * SEARCH & FILTER
 * ==========================================
 */

function searchJobs(query) {
    const jobs = getJobs();
    return jobs.filter(job =>
        job.title?.toLowerCase().includes(query.toLowerCase()) ||
        job.company?.toLowerCase().includes(query.toLowerCase()) ||
        job.category?.toLowerCase().includes(query.toLowerCase())
    );
}

function filterJobsByCategory(category) {
    const jobs = getJobs();
    return jobs.filter(job => job.category === category);
}

function filterJobsBySalary(minSalary, maxSalary) {
    const jobs = getJobs();
    return jobs.filter(job => {
        const salary = parseInt(job.salary);
        return salary >= minSalary && salary <= maxSalary;
    });
}

/**
 * ==========================================
 * EXPORT FUNCTIONS (if needed)
 * ==========================================
 */

function exportUsersToCSV() {
    const users = getUsers();
    const csv = 'Name,Email,Contact,Gender,Role,Registered Date\n' +
        users.map(u => `"${u.name}","${u.email}","${u.contact}","${u.gender}","${u.role}","${u.registeredDate}"`).join('\n');

    downloadCSV(csv, 'users.csv');
}

function exportJobsToCSV() {
    const jobs = getJobs();
    const csv = 'Title,Company,Category,Salary,Deadline,Posted By\n' +
        jobs.map(j => `"${j.title}","${j.company}","${j.category}","${j.salary}","${j.deadline}","${j.createdBy}"`).join('\n');

    downloadCSV(csv, 'jobs.csv');
}

function downloadCSV(csv, filename) {
    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    link.download = filename;
    link.click();
}

/**
 * ==========================================
 * INITIALIZATION
 * ==========================================
 */

document.addEventListener('DOMContentLoaded', function () {
    console.log('Job Portal JavaScript initialized successfully');
    
    // Check if user is logged in and redirect if necessary
    const currentUser = getCurrentUser();
    if (currentUser) {
        console.log('Current user:', currentUser.email);
    }

    // Set up any global event listeners if needed
    setupGlobalListeners();
});

function setupGlobalListeners() {
    // Add any global event listeners here
    // e.g., logout buttons
    const logoutButtons = document.querySelectorAll('[data-logout]');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            logout();
        });
    });
}

/**
 * ==========================================
 * CONSOLE UTILITIES
 * ==========================================
 */

// Helper functions for development/debugging
function listAllUsers() {
    console.table(getUsers());
}

function listAllJobs() {
    console.table(getJobs());
}

function listAllApplications() {
    console.table(getApplications());
}

function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone!')) {
        localStorage.clear();
        sessionStorage.clear();
        console.log('All data cleared');
        window.location.reload();
    }
}
