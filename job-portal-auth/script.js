// ----------------------------
// FIXED ADMIN (ONLY ONE)
// ----------------------------
const adminEmail = "admin@jobportal.com";
const adminPassword = "admin123";

// ----------------------------
// GET USERS FROM LOCAL STORAGE
// ----------------------------
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// ----------------------------
// SAVE USERS TO LOCAL STORAGE
// ----------------------------
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// ----------------------------
// REGISTER USER
// ----------------------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("regName").value;
        const email = document.getElementById("regEmail").value;
        const contact = document.getElementById("regContact").value;
        const gender = document.getElementById("regGender").value;
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("regConfirmPassword").value;
        const role = document.getElementById("regRole").value;

        // Validate contact number
        if (!/^\d{10}$/.test(contact)) {
            showError("Contact number must be 10 digits!");
            return;
        }

        // Validate password strength
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            showError("Password must contain at least 8 characters, including uppercase, lowercase, number, and special character!");
            return;
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            showError("Passwords do not match!");
            return;
        }

        let users = getUsers();

        // Check if email already exists
        const userExists = users.find(user => user.email === email);
        if (userExists) {
            showError("This email is already registered!");
            return;
        }

        users.push({
            name: name,
            email: email,
            contact: contact,
            gender: gender,
            password: password,
            role: role
        });

        saveUsers(users);
        showSuccess("Registration successful! Redirecting to login...");
        
        setTimeout(() => {
            window.location.href = "index.html";
        }, 2000);
    });

    function showError(message) {
        const errorDiv = document.getElementById("errorMessage");
        errorDiv.innerHTML = `<div class="alert alert-danger alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
    }

    function showSuccess(message) {
        const successDiv = document.getElementById("successMessage");
        successDiv.innerHTML = `<div class="alert alert-success alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
    }
}

// ----------------------------
// LOGIN USER
// ----------------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        const role = document.getElementById("loginRole").value;

        // ADMIN LOGIN
        if (role === "admin") {
            if (email === adminEmail && password === adminPassword) {
                sessionStorage.setItem("currentUser", JSON.stringify({
                    email: email,
                    name: "Admin",
                    role: role
                }));
                alert("Admin Login Successful!");
                window.location.href = "dashboard-admin.html";
            } else {
                alert("Wrong Admin Credentials!");
            }
            return;
        }

        // CANDIDATE / EMPLOYER LOGIN
        let users = getUsers();
        const user = users.find(
            u =>
                u.email === email &&
                u.password === password &&
                u.role === role
        );

        if (user) {
            // Store user in session
            sessionStorage.setItem("currentUser", JSON.stringify({
                email: user.email,
                name: user.name,
                role: user.role,
                contact: user.contact,
                gender: user.gender
            }));
            
            alert(role === "candidate" ? "Job Seeker Login Successful!" : "Employer Login Successful!");
            
            // Redirect based on role
            if (role === "candidate") {
                window.location.href = "dashboard-jobseeker.html";
            } else if (role === "employer") {
                window.location.href = "dashboard-employer.html";
            }
        } else {
            alert("Invalid Login Details!");
        }
    });
}

// ----------------------------
// LOGOUT USER
// ----------------------------
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", function(e) {
        e.preventDefault();
        sessionStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });
}

// ----------------------------
// CREATE TEST USERS
// ----------------------------
function createTestUsers() {
    let users = getUsers();
    
    // Check if test users already exist
    const candidateExists = users.find(u => u.email === "candidate@test.com");
    const employerExists = users.find(u => u.email === "employer@test.com");
    
    if (!candidateExists) {
        users.push({
            name: "John Candidate",
            email: "candidate@test.com",
            password: "Password@123",
            role: "candidate",
            contact: "9876543210",
            gender: "male"
        });
    }
    
    if (!employerExists) {
        users.push({
            name: "Tech Recruitment Co",
            email: "employer@test.com",
            password: "Password@123",
            role: "employer",
            contact: "9123456789",
            gender: "male"
        });
    }
    
    saveUsers(users);
    alert("Test users created successfully!\n\nCandidate: candidate@test.com / Password@123\nEmployer: employer@test.com / Password@123");
}
