/**
 * Essay Renderer Module
 * Handles rendering the essay text with highlight markers
 */

import { getCurrentExample } from '../state/appState.js';
import { editState, getDeletedCitations, getAddedCitations } from '../state/editState.js';
import { escapeRegex } from '../utils/helpers.js';

// ============= HIGHLIGHT EXTRACTION =============

/**
 * Extract highlights from nested feedback structure into flat map
 * @param {Array} feedbackSections - Feedback sections from data
 * @returns {Object|null} - Map of citeId -> highlights, or null if no nested highlights
 */
export function extractHighlightsFromFeedback(feedbackSections) {
    if (!feedbackSections) return null;
    
    const highlightsMap = {};
    let hasNestedHighlights = false;
    const currentExample = getCurrentExample();
    
    // Get deleted citations for current example
    const deletedCitations = getDeletedCitations();
    
    feedbackSections.forEach((section, sectionIndex) => {
        if (section.points) {
            section.points.forEach((point, pointIndex) => {
                if (point.highlights && point.highlights.length > 0) {
                    hasNestedHighlights = true;
                    const pointId = `${sectionIndex}-${pointIndex}`;
                    
                    // Filter out deleted citations
                    const deletedTexts = deletedCitations[pointId] || [];
                    const filteredHighlights = point.highlights
                        .filter(h => !deletedTexts.includes(h.text))
                        .map(h => ({
                            text: h.text,
                            // Type is now required on each highlight; normalize amber to yellow
                            type: h.type === 'amber' ? 'yellow' : (h.type || 'yellow'),
                            comment: h.comment
                        }));
                    
                    if (filteredHighlights.length > 0) {
                        highlightsMap[pointId] = filteredHighlights;
                    }
                }
            });
        }
    });
    
    // Include user-added highlights from editState
    const addedCitations = getAddedCitations();
    if (Object.keys(addedCitations).length > 0) {
        hasNestedHighlights = true;
        Object.entries(addedCitations).forEach(([citeId, citations]) => {
            if (!highlightsMap[citeId]) {
                highlightsMap[citeId] = [];
            }
            citations.forEach(c => {
                // Avoid duplicates
                const alreadyExists = highlightsMap[citeId].some(h => h.text === c.text);
                if (!alreadyExists) {
                    // Normalize amber to yellow
                    const type = c.type === 'amber' ? 'yellow' : (c.type || 'yellow');
                    highlightsMap[citeId].push({
                        text: c.text,
                        type,
                        comment: c.comment || '',
                        isUserAdded: true
                    });
                }
            });
        });
    }
    
    return hasNestedHighlights ? highlightsMap : null;
}

// ============= ESSAY RENDERING =============

/**
 * Render essay text with highlight markers
 * @param {string} text - Essay text
 * @param {Object} highlights - Highlight map
 */
export function renderEssayText(text, highlights) {
    const essayContent = document.getElementById('essay-content');
    if (!essayContent) return;
    
    let processedText = text;
    const flatHighlights = [];
    
    // Add feedback highlights
    if (highlights && typeof highlights === 'object') {
        Object.entries(highlights).forEach(([id, highlightArray]) => {
            highlightArray.forEach(highlight => {
                flatHighlights.push({ id, ...highlight });
            });
        });
    }
    
    // Sort by length (longest first) to avoid nested replacements
    flatHighlights.sort((a, b) => b.text.length - a.text.length);
    
    // Mark each highlight location
    flatHighlights.forEach(highlight => {
        const escapedText = escapeRegex(highlight.text);
        const regex = new RegExp(`(${escapedText})`, 'i');
        
        if (regex.test(processedText)) {
            let commentAttr = '';
            if (highlight.comment) {
                const encodedComment = btoa(unescape(encodeURIComponent(highlight.comment)));
                commentAttr = `data-comment-encoded="${encodedComment}"`;
            }
            const userAddedClass = highlight.isUserAdded ? ' user-added' : '';
            // Default to 'green' type if not specified
            const highlightType = highlight.type || 'green';
            processedText = processedText.replace(regex, 
                `<span class="essay-highlight${userAddedClass}" data-highlight="${highlight.id}" data-type="${highlightType}" ${commentAttr}>$1</span>`
            );
        }
    });
    
    // Split into paragraphs and wrap
    const processedParagraphs = processedText.split('\n\n').filter(p => p.trim());
    const html = processedParagraphs.map(p => `<p>${p}</p>`).join('\n');
    
    essayContent.innerHTML = html;
}

// ============= PREVIEW HIGHLIGHTS =============

/**
 * Apply light preview highlights to all highlights
 */
export function applyPreviewHighlights() {
    const allHighlights = document.querySelectorAll('.essay-highlight');
    
    // Group highlights by text content to detect conflicts
    const highlightsByText = new Map();
    allHighlights.forEach(highlight => {
        const text = highlight.textContent;
        if (!highlightsByText.has(text)) {
            highlightsByText.set(text, []);
        }
        highlightsByText.get(text).push(highlight);
    });
    
    // Apply preview class, handling green priority for overlapping highlights
    highlightsByText.forEach((highlights, text) => {
        const hasGreen = highlights.some(h => h.getAttribute('data-type') === 'green');
        const hasYellow = highlights.some(h => h.getAttribute('data-type') === 'yellow');
        
        highlights.forEach(highlight => {
            if (hasGreen && hasYellow) {
                // When same text has both types, only show green preview
                if (highlight.getAttribute('data-type') === 'green') {
                    highlight.classList.add('preview');
                }
            } else {
                highlight.classList.add('preview');
            }
        });
    });
}

