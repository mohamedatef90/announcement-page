/**
 * Full-page scroll microsite
 * Clean implementation with scroll-snap and navigation
 */

import { SectionElement, TouchState } from './types';

/**
 * Loading Screen Controller
 * Manages the initial loading animation
 */
class LoadingScreen {
    private loadingElement: HTMLElement | null;
    private subtitleElement: HTMLElement | null;
    private enterButton: HTMLElement | null;
    private prefersReducedMotion: boolean;
    private subtitles: string[] = [
        'Introducing WorldPosta\'s Unified Login',
        'What\'s Changing',
        'Key Benefits'
    ];
    private currentSubtitleIndex: number = 0;
    private subtitleInterval: number | null = null;
    private skipLoading: boolean = false;

    constructor() {
        this.loadingElement = document.getElementById('loadingScreen');
        this.subtitleElement = this.loadingElement?.querySelector('h2') || null;
        this.enterButton = document.getElementById('loadingEnterBtn');
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.prefersReducedMotion = mediaQuery.matches;

        // Setup button click handler
        this.setupEnterButton();
    }

    /**
     * Setup enter button click handler
     */
    private setupEnterButton(): void {
        if (!this.enterButton) return;

        this.enterButton.addEventListener('click', () => {
            console.log('Enter button clicked - skipping loading');
            this.skipLoading = true;
            this.stopSubtitleRotation();
            this.fadeOut();
        });
    }

    /**
     * Start the loading sequence and fade out when complete
     */
    public async start(): Promise<void> {
        if (!this.loadingElement) {
            console.warn('Loading element not found');
            return;
        }

        console.log('Loading screen starting');

        // Start subtitle rotation
        this.startSubtitleRotation();

        // Calculate loading duration based on motion preference
        const loadingDuration = this.prefersReducedMotion ? 2000 : 6000;
        console.log('Loading duration:', loadingDuration + 'ms');

        // Wait for the loading animation to complete or skip
        const startTime = Date.now();
        while (Date.now() - startTime < loadingDuration && !this.skipLoading) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        console.log('Loading complete. Skipped:', this.skipLoading);

        // Stop subtitle rotation if not already stopped
        if (!this.skipLoading) {
            this.stopSubtitleRotation();
            this.fadeOut();
        }
    }

    /**
     * Start rotating subtitles every 2 seconds
     */
    private startSubtitleRotation(): void {
        if (!this.subtitleElement) {
            console.warn('Subtitle element not found');
            return;
        }

        // Set initial subtitle
        this.subtitleElement.textContent = this.subtitles[this.currentSubtitleIndex];
        console.log('Initial subtitle set:', this.subtitles[this.currentSubtitleIndex]);

        // Rotate every 2 seconds
        this.subtitleInterval = window.setInterval(() => {
            this.currentSubtitleIndex = (this.currentSubtitleIndex + 1) % this.subtitles.length;

            if (this.subtitleElement) {
                // Add fade-out class
                this.subtitleElement.classList.add('fade-subtitle');

                // Change text after fade out
                setTimeout(() => {
                    if (this.subtitleElement) {
                        this.subtitleElement.textContent = this.subtitles[this.currentSubtitleIndex];
                        this.subtitleElement.classList.remove('fade-subtitle');
                        console.log('Subtitle changed to:', this.subtitles[this.currentSubtitleIndex]);
                    }
                }, 200);
            }
        }, 2000);
    }

    /**
     * Stop subtitle rotation
     */
    private stopSubtitleRotation(): void {
        if (this.subtitleInterval) {
            clearInterval(this.subtitleInterval);
            this.subtitleInterval = null;
        }
    }

    /**
     * Fade out and remove loading screen
     */
    private fadeOut(): void {
        if (!this.loadingElement) return;

        console.log('Fading out loading screen');
        this.loadingElement.classList.add('fade-out');

        // Hide completely after fade completes
        setTimeout(() => {
            if (this.loadingElement) {
                this.loadingElement.classList.add('hidden');
                console.log('Loading screen hidden');
            }
        }, 600);
    }
}

/**
 * Scroll Animation Controller
 * Manages fade-in animations and parallax effects
 */
class ScrollAnimationController {
    private sections: NodeListOf<Element>;
    private observer: IntersectionObserver;
    private prefersReducedMotion: boolean;

    constructor() {
        this.sections = document.querySelectorAll('.section');
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.prefersReducedMotion = mediaQuery.matches;

        // Create intersection observer
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.2,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        this.init();
    }

    /**
     * Initialize scroll animations
     */
    private init(): void {
        if (this.prefersReducedMotion) {
            // If reduced motion, make all sections visible immediately
            this.sections.forEach(section => section.classList.add('visible'));
            return;
        }

        // Make first section visible immediately
        if (this.sections.length > 0) {
            this.sections[0].classList.add('visible');
            console.log('First section made visible');
        }

        // Observe all sections
        this.sections.forEach((section, index) => {
            this.observer.observe(section);
            // Add parallax class for background effect
            section.classList.add('parallax-bg');

            // If section is already in viewport, make it visible
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                section.classList.add('visible');
                console.log(`Section ${index} already in viewport, made visible`);
            }
        });

        // Setup parallax scroll effect
        this.setupParallax();
    }

    /**
     * Handle section intersection
     */
    private handleIntersection(entries: IntersectionObserverEntry[]): void {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once animated
                this.observer.unobserve(entry.target);
            }
        });
    }

    /**
     * Setup parallax background scroll effect
     */
    private setupParallax(): void {
        if (this.prefersReducedMotion) return;

        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.updateParallax();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    /**
     * Update parallax effect on scroll
     */
    private updateParallax(): void {
        this.sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const translateY = (scrollPercent - 0.5) * 30; // 30px max movement

            const pseudoElement = section as HTMLElement;
            if (pseudoElement && section.classList.contains('parallax-bg')) {
                pseudoElement.style.setProperty('--parallax-y', `${translateY}px`);
            }
        });
    }
}

class ScrollController {
    private container: HTMLElement;
    private sections: NodeListOf<SectionElement>;
    private navbarTabs: NodeListOf<HTMLElement>;
    private menuLinks: NodeListOf<HTMLElement>;
    private scrollDownBtn: HTMLElement;
    private menuToggle: HTMLElement | null;
    private slideMenu: HTMLElement | null;

    private currentSection: number = 0;
    private isScrolling: boolean = false;
    private scrollDownTimeout: number | null = null;
    private touchState: TouchState = { startY: 0, startTime: 0 };
    private prefersReducedMotion: boolean;

    constructor() {
        // Get DOM elements
        this.container = document.querySelector('.scroll-container') as HTMLElement;
        this.sections = document.querySelectorAll('.section') as NodeListOf<SectionElement>;
        // Nav dots handled by nav-dots.js standalone component
        this.navbarTabs = document.querySelectorAll('.navbar-tab') as NodeListOf<HTMLElement>;
        this.menuLinks = document.querySelectorAll('.slide-menu-link') as NodeListOf<HTMLElement>;
        this.scrollDownBtn = document.querySelector('.scroll-down') as HTMLElement;
        this.menuToggle = document.querySelector('.navbar-menu-toggle');
        this.slideMenu = document.querySelector('.slide-menu');

        // Check motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.prefersReducedMotion = mediaQuery.matches;

        this.init();
    }

    private init(): void {
        this.setupSectionObserver();
        this.setupNavigation();
        this.setupScrollDownButton();
        this.setupKeyboardNav();
        this.setupTouchNav();
        this.setupWheelNav();
        this.setupMenu();

        // Set initial active section after a short delay
        setTimeout(() => {
            this.setActiveSection(0);
        }, 100);
    }

    /**
     * Setup IntersectionObserver to detect active section
     */
    private setupSectionObserver(): void {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const sectionIndex = Array.from(this.sections).indexOf(entry.target as SectionElement);
                        if (sectionIndex !== -1) {
                            this.setActiveSection(sectionIndex);
                        }
                    }
                });
            },
            {
                root: this.container,
                threshold: 0.5
            }
        );

        this.sections.forEach((section) => observer.observe(section));
    }

    /**
     * Setup navigation (navbar tabs and menu links)
     * Note: Navigation dots are handled by nav-dots.js standalone component
     */
    private setupNavigation(): void {
        // Navbar tabs click
        this.navbarTabs.forEach((tab, index) => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                this.scrollToSection(index);
            });
        });

        // Menu links click
        this.menuLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionNum = parseInt(link.getAttribute('data-section') || '1') - 1;
                this.scrollToSection(sectionNum);
                this.closeMenu();
            });
        });
    }

    /**
     * Setup scroll down button
     */
    private setupScrollDownButton(): void {
        this.scrollDownBtn.addEventListener('click', () => {
            // On last section (section 7), scroll up to previous section
            if (this.currentSection === this.sections.length - 1) {
                this.scrollToSection(this.currentSection - 1);
            } else if (this.currentSection < this.sections.length - 1) {
                this.scrollToSection(this.currentSection + 1);
            }
        });

        // Show/hide on mouse move
        document.addEventListener('mousemove', () => this.showScrollDownButton());
        document.addEventListener('touchstart', () => this.showScrollDownButton());

        this.showScrollDownButton();
    }

    /**
     * Setup keyboard navigation
     */
    private setupKeyboardNav(): void {
        document.addEventListener('keydown', (e) => {
            if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

            switch (e.key) {
                case 'ArrowDown':
                case 'PageDown':
                    e.preventDefault();
                    if (this.currentSection < this.sections.length - 1) {
                        this.scrollToSection(this.currentSection + 1);
                    }
                    break;
                case 'ArrowUp':
                case 'PageUp':
                    e.preventDefault();
                    if (this.currentSection > 0) {
                        this.scrollToSection(this.currentSection - 1);
                    }
                    break;
                case 'Home':
                    e.preventDefault();
                    this.scrollToSection(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.scrollToSection(this.sections.length - 1);
                    break;
            }
        });
    }

    /**
     * Setup touch navigation (swipe)
     */
    private setupTouchNav(): void {
        this.container.addEventListener('touchstart', (e) => {
            this.touchState.startY = e.touches[0].clientY;
            this.touchState.startTime = Date.now();
        }, { passive: true });

        this.container.addEventListener('touchend', (e) => {
            const endY = e.changedTouches[0].clientY;
            const endTime = Date.now();
            const deltaY = this.touchState.startY - endY;
            const deltaTime = endTime - this.touchState.startTime;

            // Detect swipe (50px min, 300ms max)
            if (Math.abs(deltaY) > 50 && deltaTime < 300) {
                if (deltaY > 0 && this.currentSection < this.sections.length - 1) {
                    this.scrollToSection(this.currentSection + 1);
                } else if (deltaY < 0 && this.currentSection > 0) {
                    this.scrollToSection(this.currentSection - 1);
                }
            }
        }, { passive: true });
    }

    /**
     * Setup wheel navigation (throttled with smoother timing)
     */
    private setupWheelNav(): void {
        let lastWheel = 0;
        let wheelTimeout: number | null = null;

        this.container.addEventListener('wheel', (e) => {
            const now = Date.now();
            // Reduced throttle time for smoother response (600ms instead of 1000ms)
            if (now - lastWheel < 600 || this.isScrolling) return;

            if (Math.abs(e.deltaY) > 30) { // Lower threshold for more responsive scrolling
                lastWheel = now;
                
                // Clear any pending scroll
                if (wheelTimeout) {
                    clearTimeout(wheelTimeout);
                }
                
                // Small delay to allow natural scroll momentum
                wheelTimeout = window.setTimeout(() => {
                    if (e.deltaY > 0 && this.currentSection < this.sections.length - 1) {
                        this.scrollToSection(this.currentSection + 1);
                    } else if (e.deltaY < 0 && this.currentSection > 0) {
                        this.scrollToSection(this.currentSection - 1);
                    }
                }, 50);
            }
        }, { passive: true });
    }

    /**
     * Setup menu toggle
     */
    private setupMenu(): void {
        if (!this.menuToggle || !this.slideMenu) return;

        this.menuToggle.addEventListener('click', () => {
            this.slideMenu?.classList.toggle('active');
            const isOpen = this.slideMenu?.classList.contains('active');
            this.menuToggle?.setAttribute('aria-expanded', String(isOpen));
        });

        // Close on overlay click
        const overlay = this.slideMenu.querySelector('.slide-menu-overlay');
        overlay?.addEventListener('click', () => this.closeMenu());

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeMenu();
        });
    }

    /**
     * Scroll to specific section
     */
    private scrollToSection(index: number): void {
        if (index < 0 || index >= this.sections.length || this.isScrolling) return;

        this.isScrolling = true;
        const section = this.sections[index];

        section.scrollIntoView({
            behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start'
        });

        // Reduced timeout for faster response (600ms instead of 800ms)
        setTimeout(() => {
            this.isScrolling = false;
        }, this.prefersReducedMotion ? 100 : 600);
    }

    /**
     * Set active section and update UI
     */
    private setActiveSection(index: number): void {
        this.currentSection = index;

        // Navigation dots are handled by nav-dots.js standalone component

        // Update navbar tabs
        this.navbarTabs.forEach((tab, i) => {
            if (i === index) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Update menu links
        this.menuLinks.forEach((link) => {
            const linkSection = parseInt(link.getAttribute('data-section') || '1') - 1;
            if (linkSection === index) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Handle scroll down button visibility
        this.updateScrollDownButton();
    }

    /**
     * Update scroll down button visibility and orientation
     */
    private updateScrollDownButton(): void {
        // Always show the button
        this.scrollDownBtn.classList.remove('hidden');

        const scrollText = this.scrollDownBtn.querySelector('.scroll-text textPath') as SVGTextPathElement;

        // On last section, flip the button to point up
        if (this.currentSection === this.sections.length - 1) {
            this.scrollDownBtn.classList.add('flip-up');
            this.scrollDownBtn.setAttribute('aria-label', 'Scroll to previous section');
            if (scrollText) {
                scrollText.textContent = 'SCROLL UP • SCROLL UP • SCROLL UP •';
            }
        } else {
            this.scrollDownBtn.classList.remove('flip-up');
            this.scrollDownBtn.setAttribute('aria-label', 'Scroll to next section');
            if (scrollText) {
                scrollText.textContent = 'SCROLL DOWN • SCROLL DOWN • SCROLL DOWN •';
            }
        }
    }

    /**
     * Show scroll down button temporarily
     */
    private showScrollDownButton(): void {
        this.scrollDownBtn.classList.remove('hidden');

        if (this.scrollDownTimeout) {
            clearTimeout(this.scrollDownTimeout);
        }

        this.scrollDownTimeout = window.setTimeout(() => {
            // Auto-hide after 3 seconds of inactivity
            this.scrollDownBtn.classList.add('hidden');
        }, 3000);
    }

    /**
     * Close menu
     */
    private closeMenu(): void {
        this.slideMenu?.classList.remove('active');
        this.menuToggle?.setAttribute('aria-expanded', 'false');
    }
}

// Initialize application
async function initApp() {
    // Start loading screen
    const loadingScreen = new LoadingScreen();
    await loadingScreen.start();

    // Start hero title typing animation after loading screen fades out
    setTimeout(() => {
        const heroTitle = document.querySelector('#s1 .section-title');
        if (heroTitle) {
            heroTitle.classList.add('start-typing');
            console.log('Hero title typing animation started');
        }
    }, 700); // Wait for loading screen fade-out (600ms) + small buffer

    // Initialize main controllers after loading completes
    new ScrollController();
    new ScrollAnimationController();
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
