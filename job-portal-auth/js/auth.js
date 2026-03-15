// Authentication System - Frontend Demo
class AuthSystem {
  constructor() {
    this.demoAccounts = [
      { email: 'admin@test.com', password: 'admin123', role: 'admin', name: 'Admin User' },
      { email: 'employer@test.com', password: 'employer123', role: 'employer', name: 'Employer User' },
      { email: 'user@test.com', password: 'user123', role: 'user', name: 'Job Seeker' }
    ];
    this.storageKey = 'jobportal_user';
    this.usersKey = 'jobportal_users';
    this.initStorage();
  }

  // Initialize localStorage with demo accounts
  initStorage() {
    if (!localStorage.getItem(this.usersKey)) {
      localStorage.setItem(this.usersKey, JSON.stringify(this.demoAccounts));
    }
  }

  // Get all registered users
  getAllUsers() {
    return JSON.parse(localStorage.getItem(this.usersKey)) || this.demoAccounts;
  }

  // Save new user
  registerUser(userData) {
    const users = this.getAllUsers();
    const userExists = users.some(u => u.email === userData.email);
    
    if (userExists) {
      return { success: false, message: 'Email already registered' };
    }

    users.push({
      email: userData.email,
      password: userData.password,
      role: userData.role,
      name: userData.name,
      registeredDate: new Date().toISOString()
    });

    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return { success: true, message: 'Registration successful' };
  }

  // Login user
  login(email, password, role) {
    const users = this.getAllUsers();
    const user = users.find(u => u.email === email && u.password === password && u.role === role);

    if (!user) {
      return { success: false, message: 'Invalid email, password, or role' };
    }

    // Save current session
    const sessionData = {
      email: user.email,
      name: user.name,
      role: user.role,
      loginTime: new Date().toISOString()
    };

    localStorage.setItem(this.storageKey, JSON.stringify(sessionData));
    return { success: true, user: sessionData };
  }

  // Get current logged-in user
  getCurrentUser() {
    const user = localStorage.getItem(this.storageKey);
    return user ? JSON.parse(user) : null;
  }

  // Check if user is logged in
  isLoggedIn() {
    return this.getCurrentUser() !== null;
  }

  // Logout user
  logout() {
    localStorage.removeItem(this.storageKey);
  }

  // Get dashboard URL based on role
  getDashboardUrl(role) {
    const dashboards = {
      admin: 'admin-dashboard.html',
      employer: 'employer-dashboard.html',
      user: 'user-dashboard.html'
    };
    return dashboards[role] || 'dashboard.html';
  }

  // Validate password strength
  validatePassword(password) {
    const errors = [];
    if (password.length < 6) errors.push('Password must be at least 6 characters');
    if (!/[A-Z]/.test(password)) errors.push('Password must contain uppercase letter');
    if (!/[0-9]/.test(password)) errors.push('Password must contain number');
    return errors;
  }

  // Validate email
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

// Initialize global auth instance
const auth = new AuthSystem();

// Redirect to login if not authenticated (call on protected pages)
function protectPage() {
  if (!auth.isLoggedIn()) {
    window.location.href = 'index.html';
  }
}

// Check role access
function protectPageByRole(requiredRole) {
  const user = auth.getCurrentUser();
  if (!user || user.role !== requiredRole) {
    window.location.href = 'index.html';
  }
}
