/**
 * Loading Screen Subtitle Cycler
 * Cycles through 3 subtitles with smooth swipe-up animation
 * Each subtitle displays for 3 seconds
 */

(function() {
    // Array of 3 subtitles to cycle through
    const subtitles = [
        "Loading your experience",
        "Stay warmed up",
        "Done. Let's celebrate!"
    ];

    let currentIndex = 0;
    let cycleTimeout = null;
    const DISPLAY_DURATION = 1500; // 3 seconds display time per subtitle
    const ANIMATION_DURATION = 300; // Swipe transition duration (ms)

    /**
     * Initialize the subtitle cycler
     */
    function init() {
        const subtitle = document.querySelector('.loading-subtitle');

        if (!subtitle) {
            console.warn('Loading subtitle element not found');
            return;
        }

        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            subtitle.textContent = subtitles[0];
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translate(0, -50%)';
            return;
        }

        // Set initial subtitle and trigger fade-in animation
        subtitle.textContent = subtitles[0];
        subtitle.classList.add('fade-in');

        // After initial fade-in completes (1000ms delay + 600ms animation = 1600ms)
        setTimeout(() => {
            subtitle.classList.remove('fade-in');
            subtitle.classList.add('active');

            // Start cycling after displaying first subtitle for 3 seconds
            scheduleCycle(DISPLAY_DURATION);
        }, 1600);
    }

    /**
     * Schedule the next subtitle cycle
     * @param {number} delay - Time in ms before cycling to next subtitle
     */
    function scheduleCycle(delay) {
        cycleTimeout = setTimeout(() => {
            cycleToNextSubtitle();
        }, delay);
    }

    /**
     * Cycle to the next subtitle with swipe-up animation
     */
    function cycleToNextSubtitle() {
        const subtitle = document.querySelector('.loading-subtitle');
        if (!subtitle) return;

        // Step 1: Swipe current subtitle out (upward)
        subtitle.classList.remove('active');
        subtitle.classList.add('swipe-out');

        // Step 2: After swipe-out animation completes, prepare next subtitle
        setTimeout(() => {
            // Move to next subtitle (loop back to start if at end)
            currentIndex = (currentIndex + 1) % subtitles.length;

            // Update text content
            subtitle.textContent = subtitles[currentIndex];

            // Position subtitle below (ready to swipe in)
            subtitle.classList.remove('swipe-out');
            subtitle.classList.add('swipe-in-ready');

            // Force reflow to ensure position change is applied
            void subtitle.offsetWidth;

            // Step 3: Swipe new subtitle in (from below to center)
            requestAnimationFrame(() => {
                subtitle.classList.remove('swipe-in-ready');
                subtitle.classList.add('active');
            });

            // Schedule next cycle after 3 seconds
            scheduleCycle(DISPLAY_DURATION);

        }, ANIMATION_DURATION);
    }

    /**
     * Clean up when loading screen closes
     */
    function cleanup() {
        if (cycleTimeout) {
            clearTimeout(cycleTimeout);
            cycleTimeout = null;
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Stop cycling when loading screen is removed
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (loadingScreen.classList.contains('fade-out') ||
                        loadingScreen.classList.contains('hidden')) {
                        cleanup();
                        observer.disconnect();
                    }
                }
            });
        });

        observer.observe(loadingScreen, { attributes: true });
    }
})();
