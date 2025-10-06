// Landing page functionality
console.log("Landing page loaded");

// Global variables
let currentAuthTab = 'login';
let selectedLoginRole = '';
let selectedSignupRole = '';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeAuthTabs();
    initializeRoleSelection();
    initializeFormHandlers();
    initializeAnimations();
    initializeScrollEffects();
});

// Auth tab functionality
function initializeAuthTabs() {
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabType = this.dataset.tab;
            
            // Remove active class from all tabs and forms
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(`${tabType}-form`).classList.add('active');
            
            currentAuthTab = tabType;
            
            // Add tab switch animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Role selection functionality
function initializeRoleSelection() {
    // Login role selection
    const loginRoleOptions = document.querySelectorAll('#login-form .role-option');
    loginRoleOptions.forEach(option => {
        option.addEventListener('click', function() {
            selectRole(this, 'login');
        });
    });
    
    // Signup role selection
    const signupRoleOptions = document.querySelectorAll('#signup-form .role-option');
    signupRoleOptions.forEach(option => {
        option.addEventListener('click', function() {
            selectRole(this, 'signup');
        });
    });
}

function selectRole(roleElement, formType) {
    const formSelector = formType === 'login' ? '#login-form' : '#signup-form';
    const roleOptions = document.querySelectorAll(`${formSelector} .role-option`);
    
    // Remove selected class from all options
    roleOptions.forEach(option => option.classList.remove('selected'));
    
    // Add selected class to clicked option
    roleElement.classList.add('selected');
    
    // Update hidden input and global variable
    const role = roleElement.dataset.role;
    if (formType === 'login') {
        document.getElementById('loginRole').value = role;
        selectedLoginRole = role;
    } else {
        document.getElementById('signupRole').value = role;
        selectedSignupRole = role;
    }
    
    // Add selection animation
    roleElement.style.transform = 'scale(0.95)';
    setTimeout(() => {
        roleElement.style.transform = 'scale(1)';
    }, 150);
    
    // Show role-specific message
    const roleMessages = {
        'student': 'Great choice! You\'ll have access to all courses and learning materials.',
        'teacher': 'Perfect! You can create and manage courses for students.',
        'admin': 'Excellent! You have full platform management access.'
    };
    
    showNotification(roleMessages[role], 'info', 3000);
}

// Form handlers
function initializeFormHandlers() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Password toggle functionality
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const inputId = this.parentElement.querySelector('input').id;
            togglePassword(inputId);
        });
    });
}

// Login handler
async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const role = selectedLoginRole;
    const remember = document.getElementById('rememberMe').checked;
    
    // Validation
    if (!role) {
        showNotification('Please select your role (Student, Teacher, or Admin).', 'error');
        return;
    }
    
    if (!username || !password) {
        showNotification('Please fill in all fields.', 'error');
        return;
    }
    
    // Show loading state
    const loginBtn = document.querySelector('.login-btn');
    const originalContent = loginBtn.innerHTML;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    loginBtn.disabled = true;
    
    try {
        // Simulate API call (replace with actual API call)
        await simulateLogin(username, password, role);
        
        // Success - store user data
        const userData = {
            username: username,
            role: role,
            loginTime: new Date().toISOString(),
            rememberMe: remember
        };
        
        if (remember) {
            localStorage.setItem('userData', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('userData', JSON.stringify(userData));
        }
        
        // Show success message
        const welcomeMessages = {
            'student': 'Welcome back, Student! Redirecting to your courses...',
            'teacher': 'Welcome back, Teacher! Redirecting to course management...',
            'admin': 'Welcome back, Admin! Redirecting to dashboard...'
        };
        
        showNotification(welcomeMessages[role], 'success');
        
        // Redirect based on role
        setTimeout(() => {
            redirectBasedOnRole(role);
        }, 2000);
        
    } catch (error) {
        showNotification(error.message || 'Login failed. Please check your credentials.', 'error');
        loginBtn.innerHTML = originalContent;
        loginBtn.disabled = false;
    }
}

// Signup handler
async function handleSignup(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('signupPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const role = selectedSignupRole;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validation
    if (!role) {
        showNotification('Please select your role (Student or Teacher).', 'error');
        return;
    }
    
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all fields.', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match.', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long.', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showNotification('Please agree to the Terms & Conditions.', 'error');
        return;
    }
    
    // Show loading state
    const signupBtn = document.querySelector('.signup-btn');
    const originalContent = signupBtn.innerHTML;
    signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    signupBtn.disabled = true;
    
    try {
        // Simulate API call (replace with actual API call)
        await simulateSignup({
            firstName,
            lastName,
            email,
            phone,
            password,
            role
        });
        
        // Success - store user data
        const userData = {
            username: email,
            firstName: firstName,
            lastName: lastName,
            role: role,
            loginTime: new Date().toISOString()
        };
        
        sessionStorage.setItem('userData', JSON.stringify(userData));
        
        // Show success message
        showNotification('Account created successfully! Redirecting to your dashboard...', 'success');
        
        // Redirect based on role
        setTimeout(() => {
            redirectBasedOnRole(role);
        }, 2000);
        
    } catch (error) {
        showNotification(error.message || 'Signup failed. Please try again.', 'error');
        signupBtn.innerHTML = originalContent;
        signupBtn.disabled = false;
    }
}

// Role-based redirection
function redirectBasedOnRole(role) {
    const redirectUrls = {
        'student': 'courses.html',
        'teacher': 'about.html', // Teacher dashboard/management page
        'admin': 'index.html'    // Admin dashboard
    };
    
    const url = redirectUrls[role] || 'index.html';
    window.location.href = url;
}

// Simulate login API call
function simulateLogin(username, password, role) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate different scenarios
            if (username === 'demo' && password === 'demo') {
                resolve({ success: true, role: role });
            } else if (username.includes('@') && password.length >= 6) {
                resolve({ success: true, role: role });
            } else {
                reject(new Error('Invalid credentials. Try demo/demo or any email with 6+ char password.'));
            }
        }, 1500);
    });
}

// Simulate signup API call
function simulateSignup(userData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate email validation
            if (!userData.email.includes('@')) {
                reject(new Error('Please enter a valid email address.'));
                return;
            }
            
            // Simulate phone validation
            if (userData.phone.length < 10) {
                reject(new Error('Please enter a valid phone number.'));
                return;
            }
            
            resolve({ success: true, userId: Date.now() });
        }, 2000);
    });
}

// Password toggle functionality
function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);
    const toggleBtn = passwordInput.parentElement.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Animations and effects
function initializeAnimations() {
    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // Fade in animation for sections
    const animatedElements = document.querySelectorAll('.feature-card, .overview-feature');
    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        fadeObserver.observe(element);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Scroll effects
function initializeScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.landing-hero');
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('.features-overview').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// Utility functions
function scrollToAuth() {
    document.querySelector('.auth-section').scrollIntoView({
        behavior: 'smooth'
    });
}

function playDemo() {
    showNotification('Demo video coming soon!', 'info');
}

// Notification system
function showNotification(message, type = 'info', duration = 5000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        info: '#2196F3',
        warning: '#ff9800'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${icons[type]}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-family: 'Poppins', sans-serif;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add notification styles
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            .notification-content i {
                font-size: 1.2rem;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                padding: 0.2rem;
                margin-left: auto;
                border-radius: 3px;
                transition: background 0.3s ease;
            }
            .notification-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                }
                to {
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    notification.remove();
                }
            }, 300);
        }
    }, duration);
}

// Check if user is already logged in
function checkExistingLogin() {
    const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    if (userData) {
        try {
            const user = JSON.parse(userData);
            // Redirect to appropriate page based on role
            redirectBasedOnRole(user.role);
        } catch (error) {
            console.error('Error parsing user data:', error);
        }
    }
}

// Initialize login check on page load
document.addEventListener('DOMContentLoaded', function() {
    // Uncomment this line if you want to auto-redirect logged-in users
    // checkExistingLogin();
});

// Export functions for global access
window.scrollToAuth = scrollToAuth;
window.playDemo = playDemo;
window.togglePassword = togglePassword;
