/**
 * Benefits Horizontal Slider - Section 3
 *
 * Implements horizontal slide navigation with:
 * - Arrow button navigation (primary control)
 * - Touch/swipe support for mobile
 * - Keyboard navigation (arrow keys)
 * - Progress bar updates
 * - Pagination dots (optional)
 * - Scroll indicator visibility control
 * - No scroll hijacking - only arrow-based navigation
 */

(function() {
    'use strict';

    // Configuration
    const TOTAL_SLIDES = 4;

    // State
    let currentSlide = 0;
    let isScrollLocked = false;
    let isInSection = false;
    let touchStartX = 0;
    let touchEndX = 0;

    // DOM Elements
    const section = document.getElementById('s3');
    const slidesContainer = document.getElementById('benefitsSlides');
    const progressBar = document.getElementById('benefitsProgressBar');
    const arrowLeft = document.getElementById('benefitsArrowLeft');
    const arrowRight = document.getElementById('benefitsArrowRight');
    const slides = document.querySelectorAll('.benefit-slide');
    const scrollDownIndicator = document.querySelector('.scroll-down');
    const paginationDots = document.querySelectorAll('.benefits-dot');

    /**
     * Initialize the benefits slider
     */
    function init() {
        if (!section || !slidesContainer || !progressBar) {
            console.warn('Benefits slider elements not found');
            return;
        }

        // Set up event listeners
        setupEventListeners();

        // Set first slide as active for animation
        if (slides[0]) {
            slides[0].classList.add('active');
        }

        // Initialize UI
        updateSlider();
        updateArrows();
        updateProgressBar();
        updatePaginationDots();
        updateScrollIndicator();

        console.log('Benefits slider initialized');
    }

    /**
     * Set up all event listeners
     */
    function setupEventListeners() {
        // Arrow buttons
        if (arrowLeft) {
            arrowLeft.addEventListener('click', () => goToSlide(currentSlide - 1));
        }
        if (arrowRight) {
            arrowRight.addEventListener('click', () => goToSlide(currentSlide + 1));
        }

        // Touch events for mobile swipe
        slidesContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
        slidesContainer.addEventListener('touchmove', handleTouchMove, { passive: true });
        slidesContainer.addEventListener('touchend', handleTouchEnd, { passive: true });

        // Keyboard navigation
        document.addEventListener('keydown', handleKeyboard);

        // Intersection Observer to detect when section 3 is in view
        setupIntersectionObserver();

        // Window resize event to recalculate slide positions
        window.addEventListener('resize', () => {
            updateSlider();
        });

        // Pagination dots click events (if they exist)
        if (paginationDots && paginationDots.length > 0) {
            paginationDots.forEach((dot, index) => {
                dot.addEventListener('click', () => goToSlide(index));
            });
        }
    }

    /**
     * Handle touch start
     * @param {TouchEvent} e - The touch event
     */
    function handleTouchStart(e) {
        touchStartX = e.changedTouches[0].screenX;
    }

    /**
     * Handle touch move
     * @param {TouchEvent} e - The touch event
     */
    function handleTouchMove(e) {
        touchEndX = e.changedTouches[0].screenX;
    }

    /**
     * Handle touch end
     */
    function handleTouchEnd() {
        const swipeDistance = touchStartX - touchEndX;
        const swipeThreshold = 50;

        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                // Swipe left = next slide
                goToSlide(currentSlide + 1);
            } else {
                // Swipe right = previous slide
                goToSlide(currentSlide - 1);
            }
        }
    }

    /**
     * Handle keyboard navigation
     * @param {KeyboardEvent} e - The keyboard event
     */
    function handleKeyboard(e) {
        // Only handle when section 3 is in view
        if (!isInSection) return;

        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                goToSlide(currentSlide - 1);
                break;
            case 'ArrowRight':
                e.preventDefault();
                goToSlide(currentSlide + 1);
                break;
        }
    }

    /**
     * Update scroll down indicator visibility
     */
    function updateScrollIndicator() {
        if (!scrollDownIndicator) return;

        // Hide indicator when in section 3, except on last slide
        if (isInSection) {
            if (currentSlide === TOTAL_SLIDES - 1) {
                scrollDownIndicator.classList.remove('hidden');
            } else {
                scrollDownIndicator.classList.add('hidden');
            }
        } else {
            // Show indicator when not in section 3
            scrollDownIndicator.classList.remove('hidden');
        }
    }

    /**
     * Navigate to a specific slide
     * @param {number} slideIndex - The slide index to navigate to
     */
    function goToSlide(slideIndex) {
        // Validate slide index
        if (slideIndex < 0 || slideIndex >= TOTAL_SLIDES) {
            return;
        }

        // Prevent rapid changes
        if (isScrollLocked) return;
        isScrollLocked = true;

        currentSlide = slideIndex;

        // Remove active class from all slides
        slides.forEach(slide => slide.classList.remove('active'));

        // Add active class to current slide for animation
        if (slides[currentSlide]) {
            slides[currentSlide].classList.add('active');
        }

        // Update UI
        updateSlider();
        updateProgressBar();
        updateArrows();
        updatePaginationDots();
        updateScrollIndicator();

        // Release lock after animation
        setTimeout(() => {
            isScrollLocked = false;
        }, 600);
    }

    /**
     * Update slider position
     */
    function updateSlider() {
        if (!slidesContainer) return;

        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
            // Card slider calculation for mobile
            const cardWidth = window.innerWidth <= 480 ? window.innerWidth * 0.90 : window.innerWidth * 0.85;
            const gap = window.innerWidth <= 480 ? 16 : 24; // var(--space-sm) or var(--space-md)
            const translateX = currentSlide * (cardWidth + gap);

            slidesContainer.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            slidesContainer.style.transform = `translateX(-${translateX}px)`;
        } else {
            // Desktop full-width slides
            const slideWidth = window.innerWidth;
            const translateX = currentSlide * slideWidth;

            slidesContainer.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            slidesContainer.style.transform = `translateX(-${translateX}px)`;
        }
    }

    /**
     * Update progress bar
     */
    function updateProgressBar() {
        if (!progressBar) return;

        // Calculate progress percentage (0% to 100%)
        const progress = ((currentSlide + 1) / TOTAL_SLIDES) * 100;
        progressBar.style.width = `${progress}%`;
    }

    /**
     * Update arrow button states
     */
    function updateArrows() {
        if (!arrowLeft || !arrowRight) return;

        // Disable left arrow on first slide
        if (currentSlide === 0) {
            arrowLeft.classList.add('disabled');
            arrowLeft.setAttribute('disabled', 'true');
        } else {
            arrowLeft.classList.remove('disabled');
            arrowLeft.removeAttribute('disabled');
        }

        // Disable right arrow on last slide
        if (currentSlide === TOTAL_SLIDES - 1) {
            arrowRight.classList.add('disabled');
            arrowRight.setAttribute('disabled', 'true');
            // Remove blinking animation when reaching last slide
            arrowRight.classList.remove('blink');
        } else {
            arrowRight.classList.remove('disabled');
            arrowRight.removeAttribute('disabled');
            // Add blinking animation when not on last slide
            arrowRight.classList.add('blink');
        }
    }

    /**
     * Update pagination dots (if they exist)
     */
    function updatePaginationDots() {
        // Check if pagination dots exist and are visible
        if (!paginationDots || paginationDots.length === 0) return;

        // Remove active class from all dots
        paginationDots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Add active class to current dot
        if (paginationDots[currentSlide]) {
            paginationDots[currentSlide].classList.add('active');
        }
    }

    /**
     * Set up Intersection Observer to track when section is in view
     */
    function setupIntersectionObserver() {
        const options = {
            root: null,
            threshold: 0.3 // Activate when 30% of section is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isInSection = entry.isIntersecting;

                if (entry.isIntersecting) {
                    // Section is in view - reset scroll accumulator
                    scrollAccumulator = 0;
                    // Update scroll indicator
                    updateScrollIndicator();
                } else {
                    // Section is not in view - show scroll indicator
                    if (scrollDownIndicator) {
                        scrollDownIndicator.classList.remove('hidden');
                    }
                    // Reset to first slide when leaving section
                    if (currentSlide !== 0) {
                        currentSlide = 0;
                        updateSlider();
                        updateProgressBar();
                        updateArrows();
                        updatePaginationDots();
                    }
                }
            });
        }, options);

        observer.observe(section);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
