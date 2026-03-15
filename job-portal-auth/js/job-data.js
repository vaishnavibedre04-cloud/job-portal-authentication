// ==========================================
// JOB DATA
// persistent through localStorage, with CRUD helpers
// ==========================================

function loadJobStorage() {
    const stored = JSON.parse(localStorage.getItem('jobportal_jobs') || 'null');
    if (stored && Array.isArray(stored)) {
        return stored;
    }
    // seed default jobs if none
    const sample = [
        {
            id: 1,
            recruiterName: "Sarah Johnson",
            company: "TechCorp Solutions",
            role: "Senior Software Engineer",
            salary: "$6,000 / month",
            deadline: "15 Feb, 2026",
            category: "Software",
            jobType: "Full-Time",
            location: "San Francisco, CA",
            employerEmail: "employer@test.com",
            logo: "💻",
            description: "We're looking for an experienced software engineer to join our innovative team.",
            details: "TechCorp Solutions is seeking a Senior Software Engineer with 5+ years of experience in full-stack development. You'll work on cutting-edge technologies and lead a team of developers."
        },
        {
            id: 2,
            recruiterName: "Michael Chen",
            company: "Creative Marketing Inc",
            role: "Digital Marketing Manager",
            salary: "$4,500 / month",
            deadline: "20 Feb, 2026",
            category: "Marketing",
            jobType: "Hybrid",
            location: "New York, NY",
            employerEmail: "employer@test.com",
            logo: "📱",
            description: "Manage digital marketing campaigns for leading brands and drive online growth.",
            details: "Creative Marketing Inc is looking for an experienced Digital Marketing Manager to oversee our campaigns, manage budgets, and drive customer acquisition."
        }
    ];
    localStorage.setItem('jobportal_jobs', JSON.stringify(sample));
    return sample;
}

function saveJobStorage(jobs) {
    localStorage.setItem('jobportal_jobs', JSON.stringify(jobs));
}

// Normalize missing fields (e.g., jobType/category) for compatibility
function hydrateJob(job) {
    const category = job.category || job.jobType || 'General';
    const jobType = job.jobType || job.category || 'General';
    return { ...job, category, jobType };
}

function getAllJobs() {
    return loadJobStorage().map(hydrateJob);
}

function getJobById(id) {
    return getAllJobs().find(job => job.id === id);
}

function getJobsByCategory(category) {
    return getAllJobs().filter(job => (job.category || '').toLowerCase() === category.toLowerCase());
}

function getJobsByEmployer(email) {
    return getAllJobs().filter(job => job.employerEmail === email);
}

function addJob(job) {
    const jobs = getAllJobs();
    job.id = jobs.length ? Math.max(...jobs.map(j => j.id)) + 1 : 1;
    const normalized = hydrateJob(job);
    jobs.push(normalized);
    saveJobStorage(jobs);
    return normalized;
}

function updateJob(updated) {
    const jobs = getAllJobs();
    const idx = jobs.findIndex(j => j.id === updated.id);
    if (idx !== -1) {
        const normalized = hydrateJob({ ...jobs[idx], ...updated });
        jobs[idx] = normalized;
        saveJobStorage(jobs);
        return true;
    }
    return false;
}

function deleteJob(id) {
    let jobs = getAllJobs();
    jobs = jobs.filter(j => j.id !== id);
    saveJobStorage(jobs);
}

function searchJobs(filters = {}) {
    let results = getAllJobs();
    if (filters.keyword && filters.keyword.trim()) {
        const lowerKeyword = filters.keyword.toLowerCase();
        results = results.filter(job =>
            (job.role && job.role.toLowerCase().includes(lowerKeyword)) ||
            (job.company && job.company.toLowerCase().includes(lowerKeyword)) ||
            (job.description && job.description.toLowerCase().includes(lowerKeyword)) ||
            (job.details && job.details.toLowerCase().includes(lowerKeyword))
        );
    }
    if (filters.sector && filters.sector.trim()) {
        const lower = filters.sector.toLowerCase();
        results = results.filter(job =>
            (job.category && job.category.toLowerCase() === lower) ||
            (job.jobType && job.jobType.toLowerCase() === lower)
        );
    }
    if (filters.location && filters.location.trim()) {
        const lowerLocation = filters.location.toLowerCase();
        results = results.filter(job =>
            (job.location && job.location.toLowerCase().includes(lowerLocation)) ||
            (job.company && job.company.toLowerCase().includes(lowerLocation)) ||
            (job.description && job.description.toLowerCase().includes(lowerLocation))
        );
    }
    return results;
}

function getCategories() {
    const categories = [...new Set(getAllJobs().map(job => job.jobType || job.category || 'General'))];
    return categories.sort();
}
