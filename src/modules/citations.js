/**
 * Citations Module
 * Handles adding and deleting citation highlights
 */

import { saveCitationAdd, saveCitationDelete, saveFeedbackEdit, addHighlightToPoint } from '../state/editState.js';
import { getCurrentHighlightColor, getCurrentData } from '../state/appState.js';
import { applyPreviewHighlights } from './essayRenderer.js';
import { toggleHighlight, deactivateHighlight, getSelectionModeChip } from './highlights.js';
import { positionBubble } from './bubbles.js';
import { encodeBase64 } from '../utils/helpers.js';
import { updateChipColorFromHighlights } from './feedbackRenderer.js';

// ============= INLINE ANNOTATION (Direct bubble on selection) =============

/**
 * Add an inline annotation with editable bubble directly on text selection
 * This is called when user selects text while a chip is active
 * @param {Range} range - Selection range
 * @param {string} selectedText - Selected text
 * @param {string} citeId - Citation ID from active chip
 */
export function addInlineAnnotation(range, selectedText, citeId) {
    try {
        // Use the global highlight color
        const highlightColor = getCurrentHighlightColor();
        
        // Create highlight span
        const highlightSpan = document.createElement('span');
        highlightSpan.className = `essay-highlight user-added active highlight-${highlightColor}`;
        highlightSpan.setAttribute('data-highlight', citeId);
        highlightSpan.setAttribute('data-type', highlightColor);
        highlightSpan.setAttribute('data-comment-encoded', ''); // Empty comment initially
        
        // Wrap selected text
        try {
            range.surroundContents(highlightSpan);
        } catch (e) {
            const contents = range.extractContents();
            highlightSpan.appendChild(contents);
            range.insertNode(highlightSpan);
        }
        
        // Clear selection
        window.getSelection().removeAllRanges();
        
        // Create editable bubble, passing original selected text
        const bubble = createEditableBubble(highlightSpan, citeId, highlightColor, '', true, selectedText);
        
        // Position bubble after it's in DOM
        requestAnimationFrame(() => {
            positionBubble(bubble, highlightSpan);
            
            // Focus the text input for immediate typing
            const bubbleText = bubble.querySelector('.bubble-text');
            if (bubbleText) {
                bubbleText.focus();
            }
        });
        
        // Flash animation
        highlightSpan.classList.add('citation-added');
        setTimeout(() => {
            highlightSpan.classList.remove('citation-added');
        }, 600);
        
        // Click handler
        highlightSpan.addEventListener('click', (e) => {
            const selectionModeChip = getSelectionModeChip();
            if (selectionModeChip) return;
            e.stopPropagation();
            e.preventDefault();
            toggleHighlight(citeId);
        });
        
    } catch (err) {
        console.error('Error creating inline annotation:', err);
    }
}

/**
 * Create an editable bubble element
 * @param {HTMLElement} highlight - The highlight element
 * @param {string} citeId - Citation ID
 * @param {string} type - Highlight type
 * @param {string} initialComment - Initial comment text
 * @param {boolean} isNew - Whether this is a new annotation (to save on first blur)
 * @param {string} originalText - Original highlighted text (before bubble is added)
 * @returns {HTMLElement} - The bubble element
 */
function createEditableBubble(highlight, citeId, type, initialComment = '', isNew = false, originalText = '') {
    const bubble = document.createElement('div');
    
    let bubbleClass = 'bubble-yellow';
    if (type === 'green') bubbleClass = 'bubble-green';
    else if (type === 'yellow') bubbleClass = 'bubble-yellow';
    
    bubble.className = `highlight-bubble ${bubbleClass} editing`;
    bubble.dataset.citeId = citeId;
    
    // Create editable text
    const bubbleText = document.createElement('span');
    bubbleText.className = 'bubble-text';
    bubbleText.contentEditable = 'true';
    bubbleText.spellcheck = false;
    bubbleText.textContent = initialComment;
    bubbleText.setAttribute('placeholder', 'Add comment (required)...');
    
    // Track if saved to prevent duplicate saves
    let hasSaved = !isNew;
    
    // Use originalText if provided, otherwise get text content (excluding bubble)
    const highlightText = originalText || highlight.childNodes[0]?.textContent || highlight.textContent;
    
    // Handle blur (save or delete if empty)
    bubbleText.addEventListener('blur', () => {
        bubble.classList.remove('editing');
        const comment = bubbleText.textContent.trim();
        
        // If this is a new annotation and comment is empty, delete it instead of saving
        if (isNew && !hasSaved && !comment) {
            // Delete the highlight without saving
            deleteCitation(highlight);
            return;
        }
        
        // Save the comment
        highlight.setAttribute('data-comment-encoded', encodeBase64(comment));
        saveFeedbackEdit(citeId, 'comment', comment);
        
        // If this is a new annotation, save the citation
        if (isNew && !hasSaved) {
            hasSaved = true;
            
            // Save to edit state (this handles teacher vs AI feedback internally)
            saveCitationAdd(citeId, highlightText, type, comment);
            
            applyPreviewHighlights();
            
            // Update chip color based on new highlight (reads from DOM)
            updateChipColorFromHighlights(citeId);
        }
    });
    
    // Handle Enter/Escape
    bubbleText.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === 'Escape') {
            e.preventDefault();
            bubbleText.blur();
        }
    });
    
    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'bubble-delete-btn';
    deleteBtn.innerHTML = '×';
    deleteBtn.title = 'Delete';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteCitation(highlight);
    });
    
    bubble.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    bubble.appendChild(bubbleText);
    bubble.appendChild(deleteBtn);
    
    highlight.appendChild(bubble);
    return bubble;
}

// ============= ADD CITATION HIGHLIGHT =============

/**
 * Add a new citation highlight by wrapping selected text
 * @param {Range} range - Selection range
 * @param {string} citeId - Citation ID
 * @param {string} citeType - Citation type ('green' or 'yellow')
 * @param {string} comment - Optional comment
 */
export function addCitationHighlight(range, citeId, citeType, comment = '') {
    try {
        const highlightSpan = document.createElement('span');
        highlightSpan.className = 'essay-highlight user-added preview';
        highlightSpan.setAttribute('data-highlight', citeId);
        highlightSpan.setAttribute('data-type', citeType);
        
        try {
            range.surroundContents(highlightSpan);
        } catch (e) {
            const contents = range.extractContents();
            highlightSpan.appendChild(contents);
            range.insertNode(highlightSpan);
        }
        
        // Click handler
        highlightSpan.addEventListener('click', (e) => {
            const selectionModeChip = getSelectionModeChip();
            if (selectionModeChip) return;
            e.stopPropagation();
            e.preventDefault();
            toggleHighlight(citeId);
        });
        
        // Flash animation
        highlightSpan.classList.add('citation-added');
        setTimeout(() => {
            highlightSpan.classList.remove('citation-added');
            applyPreviewHighlights();
        }, 600);
        
        // Save to state
        saveCitationAdd(citeId, highlightSpan.textContent, citeType, comment);
        
    } catch (err) {
        console.error('Error creating highlight:', err);
    }
}

// ============= DELETE CITATION =============

/**
 * Delete a single citation/highlight element
 * @param {HTMLElement} highlightElement - The highlight element to delete
 */
export function deleteCitation(highlightElement) {
    const citeId = highlightElement.getAttribute('data-highlight');
    
    // Remove bubble first
    const bubble = highlightElement.querySelector('.highlight-bubble');
    if (bubble) bubble.remove();
    
    const citationText = highlightElement.textContent.trim();
    
    // Save deletion
    if (citeId && citationText) {
        saveCitationDelete(citeId, citationText);
    }
    
    // Create fragment with contents
    const fragment = document.createDocumentFragment();
    while (highlightElement.firstChild) {
        fragment.appendChild(highlightElement.firstChild);
    }
    
    // Replace highlight with contents
    highlightElement.parentNode.replaceChild(fragment, highlightElement);
    
    // Update chip color after deletion
    if (citeId) {
        updateChipColorFromHighlights(citeId);
    }
    
    deactivateHighlight();
}
