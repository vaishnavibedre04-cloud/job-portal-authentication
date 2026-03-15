// ==========================================
// PORTAL UTILITY FUNCTIONS
// Shared across dashboards and pages
// ==========================================

// User profile persistence
function loadUserProfile(email) {
    const profiles = JSON.parse(localStorage.getItem('jobportal_user_profiles') || '{}');
    return profiles[email] || null;
}

function saveUserProfile(email, profile) {
    const profiles = JSON.parse(localStorage.getItem('jobportal_user_profiles') || '{}');
    profiles[email] = profile;
    localStorage.setItem('jobportal_user_profiles', JSON.stringify(profiles));
}

// Employer profile persistence
function loadEmployerProfile(email) {
    const profs = JSON.parse(localStorage.getItem('jobportal_employer_profiles') || '{}');
    return profs[email] || null;
}

function saveEmployerProfile(email, profile) {
    const profs = JSON.parse(localStorage.getItem('jobportal_employer_profiles') || '{}');
    profs[email] = profile;
    localStorage.setItem('jobportal_employer_profiles', JSON.stringify(profs));
}

// Basic date formatting
function formatDate(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleString();
}
