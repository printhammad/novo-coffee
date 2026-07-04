document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize UI Component Modules
    initStickyNavbar();
    initMobileMenu();
    initScrollProgressBar();
    initRippleEffects();
    initScrollAnimations();
    initNumericalCounters();
    initBackToTop();
});

/* ==========================================================================
   1. STICKY NAVBAR MANAGEMENT
   ========================================================================== */
function initStickyNavbar() {
    const header = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky class assignment
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlighting on Scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   2. MOBILE NAV TOGGLE ENGINE
   ========================================================================== */
function initMobileMenu() {
    const toggleBtn = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const individualLinks = document.querySelectorAll('.nav-links a');

    if (!toggleBtn || !navLinksContainer) return;

    const toggleMenu = () => {
        toggleBtn.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
        document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
    };

    toggleBtn.addEventListener('click', toggleMenu);

    individualLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });
}

/* ==========================================================================
   3. SCROLL PROGRESS INDICATOR
   ========================================================================== */
function initScrollProgressBar() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollableHeight > 0) {
            const currentProgressPercentage = (window.scrollY / totalScrollableHeight) * 100;
            progressBar.style.width = `${currentProgressPercentage}%`;
        }
    });
}

/* ==========================================================================
   4. PREMIUM BUTTON RIPPLE INJECTION
   ========================================================================== */
function initRippleEffects() {
    const rippleButtons = document.querySelectorAll('.ripple');

    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const clientX = e.clientX - rect.left;
            const clientY = e.clientY - rect.top;

            const rippleSpan = document.createElement('span');
            rippleSpan.classList.add('ripple-effect');
            rippleSpan.style.left = `${clientX}px`;
            rippleSpan.style.top = `${clientY}px`;

            this.appendChild(rippleSpan);

            // Clean up node architecture immediately after execution bounds
            setTimeout(() => {
                rippleSpan.remove();
            }, 600);
        });
    });
}

/* ==========================================================================
   5. INTERSECTION OBSERVER ANIMATION CONTROLLER
   ========================================================================== */
function initScrollAnimations() {
    const animationSelectors = ['.reveal-up', '.reveal-left', '.reveal-right', '.fade-in'];
    const elementsToWatch = document.querySelectorAll(animationSelectors.join(','));

    const intersectionConfig = {
        root: null,
        threshold: 0.12, // Fires smoothly when 12% visible within framing context
        rootMargin: '0px'
    };

    const visualObserver = new IntersectionObserver((observedEntries, self) => {
        observedEntries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If checking elements containing numerical systems, step trigger counters
                if (entry.target.querySelector('.counter') || entry.target.classList.contains('counter')) {
                    triggerCountersWithin(entry.target);
                }
                
                self.unobserve(entry.target); // Optimize rendering tree profile by ceasing observation
            }
        });
    }, intersectionConfig);

    elementsToWatch.forEach(element => visualObserver.observe(element));
    
    // Immediate injection sequencing for Hero elements ensuring zero initialization delay
    setTimeout(() => {
        document.querySelectorAll('#hero .fade-in').forEach(heroElement => {
            heroElement.classList.add('active');
        });
    }, 200);
}

/* ==========================================================================
   6. ARTISANAL HARDWARE NUMERICAL COUNTERS
   ========================================================================== */
function triggerCountersWithin(parentElement) {
    const numericalCounters = parentElement.querySelectorAll('.counter');
    
    numericalCounters.forEach(counter => {
        if (counter.classList.contains('counted')) return;
        counter.classList.add('counted');

        const targetedLimit = parseFloat(counter.getAttribute('data-target'));
        const hasDecimals = targetedLimit % 1 !== 0;
        const animationDuration = 2000; // Duration calibrated in milliseconds
        const framingStepRate = 1000 / 60; // Standard 60FPS Refresh Cycle Calculation
        const totalStepsRequired = Math.round(animationDuration / framingStepRate);
        const incrementalValue = targetedLimit / totalStepsRequired;
        
        let baselineValue = 0;
        let runningStep = 0;

        const countingInterval = setInterval(() => {
            runningStep++;
            baselineValue += incrementalValue;

            if (runningStep >= totalStepsRequired) {
                counter.textContent = hasDecimals ? targetedLimit.toFixed(1) : Math.round(targetedLimit);
                clearInterval(countingInterval);
            } else {
                counter.textContent = hasDecimals ? baselineValue.toFixed(1) : Math.round(baselineValue);
            }
        }, framingStepRate);
    });
}

/* ==========================================================================
   7. BACK TO TOP CONTROLLER
   ========================================================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}