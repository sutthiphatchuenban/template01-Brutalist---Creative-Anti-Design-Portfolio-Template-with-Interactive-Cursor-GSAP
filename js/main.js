/**
 * BRUTAL PORTFOLIO - MAIN JAVASCRIPT
 * Interactive Custom Cursor, Micro-Animations & Scroll Effects
 * Anti-Design / Brutalism Inspired Portfolio Template
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Initialize all functionality
    initCustomCursor();
    initMicroAnimations();
    initScrollEffects();
    initFormInteractions();
    initNavigationEffects();
    initImageHoverEffects();
    initPageTransitions();

    // Remove no-js class for progressive enhancement
    document.documentElement.classList.remove('no-js');
});

/**
 * =============================================================================
 * INTERACTIVE CUSTOM CURSOR
 * =============================================================================
 */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = cursor.querySelector('.cursor-dot');
    const cursorRing = cursor.querySelector('.cursor-ring');
    const cursorText = cursor.querySelector('.cursor-text');
    
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let dotX = 0;
    let dotY = 0;

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Add hover class to body
    function addHoverClass() {
        document.body.classList.add('hovering');
    }

    function removeHoverClass() {
        document.body.classList.remove('hovering');
    }

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .work-item, .form-submit');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            addHoverClass();
            updateCursorText(el);
        });
        
        el.addEventListener('mouseleave', () => {
            removeHoverClass();
            clearCursorText();
        });
    });

    // Update cursor text based on element
    function updateCursorText(element) {
        const text = element.getAttribute('data-text') || 'VIEW';
        cursorText.textContent = text;
    }

    function clearCursorText() {
        cursorText.textContent = '';
    }

    // Smooth cursor animation loop
    function animateCursor() {
        // Smooth ring movement with lag effect
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        
        // Immediate dot movement
        dotX = mouseX;
        dotY = mouseY;
        
        // Apply transformations
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        
        requestAnimationFrame(animateCursor);
    }

    // Start cursor animation
    animateCursor();

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}

/**
 * =============================================================================
 * MICRO-ANIMATIONS WITH GSAP
 * =============================================================================
 */
function initMicroAnimations() {
    // Register GSAP plugins
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Text reveal animations for hero section
    if (typeof gsap !== 'undefined') {
        // Hero title split text animation
        const titleLines = document.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            const text = line.textContent;
            line.innerHTML = text.split('').map(char => 
                `<span class="char" data-char="${char}">${char}</span>`
            ).join('');
        });

        // Animate characters
        gsap.fromTo('.char', 
            {
                y: 100,
                opacity: 0,
                rotation: -45
            },
            {
                y: 0,
                opacity: 1,
                rotation: 0,
                duration: 0.8,
                stagger: 0.02,
                ease: 'back.out(1.7)',
                delay: index * 0.1
            }
        );

        // Hero description animation
        gsap.fromTo('.hero-description',
            {
                x: -100,
                opacity: 0
            },
            {
                x: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                delay: 0.5
            }
        );

        // Stats animation
        gsap.fromTo('.stat-item',
            {
                y: 50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                delay: 0.8
            }
        );

        // Visual blocks animation with random delays
        const visualBlocks = document.querySelectorAll('.visual-block');
        visualBlocks.forEach((block, index) => {
            gsap.fromTo(block,
                {
                    scale: 0,
                    rotation: Math.random() * 360,
                    opacity: 0
                },
                {
                    scale: 1,
                    rotation: 0,
                    opacity: 0.1,
                    duration: 1.5,
                    ease: 'back.out(1.7)',
                    delay: 1 + index * 0.2
                }
            );
        });

        // Staggered content reveals
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            // Section headers
            gsap.fromTo('.section-title',
                {
                    x: -100,
                    opacity: 0
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );

            // Content items
            const contentItems = section.querySelectorAll('.about-text, .work-item, .contact-item, .form-group');
            gsap.fromTo(contentItems,
                {
                    y: 50,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 70%',
                        end: 'bottom 30%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Form animations
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach((group, index) => {
            gsap.fromTo(group,
                {
                    x: 50,
                    opacity: 0
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power2.out',
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: '.contact-form',
                        start: 'top 80%'
                    }
                }
            );
        });

        // Profile frame rotation animation
        const profileFrame = document.querySelector('.profile-frame');
        if (profileFrame) {
            gsap.to(profileFrame, {
                rotation: -1,
                duration: 3,
                ease: 'none',
                yoyo: true,
                repeat: -1
            });
        }

        // Footer animations
        gsap.fromTo('.footer-logo',
            {
                y: 30,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.site-footer',
                    start: 'top 90%'
                }
            }
        );
    }
}

/**
 * =============================================================================
 * SCROLL EFFECTS
 * =============================================================================
 */
function initScrollEffects() {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        // Parallax effect for hero visual elements
        gsap.to('.visual-block', {
            y: (i) => i % 2 === 0 ? -50 : 50,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        // Title decorations
        gsap.to('.title-decoration', {
            rotation: 0,
            scale: 1.2,
            ease: 'none',
            scrollTrigger: {
                trigger: '.section-header',
                start: 'top 80%',
                end: 'bottom 20%',
                scrub: true
            }
        });

        // Profile decoration animation
        gsap.to('.profile-decoration', {
            rotation: 45,
            scale: 1.5,
            ease: 'none',
            scrollTrigger: {
                trigger: '.about-section',
                start: 'top 50%',
                end: 'bottom 50%',
                scrub: true
            }
        });

        // Work items hover tilt effect
        const workItems = document.querySelectorAll('.work-item');
        workItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item, {
                    rotation: -2,
                    scale: 1.02,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            item.addEventListener('mouseleave', () => {
                gsap.to(item, {
                    rotation: 0,
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        // Sticky navigation effect
        gsap.to('.site-header', {
            backgroundColor: 'rgba(10, 10, 10, 0.98)',
            borderBottomColor: '#00ff41',
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'bottom top',
                end: 'bottom top',
                toggleActions: 'play none none reverse'
            }
        });
    }
}

/**
 * =============================================================================
 * FORM INTERACTIONS
 * =============================================================================
 */
function initFormInteractions() {
    const form = document.querySelector('.form');
    const inputs = document.querySelectorAll('.form-input, .form-textarea');
    const submitBtn = document.querySelector('.form-submit');

    if (!form) return;

    // Form field focus effects
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        input.addEventListener('blur', () => {
            gsap.to(input, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        // Input validation feedback
        input.addEventListener('input', () => {
            if (input.validity.valid) {
                input.style.borderColor = '#00ff41';
            } else {
                input.style.borderColor = '#ff0000';
            }
        });
    });

    // Submit button hover effects
    if (submitBtn) {
        submitBtn.addEventListener('mouseenter', () => {
            gsap.to(submitBtn, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        submitBtn.addEventListener('mouseleave', () => {
            gsap.to(submitBtn, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    }

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading state
        submitBtn.innerHTML = '<span>SENDING...</span>';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = '<span>MESSAGE SENT!</span>';
            gsap.to(submitBtn, {
                scale: 1.1,
                duration: 0.3,
                ease: 'back.out(1.7)'
            });
            
            // Reset form after delay
            setTimeout(() => {
                form.reset();
                submitBtn.innerHTML = '<span>SEND MESSAGE</span>';
                submitBtn.disabled = false;
                gsap.to(submitBtn, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }, 2000);
        }, 1500);
    });
}

/**
 * =============================================================================
 * NAVIGATION EFFECTS
 * =============================================================================
 */
function initNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Add active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Smooth scroll with GSAP
                if (typeof gsap !== 'undefined') {
                    gsap.to(window, {
                        duration: 1,
                        ease: 'power2.inOut',
                        scrollTo: {
                            y: targetSection,
                            offsetY: 80
                        }
                    });
                } else {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

            if (scrollPos >= top && scrollPos <= bottom) {
                navLinks.forEach(l => l.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

/**
 * =============================================================================
 * IMAGE HOVER EFFECTS
 * =============================================================================
 */
function initImageHoverEffects() {
    const workItems = document.querySelectorAll('.work-item');
    
    workItems.forEach(item => {
        const image = item.querySelector('.work-image');
        const overlay = item.querySelector('.work-overlay');
        
        if (image && overlay) {
            item.addEventListener('mouseenter', () => {
                // GSAP animation for overlay
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(overlay, {
                        y: '100%',
                        opacity: 0
                    }, {
                        y: '0%',
                        opacity: 0.95,
                        duration: 0.5,
                        ease: 'power2.out'
                    });
                } else {
                    overlay.style.transform = 'translateY(0)';
                    overlay.style.opacity = '0.95';
                }
                
                // Image glitch effect
                image.style.filter = 'hue-rotate(90deg) saturate(2)';
                
                // Random rotations
                gsap.to(item, {
                    rotation: Math.random() * 4 - 2,
                    scale: 1.02,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
            
            item.addEventListener('mouseleave', () => {
                // Reset overlay
                if (typeof gsap !== 'undefined') {
                    gsap.to(overlay, {
                        y: '100%',
                        opacity: 0,
                        duration: 0.3,
                        ease: 'power2.in'
                    });
                } else {
                    overlay.style.transform = 'translateY(100%)';
                    overlay.style.opacity = '0';
                }
                
                // Reset image
                image.style.filter = 'none';
                
                // Reset item
                gsap.to(item, {
                    rotation: 0,
                    scale: 1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
        }
    });
}

/**
 * =============================================================================
 * PAGE TRANSITIONS
 * =============================================================================
 */
function initPageTransitions() {
    // Page load animation
    window.addEventListener('load', () => {
        if (typeof gsap !== 'undefined') {
            // Fade in main content
            gsap.fromTo('main', {
                opacity: 0,
                y: 50
            }, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power2.out',
                delay: 0.5
            });
            
            // Animate header
            gsap.fromTo('.site-header', {
                y: -100
            }, {
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                delay: 0.3
            });
        }
    });

    // Smooth scroll behavior for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement && targetId !== '#') {
                e.preventDefault();
                
                if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined') {
                    gsap.to(window, {
                        duration: 1,
                        ease: 'power2.inOut',
                        scrollTo: {
                            y: targetElement,
                            offsetY: 80
                        }
                    });
                } else {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/**
 * =============================================================================
 * UTILITY FUNCTIONS
 * =============================================================================
 */

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add loading state to elements
function addLoadingState(element) {
    element.classList.add('loading');
    element.disabled = true;
}

// Remove loading state from elements
function removeLoadingState(element) {
    element.classList.remove('loading');
    element.disabled = false;
}

// Random number generator for animations
function random(min, max) {
    return Math.random() * (max - min) + min;
}

// Console log for development
console.log('🎨 BRUTAL PORTFOLIO - Initialized');
console.log('✨ Interactive Custom Cursor: Active');
console.log('🎬 Micro-Animations: GSAP Ready');
console.log('📱 Responsive Design: Complete');
console.log('⚡ Performance: Optimized');