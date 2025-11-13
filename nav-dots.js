/* ============================================
   NAV DOTS COMPONENT - STANDALONE JAVASCRIPT
   Copy this file or its contents to your project
   ============================================ */

/**
 * Initialize Navigation Dots
 * Handles click events and scroll-based active state updates
 */
function initNavDots() {
    const navDots = document.querySelectorAll('.nav-dot[data-section]');
    const sections = document.querySelectorAll('section[id^="s"], section[id^="section"]');
    
    if (navDots.length === 0) {
        console.warn('Navigation dots not found');
        return;
    }
    
    // Click handler - scroll to section
    navDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const sectionNum = this.getAttribute('data-section');
            const sectionId = `s${sectionNum}`;
            const section = document.getElementById(sectionId) || document.getElementById(`section${sectionNum}`);
            
            if (section) {
                section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Update active dot based on scroll position
    function updateActiveDot() {
        const scrollPosition = window.pageYOffset + window.innerHeight / 2;
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navDots.forEach(dot => {
            const sectionNum = dot.getAttribute('data-section');
            const expectedId = `s${sectionNum}`;
            const expectedIdAlt = `section${sectionNum}`;
            
            if (currentSection === expectedId || currentSection === expectedIdAlt) {
                dot.classList.add('active');
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.classList.remove('active');
                dot.removeAttribute('aria-current');
            }
        });
    }
    
    // Use Intersection Observer if available (better performance)
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '-40% 0px -40% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.getAttribute('id');
                    const sectionNum = sectionId.replace(/^s|^section/, '');
                    
                    navDots.forEach(dot => {
                        if (dot.getAttribute('data-section') === sectionNum) {
                            dot.classList.add('active');
                            dot.setAttribute('aria-current', 'true');
                        } else {
                            dot.classList.remove('active');
                            dot.removeAttribute('aria-current');
                        }
                    });
                }
            });
        }, observerOptions);
        
        sections.forEach(section => observer.observe(section));
    } else {
        // Fallback to scroll-based detection
        window.addEventListener('scroll', () => {
            let scrollTimeout;
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(updateActiveDot, 100);
        });
        
        // Initial call
        updateActiveDot();
    }
}

/**
 * Initialize when DOM is ready
 */
function initNavDotsComplete() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNavDots);
    } else {
        initNavDots();
    }
}

// Auto-initialize
initNavDotsComplete();

// Export for manual initialization if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavDots,
        initNavDotsComplete
    };
}

