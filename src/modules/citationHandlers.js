/**
 * Citation Handlers Module
 * Sets up click handlers for citations, highlights, and feedback chips
 */

import { 
    isFeedbackRevealed, areGlobalListenersAdded, setGlobalListenersAdded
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
    getPendingHighlights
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
 * Setup highlight click handlers only (for Stage 1)
 * This allows highlights to be clickable and show linked annotation before full reveal
 */
export function setupHighlightHandlersOnly() {
    const highlights = document.querySelectorAll('.essay-highlight');
    
    highlights.forEach(highlight => {
        // Remove any existing handler first
        highlight.removeEventListener('click', highlight._clickHandler);
        
        // Create and store handler
        highlight._clickHandler = (e) => {
            const selectionModeChip = getSelectionModeChip();
            if (isFeedbackRevealed() && (isToolbarActive() || selectionModeChip)) return;
            e.stopPropagation();
            e.preventDefault();
            const highlightId = highlight.getAttribute('data-highlight');
            // Pass the specific highlight element for Stage 1 (show only this one's bubble)
            toggleHighlight(highlightId, null, highlight);
        };
        
        highlight.addEventListener('click', highlight._clickHandler);
    });
}

/**
 * Setup citation click handlers (for Stage 2+)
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
    
    // Highlights in essay - clickable in both Stage 1 and Stage 2+
    highlights.forEach(highlight => {
        highlight.addEventListener('click', (e) => {
            // In Stage 1, allow clicking to show linked annotation
            // In Stage 2+, also allow if not in selection mode
            const selectionModeChip = getSelectionModeChip();
            if (isFeedbackRevealed() && (isToolbarActive() || selectionModeChip)) return;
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
    
    // Parse the citeId to get section and point indices
    const [sectionIdx, pointIdx] = citeId ? citeId.split('-').map(Number) : [null, null];
    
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
    
    // After deletion, update citeIds for all subsequent points in this section
    // This fixes the index shift bug where deleting point 0-1 causes 0-2 to become 0-1
    if (sectionIdx !== null && pointIdx !== null) {
        setTimeout(() => {
            updateCiteIdsAfterDeletion(sectionIdx, pointIdx);
        }, 250); // After animation completes
    }
}

/**
 * Update citeIds for all chips and highlights after a point deletion
 * When point X is deleted, all points with index > X need their citeIds decremented
 * @param {number} sectionIndex - Section where deletion occurred
 * @param {number} deletedPointIndex - Index of the deleted point
 */
function updateCiteIdsAfterDeletion(sectionIndex, deletedPointIndex) {
    // Update chips in the sidebar
    const chipsInSection = document.querySelectorAll(`.feedback-chip[data-section="${sectionIndex}"]`);
    chipsInSection.forEach(chip => {
        const citeId = chip.getAttribute('data-cite');
        if (!citeId) return;
        
        const [secIdx, pointIdx] = citeId.split('-').map(Number);
        if (secIdx === sectionIndex && pointIdx > deletedPointIndex) {
            const newCiteId = `${sectionIndex}-${pointIdx - 1}`;
            chip.setAttribute('data-cite', newCiteId);
            chip.setAttribute('data-point', pointIdx - 1);
        }
    });
    
    // Update highlights in the essay
    const highlightsInSection = document.querySelectorAll('.essay-highlight');
    highlightsInSection.forEach(highlight => {
        const citeId = highlight.getAttribute('data-highlight');
        if (!citeId) return;
        
        const [secIdx, pointIdx] = citeId.split('-').map(Number);
        if (secIdx === sectionIndex && pointIdx > deletedPointIndex) {
            const newCiteId = `${sectionIndex}-${pointIdx - 1}`;
            highlight.setAttribute('data-highlight', newCiteId);
        }
    });
    
    // Update any floating bubbles
    const bubblesInSection = document.querySelectorAll('.highlight-bubble');
    bubblesInSection.forEach(bubble => {
        const citeId = bubble.dataset.citeId;
        if (!citeId) return;
        
        const [secIdx, pointIdx] = citeId.split('-').map(Number);
        if (secIdx === sectionIndex && pointIdx > deletedPointIndex) {
            const newCiteId = `${sectionIndex}-${pointIdx - 1}`;
            bubble.dataset.citeId = newCiteId;
        }
    });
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
            // Get section from active chip for color
            const activeChip = document.querySelector('.feedback-chip.active');
            const sectionIndex = activeChip ? parseInt(activeChip.getAttribute('data-section') || '0', 10) : 0;
            addToolbarHighlight(range.cloneRange(), selectedText, '', sectionIndex);
            return;
        }
        
        // Active chip mode - directly add inline annotation with editable bubble
        // Color is based on the chip's criterion (section index)
        // Must have an active chip - no standalone annotations allowed
        const activeChip = document.querySelector('.feedback-chip.active');
        if (activeChip) {
            const citeId = activeChip.getAttribute('data-cite');
            const sectionIndex = parseInt(activeChip.getAttribute('data-section') || '0', 10);
            addInlineAnnotation(range.cloneRange(), selectedText, citeId, sectionIndex);
        }
        // If no active chip, do nothing - user must click a point first
    });
}

