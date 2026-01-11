/**
 * Annotation Toolbar Module
 * Handles the sidebar-first annotation workflow with draft chips
 */

import { 
    isAnnotationModeActive, setAnnotationModeActive
} from '../state/appState.js';
import { saveCustomFeedback, saveCitationAdd, addFeedbackPoint, addHighlightToPoint, getEditableFeedback } from '../state/editState.js';
import { getCriterionColorName } from '../utils/helpers.js';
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
export function getToolbarSectionIndex() { return toolbarSectionIndex; }
export function getPendingHighlights() { return pendingHighlights; }

// ============= HIGHLIGHT COLOR SELECTOR =============

/**
 * Setup highlight color selector button handlers
 */
// Color selector functions removed - colors are now based on criterion

// ============= CURSOR MANAGEMENT =============

const ALL_CURSOR_CLASSES = ['annotation-mode-blue', 'annotation-mode-violet', 'annotation-mode-amber', 'annotation-mode-emerald', 'annotation-mode-rose', 'annotation-mode-cyan'];

export function updateAnnotationCursor(color) {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove(...ALL_CURSOR_CLASSES);
            if ((toolbarActive || isAnnotationModeActive()) && color) {
                el.classList.add(`annotation-mode-${color}`);
            }
        }
    });
}

export function removeAnnotationCursor() {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove(...ALL_CURSOR_CLASSES);
        }
    });
}

// ============= DRAFT CHIP =============

function removeDraftChip() {
    if (draftChipElement && draftChipElement.parentNode) {
        draftChipElement.remove();
    }
    draftChipElement = null;
}

// ============= TOOLBAR OPERATIONS =============

export function addNewFeedbackChip(addButton, sectionIndex) {
    const chipsContainer = addButton.closest('.feedback-chips-container');
    if (!chipsContainer) return;
    
    deactivateHighlight(true);
    
    // Use getEditableFeedback to ensure we're working with the same data source
    // that saveCustomFeedback will write to (fixes index mismatch bug)
    const feedbackArray = getEditableFeedback();
    const section = feedbackArray?.[sectionIndex];
    if (!section) return;
    
    if (!section.points) section.points = [];
    const newPointIndex = section.points.length;
    const citeId = `${sectionIndex}-${newPointIndex}`;
    
    saveCustomFeedback(parseInt(sectionIndex), citeId, '');
    
    const criterionColor = getCriterionColorName(parseInt(sectionIndex));
    const chip = document.createElement('div');
    chip.className = `feedback-chip feedback-chip-${criterionColor} user-added`;
    chip.setAttribute('data-cite', citeId);
    chip.setAttribute('data-section', sectionIndex);
    chip.setAttribute('data-color', criterionColor);
    chip.setAttribute('data-custom', 'true');
    
    chip.innerHTML = `
        <span class="feedback-chip-text" contenteditable="true" spellcheck="false"></span>
        <button class="feedback-chip-delete" title="Remove">×</button>
    `;
    
    chipsContainer.insertBefore(chip, addButton);
    
    const textSpan = chip.querySelector('.feedback-chip-text');
    setupInlineChipEditing(textSpan, chip);
    
    chip.addEventListener('click', (e) => {
        if (e.target.classList.contains('feedback-chip-delete') ||
            e.target.classList.contains('feedback-chip-text')) {
            return;
        }
        e.stopPropagation();
        e.preventDefault();
        toggleHighlight(citeId, chip);
    });
    
    textSpan.addEventListener('mousedown', (e) => {
        if (!chip.classList.contains('active')) {
            toggleHighlight(citeId, chip);
        }
    });
    
    const deleteBtn = chip.querySelector('.feedback-chip-delete');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            handleChipDelete(chip);
        });
    }
    
    chip.classList.add('active');
    
    // Set annotation mode BEFORE updating cursor (cursor check depends on this)
    setAnnotationModeActive(true);
    updateAnnotationCursor(criterionColor);
    
    setTimeout(() => textSpan.focus(), 10);
}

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
    removeAnnotationCursor();
}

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
    setAnnotationModeActive(false);
    toolbarSectionIndex = null;
    pendingHighlights = [];
}

// ============= TOOLBAR HIGHLIGHTS =============

export function hideOtherHighlightPreviews() {
    document.querySelectorAll('.essay-highlight:not(.toolbar-pending)').forEach(h => {
        h.classList.remove('preview');
    });
}

export function addToolbarHighlight(range, text, comment = '') {
    try {
        const highlightColor = getCriterionColorName(toolbarSectionIndex);
        
        const highlightSpan = document.createElement('span');
        highlightSpan.className = `essay-highlight user-added active toolbar-pending highlight-${highlightColor}`;
        highlightSpan.setAttribute('data-section', toolbarSectionIndex);
        highlightSpan.setAttribute('data-color', highlightColor);
        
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
            sectionIndex: toolbarSectionIndex,
            comment: comment,
            element: highlightSpan
        });
        
        window.getSelection().removeAllRanges();
        
        updateDraftChipFromPendingHighlights();
        hideOtherHighlightPreviews();
    } catch (error) {
        console.error('Error adding toolbar highlight:', error);
    }
}

function updateDraftChipFromPendingHighlights() {
    // No longer needed - draft chip color is set based on criterion when created
}

export function saveAnnotationToolbar() {
    const textInput = document.getElementById('annotation-text-input');
    const feedbackText = textInput ? textInput.value.trim() : '';
    
    if (!feedbackText && pendingHighlights.length === 0) return;
    
    // Use getEditableFeedback to ensure we're working with the same data source
    const feedbackArray = getEditableFeedback();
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
    
    section.points.push({
        text: displayTitle,
        highlights: pendingHighlights.map(h => ({
            text: h.text,
            comment: h.comment || ''
        }))
    });
    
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
    
    saveCustomFeedback(toolbarSectionIndex, citeId, displayTitle);
    
    pendingHighlights.forEach(h => {
        saveCitationAdd(citeId, h.text, h.comment || '');
    });
    
    renderFeedback(feedbackArray, currentData.justification);
    setupCitationHandlers();
    setupGradeButtons();
    
    const savedCiteId = citeId;
    hideAnnotationToolbar(false);
    setTimeout(() => toggleHighlight(savedCiteId), 100);
}
