/**
 * Highlights Module
 * Handles highlight activation, deactivation, and selection mode
 */

import { 
    getActiveHighlight, setActiveHighlight, 
    isFeedbackRevealed,
    isAnnotationModeActive, setAnnotationModeActive,
    getCurrentHighlightColor
} from '../state/appState.js';
import { saveFeedbackEdit } from '../state/editState.js';
import { applyPreviewHighlights } from './essayRenderer.js';
import { positionBubble } from './bubbles.js';
import { decodeBase64, encodeBase64 } from '../utils/helpers.js';
import { showHighlightColorSelector, hideHighlightColorSelector, updateAnnotationCursor, removeAnnotationCursor } from './annotationToolbar.js';

// ============= MODULE STATE =============

// Track selection mode for adding annotations
let selectionModeChip = null;

// ============= GETTERS =============

export function getSelectionModeChip() { return selectionModeChip; }

// ============= SELECTION MODE =============

/**
 * Enter selection mode to add annotations to a chip
 * @param {HTMLElement} chip - The active chip element
 * @param {string} citeId - Citation ID
 */
export function enterSelectionMode(chip, citeId) {
    // Don't enter selection mode before feedback is revealed
    if (!isFeedbackRevealed()) return;
    
    selectionModeChip = { chip, citeId };
    chip.classList.add('selection-mode', 'active');
    setActiveHighlight(citeId);
    setAnnotationModeActive(true);
    
    // Show the highlight color selector
    showHighlightColorSelector();
    
    // Apply highlighter cursor based on current highlight color
    const currentColor = getCurrentHighlightColor();
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    // Use 'amber' CSS class for yellow type (CSS still uses amber naming)
    const cursorClass = `annotation-mode-${currentColor === 'green' ? 'green' : 'amber'}`;
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove('annotation-mode-amber', 'annotation-mode-green');
            el.classList.add(cursorClass);
        }
    });
}

/**
 * Exit selection mode
 */
export function exitSelectionMode() {
    if (selectionModeChip) {
        selectionModeChip.chip.classList.remove('selection-mode');
        selectionModeChip = null;
    }
    
    setAnnotationModeActive(false);
    hideHighlightColorSelector();
    
    // Remove highlighter cursor from both scroll area and content
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.classList.remove('annotation-mode-amber', 'annotation-mode-green');
        }
    });
}

// ============= HIGHLIGHT TOGGLE =============

/**
 * Toggle highlight visibility
 * @param {string} highlightId - The highlight/citation ID
 * @param {HTMLElement} clickedChip - Optional clicked chip element
 */
export function toggleHighlight(highlightId, clickedChip = null) {
    const activeHighlight = getActiveHighlight();
    
    if (activeHighlight === highlightId) {
        deactivateHighlight();
        return;
    }
    
    deactivateHighlight();
    
    // Activate the clicked chip (or find it by citeId)
    const chip = clickedChip || document.querySelector(`.feedback-chip[data-cite="${highlightId}"]`);
    if (chip) {
        chip.classList.add('active');
    }
    
    document.querySelectorAll('.essay-highlight').forEach(h => {
        h.classList.remove('preview');
    });
    
    const highlights = document.querySelectorAll(`.essay-highlight[data-highlight="${highlightId}"]`);
    
    // If no highlights exist, enter selection mode to add annotations
    if (highlights.length === 0 && chip) {
        enterSelectionMode(chip, highlightId);
        return;
    }
    
    // Always enter selection mode when a chip is active (to allow adding more highlights)
    if (chip) {
        enterSelectionMode(chip, highlightId);
    }
    
    if (highlights.length > 0) {
        const bubblesToPosition = [];
        
        highlights.forEach(highlight => {
            const type = highlight.getAttribute('data-type');
            const encodedComment = highlight.getAttribute('data-comment-encoded');
            
            highlight.classList.add('active');
            
            // Add correct highlight class based on type
            if (type === 'green') highlight.classList.add('highlight-green');
            else if (type === 'yellow') highlight.classList.add('highlight-yellow');
            else highlight.classList.add('highlight-yellow');
            
            if (encodedComment) {
                const bubble = createBubble(highlight, highlightId, type, encodedComment);
                bubblesToPosition.push({ bubble, highlight });
            }
        });
        
        // Position bubbles sequentially
        if (bubblesToPosition.length > 0) {
            let index = 0;
            const positionNext = () => {
                if (index < bubblesToPosition.length) {
                    positionBubble(bubblesToPosition[index].bubble, bubblesToPosition[index].highlight);
                    index++;
                    requestAnimationFrame(() => {
                        requestAnimationFrame(positionNext);
                    });
                }
            };
            positionNext();
        }
        
        highlights[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Activate ALL citations with this ID
    const allMatchingCitations = document.querySelectorAll(`.citation-circle[data-cite="${highlightId}"]`);
    allMatchingCitations.forEach(c => {
        c.classList.add('active');
    });
    
    setActiveHighlight(highlightId);
}

/**
 * Create a bubble element for a highlight
 * @param {HTMLElement} highlight - The highlight element
 * @param {string} highlightId - Citation ID
 * @param {string} type - Highlight type
 * @param {string} encodedComment - Base64 encoded comment
 * @returns {HTMLElement} - The bubble element
 */
function createBubble(highlight, highlightId, type, encodedComment) {
    const bubble = document.createElement('div');
    
    let bubbleClass = 'bubble-yellow';
    if (type === 'green') bubbleClass = 'bubble-green';
    else if (type === 'yellow') bubbleClass = 'bubble-yellow';
    
    bubble.className = `highlight-bubble ${bubbleClass}`;
    bubble.dataset.citeId = highlightId;
    
    const decodedString = decodeBase64(encodedComment);
    
    // Create editable bubble text
    const bubbleText = document.createElement('span');
    bubbleText.className = 'bubble-text';
    bubbleText.contentEditable = 'true';
    bubbleText.spellcheck = false;
    bubbleText.textContent = decodedString;
    
    // Handle editing
    bubbleText.addEventListener('focus', () => {
        bubble.classList.add('editing');
    });
    
    bubbleText.addEventListener('blur', () => {
        bubble.classList.remove('editing');
        const newComment = bubbleText.textContent.trim();
        saveFeedbackEdit(highlightId, 'comment', newComment);
        highlight.setAttribute('data-comment-encoded', encodeBase64(newComment));
    });
    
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
        // Import dynamically to avoid circular dependency
        import('./citations.js').then(module => {
            module.deleteCitation(highlight);
        });
    });
    
    bubble.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    bubble.appendChild(bubbleText);
    bubble.appendChild(deleteBtn);
    
    if (decodedString.length > 60) {
        bubble.classList.add('bubble-long-text');
    }
    
    highlight.appendChild(bubble);
    return bubble;
}

// ============= DEACTIVATE =============

/**
 * Deactivate all highlights
 * @param {boolean} skipPreview - If true, don't re-apply preview highlights (for clean slate when adding new points)
 */
export function deactivateHighlight(skipPreview = false) {
    exitSelectionMode();
    
    document.querySelectorAll('.essay-highlight').forEach(h => {
        h.classList.remove('active', 'highlight-green', 'highlight-yellow', 'highlight-amber', 'preview');
        const bubble = h.querySelector('.highlight-bubble');
        if (bubble) bubble.remove();
    });
    
    // Re-apply preview highlights if feedback is visible (unless skipPreview is true)
    if (!skipPreview && isFeedbackRevealed()) {
        applyPreviewHighlights();
    }
    
    document.querySelectorAll('.citation-circle').forEach(c => {
        c.classList.remove('active');
    });
    
    document.querySelectorAll('.feedback-chip').forEach(chip => {
        chip.classList.remove('active');
    });
    
    setActiveHighlight(null);
}
