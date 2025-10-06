// Enhanced courses page functionality
console.log("Courses page loaded");

// Load courses from backend
async function loadCourses() {
    try {
        const courses = await apiService.getAllCourses();
        console.log('Courses loaded:', courses);
        // You can update the UI with real course data here
        return courses;
    } catch (error) {
        console.error('Failed to load courses:', error);
        showNotification('Failed to load courses. Using sample data.', 'error');
        return [];
    }
}

// Class filtering functionality
function filterClasses(selectedClass) {
    const classSections = document.querySelectorAll('.class-section');
    const classButtons = document.querySelectorAll('.class-btn');
    
    // Update button states
    classButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.class === selectedClass) {
            btn.classList.add('active');
        }
    });
    
    // Show/hide class sections
    classSections.forEach(section => {
        if (selectedClass === 'all' || section.dataset.class === selectedClass) {
            section.classList.remove('hidden');
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        } else {
            section.classList.add('hidden');
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
        }
    });
}

// Course enrollment functionality with backend integration
async function enrollInCourse(courseCard) {
    const courseTitle = courseCard.querySelector('h4').textContent;
    const classSection = courseCard.closest('.class-section');
    const className = classSection.querySelector('.class-header h3').textContent;
    const courseId = courseCard.dataset.courseId || '1'; // Default course ID
    
    // Check if user is logged in
    if (!apiService.isAuthenticated()) {
        showNotification('Please login first to enroll in courses.', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }
    
    // Show loading state
    const enrollBtn = courseCard.querySelector('.enroll-btn');
    enrollBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enrolling...';
    enrollBtn.disabled = true;
    
    try {
        // Call backend API for enrollment
        await apiService.enrollInCourse(courseId);
        
        // Success
        showNotification(`Successfully enrolled in ${courseTitle} for ${className}!`, 'success');
        enrollBtn.innerHTML = '<i class="fas fa-check"></i> Enrolled';
        enrollBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
        
        // Add enrolled class to course card
        courseCard.classList.add('enrolled');
        courseCard.style.border = '2px solid #4CAF50';
        
    } catch (error) {
        // Handle enrollment error
        showNotification(error.message || 'Failed to enroll in course. Please try again.', 'error');
        enrollBtn.innerHTML = 'Start Learning';
        enrollBtn.disabled = false;
    }
}

// Enhanced animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add class filter event listeners
    const classButtons = document.querySelectorAll('.class-btn');
    classButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterClasses(this.dataset.class);
        });
    });
    
    // Add course enrollment event listeners
    const enrollButtons = document.querySelectorAll('.enroll-btn');
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            enrollInCourse(this.closest('.course-card'));
        });
    });
    
    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.course-card, .feature-item, .class-section');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });

    // Add hover effects to course cards
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('enrolled')) {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            }
        });
    });

    // Add counter animation for hero stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                const isPlus = finalValue.includes('+');
                
                let numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
                let currentValue = 0;
                const increment = numericValue / 30;
                
                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        currentValue = numericValue;
                        clearInterval(counter);
                    }
                    
                    let displayValue = Math.floor(currentValue);
                    if (isPlus) displayValue += '+';
                    
                    target.textContent = displayValue;
                }, 50);
                
                statObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-content h2');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid white';
        heroTitle.style.animation = 'blink 1s infinite';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                heroTitle.style.borderRight = 'none';
                heroTitle.style.animation = 'none';
            }
        }
        
        setTimeout(typeWriter, 500);
    }

    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.courses-hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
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
    
    // Add styles for notification content
    const style = document.createElement('style');
    style.textContent = `
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .notification-content i {
            font-size: 1.2rem;
        }
        @keyframes blink {
            0%, 50% { border-color: transparent; }
            51%, 100% { border-color: white; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}