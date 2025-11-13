/* ============================================
   VIDEO MODAL COMPONENT - STANDALONE JAVASCRIPT
   Handles YouTube video modal popup
   ============================================ */

/**
 * Initialize Video Modal
 * YouTube video: WorldPosta Unified Login Demo
 */
function initVideoModal() {
    const videoButton = document.getElementById('watch-video-btn');
    const videoModal = document.getElementById('video-modal');
    const videoModalClose = videoModal?.querySelector('.video-modal-close');
    const videoModalOverlay = videoModal?.querySelector('.video-modal-overlay');
    const youtubeIframe = document.getElementById('youtube-video');
    
    if (!videoButton || !videoModal) {
        console.warn('Video modal elements not found');
        return;
    }
    
    // Open modal and load video
    function openModal() {
        if (!youtubeIframe) return;
        
        // Set YouTube embed URL with autoplay and other parameters
        const embedUrl = `https://www.youtube.com/embed/703EE2q_g6U?si=0T6ymQ-ayA7U9969`;
        youtubeIframe.src = embedUrl;
        
        videoModal.classList.add('active');
        videoModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
        
        // Focus on close button for accessibility
        videoModalClose?.focus();
    }
    
    // Close modal and stop video
    function closeModal() {
        if (!youtubeIframe) return;
        
        // Stop video by removing src
        youtubeIframe.src = '';
        
        videoModal.classList.remove('active');
        videoModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore scroll
        
        // Return focus to button
        videoButton.focus();
    }
    
    // Event listeners
    videoButton.addEventListener('click', openModal);
    
    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeModal);
    }
    
    if (videoModalOverlay) {
        videoModalOverlay.addEventListener('click', closeModal);
    }
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideoModal);
} else {
    initVideoModal();
}

// Export for manual initialization if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initVideoModal
    };
}

