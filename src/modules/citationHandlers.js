/**
 * Citation Handlers Module
 * Sets up click handlers for citations, highlights, and feedback chips
 */

import { 
    isFeedbackRevealed, areGlobalListenersAdded, setGlobalListenersAdded,
    getCurrentHighlightColor
} from '../state/appState.js';
import { markFeedbackDeleted, deleteCustomFeedback } from '../state/editState.js';
import { toggleHighlight, deactivateHighlight, getSelectionModeChip } from './highlights.js';
import { enterEditMode, enterContentEditMode, setupInlineChipEditing } from './chipEditing.js';
import { 
    isToolbarActive, 
    hideAnnotationToolbar, 
    addNewFeedbackChip,
    addToolbarHighlight,
    saveAnnotationToolbar,
    getPendingHighlights,
    setupHighlightColorSelector
} from './annotationToolbar.js';
import { 
    setupSelectionPopover, 
    hideSelectionPopover, 
    showSelectionPopover,
    confirmSelectionPopover 
} from './selectionPopover.js';
import { addInlineAnnotation } from './citations.js';

// ============= SETUP HANDLERS =============

/**
 * Setup citation click handlers
 */
export function setupCitationHandlers() {
    const citations = document.querySelectorAll('.citation-circle');
    const highlights = document.querySelectorAll('.essay-highlight');
    const feedbackChips = document.querySelectorAll('.feedback-chip');
    
    // Citation circles
    citations.forEach(citation => {
        citation.addEventListener('click', (e) => {
            if (!isFeedbackRevealed()) return; // Block interactions pre-reveal
            e.stopPropagation();
            e.preventDefault();
            const citeId = citation.getAttribute('data-cite');
            toggleHighlight(citeId);
        });
    });
    
    // Highlights in essay
    highlights.forEach(highlight => {
        highlight.addEventListener('click', (e) => {
            if (!isFeedbackRevealed()) return; // Block interactions pre-reveal
            const selectionModeChip = getSelectionModeChip();
            if (isToolbarActive() || selectionModeChip) return;
            e.stopPropagation();
            e.preventDefault();
            const highlightId = highlight.getAttribute('data-highlight');
            toggleHighlight(highlightId);
        });
    });
    
    // Feedback chips - setup inline editing and click-to-activate
    feedbackChips.forEach(chip => {
        const textSpan = chip.querySelector('.feedback-chip-text');
        
        // Setup inline editing for the contenteditable text
        if (textSpan) {
            setupInlineChipEditing(textSpan, chip);
        }
        
        // Click on chip (not on text) activates the highlight
        chip.addEventListener('click', (e) => {
            if (isToolbarActive() ||
                e.target.classList.contains('feedback-chip-delete') ||
                e.target.classList.contains('feedback-chip-text')) {
                return;
            }
            e.stopPropagation();
            e.preventDefault();
            const citeId = chip.getAttribute('data-cite');
            toggleHighlight(citeId, chip);
        });
        
        // Click on text: activate highlight AND allow editing
        if (textSpan) {
            textSpan.addEventListener('mousedown', (e) => {
                // Don't prevent default - let contenteditable work
                const citeId = chip.getAttribute('data-cite');
                // Activate the highlight if not already active
                if (!chip.classList.contains('active')) {
                    toggleHighlight(citeId, chip);
                }
            });
        }
    });
    
    // Delete buttons
    const deleteButtons = document.querySelectorAll('.feedback-chip-delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            const chip = btn.closest('.feedback-chip');
            if (chip) {
                handleChipDelete(chip);
            }
        });
    });
    
    // Add feedback buttons
    const addButtons = document.querySelectorAll('.feedback-add-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            const sectionIndex = btn.getAttribute('data-section');
            addNewFeedbackChip(btn, sectionIndex);
        });
    });
    
    // Content wrappers (for Next Steps editing)
    const contentWrappers = document.querySelectorAll('.feedback-content-wrapper');
    contentWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!wrapper.classList.contains('editing')) {
                enterContentEditMode(wrapper, e);
            }
        });
    });
    
    // Setup global listeners once
    if (!areGlobalListenersAdded()) {
        setupGlobalListeners();
        setupHighlightColorSelector();
        setGlobalListenersAdded(true);
    }
}

/**
 * Handle chip deletion
 * @param {HTMLElement} chip - The chip to delete
 */
export function handleChipDelete(chip) {
    const citeId = chip.getAttribute('data-cite');
    const sectionIndex = chip.getAttribute('data-section');
    const isCustom = chip.getAttribute('data-custom') === 'true';
    
    // Remove associated highlights
    if (citeId) {
        const highlights = document.querySelectorAll(`.essay-highlight[data-highlight="${citeId}"]`);
        highlights.forEach(highlight => {
            const bubble = highlight.querySelector('.highlight-bubble');
            if (bubble) bubble.remove();
            
            const parent = highlight.parentNode;
            while (highlight.firstChild) {
                parent.insertBefore(highlight.firstChild, highlight);
            }
            parent.removeChild(highlight);
            parent.normalize();
        });
        
        // Remove floating bubbles
        document.querySelectorAll(`.highlight-bubble[data-cite-id="${citeId}"]`).forEach(b => b.remove());
    }
    
    // Animate removal
    chip.style.opacity = '0';
    chip.style.transform = 'translateX(-10px)';
    setTimeout(() => chip.remove(), 200);
    
    // Update state
    if (isCustom && citeId && sectionIndex) {
        deleteCustomFeedback(sectionIndex, citeId);
    } else if (citeId) {
        markFeedbackDeleted(citeId);
    }
}

// ============= GLOBAL LISTENERS =============

/**
 * Setup global document listeners
 */
function setupGlobalListeners() {
    // Click outside to close
    document.addEventListener('click', (e) => {
        if (isToolbarActive()) {
            const clickedDraftChip = e.target.closest('.draft-chip');
            const clickedToolbar = e.target.closest('#annotation-toolbar');
            const clickedEssay = e.target.closest('#essay-content') || 
                               e.target.closest('#essay-column') || 
                               e.target.closest('#essay-scroll-area');
            const clickedAddBtn = e.target.closest('.feedback-add-btn');
            
            if (!clickedDraftChip && !clickedToolbar && !clickedEssay && !clickedAddBtn) {
                hideAnnotationToolbar(true);
            }
            return;
        }
        
        const activeChip = document.querySelector('.feedback-chip.active');
        if (activeChip && e.target.closest('#essay-content')) {
            return;
        }
        
        if (!e.target.closest('#selection-popover') && !e.target.closest('#essay-content')) {
            hideSelectionPopover();
        }
        
        if (!e.target.closest('.citation-circle') && 
            !e.target.closest('.essay-highlight') &&
            !e.target.closest('.feedback-chip') &&
            !e.target.closest('.highlight-bubble')) {
            deactivateHighlight();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (isToolbarActive()) {
                hideAnnotationToolbar();
                return;
            }
            hideSelectionPopover();
            deactivateHighlight();
        }
        
        // Enter for annotation toolbar
        if (e.key === 'Enter' && !e.target.closest('input, textarea, [contenteditable]')) {
            if (isToolbarActive() && getPendingHighlights().length > 0) {
                e.preventDefault();
                saveAnnotationToolbar();
                return;
            }
        }
        
        // Cmd/Ctrl+Enter for selection popover
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            const popover = document.getElementById('selection-popover');
            if (popover && !popover.classList.contains('hidden')) {
                e.preventDefault();
                confirmSelectionPopover();
            }
        }
    });
    
    // Setup selection popover
    setupSelectionPopover();
    
    // Text selection in essay
    document.addEventListener('mouseup', (e) => {
        // Block all selection/annotation features until feedback is revealed
        if (!isFeedbackRevealed()) return;
        
        // Guard against non-element targets (e.g., document)
        const target = e.target;
        if (target.closest && (target.closest('#selection-popover') || target.closest('#annotation-toolbar'))) {
            return;
        }
        
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        
        const selectedText = selection.toString().trim();
        if (!selectedText || selectedText.length < 2) return;
        
        const essayContentEl = document.getElementById('essay-content');
        if (!essayContentEl) return;
        
        const range = selection.getRangeAt(0);
        const container = range.commonAncestorContainer;
        const containerElement = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
        if (!essayContentEl.contains(containerElement)) return;
        
        // Toolbar mode
        if (isToolbarActive()) {
            addToolbarHighlight(range.cloneRange(), selectedText);
            return;
        }
        
        // Active chip mode - directly add inline annotation with editable bubble
        // Uses the global highlight color (from the color selector)
        // Must have an active chip - no standalone annotations allowed
        const activeChip = document.querySelector('.feedback-chip.active');
        if (activeChip) {
            const citeId = activeChip.getAttribute('data-cite');
            // Use global highlight color, not the chip's original type
            addInlineAnnotation(range.cloneRange(), selectedText, citeId);
        }
        // If no active chip, do nothing - user must click a point first
    });
}

