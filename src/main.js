/**
 * Essay Feedback Viewer - Main Entry Point
 * 
 * 3-Stage Reveal Workflow:
 * - Stage 1 (READING): Essay with highlights visible, sidebar placeholder
 * - Stage 2 (FEEDBACK): Feedback chips visible, can enter grades  
 * - Stage 3 (COMPLETE): AI grades revealed
 */

import { STORAGE_KEY, getCurrentExample, isReadingStage, isFeedbackRevealed } from './state/appState.js';
import { loadStateFromStorage } from './state/editState.js';
import { loadExample, switchExample, updateExampleButtons, revealFeedback, toggleStimulusPanel } from './modules/exampleLoader.js';
import { setupRubricModal } from './modules/rubricModal.js';
import { attachScrollListener } from './modules/bubbles.js';
import { exportAnnotations } from './modules/export.js';

// ============= INITIALIZATION =============

function init() {
    // Load saved state from localStorage
    loadStateFromStorage();
    
    // Setup UI handlers
    setupExampleButtons();
    setupExportButton();
    setupResetButton();
    setupRubricModal();
    setupRevealHandler();
    setupStimulusToggle();
    
    // Load current example
    loadExample(getCurrentExample());
    
    // Update button states
    updateExampleButtons();
}

// ============= SETUP FUNCTIONS =============

function setupExampleButtons() {
    document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const exampleId = btn.getAttribute('data-example');
            switchExample(exampleId);
        });
    });
}

function setupExportButton() {
    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportAnnotations);
    }
}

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
    // Reveal feedback button (at bottom of essay - legacy, now hidden)
    const revealBtn = document.getElementById('reveal-feedback-btn');
    if (revealBtn) {
        revealBtn.addEventListener('click', () => {
            revealFeedback();
        });
    }
    
    // Listen for clicks on dynamically created sidebar reveal button
    document.addEventListener('click', (e) => {
        if (e.target.closest('#reveal-feedback-btn-sidebar')) {
            revealFeedback();
        }
    });
    
    // Enter key to reveal feedback (only in Stage 1)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && isReadingStage()) {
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

function setupStimulusToggle() {
    const toggleBtn = document.getElementById('stimulus-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleStimulusPanel);
    }
    
    const expandBtn = document.getElementById('stimulus-expand');
    if (expandBtn) {
        expandBtn.addEventListener('click', () => {
            const panel = document.getElementById('stimulus-panel');
            if (panel) {
                panel.classList.toggle('expanded');
                expandBtn.classList.toggle('active');
            }
        });
    }
    
    const openTabBtn = document.getElementById('stimulus-open-tab');
    if (openTabBtn) {
        openTabBtn.addEventListener('click', () => {
            const img = document.getElementById('stimulus-image');
            if (img && img.src) {
                window.open(img.src, '_blank');
            }
        });
    }
    
    const stimulusImage = document.getElementById('stimulus-image');
    if (stimulusImage) {
        stimulusImage.addEventListener('click', (e) => {
            const panel = document.getElementById('stimulus-panel');
            if (panel && panel.classList.contains('collapsed')) {
                toggleStimulusPanel();
            } else {
                if (stimulusImage.src) {
                    window.open(stimulusImage.src, '_blank');
                }
            }
        });
    }
    
    const collapsedContent = document.querySelector('.stimulus-collapsed-content');
    if (collapsedContent) {
        collapsedContent.addEventListener('click', (e) => {
            const panel = document.getElementById('stimulus-panel');
            if (panel && panel.classList.contains('collapsed')) {
                toggleStimulusPanel();
            }
        });
    }
}

// ============= APP STARTUP =============

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        attachScrollListener();
    });
} else {
    init();
    attachScrollListener();
}
