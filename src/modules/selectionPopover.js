/**
 * Selection Popover Module
 * Handles the popover for adding annotations via text selection
 */

import { getCurrentData, isFeedbackRevealed, getCurrentHighlightColor, setCurrentHighlightColor } from '../state/appState.js';
import { saveCitationAdd, saveCustomFeedback, editState } from '../state/editState.js';
import { toggleHighlight, deactivateHighlight } from './highlights.js';
import { renderFeedback } from './feedbackRenderer.js';
import { setupCitationHandlers } from './citationHandlers.js';
import { setupGradeButtons } from './gradeControls.js';
import { applyPreviewHighlights } from './essayRenderer.js';
import { addCitationHighlight } from './citations.js';

// ============= MODULE STATE =============

let pendingSelectionRange = null;
let pendingSelectionText = null;
let selectedCriterionIndex = null;
let selectedAnnotationType = 'yellow';
let selectionPopoverOpen = false;
let pendingSelectionHighlight = null;
let selectionPopoverSetup = false;
let addingToExistingChip = null;

// ============= GETTERS =============

export function isSelectionPopoverOpen() { return selectionPopoverOpen; }

// ============= SETUP =============

/**
 * Setup selection popover event handlers
 */
export function setupSelectionPopover() {
    if (selectionPopoverSetup) return;
    selectionPopoverSetup = true;
    
    const popover = document.getElementById('selection-popover');
    if (!popover) return;
    
    // Close button
    const closeBtn = document.getElementById('selection-popover-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', hideSelectionPopover);
    }
    
    // Add button
    const addBtn = document.getElementById('selection-popover-add');
    if (addBtn) {
        addBtn.addEventListener('click', confirmSelectionPopover);
    }
    
    // Type buttons - sync with global highlight color
    const typeButtons = popover.querySelectorAll('.type-btn');
    typeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            typeButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            const newType = btn.getAttribute('data-type');
            selectedAnnotationType = newType;
            // Also update global highlight color
            setCurrentHighlightColor(newType);
            
            // Sync the header color selector buttons
            const headerSelector = document.getElementById('highlight-color-selector');
            if (headerSelector) {
                headerSelector.querySelectorAll('.highlight-color-btn').forEach(hBtn => {
                    hBtn.classList.toggle('selected', hBtn.getAttribute('data-color') === newType);
                });
            }
        });
    });
}

// ============= SHOW POPOVER =============

/**
 * Hide preview from all highlights except the pending selection
 */
function hideOtherHighlightPreviews() {
    document.querySelectorAll('.essay-highlight:not(.selection-preview)').forEach(h => {
        h.classList.remove('preview');
    });
}

/**
 * Show the selection popover near selected text
 * @param {Range} range - Selection range
 * @param {string} selectedText - Selected text
 */
export function showSelectionPopover(range, selectedText) {
    if (!isFeedbackRevealed() || selectionPopoverOpen) return;
    
    const popover = document.getElementById('selection-popover');
    if (!popover) return;
    
    // Deactivate all existing highlights so user focuses on new annotation
    deactivateHighlight();
    
    pendingSelectionRange = range.cloneRange();
    pendingSelectionText = selectedText;
    
    // Create preview highlight
    try {
        removePendingSelectionHighlight();
        
        const previewSpan = document.createElement('span');
        const previewColor = getCurrentHighlightColor();
        previewSpan.className = `essay-highlight selection-preview active highlight-${previewColor}`;
        
        try {
            range.surroundContents(previewSpan);
        } catch (e) {
            const contents = range.extractContents();
            previewSpan.appendChild(contents);
            range.insertNode(previewSpan);
        }
        
        pendingSelectionHighlight = previewSpan;
        window.getSelection().removeAllRanges();
        
        // Hide previews from other highlights - user should focus on their new annotation
        hideOtherHighlightPreviews();
    } catch (err) {
        console.error('Error creating preview highlight:', err);
    }
    
    // Populate criterion buttons
    populateCriterionButtons();
    
    // Sync type selection with global highlight color
    selectedAnnotationType = getCurrentHighlightColor();
    const typeButtons = popover.querySelectorAll('.type-btn');
    typeButtons.forEach(btn => {
        btn.classList.toggle('selected', btn.getAttribute('data-type') === selectedAnnotationType);
    });
    
    // Position popover
    let lastRect;
    if (pendingSelectionHighlight) {
        lastRect = pendingSelectionHighlight.getBoundingClientRect();
    } else {
        const rects = range.getClientRects();
        if (rects.length === 0) return;
        lastRect = rects[rects.length - 1];
    }
    
    popover.classList.remove('hidden');
    selectionPopoverOpen = true;
    const popoverRect = popover.getBoundingClientRect();
    
    let left = lastRect.left + (lastRect.width / 2) - (popoverRect.width / 2);
    let top = lastRect.bottom + 10;
    
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    if (left < 10) left = 10;
    if (left + popoverRect.width > viewportWidth - 10) {
        left = viewportWidth - popoverRect.width - 10;
    }
    if (top + popoverRect.height > viewportHeight - 10) {
        top = lastRect.top - popoverRect.height - 10;
    }
    
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
    
    updateAddButtonState();
    
    const commentInput = document.getElementById('annotation-comment');
    if (commentInput) {
        setTimeout(() => commentInput.focus(), 50);
    }
}

/**
 * Show selection popover for adding to an existing chip
 * @param {Range} range - Selection range
 * @param {string} selectedText - Selected text
 * @param {string} citeId - Citation ID
 * @param {string} citeType - Citation type
 */
export function showSelectionPopoverForExisting(range, selectedText, citeId, citeType) {
    if (!isFeedbackRevealed() || selectionPopoverOpen) return;
    
    const popover = document.getElementById('selection-popover');
    if (!popover) return;
    
    pendingSelectionRange = range.cloneRange();
    pendingSelectionText = selectedText;
    addingToExistingChip = { citeId, type: citeType };
    
    // Create preview highlight
    try {
        removePendingSelectionHighlight();
        
        const previewSpan = document.createElement('span');
        previewSpan.className = 'essay-highlight selection-preview';
        
        try {
            range.surroundContents(previewSpan);
        } catch (e) {
            const contents = range.extractContents();
            previewSpan.appendChild(contents);
            range.insertNode(previewSpan);
        }
        
        pendingSelectionHighlight = previewSpan;
        window.getSelection().removeAllRanges();
    } catch (err) {
        console.error('Error creating preview highlight:', err);
    }
    
    // Update title
    const title = popover.querySelector('.selection-popover-title');
    if (title) title.textContent = 'Link highlight';
    
    // Hide criterion section
    const criterionSection = document.getElementById('criterion-section');
    if (criterionSection) criterionSection.style.display = 'none';
    
    // Set type to match chip
    selectedAnnotationType = citeType;
    const typeButtons = popover.querySelectorAll('.type-btn');
    typeButtons.forEach(btn => {
        btn.classList.toggle('selected', btn.getAttribute('data-type') === citeType);
    });
    
    // Position popover
    let lastRect;
    if (pendingSelectionHighlight) {
        lastRect = pendingSelectionHighlight.getBoundingClientRect();
    } else {
        const rects = range.getClientRects();
        if (rects.length === 0) return;
        lastRect = rects[rects.length - 1];
    }
    
    popover.classList.remove('hidden');
    selectionPopoverOpen = true;
    const popoverRect = popover.getBoundingClientRect();
    
    let left = lastRect.left + (lastRect.width / 2) - (popoverRect.width / 2);
    let top = lastRect.bottom + 10;
    
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    if (left < 10) left = 10;
    if (left + popoverRect.width > viewportWidth - 10) {
        left = viewportWidth - popoverRect.width - 10;
    }
    if (top + popoverRect.height > viewportHeight - 10) {
        top = lastRect.top - popoverRect.height - 10;
    }
    
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
    
    // Enable add button
    const addBtn = document.getElementById('selection-popover-add');
    if (addBtn) {
        addBtn.disabled = false;
        addBtn.title = '';
    }
    
    const commentInput = document.getElementById('annotation-comment');
    if (commentInput) {
        setTimeout(() => commentInput.focus(), 50);
    }
}

// ============= HIDE POPOVER =============

/**
 * Remove pending selection highlight
 */
function removePendingSelectionHighlight() {
    if (pendingSelectionHighlight && pendingSelectionHighlight.parentNode) {
        const parent = pendingSelectionHighlight.parentNode;
        while (pendingSelectionHighlight.firstChild) {
            parent.insertBefore(pendingSelectionHighlight.firstChild, pendingSelectionHighlight);
        }
        parent.removeChild(pendingSelectionHighlight);
        parent.normalize();
    }
    pendingSelectionHighlight = null;
}

/**
 * Hide the selection popover
 */
export function hideSelectionPopover() {
    const popover = document.getElementById('selection-popover');
    if (popover) {
        popover.classList.add('hidden');
        const commentInput = document.getElementById('annotation-comment');
        if (commentInput) commentInput.value = '';
        
        const title = popover.querySelector('.selection-popover-title');
        if (title) title.textContent = 'Add annotation';
        
        const criterionSection = document.getElementById('criterion-section');
        if (criterionSection) criterionSection.style.display = '';
    }
    
    removePendingSelectionHighlight();
    
    selectionPopoverOpen = false;
    pendingSelectionRange = null;
    pendingSelectionText = null;
    selectedCriterionIndex = null;
    addingToExistingChip = null;
}

// ============= CRITERION BUTTONS =============

/**
 * Populate criterion buttons from current feedback data
 */
function populateCriterionButtons() {
    const container = document.getElementById('criterion-buttons');
    const currentData = getCurrentData();
    if (!container || !currentData || !currentData.feedback) return;
    
    container.innerHTML = '';
    selectedCriterionIndex = null;
    
    currentData.feedback.forEach((section, index) => {
        if (!section.points) return;
        
        const btn = document.createElement('button');
        btn.className = 'criterion-btn';
        btn.textContent = section.title || `Section ${index + 1}`;
        btn.setAttribute('data-section', index);
        
        btn.addEventListener('click', () => {
            container.querySelectorAll('.criterion-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedCriterionIndex = index;
            updateAddButtonState();
        });
        
        container.appendChild(btn);
    });
}

/**
 * Update add button enabled state
 */
function updateAddButtonState() {
    const addBtn = document.getElementById('selection-popover-add');
    if (addBtn) {
        const needsCriteria = selectedCriterionIndex === null;
        addBtn.disabled = needsCriteria;
        addBtn.title = needsCriteria ? 'Select a criteria first' : '';
    }
}

// ============= CONFIRM =============

/**
 * Confirm and add the annotation
 */
export function confirmSelectionPopover() {
    if (!selectionPopoverOpen) return;
    
    const commentInput = document.getElementById('annotation-comment');
    const comment = commentInput ? commentInput.value.trim() : '';
    const currentData = getCurrentData();
    
    // Mode 1: Adding to existing chip
    if (addingToExistingChip) {
        const { citeId, type } = addingToExistingChip;
        
        // Remove preview highlight
        if (pendingSelectionHighlight && pendingSelectionHighlight.parentNode) {
            const parent = pendingSelectionHighlight.parentNode;
            while (pendingSelectionHighlight.firstChild) {
                parent.insertBefore(pendingSelectionHighlight.firstChild, pendingSelectionHighlight);
            }
            parent.removeChild(pendingSelectionHighlight);
            parent.normalize();
            pendingSelectionHighlight = null;
        }
        
        // Re-find text and create highlight
        if (pendingSelectionRange) {
            const essayContent = document.getElementById('essay-content');
            if (essayContent && pendingSelectionText) {
                const walker = document.createTreeWalker(essayContent, NodeFilter.SHOW_TEXT, null, false);
                let node;
                let found = false;
                while ((node = walker.nextNode()) && !found) {
                    const idx = node.textContent.indexOf(pendingSelectionText);
                    if (idx !== -1) {
                        const newRange = document.createRange();
                        newRange.setStart(node, idx);
                        newRange.setEnd(node, idx + pendingSelectionText.length);
                        addCitationHighlight(newRange, citeId, selectedAnnotationType, comment);
                        found = true;
                    }
                }
            }
        }
        
        if (pendingSelectionText) {
            saveCitationAdd(citeId, pendingSelectionText, selectedAnnotationType, comment);
        }
        
        hideSelectionPopover();
        setTimeout(() => toggleHighlight(citeId), 100);
        return;
    }
    
    // Mode 2: Creating new annotation
    if (selectedCriterionIndex === null) return;
    
    const section = currentData.feedback[selectedCriterionIndex];
    if (!section || !section.points) {
        hideSelectionPopover();
        return;
    }
    
    const newPointIndex = section.points.length;
    const citeId = `${selectedCriterionIndex}-${newPointIndex}`;
    
    const displayText = comment || 
        (pendingSelectionText ? `"${pendingSelectionText.substring(0, 40)}${pendingSelectionText.length > 40 ? '...' : ''}"` : 'New feedback');
    
    // Convert preview to permanent highlight
    if (pendingSelectionHighlight && pendingSelectionHighlight.parentNode) {
        pendingSelectionHighlight.className = 'essay-highlight user-added';
        pendingSelectionHighlight.classList.remove('selection-preview');
        pendingSelectionHighlight.setAttribute('data-highlight', citeId);
        pendingSelectionHighlight.setAttribute('data-type', selectedAnnotationType);
        
        const highlightSpan = pendingSelectionHighlight;
        highlightSpan.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            toggleHighlight(citeId);
        });
        
        highlightSpan.classList.add('citation-added');
        setTimeout(() => {
            highlightSpan.classList.remove('citation-added');
            applyPreviewHighlights();
        }, 600);
        
        pendingSelectionHighlight = null;
    }
    
    // Track in edit state
    saveCustomFeedback(selectedCriterionIndex, citeId, displayText, selectedAnnotationType);
    
    if (pendingSelectionText) {
        saveCitationAdd(citeId, pendingSelectionText, selectedAnnotationType, comment);
    }
    
    // Re-render
    renderFeedback(currentData.feedback, currentData.justification);
    setupCitationHandlers();
    setupGradeButtons();
    
    hideSelectionPopover();
    setTimeout(() => toggleHighlight(citeId), 100);
}

