/**
 * Highlights Module
 * Handles highlight activation, deactivation, and selection mode
 * Colors are derived from criterion/section index
 */

import { 
    getActiveHighlight, setActiveHighlight, 
    isFeedbackRevealed,
    isAnnotationModeActive, setAnnotationModeActive
} from '../state/appState.js';
import { saveFeedbackEdit } from '../state/editState.js';
import { applyPreviewHighlights } from './essayRenderer.js';
import { positionBubble } from './bubbles.js';
import { decodeBase64, encodeBase64, getCriterionColorName, getCriterionColor } from '../utils/helpers.js';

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
    
    // Get section index from citeId for cursor color
    const sectionIndex = parseInt(citeId.split('-')[0], 10);
    const colorName = getCriterionColorName(sectionIndex);
    
    // Apply highlighter cursor based on criterion color
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            // Remove all annotation mode classes
            el.className = el.className.replace(/annotation-mode-\w+/g, '').trim();
            el.classList.add(`annotation-mode-${colorName}`);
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
    
    // Remove highlighter cursor from both scroll area and content
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const essayContent = document.getElementById('essay-content');
    [essayScrollArea, essayContent].forEach(el => {
        if (el) {
            el.className = el.className.replace(/annotation-mode-\w+/g, '').trim();
        }
    });
}

// ============= HIGHLIGHT TOGGLE =============

/**
 * Toggle highlight visibility
 * @param {string} highlightId - The highlight/citation ID
 * @param {HTMLElement} clickedChip - Optional clicked chip element
 * @param {HTMLElement} clickedHighlight - Optional clicked highlight element (for Stage 1)
 */
export function toggleHighlight(highlightId, clickedChip = null, clickedHighlight = null) {
    const activeHighlight = getActiveHighlight();
    
    if (activeHighlight === highlightId) {
        deactivateHighlight();
        return;
    }
    
    deactivateHighlight();
    
    // Stage 1 (Reading): Show only the clicked highlight's bubble, keep others visible
    if (!isFeedbackRevealed()) {
        highlightKeyItem(highlightId);
        activateHighlightReadOnly(clickedHighlight, highlightId);
        setActiveHighlight(highlightId);
        return;
    }
    
    // Stage 2+: Full interaction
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
            // Get section from data attribute for color
            const sectionIndex = parseInt(highlight.getAttribute('data-section') || '0', 10);
            const colorName = getCriterionColorName(sectionIndex);
            const encodedComment = highlight.getAttribute('data-comment-encoded');
            
            highlight.classList.add('active', `highlight-${colorName}`);
            
            if (encodedComment) {
                const bubble = createBubble(highlight, highlightId, sectionIndex, encodedComment);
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
 * Highlight the corresponding key item in Stage 1 sidebar
 * @param {string} highlightId - The highlight/citation ID (e.g., "0-1")
 */
function highlightKeyItem(highlightId) {
    // Clear all active key items
    document.querySelectorAll('.reading-key-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Get section index from highlightId
    const sectionIndex = parseInt(highlightId.split('-')[0], 10);
    
    // Find key item by data-section attribute
    const keyItem = document.querySelector(`.reading-key-item[data-section="${sectionIndex}"]`);
    if (keyItem) {
        keyItem.classList.add('active');
        keyItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Activate a single highlight in read-only mode (Stage 1)
 * Shows ONLY the clicked highlight's bubble, other highlights remain in preview state
 * @param {HTMLElement} clickedHighlight - The specific highlight element that was clicked
 * @param {string} highlightId - The highlight/citation ID
 */
function activateHighlightReadOnly(clickedHighlight, highlightId) {
    // Don't remove preview from other highlights - they should stay visible
    // Only add active state to the clicked highlight
    
    if (!clickedHighlight) {
        // Fallback: find first highlight with this ID
        clickedHighlight = document.querySelector(`.essay-highlight[data-highlight="${highlightId}"]`);
    }
    
    if (!clickedHighlight) return;
    
    const sectionIndex = parseInt(clickedHighlight.getAttribute('data-section') || '0', 10);
    const colorName = getCriterionColorName(sectionIndex);
    const encodedComment = clickedHighlight.getAttribute('data-comment-encoded');
    
    // Add active state to just this highlight
    clickedHighlight.classList.add('active', `highlight-${colorName}`);
    
    // Show bubble with comment (read-only) for just this highlight
    if (encodedComment) {
        const bubble = createBubbleReadOnly(clickedHighlight, highlightId, sectionIndex, encodedComment);
        positionBubble(bubble, clickedHighlight);
    }
    
    clickedHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Create a read-only bubble element for Stage 1 (no editing, no delete button)
 * @param {HTMLElement} highlight - The highlight element
 * @param {string} highlightId - Citation ID
 * @param {number} sectionIndex - Section index for color
 * @param {string} encodedComment - Base64 encoded comment
 * @returns {HTMLElement} - The bubble element
 */
function createBubbleReadOnly(highlight, highlightId, sectionIndex, encodedComment) {
    const bubble = document.createElement('div');
    const colorName = getCriterionColorName(sectionIndex);
    
    bubble.className = `highlight-bubble bubble-${colorName} bubble-readonly`;
    bubble.dataset.citeId = highlightId;
    
    const decodedString = decodeBase64(encodedComment);
    
    // Create non-editable bubble text
    const bubbleText = document.createElement('span');
    bubbleText.className = 'bubble-text';
    bubbleText.textContent = decodedString;
    
    bubble.appendChild(bubbleText);
    highlight.appendChild(bubble);
    
    return bubble;
}

/**
 * Create a bubble element for a highlight
 * @param {HTMLElement} highlight - The highlight element
 * @param {string} highlightId - Citation ID
 * @param {number} sectionIndex - Section index for color
 * @param {string} encodedComment - Base64 encoded comment
 * @returns {HTMLElement} - The bubble element
 */
function createBubble(highlight, highlightId, sectionIndex, encodedComment) {
    const bubble = document.createElement('div');
    const colorName = getCriterionColorName(sectionIndex);
    
    bubble.className = `highlight-bubble bubble-${colorName}`;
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
        // Remove active and all highlight-color classes
        h.classList.remove('active', 'preview');
        h.className = h.className.replace(/highlight-\w+/g, '').trim();
        const bubble = h.querySelector('.highlight-bubble');
        if (bubble) bubble.remove();
    });
    
    // Re-apply preview highlights if feedback is visible (unless skipPreview is true)
    if (!skipPreview && isFeedbackRevealed()) {
        applyPreviewHighlights();
    }
    
    // Clear preview highlights in Stage 1 too
    if (!skipPreview && !isFeedbackRevealed()) {
        applyPreviewHighlights();
    }
    
    document.querySelectorAll('.citation-circle').forEach(c => {
        c.classList.remove('active');
    });
    
    document.querySelectorAll('.feedback-chip').forEach(chip => {
        chip.classList.remove('active');
    });
    
    // Clear active key items (Stage 1)
    document.querySelectorAll('.reading-key-item').forEach(item => {
        item.classList.remove('active');
    });
    
    setActiveHighlight(null);
}
