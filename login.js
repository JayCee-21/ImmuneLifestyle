// Get elements
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");

// Toggle to Register form
showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
});

// Toggle to Login form
showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});

// Helper function to get users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Helper function to save users to localStorage
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Check if user is already remembered
window.addEventListener('load', () => {
    const rememberedUser = JSON.parse(localStorage.getItem("rememberedUser"));
    if (rememberedUser) {
        alert(`Welcome back, ${rememberedUser.name}!`);
        // Optionally redirect to homepage
        // window.location.href = "index.html";
    }
});

// Handle register form submission
registerForm.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = registerForm.querySelector('input[type="text"]').value.trim();
    const email = registerForm.querySelector('input[type="email"]').value.trim();
    const phone = registerForm.querySelector('input[type="tel"]').value.trim();
    const password = registerForm.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = registerForm.querySelectorAll('input[type="password"]')[1].value;

    if(!name || !email || !phone || !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if(password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let users = getUsers();
    const userExists = users.some(user => user.email === email);

    if(userExists) {
        alert("Email already registered. Please login.");
        return;
    }

    // Save new user
    users.push({ name, email, phone, password });
    saveUsers(users);

    alert(`Account registered successfully for: ${name}`);
    registerForm.querySelector('form').reset();
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});

// Handle login form submission
loginForm.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const password = loginForm.querySelector('input[type="password"]').value;
    const remember = document.getElementById("remember").checked;

    if(!email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    let users = getUsers();
    const user = users.find(user => user.email === email && user.password === password);

    if(user) {
        alert(`Welcome back, ${user.name}!`);
        loginForm.querySelector('form').reset();

        if(remember) {
            localStorage.setItem("rememberedUser", JSON.stringify(user));
        } else {
            localStorage.removeItem("rememberedUser");
        }

        // Optional: redirect to homepage after login
        // window.location.href = "index.html";
    } else {
        alert("Invalid email or password.");
    }
});
