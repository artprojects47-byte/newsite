// ==========================================
// PENUEL CHOCOLATE - PRODUCTION JAVASCRIPT
// ==========================================

'use strict';

// ========== INITIALIZATION ========== 
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS
    try {
        emailjs.init("BUjMwD7ze8oVswSlm");
        console.log('✓ EmailJS initialized');
    } catch (error) {
        console.error('EmailJS initialization failed:', error);
    }
    
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 600,
            offset: 50,
            once: true,
            easing: 'ease-out',
            disable: window.innerWidth < 768
        });
    }
    
    // Initialize all modules
    initPreloader();
    initNavigation();
    initSmoothScroll();
    initBackToTop();
    initTestimonialsCarousel();
    initHeroSlideshow();
    initContactForm();
    updateYear();
    
    console.log('🍫 Penuel Chocolate website initialized');
});

// ========== PRELOADER ========== 
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const progressFill = document.querySelector('.progress-fill');
    
    if (!preloader || !progressFill) return;
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 500);
        }
        
        progressFill.style.width = `${progress}%`;
        preloader.setAttribute('aria-valuenow', Math.round(progress));
    }, 200);
}

// ========== HERO SLIDESHOW ========== 
function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slide');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    const slideInterval = 5000; // Change image every 5 seconds
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    setInterval(nextSlide, slideInterval);
    
    console.log('✓ Hero slideshow initialized');
}

// ========== TESTIMONIALS CAROUSEL ========== 
function initTestimonialsCarousel() {
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.querySelector('.carousel-dots');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (!track || slides.length === 0) return;
    
    let currentIndex = 0;
    let autoPlayInterval;
    const autoPlayDelay = 4000; // 4 seconds
    
    // Create dots
    if (dotsContainer) {
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to review ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }
    
    const dots = document.querySelectorAll('.carousel-dot');
    
    // Update carousel position
    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetAutoPlay();
    }
    
    // Next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }
    
    // Previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
        resetAutoPlay();
    }
    
    // Auto play
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }
    
    // Event listeners
    prevBtn?.addEventListener('click', prevSlide);
    nextBtn?.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });
    
    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    track.addEventListener('mouseleave', startAutoPlay);
    
    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        clearInterval(autoPlayInterval);
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoPlay();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    // Start auto play
    startAutoPlay();
    
    console.log('✓ Testimonials carousel initialized');
}

// ========== NAVIGATION ========== 
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenuWrapper = document.querySelector('.nav-menu-wrapper');
    const navMenuClose = document.getElementById('navMenuClose');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar || !hamburger) return;
    
    // Sticky Navbar on Scroll
    let lastScroll = 0;
    const handleScroll = () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Mobile Menu Functions
    const closeMenu = () => {
        navMenuWrapper?.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };
    
    const openMenu = () => {
        navMenuWrapper?.classList.add('active');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };
    
    const toggleMenu = () => {
        const isOpen = navMenuWrapper?.classList.contains('active');
        isOpen ? closeMenu() : openMenu();
    };
    
    // Event Listeners
    hamburger.addEventListener('click', toggleMenu);
    navMenuClose?.addEventListener('click', closeMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenuWrapper?.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Active Section Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    
    const highlightNavigation = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    };
    
    window.addEventListener('scroll', highlightNavigation, { passive: true });
}

// ========== SMOOTH SCROLLING ========== 
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or empty
            if (!href || href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== BACK TO TOP BUTTON ========== 
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    const toggleVisibility = () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    };
    
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== CONTACT FORM ========== 
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formAlert = document.getElementById('formAlert');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    
    if (!contactForm) return;
    
    // Character counter
    if (messageInput && charCount) {
        messageInput.addEventListener('input', function() {
            const count = this.value.length;
            charCount.textContent = count;
            
            if (count > 450) {
                charCount.style.color = '#dc3545';
            } else {
                charCount.style.color = 'inherit';
            }
        });
    }
    
    // Real-time validation
    const validateField = (input) => {
        const field = input.id;
        const errorElement = document.getElementById(`${field}Error`);
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        input.classList.remove('error', 'success');
        
        if (!value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else {
            switch(field) {
                case 'name':
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Name must be at least 2 characters';
                    }
                    break;
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid email address';
                    }
                    break;
                case 'message':
                    if (value.length < 10) {
                        isValid = false;
                        errorMessage = 'Message must be at least 10 characters';
                    }
                    break;
            }
        }
        
        if (errorElement) {
            errorElement.textContent = errorMessage;
        }
        
        input.classList.add(isValid ? 'success' : 'error');
        
        return isValid;
    };
    
    // Validate on blur
    [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('focus', () => {
                const errorElement = document.getElementById(`${input.id}Error`);
                if (errorElement) errorElement.textContent = '';
                input.classList.remove('error');
            });
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateField(nameInput);
        const isEmailValid = validateField(emailInput);
        const isMessageValid = validateField(messageInput);
        
        if (!isNameValid || !isEmailValid || !isMessageValid) {
            showAlert('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        // Disable submit button
        submitBtn.disabled = true;
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        
        try {
            // Send email using EmailJS
            await emailjs.sendForm(
                'service_qw8syrr',
                'template_0shutoh',
                contactForm
            );
            
            // Success
            showAlert('✓ Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
            contactForm.reset();
            charCount.textContent = '0';
            
            // Clear validation states
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove('error', 'success');
                const errorElement = document.getElementById(`${input.id}Error`);
                if (errorElement) errorElement.textContent = '';
            });
            
        } catch (error) {
            console.error('Failed to send email:', error);
            showAlert('✗ Failed to send message. Please try again or contact us via WhatsApp.', 'error');
        } finally {
            // Reset button
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
            }, 2000);
        }
    });
    
    function showAlert(message, type) {
        if (formAlert) {
            formAlert.textContent = message;
            formAlert.className = `form-alert ${type}`;
            formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            if (type === 'success') {
                setTimeout(() => {
                    formAlert.className = 'form-alert';
                    formAlert.textContent = '';
                }, 5000);
            }
        }
    }
}

// ========== PRODUCT ORDERING ========== 
window.orderProduct = function(productName) {
    const message = encodeURIComponent(
        `Hello Penuel Chocolate! I'm interested in ordering: ${productName}. Please provide pricing and availability details. Thank you!`
    );
    const whatsappURL = `https://wa.me/256755831247?text=${message}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
};

// ========== UPDATE YEAR ========== 
function updateYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ========== DEBOUNCE FUNCTION ========== 
function debounce(func, wait = 10) {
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

// ========== CONSOLE BRANDING ========== 
console.log('%c🍫 Penuel Chocolate', 'color: #8B4513; font-size: 24px; font-weight: bold;');
console.log('%cBean to Bar Excellence from Uganda', 'color: #D2691E; font-size: 14px;');
console.log('%cFully responsive website ✨', 'color: #6D4C41; font-size: 12px;');