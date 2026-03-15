// ==========================================
// SEARCH & FILTER FUNCTIONALITY
// ==========================================

class JobSearch {
    constructor() {
        this.currentFilters = {
            keyword: '',
            location: '',
            sector: ''
        };
        this.results = [];
        this.init();
    }

    init() {
        // Get filters from URL parameters
        this.getFiltersFromURL();
        // Execute search with current filters
        this.executeSearch();
        // Render results
        this.renderResults();
        // Setup filter event listeners
        this.setupFilterListeners();
    }

    getFiltersFromURL() {
        const params = new URLSearchParams(window.location.search);
        this.currentFilters = {
            keyword: params.get('keyword') || '',
            location: params.get('location') || '',
            sector: params.get('sector') || ''
        };
        
        // Update form inputs with URL parameters
        this.updateFormInputs();
    }

    updateFormInputs() {
        const keywordInput = document.getElementById('filterKeyword');
        const locationInput = document.getElementById('filterLocation');
        const sectorSelect = document.getElementById('filterSector');

        if (keywordInput) keywordInput.value = this.currentFilters.keyword;
        if (locationInput) locationInput.value = this.currentFilters.location;
        if (sectorSelect) sectorSelect.value = this.currentFilters.sector;
    }

    executeSearch() {
        this.results = searchJobs(this.currentFilters);
    }

    setupFilterListeners() {
        const filterForm = document.getElementById('filterForm');
        const filterKeyword = document.getElementById('filterKeyword');
        const filterLocation = document.getElementById('filterLocation');
        const filterSector = document.getElementById('filterSector');

        if (filterForm) {
            filterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.applyFilters();
            });
        }

        // Real-time filter updates
        [filterKeyword, filterLocation, filterSector].forEach(el => {
            if (el) {
                el.addEventListener('change', () => this.applyFilters());
            }
        });
    }

    applyFilters() {
        const keywordInput = document.getElementById('filterKeyword');
        const locationInput = document.getElementById('filterLocation');
        const sectorSelect = document.getElementById('filterSector');

        this.currentFilters = {
            keyword: keywordInput?.value || '',
            location: locationInput?.value || '',
            sector: sectorSelect?.value || ''
        };

        // Update URL without page reload
        const queryParams = new URLSearchParams();
        if (this.currentFilters.keyword) queryParams.set('keyword', this.currentFilters.keyword);
        if (this.currentFilters.location) queryParams.set('location', this.currentFilters.location);
        if (this.currentFilters.sector) queryParams.set('sector', this.currentFilters.sector);

        const newUrl = window.location.pathname + (queryParams.toString() ? '?' + queryParams.toString() : '');
        window.history.replaceState({}, '', newUrl);

        // Re-execute search
        this.executeSearch();
        this.renderResults();
    }

    renderResults() {
        const resultsContainer = document.getElementById('jobResults');
        const noResultsMsg = document.getElementById('noResults');
        const resultCount = document.getElementById('resultCount');
        const resultCount2 = document.getElementById('resultCount2');

        if (!resultsContainer) return;

        // Update result count
        if (resultCount) {
            resultCount.textContent = this.results.length;
        }
        if (resultCount2) {
            resultCount2.textContent = this.results.length;
        }

        if (this.results.length === 0) {
            resultsContainer.innerHTML = '';
            if (noResultsMsg) {
                noResultsMsg.style.display = 'block';
            }
            return;
        }

        if (noResultsMsg) {
            noResultsMsg.style.display = 'none';
        }

        resultsContainer.innerHTML = this.results.map(job => this.createJobCard(job)).join('');
    }

    createJobCard(job) {
        const categoryEmoji = this.getCategoryEmoji(job.category || job.jobType);
        const salaryColor = this.getSalaryColor(job.salary);
        const jobTypeLabel = job.jobType || job.category || 'General';

        return `
            <div class="job-card">
                <div class="job-card-header">
                    <div class="job-logo">${job.logo}</div>
                    <div class="job-card-info">
                        <h3 class="job-title">${this.escapeHtml(job.role)}</h3>
                        <p class="job-company">${this.escapeHtml(job.company)}</p>
                    </div>
                </div>

                <div class="job-card-body">
                    <p class="job-description">${this.escapeHtml(job.description)}</p>
                    
                    <div class="job-meta">
                        <span class="meta-item">
                            <span class="meta-label">Job Type</span>
                            <span class="meta-value">${categoryEmoji} ${jobTypeLabel}</span>
                        </span>
                        <span class="meta-item">
                            <span class="meta-label">Location</span>
                            <span class="meta-value">📍 ${job.location || 'Remote'}</span>
                        </span>
                        <span class="meta-item">
                            <span class="meta-label">Salary</span>
                            <span class="meta-value salary-badge" style="background-color: ${salaryColor};">${job.salary}</span>
                        </span>
                        <span class="meta-item">
                            <span class="meta-label">Deadline</span>
                            <span class="meta-value">📅 ${job.deadline}</span>
                        </span>
                    </div>

                    <p class="job-recruiter">Posted by <strong>${this.escapeHtml(job.recruiterName)}</strong></p>
                </div>

                <div class="job-card-footer">
                    <a href="job-detail.html?id=${job.id}" class="btn-view-detail">View Details →</a>
                </div>
            </div>
        `;
    }

    getCategoryEmoji(category) {
        const emojiMap = {
            'Software': '💻',
            'Marketing': '📱',
            'Design': '🎨',
            'Finance': '💰',
            'Sales': '🤝',
            'Operations': '⚙️',
            'Full-Time': '⏱️',
            'Part-Time': '🕒',
            'Internship': '🎓',
            'Remote': '🏡',
            'Hybrid': '🛰️'
        };
        return emojiMap[category] || '💼';
    }

    getSalaryColor(salary) {
        // Extract numeric salary
        const match = salary.match(/\d+/);
        if (!match) return '#3b82f6';
        
        const amount = parseInt(match[0]);
        if (amount >= 7000) return '#10b981'; // Green for high salary
        if (amount >= 5000) return '#0ea5e9'; // Blue for mid salary
        return '#f59e0b'; // Amber for lower salary
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize search when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('jobResults')) {
        window.jobSearch = new JobSearch();
    }
});
