/**
 * Annotation Toolbar Module
 * Handles the sidebar-first annotation workflow with draft chips
 */

import { getCurrentData, getCurrentExample } from '../state/appState.js';
import { saveCustomFeedback, saveCitationAdd } from '../state/editState.js';
import { renderFeedback } from './feedbackRenderer.js';
import { setupCitationHandlers } from './citationHandlers.js';
import { setupGradeButtons } from './gradeControls.js';
import { toggleHighlight, getSelectionModeChip, deactivateHighlight } from './highlights.js';

// ============= MODULE STATE =============

let toolbarActive = false;
let toolbarSectionIndex = null;
let toolbarAnnotationType = 'amber';
let pendingHighlights = [];
let draftChipElement = null;

// ============= GETTERS =============

export function isToolbarActive() { return toolbarActive; }
export function getToolbarAnnotationType() { return toolbarAnnotationType; }
export function getPendingHighlights() { return pendingHighlights; }

// ============= CURSOR MANAGEMENT =============

/**
 * Update the highlighter cursor based on selected type
 * @param {string} type - Optional type override
 */
export function updateAnnotationCursor(type) {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove('annotation-mode-amber', 'annotation-mode-green');
            if (toolbarActive) {
                el.classList.add(`annotation-mode-${type || toolbarAnnotationType}`);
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
 * Create a draft chip in the sidebar
 * @param {number} sectionIndex - Section index
 * @param {HTMLElement} addButton - The add button element
 */
function createDraftChip(sectionIndex, addButton) {
    removeDraftChip();
    
    const currentData = getCurrentData();
    const section = currentData?.feedback?.[sectionIndex];
    if (!section) return;
    
    const chipsContainer = addButton?.closest('.feedback-chips-container');
    if (!chipsContainer) return;
    
    draftChipElement = document.createElement('div');
    draftChipElement.className = 'feedback-chip feedback-chip-amber draft-chip';
    draftChipElement.innerHTML = '<span class="draft-chip-text">New feedback...</span>';
    
    chipsContainer.insertBefore(draftChipElement, addButton);
}

/**
 * Update draft chip text
 * @param {string} text - New text
 * @param {string} type - Chip type
 */
function updateDraftChip(text, type) {
    if (!draftChipElement) return;
    
    const textSpan = draftChipElement.querySelector('.draft-chip-text');
    if (textSpan) {
        textSpan.textContent = text || 'New feedback...';
    }
    
    draftChipElement.classList.remove('feedback-chip-amber', 'feedback-chip-green');
    draftChipElement.classList.add(type === 'green' ? 'feedback-chip-green' : 'feedback-chip-amber');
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
 * Add a new feedback chip - creates inline draft in sidebar
 * @param {HTMLElement} addButton - The add button element
 * @param {number} sectionIndex - Section index
 */
export function addNewFeedbackChip(addButton, sectionIndex) {
    const chipsContainer = addButton.closest('.feedback-chips-container');
    if (!chipsContainer) return;
    
    // Deactivate all existing highlights so user sees clean slate for new annotation
    deactivateHighlight();
    
    // Hide previews from other highlights - user should focus on their new annotation
    hideOtherHighlightPreviews();
    
    // Remove existing draft
    const existingDraft = document.querySelector('.draft-chip');
    if (existingDraft) existingDraft.remove();
    
    // Create draft chip
    const draftChip = document.createElement('div');
    draftChip.className = 'feedback-chip feedback-chip-amber draft-chip editing';
    draftChip.setAttribute('data-section', sectionIndex);
    
    draftChip.innerHTML = `
        <button class="draft-close-btn" title="Cancel (Esc)">×</button>
        <div class="draft-row-1">
            <input type="text" class="draft-chip-input" placeholder="Type feedback...">
        </div>
        <div class="draft-row-2">
            <button class="draft-type-btn selected" data-type="amber">✎ Improve</button>
            <button class="draft-type-btn" data-type="green">✓ Positive</button>
        </div>
        <div class="draft-row-3">
            <span class="draft-hint">Select text in essay to highlight</span>
            <button class="draft-save-btn" title="Save (Enter)">Save</button>
        </div>
    `;
    
    chipsContainer.insertBefore(draftChip, addButton);
    
    const input = draftChip.querySelector('.draft-chip-input');
    setTimeout(() => input.focus(), 50);
    
    // Setup state
    toolbarAnnotationType = 'amber';
    toolbarSectionIndex = parseInt(sectionIndex);
    pendingHighlights = [];
    toolbarActive = true;
    updateAnnotationCursor(toolbarAnnotationType);
    
    // Type toggle buttons
    const typeButtons = draftChip.querySelectorAll('.draft-type-btn');
    typeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            typeButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            toolbarAnnotationType = btn.getAttribute('data-type');
            
            draftChip.classList.remove('feedback-chip-amber', 'feedback-chip-green');
            draftChip.classList.add(`feedback-chip-${toolbarAnnotationType}`);
            
            updateAnnotationCursor(toolbarAnnotationType);
        });
    });
    
    // Save function
    const saveDraft = () => {
        const text = input.value.trim();
        if (!text) {
            cleanupDraft(draftChip);
            return;
        }
        
        const currentData = getCurrentData();
        const section = currentData.feedback[sectionIndex];
        if (!section || !section.points) {
            cleanupDraft(draftChip);
            return;
        }
        
        const newPointIndex = section.points.length;
        const citeId = `${sectionIndex}-${newPointIndex}`;
        
        // Create permanent chip
        const chip = document.createElement('div');
        chip.className = `feedback-chip feedback-chip-${toolbarAnnotationType} user-added`;
        chip.setAttribute('data-cite', citeId);
        chip.setAttribute('data-type', toolbarAnnotationType);
        chip.setAttribute('data-section', sectionIndex);
        chip.setAttribute('data-custom', 'true');
        
        chip.innerHTML = `
            <span class="feedback-chip-text">${text}</span>
            <button class="feedback-chip-edit" title="Edit">✎</button>
            <button class="feedback-chip-delete" title="Delete">×</button>
        `;
        
        draftChip.replaceWith(chip);
        
        // Update pending highlights
        pendingHighlights.forEach(h => {
            if (h.element) {
                h.element.setAttribute('data-highlight', citeId);
                h.element.classList.remove('toolbar-pending');
            }
        });
        
        // Add point to data
        section.points.push({
            text: text,
            cite: pendingHighlights.map(h => h.text),
            type: toolbarAnnotationType
        });
        
        pendingHighlights = [];
        
        // Save to state
        saveCustomFeedback(sectionIndex, citeId, text, toolbarAnnotationType);
        
        // Setup click handler
        chip.addEventListener('click', (e) => {
            if (e.target.classList.contains('feedback-chip-delete') ||
                e.target.classList.contains('feedback-chip-edit')) {
                return;
            }
            e.stopPropagation();
            toggleHighlight(citeId, chip);
        });
        
        // Setup delete handler
        const deleteBtn = chip.querySelector('.feedback-chip-delete');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm('Delete this feedback point?')) {
                    chip.remove();
                    import('./editState.js').then(module => {
                        module.deleteCustomFeedback(sectionIndex, citeId);
                    });
                }
            });
        }
        
        toolbarActive = false;
        removeAnnotationCursor();
    };
    
    // Save button
    const saveBtn = draftChip.querySelector('.draft-save-btn');
    saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        saveDraft();
    });
    
    // Close button
    const closeBtn = draftChip.querySelector('.draft-close-btn');
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        cleanupDraft(draftChip);
    });
    
    // Key handlers
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            saveDraft();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            cleanupDraft(draftChip);
        }
    });
    
    draftChip.addEventListener('click', (e) => {
        e.stopPropagation();
    });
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
    toolbarActive = false;
    removeAnnotationCursor();
}

/**
 * Hide the annotation toolbar
 * @param {boolean} removeHighlights - Whether to remove pending highlights
 */
export function hideAnnotationToolbar(removeHighlights = true) {
    removeDraftChip();
    removeAnnotationCursor();
    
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
 */
export function addToolbarHighlight(range, text) {
    try {
        const highlightSpan = document.createElement('span');
        highlightSpan.className = `essay-highlight user-added active toolbar-pending`;
        highlightSpan.setAttribute('data-type', toolbarAnnotationType);
        
        // Add the correct color class based on type
        if (toolbarAnnotationType === 'green') {
            highlightSpan.classList.add('highlight-green');
        } else if (toolbarAnnotationType === 'yellow') {
            highlightSpan.classList.add('highlight-yellow');
        } else {
            highlightSpan.classList.add('highlight-amber');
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
            type: toolbarAnnotationType,
            comment: '',
            element: highlightSpan
        });
        
        window.getSelection().removeAllRanges();
        
        // Keep other highlights hidden
        hideOtherHighlightPreviews();
    } catch (error) {
        console.error('Error adding toolbar highlight:', error);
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
    const section = currentData.feedback[toolbarSectionIndex];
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
    
    // Add to data
    section.points.push({
        text: displayTitle,
        type: toolbarAnnotationType,
        highlights: pendingHighlights.map(h => ({
            text: h.text,
            type: h.type,
            comment: ''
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
    saveCustomFeedback(toolbarSectionIndex, citeId, displayTitle, toolbarAnnotationType);
    
    pendingHighlights.forEach(h => {
        saveCitationAdd(citeId, h.text, h.type, '');
    });
    
    // Re-render
    renderFeedback(currentData.feedback, currentData.justification);
    setupCitationHandlers();
    setupGradeButtons();
    
    const savedCiteId = citeId;
    hideAnnotationToolbar(false);
    setTimeout(() => toggleHighlight(savedCiteId), 100);
}

