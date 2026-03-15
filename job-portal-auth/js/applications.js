// ==========================================
// APPLICATIONS MANAGEMENT
// ==========================================

function getApplications() {
    let apps = JSON.parse(localStorage.getItem('jobportal_applications') || '[]');
    // seed demo application for testing when empty
    if (apps.length === 0) {
        apps = [{
            jobId: 1,
            jobTitle: 'Senior Software Engineer',
            employerEmail: 'employer@test.com',
            applicantName: 'Demo User',
            applicantEmail: 'user@test.com',
            status: 'Pending',
            date: new Date().toISOString(),
            coverLetter: 'Excited to apply!'
        }];
        saveApplications(apps);
    }
    // normalize any legacy records that used userEmail
    apps = apps.map(app => {
        if (app.userEmail && !app.applicantEmail) {
            return { ...app, applicantEmail: app.userEmail };
        }
        return app;
    });
    return apps;
}

function saveApplications(apps) {
    localStorage.setItem('jobportal_applications', JSON.stringify(apps));
}

function applyToJob(jobId, userEmail, coverLetter = '') {
    if (!jobId || !userEmail) {
        return { success: false, message: 'Job ID and user email required.' };
    }

    const apps = getApplications();

    // prevent duplicate application by same user
    const existing = apps.find(a => a.jobId === jobId && a.applicantEmail === userEmail);
    if (existing) {
        return { success: false, message: 'You have already applied to this job.' };
    }

    const job = getJobById(jobId) || {};
    const appsData = {
        jobId,
        jobTitle: job.role || '',
        employerEmail: job.employerEmail || '',
        applicantName: '',
        applicantEmail: userEmail,
        status: 'Pending',
        date: new Date().toISOString(),
        coverLetter
    };
    // fill applicantName if available from auth
    const current = auth.getCurrentUser();
    if (current) appsData.applicantName = current.name;
    apps.push(appsData);
    saveApplications(apps);
    return { success: true };
}

function getApplicationsByJob(jobId) {
    return getApplications().filter(a => a.jobId === jobId);
}

function getApplicationsByUser(userEmail) {
    return getApplications().filter(a => a.applicantEmail === userEmail);
}

function getApplicationsByEmployer(employerEmail) {
    const apps = getApplications();
    // need job data to filter by employerEmail
    const employerJobs = getAllJobs().filter(j => j.employerEmail === employerEmail).map(j => j.id);
    return apps.filter(a => employerJobs.includes(a.jobId));
}

// update an existing application
function updateApplication(jobId, userEmail, updates = {}) {
    const apps = getApplications();
    const idx = apps.findIndex(a => a.jobId === jobId && (a.applicantEmail === userEmail || a.userEmail === userEmail));
    if (idx === -1) {
        return { success: false, message: 'Application not found' };
    }
    apps[idx] = { ...apps[idx], ...updates };
    saveApplications(apps);
    return { success: true };
}

// optional helper for grouping
function getApplicationsGroupedByJob(employerEmail) {
    const byJob = {};
    const apps = getApplicationsByEmployer(employerEmail);
    apps.forEach(a => {
        if (!byJob[a.jobId]) byJob[a.jobId] = [];
        byJob[a.jobId].push(a);
    });
    return byJob;
}
