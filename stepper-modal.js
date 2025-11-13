/**
 * Stepper Modal - Interactive unified login demo
 *
 * This script manages a 3-step interactive demonstration:
 * Step 1: Login form (email/password)
 * Step 2: App selection (CloudEdge / Posta)
 * Step 3: Success screen
 */

(function() {
    'use strict';

    // State
    let currentStep = 1;
    const totalSteps = 3;

    // DOM Elements
    const modal = document.getElementById('stepper-modal');
    const modalContainer = document.querySelector('.stepper-modal-container');
    const openButton = document.getElementById('try-demo-btn');
    const closeButton = document.querySelector('.stepper-modal-close');
    const overlay = document.querySelector('.stepper-modal-overlay');
    const loginForm = document.getElementById('stepper-login-form');
    const restartButton = document.getElementById('stepper-restart');
    const closeSuccessButton = document.getElementById('stepper-close');
    const passwordToggle = document.querySelector('.stepper-password-toggle');
    const passwordInput = document.getElementById('demo-password');
    const forgotLink = document.querySelector('.stepper-forgot-link');
    const signupLink = document.querySelector('.stepper-signup-link');

    // Progress Elements
    const progressSteps = document.querySelectorAll('.stepper-progress-step');

    // Step Elements
    const steps = {
        1: document.getElementById('step-1'),
        2: document.getElementById('step-2'),
        3: document.getElementById('step-3')
    };

    /**
     * Open the stepper modal
     */
    function openModal() {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent scrolling

        // Reset to step 1
        goToStep(1);
    }

    /**
     * Close the stepper modal
     */
    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore scrolling

        // Reset form
        setTimeout(() => {
            loginForm.reset();
            currentStep = 1;
        }, 300);
    }

    /**
     * Navigate to a specific step
     * @param {number} stepNumber - The step to navigate to (1-3)
     */
    function goToStep(stepNumber) {
        if (stepNumber < 1 || stepNumber > totalSteps) return;

        // Hide all steps
        Object.values(steps).forEach(step => {
            step.classList.add('hidden');
        });

        // Show target step
        steps[stepNumber].classList.remove('hidden');

        // Update progress indicator
        updateProgressIndicator(stepNumber);

        // Switch modal background theme
        // Steps 1 & 2 use light theme, Step 3 uses dark theme
        if (stepNumber === 3) {
            modalContainer.classList.add('dark-mode');
        } else {
            modalContainer.classList.remove('dark-mode');
        }

        // Update current step
        currentStep = stepNumber;
    }

    /**
     * Toggle password visibility
     */
    function togglePasswordVisibility() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
        } else {
            passwordInput.type = 'password';
        }
    }

    /**
     * Update the progress indicator
     * @param {number} activeStep - The currently active step
     */
    function updateProgressIndicator(activeStep) {
        progressSteps.forEach((stepEl, index) => {
            const stepNum = index + 1;

            // Remove all state classes
            stepEl.classList.remove('active', 'completed');

            // Add appropriate class
            if (stepNum < activeStep) {
                stepEl.classList.add('completed');
            } else if (stepNum === activeStep) {
                stepEl.classList.add('active');
            }
        });
    }

    /**
     * Handle login form submission
     * @param {Event} e - The form submit event
     */
    function handleLoginSubmit(e) {
        e.preventDefault();

        // Get form elements
        const loginButton = loginForm.querySelector('.stepper-login-btn');

        // Show loading state
        loginButton.classList.add('loading');

        // Simulate authentication delay
        setTimeout(() => {
            // Remove loading state
            loginButton.classList.remove('loading');

            // Move to step 2
            goToStep(2);
        }, 1000); // 1 second delay for demo purposes
    }

    /**
     * Handle app launch button click
     * @param {Event} e - The click event
     */
    function handleLaunchClick(e) {
        const appName = e.currentTarget.getAttribute('data-app');
        console.log(`Launching ${appName}...`);

        // Add brief delay for better UX
        setTimeout(() => {
            goToStep(3);
        }, 300);
    }

    /**
     * Restart the demo (go back to step 1)
     */
    function restartDemo() {
        loginForm.reset();
        goToStep(1);
    }

    /**
     * Initialize event listeners
     */
    function initEventListeners() {
        // Open modal
        if (openButton) {
            openButton.addEventListener('click', openModal);
        }

        // Close modal
        if (closeButton) {
            closeButton.addEventListener('click', closeModal);
        }

        // Close on overlay click
        if (overlay) {
            overlay.addEventListener('click', closeModal);
        }

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });

        // Login form submission
        if (loginForm) {
            loginForm.addEventListener('submit', handleLoginSubmit);
        }

        // Password visibility toggle
        if (passwordToggle) {
            passwordToggle.addEventListener('click', togglePasswordVisibility);
        }

        // Prevent default on forgot password link
        if (forgotLink) {
            forgotLink.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Forgot password clicked (demo only)');
            });
        }

        // Prevent default on sign up link
        if (signupLink) {
            signupLink.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Sign up clicked (demo only)');
            });
        }

        // Product buttons (Step 2)
        const productButtons = document.querySelectorAll('.stepper-product-btn');
        productButtons.forEach(button => {
            button.addEventListener('click', handleLaunchClick);
        });

        // Restart button
        if (restartButton) {
            restartButton.addEventListener('click', restartDemo);
        }

        // Close success button
        if (closeSuccessButton) {
            closeSuccessButton.addEventListener('click', closeModal);
        }
    }

    /**
     * Initialize the stepper modal
     */
    function init() {
        // Set initial state
        currentStep = 1;

        // Initialize event listeners
        initEventListeners();

        console.log('Stepper modal initialized');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
