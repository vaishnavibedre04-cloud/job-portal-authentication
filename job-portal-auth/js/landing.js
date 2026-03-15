// ==========================================
// LANDING PAGE FUNCTIONALITY
// ==========================================

let currentSearchQuery = '';
let currentCategoryFilter = '';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Landing page loaded');
    renderJobCards(getAllJobs());
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search input on Enter key
    document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchJobs();
        }
    });

    // Filter input real-time
    document.getElementById('filterInput').addEventListener('input', applyFilter);

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Render job cards
function renderJobCards(jobs) {
    const container = document.getElementById('jobsContainer');
    const noResults = document.getElementById('noResults');

    if (!jobs || jobs.length === 0) {
        container.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    container.innerHTML = jobs.map(job => `
        <div class="col-md-6 col-lg-6">
            <div class="job-card">
                <!-- Job Card Header -->
                <div class="job-card-header">
                    <div class="company-logo">
                        ${job.logo}
                    </div>
                    <div class="job-header-info">
                        <h5>${job.recruiterName}</h5>
                        <p>${job.company}</p>
                    </div>
                </div>

                <!-- Job Card Body -->
                <div class="job-card-body">
                    <h6 class="job-title">${job.role}</h6>
                    <p class="job-description">${job.description}</p>

                    <!-- Job Details -->
                    <div class="job-details">
                        <div class="detail-item">
                            <i class="fas fa-dollar-sign"></i>
                            <span>${job.salary}</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-calendar"></i>
                            <span>${job.deadline}</span>
                        </div>
                    </div>

                    <!-- Category Badge -->
                    <span class="job-category">${job.category}</span>
                </div>

                <!-- Job Card Footer -->
                <div class="job-card-footer">
                    <div class="job-salary">${job.salary}</div>
                    <button class="view-detail-btn" onclick="viewJobDetail(${job.id})">
                        View Detail <i class="fas fa-arrow-right ms-2"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Add animation delay to each card
    document.querySelectorAll('.job-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Search jobs by keyword
function searchJobs() {
    const searchInput = document.getElementById('searchInput').value.trim();
    currentSearchQuery = searchInput;

    if (!searchInput) {
        applyFilter();
        return;
    }

    const results = searchJobsByKeyword(searchInput);
    const filtered = applyFilters(results);
    renderJobCards(filtered);

    // Scroll to results
    setTimeout(() => {
        document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Filter by tag
function filterByTag(tag) {
    document.getElementById('searchInput').value = tag;
    searchJobs();
}

// Apply all filters
function applyFilter() {
    const searchInput = document.getElementById('searchInput').value.trim();
    const categoryFilter = document.getElementById('categoryFilter').value;

    currentSearchQuery = searchInput;
    currentCategoryFilter = categoryFilter;

    let results = getAllJobs();

    // Apply search filter
    if (searchInput) {
        results = searchJobsByKeyword(searchInput);
    }

    // Apply category filter
    if (categoryFilter) {
        results = results.filter(job => job.category === categoryFilter);
    }

    renderJobCards(results);
}

// Helper function to apply filters to results
function applyFilters(jobs) {
    let results = jobs;

    const categoryFilter = document.getElementById('categoryFilter').value;
    if (categoryFilter) {
        results = results.filter(job => job.category === categoryFilter);
    }

    return results;
}

// Clear all filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterInput').value = '';
    document.getElementById('categoryFilter').value = '';
    currentSearchQuery = '';
    currentCategoryFilter = '';

    renderJobCards(getAllJobs());
}

// View job detail
function viewJobDetail(jobId) {
    const job = getJobById(jobId);
    if (job) {
        // Store in sessionStorage for detail page
        sessionStorage.setItem('selectedJob', JSON.stringify(job));
        // Redirect to detail page
        window.location.href = `job-detail.html?id=${jobId}`;
    }
}

// Smooth transitions for navigation
document.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNavbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-md)';
    }
});

// Add active class to nav links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
});

console.log('Landing page scripts loaded successfully');
