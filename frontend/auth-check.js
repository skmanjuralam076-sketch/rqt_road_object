// Authentication check and role-based access control
console.log("Auth check loaded");

// Global user data
let currentUser = null;

// Initialize authentication check
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    updateUIBasedOnRole();
    addLogoutStyles();
});

// Initialize authentication
function initializeAuth() {
    // Check for existing user session
    const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    
    async function checkBackendStatus() {
    try {
        const response = await apiService.makeRequest('/health');
        return response.status === 'ok';
    } catch (error) {
        console.warn('Backend not available, running in demo mode');
        return false;
    }
}
async function initializeAuth() {
    const isBackendActive = await checkBackendStatus();
    
    if (!isBackendActive) {
        console.log('Running in demo mode - backend not available');
    }
    
    // Rest of your existing auth initialization code...
}


    if (userData) {
        try {
            currentUser = JSON.parse(userData);
            console.log('User logged in:', currentUser);
            
            // Update UI to show user info
            updateUserDisplay();
            
        } catch (error) {
            console.error('Error parsing user data:', error);
            clearUserSession();
        }
    } else {
        // No user session found - redirect to landing page
        const currentPage = window.location.pathname.split('/').pop();
        if (currentPage !== 'landing.html' && currentPage !== 'login.html') {
            console.log('No user session found, redirecting to landing page');
            window.location.href = 'landing.html';
        }
    }
}

// Update UI based on user role
function updateUIBasedOnRole() {
    if (!currentUser) return;
    
    const role = currentUser.role;
    const currentPage = window.location.pathname.split('/').pop();
    
    // Add role-specific styling to body
    document.body.classList.add(`role-${role}`);
    
    // Update navigation based on role
    updateNavigationForRole(role);
    
    // Add role-specific content or restrictions
    addRoleSpecificFeatures(role, currentPage);
}

// Update navigation based on user role
function updateNavigationForRole(role) {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    // Add role indicator to navigation
    const roleIndicator = document.createElement('div');
    roleIndicator.className = 'role-indicator';
    roleIndicator.innerHTML = `
        <div class="user-info">
            <i class="fas ${getRoleIcon(role)}"></i>
            <span class="user-name">${currentUser.firstName || currentUser.username}</span>
            <span class="user-role">${role.charAt(0).toUpperCase() + role.slice(1)}</span>
        </div>
    `;
    
    // Insert role indicator before logout button
    const logoutBtn = nav.querySelector('.logout-btn');
    if (logoutBtn) {
        nav.insertBefore(roleIndicator, logoutBtn);
    }
    
    // Hide/show navigation items based on role
    const navItems = nav.querySelectorAll('a:not(.logout-btn)');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        
        // Role-based navigation restrictions
        if (role === 'student') {
            // Students can access all pages
        } else if (role === 'teacher') {
            // Teachers have access to all pages plus additional features
            if (href === 'courses.html') {
                item.innerHTML = '<i class="fas fa-chalkboard-teacher"></i> Manage Courses';
            }
        } else if (role === 'admin') {
            // Admins have full access
            if (href === 'index.html') {
                item.innerHTML = '<i class="fas fa-cogs"></i> Admin Dashboard';
            }
        }
    });
}

// Add role-specific features to pages
function addRoleSpecificFeatures(role, currentPage) {
    // Add role-specific welcome message
    addWelcomeMessage(role);
    
    // Page-specific role features
    switch (currentPage) {
        case 'index.html':
            addDashboardFeatures(role);
            break;
        case 'courses.html':
            addCourseFeatures(role);
            break;
        case 'about.html':
            addAboutFeatures(role);
            break;
        case 'contact.html':
            addContactFeatures(role);
            break;
    }
}

// Add welcome message
function addWelcomeMessage(role) {
    const main = document.querySelector('main');
    if (!main) return;
    
    const welcomeSection = document.createElement('section');
    welcomeSection.className = 'welcome-section';
    welcomeSection.innerHTML = `
        <div class="welcome-content">
            <div class="welcome-text">
                <h2>Welcome back, ${currentUser.firstName || currentUser.username}!</h2>
                <p class="role-description">${getRoleDescription(role)}</p>
            </div>
            <div class="welcome-stats">
                <div class="stat-item">
                    <i class="fas fa-clock"></i>
                    <span>Last login: ${formatLoginTime(currentUser.loginTime)}</span>
                </div>
                <div class="stat-item">
                    <i class="fas ${getRoleIcon(role)}"></i>
                    <span>Role: ${role.charAt(0).toUpperCase() + role.slice(1)}</span>
                </div>
            </div>
        </div>
    `;
    
    main.insertBefore(welcomeSection, main.firstChild);
}

// Add dashboard features based on role
function addDashboardFeatures(role) {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Update hero content based on role
    const heroText = hero.querySelector('.hero-text h2');
    const heroDescription = hero.querySelector('.hero-description');
    const heroButtons = hero.querySelector('.hero-buttons');
    
    if (heroText && heroDescription && heroButtons) {
        switch (role) {
            case 'student':
                heroText.textContent = 'Continue Your Learning Journey';
                heroDescription.textContent = 'Access your courses, track progress, and achieve your educational goals with our comprehensive learning platform.';
                heroButtons.innerHTML = `
                    <button class="btn-primary" onclick="window.location.href='courses.html'">My Courses</button>
                    <button class="btn-secondary" onclick="showProgress()">View Progress</button>
                `;
                break;
                
            case 'teacher':
                heroText.textContent = 'Empower Your Students';
                heroDescription.textContent = 'Create engaging courses, manage student progress, and make a difference in rural education.';
                heroButtons.innerHTML = `
                    <button class="btn-primary" onclick="window.location.href='courses.html'">Manage Courses</button>
                    <button class="btn-secondary" onclick="showStudents()">View Students</button>
                `;
                break;
                
            case 'admin':
                heroText.textContent = 'Platform Administration';
                heroDescription.textContent = 'Manage users, oversee platform operations, and ensure quality education delivery across rural areas.';
                heroButtons.innerHTML = `
                    <button class="btn-primary" onclick="showAdminPanel()">Admin Panel</button>
                    <button class="btn-secondary" onclick="showReports()">View Reports</button>
                `;
                break;
        }
    }
}

// Add course features based on role
function addCourseFeatures(role) {
    if (role === 'teacher' || role === 'admin') {
        // Add course creation/management buttons
        const coursesSection = document.querySelector('.courses-grid');
        if (coursesSection) {
            const managementPanel = document.createElement('div');
            managementPanel.className = 'course-management-panel';
            managementPanel.innerHTML = `
                <div class="management-header">
                    <h3>Course Management</h3>
                    <div class="management-actions">
                        <button class="btn-primary" onclick="createCourse()">
                            <i class="fas fa-plus"></i> Create Course
                        </button>
                        <button class="btn-secondary" onclick="manageCourses()">
                            <i class="fas fa-cogs"></i> Manage Courses
                        </button>
                    </div>
                </div>
            `;
            
            coursesSection.parentNode.insertBefore(managementPanel, coursesSection);
        }
    }
}

// Add about features based on role
function addAboutFeatures(role) {
    // Role-specific about content can be added here
}

// Add contact features based on role
function addContactFeatures(role) {
    if (role === 'admin') {
        // Add admin contact management features
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            const adminPanel = document.createElement('div');
            adminPanel.className = 'admin-contact-panel';
            adminPanel.innerHTML = `
                <div class="admin-panel-header">
                    <h3>Admin Contact Management</h3>
                    <button class="btn-secondary" onclick="viewMessages()">
                        <i class="fas fa-envelope"></i> View Messages
                    </button>
                </div>
            `;
            
            contactForm.parentNode.insertBefore(adminPanel, contactForm);
        }
    }
}

// Update user display in header
function updateUserDisplay() {
    const header = document.querySelector('header .header-content');
    if (header && currentUser) {
        const userDisplay = document.createElement('div');
        userDisplay.className = 'user-display';
        userDisplay.innerHTML = `
            <div class="user-avatar">
                <i class="fas ${getRoleIcon(currentUser.role)}"></i>
            </div>
            <div class="user-details">
                <span class="user-name">${currentUser.firstName || currentUser.username}</span>
                <span class="user-role">${currentUser.role}</span>
            </div>
        `;
        
        header.appendChild(userDisplay);
    }
}

// Logout functionality
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        clearUserSession();
        showNotification('Logged out successfully!', 'success');
        setTimeout(() => {
            window.location.href = 'landing.html';
        }, 1000);
    }
}

// Clear user session
function clearUserSession() {
    localStorage.removeItem('userData');
    sessionStorage.removeItem('userData');
    currentUser = null;
}

// Utility functions
function getRoleIcon(role) {
    const icons = {
        'student': 'fa-graduation-cap',
        'teacher': 'fa-chalkboard-teacher',
        'admin': 'fa-user-shield'
    };
    return icons[role] || 'fa-user';
}

function getRoleDescription(role) {
    const descriptions = {
        'student': 'Access your courses and track your learning progress.',
        'teacher': 'Create and manage courses for your students.',
        'admin': 'Manage the platform and oversee all operations.'
    };
    return descriptions[role] || 'Welcome to the platform.';
}

function formatLoginTime(loginTime) {
    if (!loginTime) return 'Just now';
    
    const now = new Date();
    const login = new Date(loginTime);
    const diffMs = now - login;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return `${Math.floor(diffMins / 1440)} days ago`;
}

// Add styles for auth-related UI elements
function addLogoutStyles() {
    if (document.getElementById('auth-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'auth-styles';
    style.textContent = `
        .logout-btn {
            background: linear-gradient(135deg, #f44336, #d32f2f) !important;
            color: white !important;
            border-radius: 5px;
            transition: all 0.3s ease;
            margin-left: auto;
        }
        
        .logout-btn:hover {
            background: linear-gradient(135deg, #d32f2f, #b71c1c) !important;
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(244, 67, 54, 0.3);
        }
        
        .role-indicator {
            display: flex;
            align-items: center;
            background: rgba(255, 255, 255, 0.1);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            color: white;
            margin-left: auto;
            margin-right: 1rem;
        }
        
        .user-info {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .user-name {
            font-weight: 600;
        }
        
        .user-role {
            font-size: 0.8rem;
            opacity: 0.8;
            background: rgba(255, 255, 255, 0.2);
            padding: 0.2rem 0.5rem;
            border-radius: 10px;
        }
        
        .welcome-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            margin-bottom: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .welcome-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
        }
        
        .welcome-text h2 {
            font-size: 1.8rem;
            margin-bottom: 0.5rem;
        }
        
        .role-description {
            opacity: 0.9;
            font-size: 1rem;
        }
        
        .welcome-stats {
            display: flex;
            gap: 2rem;
            flex-wrap: wrap;
        }
        
        .welcome-stats .stat-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(255, 255, 255, 0.1);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .course-management-panel {
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 10px;
            margin-bottom: 2rem;
            border: 1px solid #e9ecef;
        }
        
        .management-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
        }
        
        .management-header h3 {
            color: #1e3c72;
            margin: 0;
        }
        
        .management-actions {
            display: flex;
            gap: 1rem;
        }
        
        .admin-contact-panel {
            background: #fff3cd;
            padding: 1rem;
            border-radius: 10px;
            margin-bottom: 2rem;
            border: 1px solid #ffeaa7;
        }
        
        .admin-panel-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .admin-panel-header h3 {
            color: #856404;
            margin: 0;
        }
        
        .user-display {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-left: 2rem;
        }
        
        .user-avatar {
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }
        
        .user-details {
            display: flex;
            flex-direction: column;
        }
        
        .user-details .user-name {
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .user-details .user-role {
            font-size: 0.7rem;
            opacity: 0.8;
            text-transform: capitalize;
        }
        
        @media (max-width: 768px) {
            .role-indicator {
                display: none;
            }
            
            .welcome-content {
                flex-direction: column;
                text-align: center;
            }
            
            .management-header {
                flex-direction: column;
            }
            
            .user-display {
                margin-left: 1rem;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Role-specific action functions (placeholders)
function showProgress() {
    showNotification('Progress tracking feature coming soon!', 'info');
}

function showStudents() {
    showNotification('Student management feature coming soon!', 'info');
}

function showAdminPanel() {
    showNotification('Admin panel feature coming soon!', 'info');
}

function showReports() {
    showNotification('Reports feature coming soon!', 'info');
}

function createCourse() {
    showNotification('Course creation feature coming soon!', 'info');
}

function manageCourses() {
    showNotification('Course management feature coming soon!', 'info');
}

function viewMessages() {
    showNotification('Message management feature coming soon!', 'info');
}

// Notification system (reuse from landing.js)
function showNotification(message, type = 'info', duration = 3000) {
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
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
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

// Export functions for global access
window.logout = logout;
window.showProgress = showProgress;
window.showStudents = showStudents;
window.showAdminPanel = showAdminPanel;
window.showReports = showReports;
window.createCourse = createCourse;
window.manageCourses = manageCourses;
window.viewMessages = viewMessages;
