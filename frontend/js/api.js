// js/api.js - Backend API Service
console.log("API Service loaded");

// Backend configuration
const API_CONFIG = {
    BASE_URL: 'http://localhost:3000/api', // Change to your backend port
    // ... rest of config


    ENDPOINTS: {
        LOGIN: '/auth/login',
        SIGNUP: '/auth/signup',
        COURSES: '/courses',
        ENROLL: '/enroll',
        CONTACT: '/contact',
        USER_PROFILE: '/user/profile'
    },
    TIMEOUT: 10000 // 10 seconds
};

// Global API service
const apiService = {
    // Check if user is authenticated
    isAuthenticated() {
        const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
        return !!userData;
    },

    // Get current user data
    getCurrentUser() {
        const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
        return userData ? JSON.parse(userData) : null;
    },

    // Generic API request method
    async makeRequest(endpoint, options = {}) {
        const url = `${API_CONFIG.BASE_URL}${endpoint}`;
        
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: API_CONFIG.TIMEOUT
        };

        // Add authentication token if available
        const userData = this.getCurrentUser();
        if (userData && userData.token) {
            defaultOptions.headers['Authorization'] = `Bearer ${userData.token}`;
        }

        const config = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
            
            const response = await fetch(url, {
                ...config,
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('Request timeout. Please check your connection.');
            }
            throw new Error(`Network error: ${error.message}`);
        }
    },

    // Authentication methods
    async login(email, password, role) {
        try {
            const response = await this.makeRequest(API_CONFIG.ENDPOINTS.LOGIN, {
                method: 'POST',
                body: JSON.stringify({ email, password, role })
            });

            // Store user data with token
            const userData = {
                ...response.user,
                token: response.token,
                loginTime: new Date().toISOString()
            };

            return userData;
        } catch (error) {
            // Fallback for demo purposes when backend is not available
            console.warn('Backend not available, using demo login:', error.message);
            return this.demoLogin(email, password, role);
        }
    },

    async signup(userData) {
        try {
            const response = await this.makeRequest(API_CONFIG.ENDPOINTS.SIGNUP, {
                method: 'POST',
                body: JSON.stringify(userData)
            });
            return response;
        } catch (error) {
            // Fallback for demo purposes
            console.warn('Backend not available, using demo signup:', error.message);
            return this.demoSignup(userData);
        }
    },

    // Course methods
    async getAllCourses() {
        try {
            return await this.makeRequest(API_CONFIG.ENDPOINTS.COURSES);
        } catch (error) {
            console.warn('Backend not available, using demo courses:', error.message);
            return this.getDemoCourses();
        }
    },

    async enrollInCourse(courseId) {
        try {
            return await this.makeRequest(API_CONFIG.ENDPOINTS.ENROLL, {
                method: 'POST',
                body: JSON.stringify({ courseId })
            });
        } catch (error) {
            console.warn('Backend not available, using demo enrollment:', error.message);
            return this.demoEnrollment(courseId);
        }
    },

    // Contact form submission
    async sendContactMessage(messageData) {
        try {
            return await this.makeRequest(API_CONFIG.ENDPOINTS.CONTACT, {
                method: 'POST',
                body: JSON.stringify(messageData)
            });
        } catch (error) {
            console.warn('Backend not available, using demo contact:', error.message);
            return this.demoContact(messageData);
        }
    },

    // Demo methods for fallback
    demoLogin(email, password, role) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Demo validation
                if ((email === 'demo@student.com' && password === 'demo123') || 
                    (email === 'demo@teacher.com' && password === 'demo123') ||
                    (email === 'demo@admin.com' && password === 'demo123') ||
                    (email.includes('@') && password.length >= 6)) {
                    
                    const userData = {
                        id: Date.now(),
                        email: email,
                        firstName: email.split('@')[0],
                        role: role,
                        token: 'demo-token-' + Date.now(),
                        loginTime: new Date().toISOString()
                    };
                    
                    // Store in appropriate storage
                    if (document.getElementById('remember')) {
                        localStorage.setItem('userData', JSON.stringify(userData));
                    } else {
                        sessionStorage.setItem('userData', JSON.stringify(userData));
                    }
                    
                    resolve(userData);
                } else {
                    reject(new Error('Invalid credentials. Try demo@student.com/demo123 or any email with 6+ char password.'));
                }
            }, 1500);
        });
    },

    demoSignup(userData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!userData.email.includes('@')) {
                    reject(new Error('Please enter a valid email address.'));
                    return;
                }
                
                if (userData.phone && userData.phone.length < 10) {
                    reject(new Error('Please enter a valid phone number.'));
                    return;
                }
                
                if (userData.password.length < 6) {
                    reject(new Error('Password must be at least 6 characters long.'));
                    return;
                }
                
                const newUser = {
                    id: Date.now(),
                    ...userData,
                    token: 'demo-token-' + Date.now(),
                    loginTime: new Date().toISOString()
                };
                
                sessionStorage.setItem('userData', JSON.stringify(newUser));
                resolve(newUser);
            }, 2000);
        });
    },

    getDemoCourses() {
        // Return sample course data
        return Promise.resolve([
            {
                id: 1,
                title: "Mathematics",
                class: "1st",
                description: "Numbers, counting, basic addition and subtraction",
                duration: "3 months",
                lessons: 24
            },
            {
                id: 2,
                title: "Science",
                class: "1st",
                description: "Plants, animals, weather, and basic concepts",
                duration: "3 months",
                lessons: 20
            }
            // Add more demo courses as needed
        ]);
    },

    demoEnrollment(courseId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    enrollmentId: 'ENR-' + Date.now(),
                    courseId: courseId,
                    enrolledAt: new Date().toISOString()
                });
            }, 1000);
        });
    },

    demoContact(messageData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    messageId: 'MSG-' + Date.now(),
                    timestamp: new Date().toISOString()
                });
            }, 1000);
        });
    }
};

// Make apiService globally available
window.apiService = apiService;

// Initialize API service
console.log("API Service initialized with base URL:", API_CONFIG.BASE_URL);