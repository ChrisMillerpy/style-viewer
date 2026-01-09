/**
 * Essay Feedback Viewer - Main Entry Point
 * 
 * This is the main application entry point that initializes all modules
 * and sets up the application.
 */

import { STORAGE_KEY, getCurrentExample, isFeedbackRevealed, IS_LOCALHOST } from './state/appState.js';
import { loadStateFromStorage, saveStateToStorage } from './state/editState.js';
import { loadExample, switchExample, updateExampleButtons, revealFeedback } from './modules/exampleLoader.js';
import { setupRubricModal } from './modules/rubricModal.js';
import { attachScrollListener } from './modules/bubbles.js';
import { exportAnnotations } from './modules/export.js';

// ============= INITIALIZATION =============

/**
 * Initialize the application
 */
function init() {
    // Load saved state from localStorage
    loadStateFromStorage();
    
    // Setup UI handlers
    setupExampleButtons();
    setupExportImportButtons();
    setupResetButton();
    setupRubricModal();
    setupRevealHandler();
    
    // Load current example
    loadExample(getCurrentExample());
    
    // Update button states
    updateExampleButtons();
}

// ============= SETUP FUNCTIONS =============

/**
 * Setup example button handlers
 */
function setupExampleButtons() {
    document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const exampleId = btn.getAttribute('data-example');
            switchExample(exampleId);
        });
    });
}

/**
 * Setup export button handler
 */
function setupExportImportButtons() {
    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportAnnotations);
    }
}

/**
 * Setup reset button
 */
function setupResetButton() {
    const resetBtn = document.getElementById('reset-btn');
    const resetModal = document.getElementById('reset-modal');
    const resetConfirm = document.getElementById('reset-confirm');
    const resetCancel = document.getElementById('reset-cancel');
    const resetClose = document.getElementById('reset-modal-close');
    const resetBackdrop = resetModal?.querySelector('.reset-modal-backdrop');
    
    if (resetBtn && resetModal) {
        resetBtn.addEventListener('click', () => {
            resetModal.classList.remove('hidden');
        });
        
        const closeModal = () => {
            resetModal.classList.add('hidden');
        };
        
        resetCancel?.addEventListener('click', closeModal);
        resetClose?.addEventListener('click', closeModal);
        resetBackdrop?.addEventListener('click', closeModal);
        
        resetConfirm?.addEventListener('click', () => {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        });
    }
}

/**
 * Setup reveal feedback handler
 */
function setupRevealHandler() {
    // Reveal feedback button
    const revealBtn = document.getElementById('reveal-feedback-btn');
    if (revealBtn) {
        revealBtn.addEventListener('click', () => {
            revealFeedback();
        });
    }
    
    // Enter key to reveal feedback
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !isFeedbackRevealed()) {
            const isInputActive = document.activeElement.tagName === 'INPUT' || 
                                 document.activeElement.tagName === 'TEXTAREA' ||
                                 document.activeElement.isContentEditable;
            const rubricModal = document.getElementById('rubric-modal');
            const isModalOpen = rubricModal && !rubricModal.classList.contains('hidden');
            
            if (!isInputActive && !isModalOpen) {
                revealFeedback();
            }
        }
    });
}

// ============= APP STARTUP =============

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        attachScrollListener();
    });
} else {
    init();
    attachScrollListener();
}

