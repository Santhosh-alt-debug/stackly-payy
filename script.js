// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);
});

// Logo refresh functionality - BOTH LOGOS
const logos = document.querySelectorAll('#logo, #footerLogo');
logos.forEach(logo => {
    if (logo) {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create refresh animation
            const refreshOverlay = document.createElement('div');
            refreshOverlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #0A174E 0%, #1A237E 100%);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            `;
            
            refreshOverlay.innerHTML = `
                <div class="logo-animation" style="width: 80px; height: 80px; margin-bottom: 20px;">
                    <div class="logo-particle" style="background: #F5D042;"></div>
                    <div class="logo-particle" style="background: #F5D042;"></div>
                    <div class="logo-particle" style="background: #F5D042;"></div>
                    <div class="logo-particle" style="background: #F5D042;"></div>
                </div>
                <h2 style="color: #F5D042; font-family: 'Inter', sans-serif;">Refreshing Stackly...</h2>
            `;
            
            document.body.appendChild(refreshOverlay);
            
            // Add animation styles
            const style = document.createElement('style');
            style.textContent = `
                @keyframes particle-rotate {
                    0%, 100% { transform: rotate(0deg) translateX(30px); }
                    50% { transform: rotate(180deg) translateX(30px); }
                }
                .logo-particle {
                    position: absolute;
                    width: 15px;
                    height: 15px;
                    border-radius: 50%;
                    animation: particle-rotate 2s infinite ease-in-out;
                }
                .logo-particle:nth-child(1) {
                    top: 0;
                    left: 32.5px;
                    animation-delay: 0s;
                }
                .logo-particle:nth-child(2) {
                    top: 32.5px;
                    right: 0;
                    animation-delay: 0.5s;
                }
                .logo-particle:nth-child(3) {
                    bottom: 0;
                    left: 32.5px;
                    animation-delay: 1s;
                }
                .logo-particle:nth-child(4) {
                    top: 32.5px;
                    left: 0;
                    animation-delay: 1.5s;
                }
            `;
            document.head.appendChild(style);
            
            // Refresh after animation
            setTimeout(() => {
                window.location.reload();
            }, 2000);
        });
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Dynamic metrics with animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString() + (target >= 1000 ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Initialize dynamic metrics
function initMetrics() {
    // Simulate real-time data updates
    const metrics = {
        clientCount: 10000,
        revenueProcessed: 50, // in billions
        countryCount: 150,
        revenueGrowth: 42,
        fraudPrevention: 99.8
    };
    
    // Update metrics with animation
    setTimeout(() => {
        const clientCountEl = document.getElementById('clientCount');
        const revenueEl = document.getElementById('revenueProcessed');
        const countryEl = document.getElementById('countryCount');
        const growthEl = document.getElementById('revenueGrowth');
        const fraudEl = document.getElementById('fraudPrevention');
        
        if (clientCountEl) animateCounter(clientCountEl, metrics.clientCount);
        if (revenueEl) revenueEl.textContent = `$${metrics.revenueProcessed}B+`;
        if (countryEl) animateCounter(countryEl, metrics.countryCount, 1000);
        if (growthEl) growthEl.textContent = `+${metrics.revenueGrowth}%`;
        if (fraudEl) fraudEl.textContent = `${metrics.fraudPrevention}%`;
    }, 1000);
}

// Modal functionality
const modals = {
    loginModal: document.getElementById('loginModal'),
    signupModal: document.getElementById('signupModal')
};

function openModal(modalId) {
    const modal = modals[modalId];
    if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = modals[modalId];
    if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }
}

// Close modal on overlay click
Object.values(modals).forEach(modal => {
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                const modalId = this.id;
                closeModal(modalId);
            }
        });
        
        // Close button
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                const modalId = modal.id;
                closeModal(modalId);
            });
        }
    }
});

// Login functionality
const signInBtn = document.getElementById('signInBtn');
if (signInBtn) {
    signInBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal('loginModal');
    });
}

// Get Started functionality
const getStartedBtn = document.getElementById('getStartedBtn');
if (getStartedBtn) {
    getStartedBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal('signupModal');
    });
}

// All buttons that should go to 404 page
const buttonsTo404 = [
    'learnMoreBtn',
    'starterBtn',
    'professionalBtn',
    'enterpriseBtn',
    'scheduleDemoBtn',
    'contactSalesBtn'
];

buttonsTo404.forEach(buttonId => {
    const button = document.getElementById(buttonId);
    if (button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showLoadingState('Redirecting...');
            setTimeout(() => {
                window.location.href = '404.html';
            }, 1500);
        });
    }
});

// Footer links to 404
const footerLinks = [
    'twitterLink', 'linkedinLink', 'githubLink', 'youtubeLink',
    'apiLink', 'integrationsLink', 'careersLink', 'blogLink',
    'pressLink', 'helpLink', 'statusLink', 'securityLink',
    'privacyLink', 'termsLink', 'cookiesLink', 'gdprLink'
];

footerLinks.forEach(linkId => {
    const link = document.getElementById(linkId);
    if (link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showLoadingState('Loading page...');
            setTimeout(() => {
                window.location.href = '404.html';
            }, 1500);
        });
    }
});

// Form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('#submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';
        submitBtn.disabled = true;
        
        // Validate form
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.style.display = 'none';
        });
        
        // Validate name
        if (!name) {
            document.getElementById('nameError').textContent = 'Name is required';
            document.getElementById('nameError').style.display = 'block';
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required';
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        }
        
        // Validate message
        if (!message) {
            document.getElementById('messageError').textContent = 'Message is required';
            document.getElementById('messageError').style.display = 'block';
            isValid = false;
        }
        
        if (!isValid) {
            // Reset button state
            btnText.style.display = 'inline-flex';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
            return;
        }
        
        // Simulate form submission
        setTimeout(() => {
            // Show success message
            const successMessage = document.getElementById('formSuccess');
            successMessage.style.display = 'flex';
            
            // Reset form
            this.reset();
            
            // Reset button state
            btnText.style.display = 'inline-flex';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }, 2000);
    });
}

// Login form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const button = this.querySelector('button');
        showLoading(button);
        
        setTimeout(() => {
            alert('Login successful! Welcome back.');
            closeModal('loginModal');
            resetButton(button);
        }, 1500);
    });
}

// Signup form
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const button = this.querySelector('button');
        showLoading(button);
        
        setTimeout(() => {
            alert('Account created successfully! Welcome to Stackly Payments.');
            closeModal('signupModal');
            resetButton(button);
        }, 1500);
    });
}

// Signup link in login modal
const signupLink = document.getElementById('signupLink');
if (signupLink) {
    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal('loginModal');
        setTimeout(() => openModal('signupModal'), 300);
    });
}

// Utility functions
function showLoading(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    button.disabled = true;
    
    // Store original content for reset
    button.dataset.originalContent = originalText;
}

function resetButton(button) {
    if (button.dataset.originalContent) {
        button.innerHTML = button.dataset.originalContent;
        button.disabled = false;
    }
}

function showLoadingState(message = 'Loading...') {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(10, 23, 78, 0.95);
        backdrop-filter: blur(10px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        flex-direction: column;
    `;
    
    loadingOverlay.innerHTML = `
        <div class="logo-animation" style="width: 80px; height: 80px; margin-bottom: 20px;">
            <div class="logo-particle" style="background: #F5D042;"></div>
            <div class="logo-particle" style="background: #F5D042;"></div>
            <div class="logo-particle" style="background: #F5D042;"></div>
            <div class="logo-particle" style="background: #F5D042;"></div>
        </div>
        <h3 style="color: #F5D042; font-family: 'Inter', sans-serif;">${message}</h3>
    `;
    
    document.body.appendChild(loadingOverlay);
    
    // Add animation styles if not already present
    if (!document.querySelector('style[data-loading-animation]')) {
        const style = document.createElement('style');
        style.setAttribute('data-loading-animation', 'true');
        style.textContent = `
            @keyframes particle-rotate {
                0%, 100% { transform: rotate(0deg) translateX(30px); }
                50% { transform: rotate(180deg) translateX(30px); }
            }
            .logo-particle {
                position: absolute;
                width: 15px;
                height: 15px;
                border-radius: 50%;
                animation: particle-rotate 2s infinite ease-in-out;
            }
            .loading-overlay .logo-particle:nth-child(1) {
                top: 0;
                left: 32.5px;
                animation-delay: 0s;
            }
            .loading-overlay .logo-particle:nth-child(2) {
                top: 32.5px;
                right: 0;
                animation-delay: 0.5s;
            }
            .loading-overlay .logo-particle:nth-child(3) {
                bottom: 0;
                left: 32.5px;
                animation-delay: 1s;
            }
            .loading-overlay .logo-particle:nth-child(4) {
                top: 32.5px;
                left: 0;
                animation-delay: 1.5s;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Auto-remove after delay (safety)
    setTimeout(() => {
        if (loadingOverlay.parentNode) {
            loadingOverlay.parentNode.removeChild(loadingOverlay);
        }
    }, 5000);
}

// Mobile menu
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        
        // Create mobile menu
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 23, 78, 0.98);
            backdrop-filter: blur(20px);
            z-index: 2000;
            display: flex;
            flex-direction: column;
            padding: 80px 20px 40px;
            transform: translateX(-100%);
            animation: slideInRight 0.3s ease forwards;
            overflow-y: auto;
        `;
        
        // Add animation styles
        const menuStyle = document.createElement('style');
        menuStyle.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(-100%); }
                to { transform: translateX(0); }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); }
                to { transform: translateX(-100%); }
            }
        `;
        document.head.appendChild(menuStyle);
        
        mobileMenu.innerHTML = `
            <button class="mobile-menu-close" style="position: absolute; top: 25px; right: 20px; font-size: 24px; color: #F5D042; cursor: pointer; background: none; border: none; padding: 5px; z-index: 2001;">
                <i class="fas fa-times"></i>
            </button>
            <div style="margin-bottom: 40px;">
                <a href="#" class="logo" style="text-decoration: none; display: inline-block;">
                    <div class="logo-icon">
                        <i class="fas fa-crown"></i>
                    </div>
                    <span style="font-size: 22px;">STACKLY<span class="logo-accent">PAY</span></span>
                </a>
            </div>
            <div class="mobile-menu-links" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 30px;">
                <a href="#home" class="nav-link active" style="display: flex; align-items: center; gap: 12px; padding: 16px; background: rgba(255, 255, 255, 0.05); border-radius: 12px; color: #CCD6F6; text-decoration: none; font-size: 17px; font-weight: 500; border: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease;">
                    <i class="fas fa-home" style="font-size: 18px;"></i> Home
                </a>
                <a href="#features" class="nav-link" style="display: flex; align-items: center; gap: 12px; padding: 16px; background: rgba(255, 255, 255, 0.05); border-radius: 12px; color: #CCD6F6; text-decoration: none; font-size: 17px; font-weight: 500; border: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease;">
                    <i class="fas fa-star" style="font-size: 18px;"></i> Features
                </a>
                <a href="#pricing" class="nav-link" style="display: flex; align-items: center; gap: 12px; padding: 16px; background: rgba(255, 255, 255, 0.05); border-radius: 12px; color: #CCD6F6; text-decoration: none; font-size: 17px; font-weight: 500; border: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease;">
                    <i class="fas fa-tag" style="font-size: 18px;"></i> Pricing
                </a>
                <a href="#about" class="nav-link" style="display: flex; align-items: center; gap: 12px; padding: 16px; background: rgba(255, 255, 255, 0.05); border-radius: 12px; color: #CCD6F6; text-decoration: none; font-size: 17px; font-weight: 500; border: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease;">
                    <i class="fas fa-info-circle" style="font-size: 18px;"></i> About
                </a>
                <a href="#contact" class="nav-link" style="display: flex; align-items: center; gap: 12px; padding: 16px; background: rgba(255, 255, 255, 0.05); border-radius: 12px; color: #CCD6F6; text-decoration: none; font-size: 17px; font-weight: 500; border: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease;">
                    <i class="fas fa-envelope" style="font-size: 18px;"></i> Contact
                </a>
            </div>
            <div class="mobile-menu-buttons" style="display: flex; flex-direction: column; gap: 15px; margin-top: auto;">
                <button class="btn btn-ghost" id="mobileSignIn" style="width: 100%; padding: 16px; font-size: 17px; border-radius: 12px;">
                    <i class="fas fa-sign-in-alt"></i> Sign In
                </button>
                <button class="btn btn-primary" id="mobileGetStarted" style="width: 100%; padding: 16px; font-size: 17px; border-radius: 12px; background: linear-gradient(135deg, #F5D042 0%, #FFD700 100%); color: #0A174E; border: 2px solid #F5D042;">
                    <i class="fas fa-rocket"></i> Get Started
                </button>
            </div>
        `;
        
        document.body.appendChild(mobileMenu);
        document.body.style.overflow = 'hidden';
        
        // Close button
        const closeBtn = mobileMenu.querySelector('.mobile-menu-close');
        closeBtn.addEventListener('click', function() {
            mobileMenu.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => {
                document.body.removeChild(mobileMenu);
                document.body.style.overflow = 'auto';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                if (menuStyle.parentNode) {
                    document.head.removeChild(menuStyle);
                }
            }, 300);
        });
        
        // Add hover effects to mobile menu links
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-menu-links a');
        mobileLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                this.style.background = 'rgba(245, 208, 66, 0.1)';
                this.style.borderColor = 'rgba(245, 208, 66, 0.3)';
                this.style.color = '#F5D042';
            });
            
            link.addEventListener('mouseleave', function() {
                this.style.background = 'rgba(255, 255, 255, 0.05)';
                this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                this.style.color = '#CCD6F6';
            });
            
            link.addEventListener('click', function() {
                this.style.background = 'rgba(245, 208, 66, 0.15)';
                this.style.borderColor = '#F5D042';
                this.style.color = '#F5D042';
            });
        });
        
        // Add functionality to mobile buttons
        const mobileSignIn = mobileMenu.querySelector('#mobileSignIn');
        const mobileGetStarted = mobileMenu.querySelector('#mobileGetStarted');
        
        if (mobileSignIn) mobileSignIn.addEventListener('click', () => {
            closeBtn.click();
            setTimeout(() => openModal('loginModal'), 300);
        });
        
        if (mobileGetStarted) mobileGetStarted.addEventListener('click', () => {
            closeBtn.click();
            setTimeout(() => openModal('signupModal'), 300);
        });
        
        // Smooth scroll for mobile links
        mobileMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    closeBtn.click();
                    setTimeout(() => {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }, 300);
                }
            });
        });
        
        // Click outside to close
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === this) {
                closeBtn.click();
            }
        });
        
        // Escape key to close
        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape') {
                closeBtn.click();
                document.removeEventListener('keydown', escapeHandler);
            }
        });
    });
}

// Intersection Observer for animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Observe pricing cards
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    card.style.transitionDelay = `${index * 0.1 + 0.2}s`;
    observer.observe(card);
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMetrics();
    
    // Add hover effects to all buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 10px 25px rgba(245, 208, 66, 0.3)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // Add focus styles for accessibility
    document.querySelectorAll('button, a, input, textarea').forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #F5D042';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    // Add click effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mousedown', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.1)';
            }
        });
        
        button.addEventListener('mouseup', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 10px 25px rgba(245, 208, 66, 0.3)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // Add animation to hero elements on load
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .animate__animated');
        heroElements.forEach((el, index) => {
            el.style.opacity = '1';
        });
    }, 500);
    
    // Add scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #F5D042 0%, #FFD700 100%);
        color: #0A174E;
        border: none;
        border-radius: 50%;
        font-size: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(245, 208, 66, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
            scrollToTopBtn.style.transform = 'translateY(0)';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
            scrollToTopBtn.style.transform = 'translateY(20px)';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect to scroll to top button
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 8px 25px rgba(245, 208, 66, 0.4)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = window.pageYOffset > 300 ? 'translateY(0)' : 'translateY(20px)';
        this.style.boxShadow = '0 4px 15px rgba(245, 208, 66, 0.3)';
    });
    
    // Fix for mobile viewport height
    function setViewportHeight() {
        let vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', setViewportHeight);
});

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile menu if open when resizing to desktop
    if (window.innerWidth > 768) {
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu) {
            mobileMenu.remove();
            document.body.style.overflow = 'auto';
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }
});