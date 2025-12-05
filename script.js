// ============================================
// PORTFOLIO WEBSITE - JAVASCRIPT
// Author: Sohail Abbas
// ============================================

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollTopBtn.setAttribute('title', 'Back to top');
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.pageYOffset > 300);
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================
// const navToggle = document.getElementById('navToggle');
// const navMenu = document.getElementById('navMenu');
// const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isActive);
});

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ACTIVE NAVIGATION HIGHLIGHT ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ============================================
// NAVBAR SHADOW ON SCROLL
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 50 
        ? '0 4px 12px rgba(0, 0, 0, 0.15)' 
        : '0 2px 4px rgba(0, 0, 0, 0.08)';
});

// ============================================
// PROJECT MODAL FUNCTIONALITY
// ============================================
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const viewDetailsButtons = document.querySelectorAll('.btn-view-details');

// Project details data
// TODO: Replace with your actual project details
const projectDetails = {
    1: {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform built with React and TypeScript. Features include product catalog, shopping cart with persistent state, secure checkout process, user authentication, order history, and admin dashboard for product management.',
        image: 'https://via.placeholder.com/800x500/34495E/FFFFFF?text=E-Commerce+Platform',
        technologies: ['React', 'TypeScript', 'Redux', 'CSS3', 'REST API', 'Stripe'],
        features: [
            'Responsive product catalog with filtering and search',
            'Shopping cart with local storage persistence',
            'Secure payment integration with Stripe',
            'User authentication and authorization',
            'Order tracking and history',
            'Admin dashboard for product management'
        ],
        liveUrl: '#',
        sourceUrl: '#'
    },
    2: {
        title: 'Task Management App',
        description: 'A collaborative task management application with drag-and-drop functionality. Built with React, featuring real-time updates, team collaboration tools, task prioritization, and progress tracking.',
        image: 'https://via.placeholder.com/800x500/2C3E50/FFFFFF?text=Task+Management+App',
        technologies: ['React', 'JavaScript', 'Sass', 'Drag & Drop API', 'LocalStorage'],
        features: [
            'Intuitive drag-and-drop interface',
            'Task categorization and prioritization',
            'Real-time collaboration features',
            'Progress tracking and analytics',
            'Responsive design for all devices',
            'Dark mode support'
        ],
        liveUrl: '#',
        sourceUrl: '#'
    },
    3: {
        title: 'Weather Dashboard',
        description: 'An interactive weather application that provides current conditions and 7-day forecasts. Features geolocation detection, multiple city tracking, and beautiful weather visualizations.',
        image: 'https://via.placeholder.com/800x500/1ABC9C/FFFFFF?text=Weather+Dashboard',
        technologies: ['JavaScript', 'OpenWeather API', 'CSS3', 'Geolocation API', 'Chart.js'],
        features: [
            'Automatic geolocation detection',
            'Current weather conditions',
            '7-day forecast with hourly breakdown',
            'Multiple city tracking',
            'Weather visualizations with charts',
            'Temperature unit conversion (°C/°F)'
        ],
        liveUrl: '#',
        sourceUrl: '#'
    },
    4: {
        title: 'Portfolio Website',
        description: 'A modern, responsive portfolio website showcasing projects and skills. Features smooth animations, dark mode toggle, and optimized performance. Built with semantic HTML5, CSS3, and vanilla JavaScript.',
        image: 'https://via.placeholder.com/800x500/E67E22/FFFFFF?text=Portfolio+Website',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Accessibility'],
        features: [
            'Fully responsive across all devices',
            'Smooth scroll animations',
            'Dark/light theme toggle',
            'Accessible design (WCAG compliant)',
            'Optimized performance',
            'SEO-friendly structure'
        ],
        liveUrl: '#',
        sourceUrl: '#'
    }
};

// Open modal with project details
viewDetailsButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const projectId = button.getAttribute('data-project-id');
        const project = projectDetails[projectId];
        
        if (project) {
            // Build modal content
            modalBody.innerHTML = `
                <img src="${project.image}" alt="${project.title}" style="width: 100%; border-radius: 8px; margin-bottom: 1.5rem; object-fit: cover;">
                <h2 style="font-size: 2rem; color: var(--color-secondary); margin-bottom: 1rem;">${project.title}</h2>
                <p style="color: var(--color-text-light); line-height: 1.8; margin-bottom: 1.5rem;">${project.description}</p>
                
                <h3 style="font-size: 1.5rem; color: var(--color-secondary); margin-bottom: 1rem;">Technologies Used</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;">
                    ${project.technologies.map(tech => `
                        <span style="background-color: var(--color-primary); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">
                            ${tech}
                        </span>
                    `).join('')}
                </div>
                
                <h3 style="font-size: 1.5rem; color: var(--color-secondary); margin-bottom: 1rem;">Key Features</h3>
                <ul style="color: var(--color-text-light); line-height: 1.8; margin-bottom: 1.5rem; padding-left: 1.5rem;">
                    ${project.features.map(feature => `<li style="margin-bottom: 0.5rem;">✓ ${feature}</li>`).join('')}
                </ul>
                
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i> View Live Demo
                    </a>
                    <a href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                        <i class="fab fa-github"></i> View Source Code
                    </a>
                </div>
            `;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            modalClose.focus();
        }
    });
});

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

modalClose.addEventListener('click', closeModal);

// Close modal when clicking outside content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ============================================
// FORM VALIDATION & SUBMISSION - IMPROVED
// ============================================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = contactForm?.querySelector('button[type="submit"]');

function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.setAttribute('role', 'alert');
    }
}

function clearError(input) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    if (errorElement) errorElement.textContent = '';
}

// Real-time validation with debounce
let validationTimeouts = {};

if (nameInput) {
    nameInput.addEventListener('blur', () => {
        if (!validateName(nameInput.value)) {
            showError(nameInput, 'Name must be at least 2 characters');
        } else {
            clearError(nameInput);
        }
    });
    
    nameInput.addEventListener('input', () => {
        clearTimeout(validationTimeouts.name);
        validationTimeouts.name = setTimeout(() => {
            if (nameInput.value.trim() && !validateName(nameInput.value)) {
                showError(nameInput, 'Name must be at least 2 characters');
            } else {
                clearError(nameInput);
            }
        }, 500);
    });
}

if (emailInput) {
    emailInput.addEventListener('blur', () => {
        if (!validateEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email');
        } else {
            clearError(emailInput);
        }
    });
    
    emailInput.addEventListener('input', () => {
        clearTimeout(validationTimeouts.email);
        validationTimeouts.email = setTimeout(() => {
            if (emailInput.value.trim() && !validateEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email');
            } else {
                clearError(emailInput);
            }
        }, 500);
    });
}

if (messageInput) {
    messageInput.addEventListener('blur', () => {
        if (!validateMessage(messageInput.value)) {
            showError(messageInput, 'Message must be at least 10 characters');
        } else {
            clearError(messageInput);
        }
    });
}

// Form submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        clearError(nameInput);
        clearError(emailInput);
        clearError(messageInput);
        formSuccess.classList.remove('show');
        
        let isValid = true;
        
        if (!validateName(nameInput.value)) {
            showError(nameInput, 'Name must be at least 2 characters');
            isValid = false;
        }
        
        if (!validateEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        }
        
        if (!validateMessage(messageInput.value)) {
            showError(messageInput, 'Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            }
            
            // Form will submit to Formspree via action attribute
            // Optional: Add additional tracking or validation here
        }
    });
}

// ============================================
// MOBILE NAVIGATION - IMPROVED
// ============================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Prevent multiple rapid clicks
let isMenuToggling = false;

navToggle.addEventListener('click', () => {
    if (isMenuToggling) return;
    
    isMenuToggling = true;
    const isActive = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isActive);
    
    setTimeout(() => {
        isMenuToggling = false;
    }, 300);
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickInsideNav = navMenu.contains(e.target) || navToggle.contains(e.target);
    if (!isClickInsideNav && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    }
});

// ============================================
// SMOOTH SCROLLING - IMPROVED FOR MOBILE
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// VIEWPORT AND ORIENTATION DETECTION
// ============================================
function handleOrientationChange() {
    // Close mobile menu on orientation change
    if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
}

window.addEventListener('orientationchange', handleOrientationChange);
window.addEventListener('resize', handleOrientationChange);

// ============================================
// PREVENT ZOOM ON INPUT FOCUS (iOS FIX)
// ============================================
if (navigator.userAgent.match(/iPhone|iPad|iPod/i)) {
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('focus', function() {
            this.style.fontSize = '16px';
        });
    });
}

// ============================================
// DARK MODE TOGGLE
// ============================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

if (themeToggle) {
    // Toggle theme
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        // Update icon and save preference
        if (body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// ============================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for animation
const animatedElements = document.querySelectorAll('.project-card, .skill-item, .timeline-item, .testimonial-card');

// Only apply animations if user hasn't set prefers-reduced-motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
} else {
    // If reduced motion is preferred, show elements immediately
    animatedElements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
}

// ============================================
// ANIMATE SKILL BARS ON SCROLL
// ============================================
const skillBars = document.querySelectorAll('.skill-progress');
const skillsSection = document.querySelector('.skills');

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            skillBars.forEach(bar => {
                const width = bar.style.width || bar.getAttribute('data-width');
                bar.style.transition = 'width 1.2s ease-out';
                bar.style.width = width;
            });
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (skillsSection && !prefersReducedMotion) {
    skillsObserver.observe(skillsSection);
}

// ============================================
// HERO BUTTONS SMOOTH SCROLL
// ============================================
const heroButtons = document.querySelectorAll('.hero-buttons a[href^="#"]');
heroButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const href = button.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        }
    });
});

// ============================================
// IMAGE LAZY LOADING
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// PREVENT FLASH OF UNSTYLED CONTENT
// ============================================
window.addEventListener('load', () => {
    document.body.style.visibility = 'visible';
    document.body.classList.add('page-loaded');
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c👋 Welcome to Sohail Abbas Portfolio!', 'color: #3498db; font-size: 20px; font-weight: bold;');
console.log('%cOptimized for all devices 📱💻🖥️', 'color: #27ae60; font-size: 14px;');
