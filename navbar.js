/* ============================================
   NAVBAR COMPONENT - STANDALONE JAVASCRIPT
   Copy this file or its contents to your project
   ============================================ */

/**
 * Initialize Navbar Toggle Functionality
 * Call this function when DOM is ready
 */
function initNavbar() {
    const navUser = document.querySelector('.nav-user');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (!navUser || !navLinksContainer) {
        console.warn('Navbar elements not found');
        return;
    }
    
    // Toggle nav links on button click
    navUser.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinksContainer.classList.toggle('nav-links-open');
        navUser.classList.toggle('active');
    });
    
    // Close nav links when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinksContainer.contains(e.target) && !navUser.contains(e.target)) {
            navLinksContainer.classList.remove('nav-links-open');
            navUser.classList.remove('active');
        }
    });
}

/**
 * Update Active Nav Link Based on Scroll Position
 * Call this function on scroll events
 */
function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const sections = document.querySelectorAll('section[id^="s"], section[id^="section"]');
    
    if (navLinks.length === 0 || sections.length === 0) {
        return;
    }
    
    let currentSection = '';
    const scrollPosition = window.pageYOffset + 200; // Offset for better UX
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

/**
 * Smooth Scroll to Section
 * Handles navigation link clicks
 */
function initNavLinkScroll() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update active link after scroll
                    setTimeout(() => {
                        updateActiveNavLink();
                    }, 500);
                }
            }
        });
    });
}

/**
 * Initialize All Navbar Functionality
 */
function initNavbarComplete() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initNavbar();
            initNavLinkScroll();
            updateActiveNavLink(); // Initial call
            
            // Update on scroll
            let scrollTimeout;
            window.addEventListener('scroll', () => {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(updateActiveNavLink, 100);
            });
        });
    } else {
        // DOM already loaded
        initNavbar();
        initNavLinkScroll();
        updateActiveNavLink();
        
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(updateActiveNavLink, 100);
        });
    }
}

// Auto-initialize if script is loaded
initNavbarComplete();

// Export functions for manual initialization if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavbar,
        updateActiveNavLink,
        initNavLinkScroll,
        initNavbarComplete
    };
}

