// Contact page functionality
console.log("Contact page loaded");

// Enhanced contact form handling with backend integration
async function handleContact(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    const privacy = document.getElementById('privacy').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    // Validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    if (!privacy) {
        showNotification('Please agree to the Privacy Policy to continue.', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Hide any previous status messages
    hideStatusMessages();
    
    try {
        // Prepare message data
        const messageData = {
            name,
            email,
            phone: phone || null,
            subject,
            message,
            newsletter,
            timestamp: new Date().toISOString()
        };
        
        // Call backend API to send message
        await apiService.sendContactMessage(messageData);
        
        // Success
        showNotification('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.', 'success');
        showStatusMessage('success');
        document.getElementById('contactForm').reset();
        resetFloatingLabels();
        updateCharCounter();
        
    } catch (error) {
        // Handle error
        showNotification(error.message || 'Failed to send message. Please try again.', 'error');
        showStatusMessage('error');
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

function showStatusMessage(type) {
    const statusElement = document.querySelector(`.status-${type}`);
    if (statusElement) {
        statusElement.classList.add('show');
        setTimeout(() => {
            statusElement.classList.remove('show');
        }, 5000);
    }
}

function hideStatusMessages() {
    document.querySelectorAll('.status-success, .status-error').forEach(status => {
        status.classList.remove('show');
    });
}

function resetFloatingLabels() {
    document.querySelectorAll('.floating-label, .select-label').forEach(label => {
        const input = document.getElementById(label.getAttribute('for'));
        if (input && !input.value) {
            label.style.top = '1.5rem';
            label.style.fontSize = '1rem';
            label.style.color = '#999';
            label.style.background = 'transparent';
            label.style.padding = '0';
        }
    });
}

function updateCharCounter() {
    const textarea = document.getElementById('message');
    const currentSpan = document.querySelector('.char-counter .current');
    if (currentSpan) {
        currentSpan.textContent = textarea.value.length;
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// FAQ functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

// Form animations and interactions
function initFormAnimations() {
    // Floating label animations
    const floatingLabels = document.querySelectorAll('.floating-label, .select-label');
    floatingLabels.forEach(label => {
        const input = document.getElementById(label.getAttribute('for'));
        if (input) {
            // Check if input has value on load
            if (input.value) {
                label.style.top = '0.5rem';
                label.style.fontSize = '0.8rem';
                label.style.color = '#667eea';
                label.style.background = 'white';
                label.style.padding = '0 0.5rem';
            }
            
            // Focus events
            input.addEventListener('focus', () => {
                label.style.top = '0.5rem';
                label.style.fontSize = '0.8rem';
                label.style.color = '#667eea';
                label.style.background = 'white';
                label.style.padding = '0 0.5rem';
            });
            
            // Blur events
            input.addEventListener('blur', () => {
                if (!input.value) {
                    label.style.top = '1.5rem';
                    label.style.fontSize = '1rem';
                    label.style.color = '#999';
                    label.style.background = 'transparent';
                    label.style.padding = '0';
                }
            });
            
            // Input events
            input.addEventListener('input', () => {
                if (input.value) {
                    label.style.top = '0.5rem';
                    label.style.fontSize = '0.8rem';
                    label.style.color = '#667eea';
                    label.style.background = 'white';
                    label.style.padding = '0 0.5rem';
                }
            });
        }
    });
    
    // Character counter for textarea
    const textarea = document.getElementById('message');
    if (textarea) {
        textarea.addEventListener('input', updateCharCounter);
    }
    
    // Form validation feedback
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const container = input.closest('.input-container, .textarea-container, .select-container');
            if (container) {
                if (input.checkValidity()) {
                    container.classList.remove('error');
                    container.classList.add('valid');
                } else {
                    container.classList.remove('valid');
                    container.classList.add('error');
                }
            }
        });
    });
    
    // Checkbox animations
    const checkboxes = document.querySelectorAll('.checkbox-container input');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const container = checkbox.closest('.checkbox-container');
            if (checkbox.checked) {
                container.classList.add('checked');
            } else {
                container.classList.remove('checked');
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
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

    // Observe info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe FAQ items
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
}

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

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize FAQ functionality
    initFAQ();
    
    // Initialize form animations
    initFormAnimations();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Add form submit handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
    
    // Add typing effect to hero text
    const heroTitle = document.querySelector('.hero-content h2');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
    
    // Add hover effects to info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click-to-call functionality for phone numbers
    const phoneNumbers = document.querySelectorAll('.info-details p');
    phoneNumbers.forEach(phoneElement => {
        const text = phoneElement.textContent;
        if (text.includes('+91')) {
            phoneElement.style.cursor = 'pointer';
            phoneElement.style.color = '#667eea';
            phoneElement.addEventListener('click', () => {
                const phoneNumber = text.match(/\+91[\s\d]+/)[0].replace(/\s/g, '');
                window.open(`tel:${phoneNumber}`);
            });
        }
    });
    
    // Add click-to-email functionality for email addresses
    const emailElements = document.querySelectorAll('.info-details p');
    emailElements.forEach(emailElement => {
        const text = emailElement.textContent;
        if (text.includes('@')) {
            emailElement.style.cursor = 'pointer';
            emailElement.style.color = '#667eea';
            emailElement.addEventListener('click', () => {
                const email = text.match(/[^\s]+@[^\s]+/)[0];
                window.open(`mailto:${email}`);
            });
        }
    });
});