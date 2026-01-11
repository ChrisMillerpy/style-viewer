/**
 * Essay Renderer Module
 * Handles rendering the essay text with highlight markers
 * Colors are derived from criterion/section index, not stored in JSON
 */

import { escapeRegex, getCriterionColorName } from '../utils/helpers.js';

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
    
    feedbackSections.forEach((section, sectionIndex) => {
        if (section.points) {
            section.points.forEach((point, pointIndex) => {
                if (point.highlights && point.highlights.length > 0) {
                    hasNestedHighlights = true;
                    const pointId = `${sectionIndex}-${pointIndex}`;
                    
                    // Map highlights - color is derived from sectionIndex, not stored
                    const mappedHighlights = point.highlights.map(h => ({
                        text: h.text,
                        comment: h.comment,
                        sectionIndex: sectionIndex // Store section for color derivation
                    }));
                    
                    if (mappedHighlights.length > 0) {
                        highlightsMap[pointId] = mappedHighlights;
                    }
                }
            });
        }
    });
    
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
            // Extract section index from citeId (e.g., "0-1" -> sectionIndex 0)
            const sectionIndex = parseInt(id.split('-')[0], 10);
            highlightArray.forEach(highlight => {
                flatHighlights.push({ 
                    id, 
                    sectionIndex: highlight.sectionIndex ?? sectionIndex,
                    ...highlight 
                });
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
            // Color is derived from section index
            const colorName = getCriterionColorName(highlight.sectionIndex);
            processedText = processedText.replace(regex, 
                `<span class="essay-highlight${userAddedClass}" data-highlight="${highlight.id}" data-section="${highlight.sectionIndex}" data-color="${colorName}" ${commentAttr}>$1</span>`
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
    
    // Simply add preview class to all highlights
    allHighlights.forEach(highlight => {
        highlight.classList.add('preview');
    });
}
