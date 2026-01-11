/**
 * Annotation Toolbar Module
 * Handles the sidebar-first annotation workflow with draft chips
 */

import { 
    getCurrentData, getCurrentExample,
    isAnnotationModeActive, setAnnotationModeActive,
    getCurrentHighlightColor, setCurrentHighlightColor,
    getEditingChipCiteId, setEditingChipCiteId
} from '../state/appState.js';
import { saveCustomFeedback, saveCitationAdd, addFeedbackPoint, addHighlightToPoint } from '../state/editState.js';
import { renderFeedback } from './feedbackRenderer.js';
import { setupCitationHandlers, handleChipDelete } from './citationHandlers.js';
import { setupGradeButtons } from './gradeControls.js';
import { toggleHighlight, getSelectionModeChip, deactivateHighlight } from './highlights.js';
import { setupInlineChipEditing } from './chipEditing.js';

// ============= MODULE STATE =============

let toolbarActive = false;
let toolbarSectionIndex = null;
let pendingHighlights = [];
let draftChipElement = null;

// ============= GETTERS =============

export function isToolbarActive() { return toolbarActive; }
export function getToolbarAnnotationType() { return getCurrentHighlightColor(); }
export function getPendingHighlights() { return pendingHighlights; }

// ============= HIGHLIGHT COLOR SELECTOR =============

/**
 * Setup highlight color selector button handlers
 */
export function setupHighlightColorSelector() {
    const selector = document.getElementById('highlight-color-selector');
    if (!selector) return;
    
    const buttons = selector.querySelectorAll('.highlight-color-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const color = btn.getAttribute('data-color');
            setCurrentHighlightColor(color);
            
            // Update button states
            buttons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            // Update cursor
            updateAnnotationCursor(color);
            
            // Update draft chip color if visible
            updateDraftChipColor();
            
            // Update active chip color if it has no highlights yet
            updateActiveChipColorIfEmpty(color);
        });
    });
}

/**
 * Update the active chip's color if it has no highlights yet
 * @param {string} color - The color to set ('green' or 'yellow')
 */
function updateActiveChipColorIfEmpty(color) {
    const activeChip = document.querySelector('.feedback-chip.active');
    if (!activeChip) return;
    
    const citeId = activeChip.getAttribute('data-cite');
    if (!citeId) return;
    
    // Check if this chip has any highlights in the essay
    const highlights = document.querySelectorAll(`.essay-highlight[data-highlight="${citeId}"]`);
    
    // Only update color if no highlights exist yet
    if (highlights.length === 0) {
        activeChip.classList.remove('feedback-chip-yellow', 'feedback-chip-green', 'feedback-chip-amber', 'feedback-chip-gradient');
        activeChip.classList.add(color === 'green' ? 'feedback-chip-green' : 'feedback-chip-yellow');
    }
}

/**
 * Show the highlight color selector
 */
export function showHighlightColorSelector() {
    const selector = document.getElementById('highlight-color-selector');
    if (selector) {
        selector.classList.remove('hidden');
        
        // Sync button state with current color
        const currentColor = getCurrentHighlightColor();
        const buttons = selector.querySelectorAll('.highlight-color-btn');
        buttons.forEach(btn => {
            btn.classList.toggle('selected', btn.getAttribute('data-color') === currentColor);
        });
    }
}

/**
 * Hide the highlight color selector
 */
export function hideHighlightColorSelector() {
    const selector = document.getElementById('highlight-color-selector');
    if (selector) {
        selector.classList.add('hidden');
    }
}

// ============= CURSOR MANAGEMENT =============

/**
 * Update the highlighter cursor based on selected type
 * @param {string} type - Optional type override
 */
export function updateAnnotationCursor(type) {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    const color = type || getCurrentHighlightColor();
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove('annotation-mode-amber', 'annotation-mode-green');
            if (toolbarActive || isAnnotationModeActive()) {
                // Map yellow to amber for CSS class (CSS still uses amber naming)
                const cursorType = color === 'green' ? 'green' : 'amber';
                el.classList.add(`annotation-mode-${cursorType}`);
            }
        }
    });
}

/**
 * Remove annotation cursor from essay
 */
export function removeAnnotationCursor() {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove('annotation-mode-amber', 'annotation-mode-green');
        }
    });
}

// ============= DRAFT CHIP =============

/**
 * Update draft chip color based on current highlight color
 */
function updateDraftChipColor() {
    if (!draftChipElement) return;
    
    const color = getCurrentHighlightColor();
    draftChipElement.classList.remove('feedback-chip-yellow', 'feedback-chip-green', 'feedback-chip-gradient');
    draftChipElement.classList.add(color === 'green' ? 'feedback-chip-green' : 'feedback-chip-yellow');
}

/**
 * Remove draft chip
 */
function removeDraftChip() {
    if (draftChipElement && draftChipElement.parentNode) {
        draftChipElement.remove();
    }
    draftChipElement = null;
}

// ============= TOOLBAR OPERATIONS =============

/**
 * Add a new feedback chip - just adds a normal empty point, that's it
 * @param {HTMLElement} addButton - The add button element
 * @param {number} sectionIndex - Section index
 */
export function addNewFeedbackChip(addButton, sectionIndex) {
    const chipsContainer = addButton.closest('.feedback-chips-container');
    if (!chipsContainer) return;
    
    // Deactivate any currently active chip/highlight first (skip preview for clean slate)
    deactivateHighlight(true);
    
    // Get current data to determine citeId
    const currentData = getCurrentData();
    const feedbackArray = currentData?.feedback || currentData?.aiFeedback;
    const section = feedbackArray?.[sectionIndex];
    if (!section) return;
    
    if (!section.points) section.points = [];
    const newPointIndex = section.points.length;
    const citeId = `${sectionIndex}-${newPointIndex}`;
    
    // Add to the editable feedback copy (not the original data)
    // saveCustomFeedback will handle adding to the right place
    saveCustomFeedback(sectionIndex, citeId, '', 'yellow');
    
    // Create a normal chip - exactly like any other chip
    const chip = document.createElement('div');
    chip.className = `feedback-chip feedback-chip-yellow user-added`;
    chip.setAttribute('data-cite', citeId);
    chip.setAttribute('data-type', 'yellow');
    chip.setAttribute('data-section', sectionIndex);
    chip.setAttribute('data-custom', 'true');
    
    chip.innerHTML = `
        <span class="feedback-chip-text" contenteditable="true" spellcheck="false"></span>
        <button class="feedback-chip-delete" title="Remove">×</button>
    `;
    
    chipsContainer.insertBefore(chip, addButton);
    
    // Setup inline editing for the new chip
    const textSpan = chip.querySelector('.feedback-chip-text');
    setupInlineChipEditing(textSpan, chip);
    
    // Setup click handler on the chip (for toggling highlight when clicked outside text)
    chip.addEventListener('click', (e) => {
        if (e.target.classList.contains('feedback-chip-delete') ||
            e.target.classList.contains('feedback-chip-text')) {
            return;
        }
        e.stopPropagation();
        e.preventDefault();
        toggleHighlight(citeId, chip);
    });
    
    // Setup mousedown on text span to activate highlight when clicking to edit
    textSpan.addEventListener('mousedown', (e) => {
        if (!chip.classList.contains('active')) {
            toggleHighlight(citeId, chip);
        }
    });
    
    // Setup delete button handler
    const deleteBtn = chip.querySelector('.feedback-chip-delete');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            handleChipDelete(chip);
        });
    }
    
    // Mark the chip as active so highlights get added to it
    chip.classList.add('active');
    
    // Show highlight color selector so user can add highlights
    showHighlightColorSelector();
    updateAnnotationCursor();
    setAnnotationModeActive(true);
    
    // Focus the text span so user can type
    setTimeout(() => textSpan.focus(), 10);
}

/**
 * Cleanup draft chip and pending highlights
 * @param {HTMLElement} draftChip - The draft chip element
 */
function cleanupDraft(draftChip) {
    pendingHighlights.forEach(h => {
        if (h.element && h.element.parentNode) {
            const parent = h.element.parentNode;
            while (h.element.firstChild) {
                parent.insertBefore(h.element.firstChild, h.element);
            }
            h.element.remove();
        }
    });
    pendingHighlights = [];
    draftChip.remove();
    draftChipElement = null;
    toolbarActive = false;
    setAnnotationModeActive(false);
    hideHighlightColorSelector();
    removeAnnotationCursor();
}

/**
 * Hide the annotation toolbar
 * @param {boolean} removeHighlights - Whether to remove pending highlights
 */
export function hideAnnotationToolbar(removeHighlights = true) {
    removeDraftChip();
    removeAnnotationCursor();
    hideHighlightColorSelector();
    
    if (removeHighlights) {
        pendingHighlights.forEach(h => {
            if (h.element && h.element.parentNode) {
                const parent = h.element.parentNode;
                while (h.element.firstChild) {
                    parent.insertBefore(h.element.firstChild, h.element);
                }
                h.element.remove();
            }
        });
    }
    
    toolbarActive = false;
    setAnnotationModeActive(false);
    toolbarSectionIndex = null;
    pendingHighlights = [];
}

// ============= TOOLBAR HIGHLIGHTS =============

/**
 * Hide preview from all non-pending highlights (so user focuses on current annotation)
 */
export function hideOtherHighlightPreviews() {
    document.querySelectorAll('.essay-highlight:not(.toolbar-pending)').forEach(h => {
        h.classList.remove('preview');
    });
}

/**
 * Add a highlight in toolbar mode
 * @param {Range} range - Selection range
 * @param {string} text - Selected text
 * @param {string} comment - Comment for the highlight
 */
export function addToolbarHighlight(range, text, comment = '') {
    try {
        const highlightColor = getCurrentHighlightColor();
        
        const highlightSpan = document.createElement('span');
        highlightSpan.className = `essay-highlight user-added active toolbar-pending`;
        highlightSpan.setAttribute('data-type', highlightColor);
        
        // Add the correct color class based on type
        if (highlightColor === 'green') {
            highlightSpan.classList.add('highlight-green');
        } else {
            highlightSpan.classList.add('highlight-yellow');
        }
        
        try {
            range.surroundContents(highlightSpan);
        } catch (e) {
            const contents = range.extractContents();
            highlightSpan.appendChild(contents);
            range.insertNode(highlightSpan);
        }
        
        highlightSpan.classList.add('citation-added');
        setTimeout(() => highlightSpan.classList.remove('citation-added'), 600);
        
        pendingHighlights.push({
            text: text,
            type: highlightColor,
            comment: comment,
            element: highlightSpan
        });
        
        window.getSelection().removeAllRanges();
        
        // Update draft chip color based on all pending highlights
        updateDraftChipFromPendingHighlights();
        
        // Keep other highlights hidden
        hideOtherHighlightPreviews();
    } catch (error) {
        console.error('Error adding toolbar highlight:', error);
    }
}

/**
 * Update draft chip class based on pending highlights
 */
function updateDraftChipFromPendingHighlights() {
    if (!draftChipElement) return;
    
    if (pendingHighlights.length === 0) {
        updateDraftChipColor();
        return;
    }
    
    const types = new Set(pendingHighlights.map(h => h.type));
    const hasGreen = types.has('green');
    const hasYellow = types.has('yellow');
    
    draftChipElement.classList.remove('feedback-chip-yellow', 'feedback-chip-green', 'feedback-chip-gradient');
    
    if (hasGreen && hasYellow) {
        draftChipElement.classList.add('feedback-chip-gradient');
    } else if (hasGreen) {
        draftChipElement.classList.add('feedback-chip-green');
    } else {
        draftChipElement.classList.add('feedback-chip-yellow');
    }
}

/**
 * Save all pending highlights as one feedback point
 */
export function saveAnnotationToolbar() {
    const textInput = document.getElementById('annotation-text-input');
    const feedbackText = textInput ? textInput.value.trim() : '';
    
    if (!feedbackText && pendingHighlights.length === 0) return;
    
    const currentData = getCurrentData();
    const feedbackArray = currentData?.feedback || currentData?.aiFeedback;
    const section = feedbackArray?.[toolbarSectionIndex];
    if (!section || !section.points) {
        hideAnnotationToolbar(true);
        return;
    }
    
    let displayTitle = feedbackText;
    if (!displayTitle && pendingHighlights.length > 0) {
        const firstHighlight = pendingHighlights[0];
        displayTitle = `"${firstHighlight.text.substring(0, 40)}${firstHighlight.text.length > 40 ? '...' : ''}"`;
    }
    
    const newPointIndex = section.points.length;
    const citeId = `${toolbarSectionIndex}-${newPointIndex}`;
    const currentColor = getCurrentHighlightColor();
    
    // Add to data
    section.points.push({
        text: displayTitle,
        highlights: pendingHighlights.map(h => ({
            text: h.text,
            type: h.type,
            comment: h.comment || ''
        }))
    });
    
    // Update highlights
    pendingHighlights.forEach(h => {
        if (h.element) {
            h.element.classList.remove('toolbar-pending');
            h.element.setAttribute('data-highlight', citeId);
            
            h.element.addEventListener('click', (e) => {
                const selectionModeChip = getSelectionModeChip();
                if (selectionModeChip || toolbarActive) return;
                e.stopPropagation();
                e.preventDefault();
                toggleHighlight(citeId);
            });
        }
    });
    
    // Track in state
    saveCustomFeedback(toolbarSectionIndex, citeId, displayTitle, currentColor);
    
    pendingHighlights.forEach(h => {
        saveCitationAdd(citeId, h.text, h.type, h.comment || '');
    });
    
    // Re-render
    renderFeedback(feedbackArray, currentData.justification);
    setupCitationHandlers();
    setupGradeButtons();
    
    const savedCiteId = citeId;
    hideAnnotationToolbar(false);
    setTimeout(() => toggleHighlight(savedCiteId), 100);
}
