// Comment highlighting interaction handler
(function() {
    'use strict';
    
    let currentlyActive = null;
    
    // Get all highlights and comment cards
    const highlights = document.querySelectorAll('.highlight');
    const commentCards = document.querySelectorAll('.comment-card');
    
    // Function to activate a comment (highlight + card)
    function activateComment(commentNumber) {
        // If clicking the same comment, deactivate it
        if (currentlyActive === commentNumber) {
            deactivateAll();
            return;
        }
        
        // Deactivate all first
        deactivateAll();
        
        // Activate the selected comment
        const highlight = document.querySelector(`.highlight[data-comment="${commentNumber}"]`);
        const card = document.querySelector(`.comment-card[data-comment="${commentNumber}"]`);
        
        if (highlight) {
            highlight.classList.add('active');
            // Scroll highlight into view if needed
            highlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        if (card) {
            card.classList.add('active');
            // Scroll card into view if needed
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        currentlyActive = commentNumber;
    }
    
    // Function to deactivate all comments
    function deactivateAll() {
        highlights.forEach(h => h.classList.remove('active'));
        commentCards.forEach(c => c.classList.remove('active'));
        currentlyActive = null;
    }
    
    // Add click listeners to highlights
    highlights.forEach(highlight => {
        highlight.addEventListener('click', (e) => {
            e.preventDefault();
            const commentNumber = highlight.getAttribute('data-comment');
            activateComment(commentNumber);
        });
    });
    
    // Add click listeners to comment cards
    commentCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const commentNumber = card.getAttribute('data-comment');
            activateComment(commentNumber);
        });
    });
    
    // Optional: Click outside to deactivate
    document.addEventListener('click', (e) => {
        // Check if click is outside highlights and cards
        if (!e.target.closest('.highlight') && !e.target.closest('.comment-card')) {
            deactivateAll();
        }
    });
    
    // ESC key to deactivate
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            deactivateAll();
        }
    });
})();

