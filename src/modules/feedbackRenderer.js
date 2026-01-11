/**
 * Feedback Renderer Module
 * Handles rendering the feedback sidebar with chips
 */

import { 
    getCurrentExample, getCurrentData,
    getAiSuggestedFinalGrade, getAiSuggestedSacGrade,
    isFeedbackRevealed
} from '../state/appState.js';
import { 
    editState, 
    isFeedbackDeleted, 
    getEditedFeedbackText,
    getCustomFeedbackForSection,
    getEditedContent,
    getTeacherFinal,
    getTeacherFeedback
} from '../state/editState.js';

// ============= HELPER FUNCTIONS =============

/**
 * Determine chip CSS class based on highlight types
 * @param {Array} highlights - Array of highlight objects with type property
 * @returns {string} - CSS class name
 */
export function getChipClassFromHighlights(highlights) {
    if (!highlights || highlights.length === 0) {
        return 'feedback-chip-yellow'; // Default for points with no highlights
    }
    
    const types = new Set(highlights.map(h => {
        const type = h.type || 'yellow';
        // Normalize amber to yellow
        return type === 'amber' ? 'yellow' : type;
    }));
    
    const hasGreen = types.has('green');
    const hasYellow = types.has('yellow');
    
    if (hasGreen && hasYellow) {
        return 'feedback-chip-gradient'; // Mixed types
    } else if (hasGreen) {
        return 'feedback-chip-green'; // All green
    } else {
        return 'feedback-chip-yellow'; // All yellow (or unknown)
    }
}

/**
 * Update a chip's color class based on its highlights
 * Called after adding/removing highlights to dynamically update the chip
 * @param {string} citeId - Citation ID (e.g., "0-1")
 */
export function updateChipColorFromHighlights(citeId) {
    const chip = document.querySelector(`.feedback-chip[data-cite="${citeId}"]`);
    if (!chip) return;
    
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    
    // Get the correct feedback source (teacher feedback after reveal, or original)
    const teacherFeedback = getTeacherFeedback();
    const currentData = getCurrentData();
    const feedback = (isFeedbackRevealed() && teacherFeedback) 
        ? teacherFeedback 
        : (currentData?.feedback || currentData?.aiFeedback);
    
    const point = feedback?.[sectionIndex]?.points?.[pointIndex];
    
    // Collect highlight types from DOM (most accurate during editing)
    const domHighlights = document.querySelectorAll(`.essay-highlight[data-highlight="${citeId}"]`);
    const highlightTypes = new Set();
    
    // From data model (for persisted highlights)
    if (point?.highlights) {
        point.highlights.forEach(h => {
            const type = h.type || 'yellow';
            highlightTypes.add(type === 'amber' ? 'yellow' : type);
        });
    }
    
    // From DOM (for live/unsaved highlights - this is most reliable during editing)
    domHighlights.forEach(h => {
        const type = h.getAttribute('data-type') || 'yellow';
        highlightTypes.add(type === 'amber' ? 'yellow' : type);
    });
    
    // Determine new class
    const hasGreen = highlightTypes.has('green');
    const hasYellow = highlightTypes.has('yellow');
    
    let newClass = 'feedback-chip-yellow';
    if (hasGreen && hasYellow) {
        newClass = 'feedback-chip-gradient';
    } else if (hasGreen) {
        newClass = 'feedback-chip-green';
    }
    
    // Update chip class
    chip.classList.remove('feedback-chip-yellow', 'feedback-chip-green', 'feedback-chip-gradient');
    chip.classList.add(newClass);
}

// ============= FEEDBACK RENDERING =============

/**
 * Render feedback with citation circles
 * @param {Array} feedbackSections - Feedback sections from data
 * @param {Object} justification - Justification data (may be null)
 */
export function renderFeedback(feedbackSections, justification) {
    const feedbackContent = document.getElementById('feedback-content');
    if (!feedbackContent) return;
    
    const currentExample = getCurrentExample();
    
    // Get teacher final grades (from localStorage after reveal)
    const teacherFinalData = getTeacherFinal();
    const teacherFinal = teacherFinalData?.finalGrade ?? 5;
    const teacherSac = teacherFinalData?.sacGrade ?? 20;
    
    // Get AI suggested grades
    const aiSuggestedFinal = getAiSuggestedFinalGrade();
    const aiSuggestedSac = getAiSuggestedSacGrade();
    
    let html = '';
    
    // Render dual grade comparison UI at the top (matching pre-reveal purple box style)
    html += '<div class="grade-row dual">';
    
    // Grade /10 with rubric link - uses same purple box design as pre-reveal
    html += '<div class="grade-block-unified">';
    html += '<button id="grade-final-down" class="grade-btn-unified">−</button>';
    html += '<div class="grade-center-wrapper">';
    html += `<span id="grade-final-display" class="grade-display">${teacherFinal}</span>`;
    html += '<span class="grade-input-max">/10</span>';
    html += '<button id="rubric-btn-final" class="rubric-link-overlay">View rubric →</button>';
    html += '</div>';
    html += '<button id="grade-final-up" class="grade-btn-unified">+</button>';
    html += `<span class="edexia-suggestion diff-match has-tooltip" id="edexia-final-suggestion" data-tooltip="Predicted AI Grade">✨${aiSuggestedFinal}</span>`;
    html += '</div>';
    
    // Grade /40 with rubric link - uses same purple box design
    html += '<div class="grade-block-unified">';
    html += '<button id="grade-sac-down" class="grade-btn-unified">−</button>';
    html += '<div class="grade-center-wrapper">';
    html += `<span id="grade-sac-display" class="grade-display">${teacherSac}</span>`;
    html += '<span class="grade-input-max">/40</span>';
    html += '<button id="rubric-btn" class="rubric-link-overlay">View rubric →</button>';
    html += '</div>';
    html += '<button id="grade-sac-up" class="grade-btn-unified">+</button>';
    html += `<span class="edexia-suggestion diff-match has-tooltip" id="edexia-sac-suggestion" data-tooltip="Predicted AI Grade">✨${aiSuggestedSac}</span>`;
    html += '</div>';
    
    html += '</div>'; // End grade-row
    
    // Render feedback sections
    feedbackSections.forEach((section, index) => {
        html += '<div class="feedback-subsection mb-4">';
        
        if (section.subtitle) {
            html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
        }
        
        if (section.title) {
            html += `<h4 class="text-sm font-bold text-gray-900 mb-1">${section.title}</h4>`;
        }
        
        // Handle points array format
        if (section.points && section.points.length > 0) {
            html += '<div class="feedback-chips-container">';
            section.points.forEach((point, pointIndex) => {
                const citeId = point.citeId !== undefined ? point.citeId : `${index}-${pointIndex}`;
                
                // Skip if deleted
                if (isFeedbackDeleted(citeId)) {
                    return;
                }
                
                // Determine chip class from highlight types
                const chipClass = getChipClassFromHighlights(point.highlights);
                
                // Check for edited text
                let displayText = getEditedFeedbackText(citeId) || point.text;
                
                // Get primary type for data attribute (first highlight's type, or yellow as fallback)
                const primaryType = point.highlights?.[0]?.type || 'yellow';
                
                html += `<div class="feedback-chip ${chipClass}" data-cite="${citeId}" data-type="${primaryType}" data-section="${index}" data-point="${pointIndex}">`;
                html += `<span class="feedback-chip-text" contenteditable="true" spellcheck="false">${displayText}</span>`;
                html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                html += '</div>';
            });
            
            // Add custom feedback chips
            const customItems = getCustomFeedbackForSection(index);
            customItems.forEach((customItem) => {
                let chipClass = 'feedback-chip-yellow';
                if (customItem.type === 'green') chipClass = 'feedback-chip-green';
                
                html += `<div class="feedback-chip ${chipClass}" data-cite="${customItem.id}" data-type="${customItem.type || 'yellow'}" data-section="${index}" data-custom="true">`;
                html += `<span class="feedback-chip-text" contenteditable="true" spellcheck="false">${customItem.text}</span>`;
                html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                html += '</div>';
            });
            
            // Add "+" button
            html += `<button class="feedback-add-btn" data-section="${index}" title="Add custom feedback">+</button>`;
            html += '</div>';
        } else if (section.content) {
            // Fallback for sections with content string (like Next Steps)
            let displayContent = getEditedContent(index);
            if (displayContent === undefined) {
                displayContent = section.content;
            }
            const processedContent = processCiteTags(displayContent);
            html += `<div class="feedback-content-wrapper" data-section="${index}">`;
            html += `<div class="text-sm text-gray-900 leading-relaxed feedback-content-text" data-section="${index}">${processedContent}</div>`;
            html += `</div>`;
        }
        
        html += '</div>';
    });
    
    feedbackContent.innerHTML = html;
}

// ============= CITE TAG PROCESSING =============

/**
 * Process <cite> tags into citation circles
 * @param {string} content - Content with cite tags
 * @returns {string} - Processed HTML
 */
export function processCiteTags(content) {
    if (!/<cite/.test(content) && !/<span class="text-/.test(content)) {
        return content;
    }
    
    let processedContent = content.replace(
        /<cite data-cite="(\d+)" data-type="(green|amber|yellow)">(.*?)<\/cite>/g,
        (match, citeId, type, text) => {
            const color = type === 'green' ? 'bg-emerald-500' : 'bg-amber-500';
            if (text === '') {
                return `<span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span>`;
            } else {
                const textColor = type === 'green' ? 'citation-text-green' : 'citation-text-amber';
                return `<span class="citation-wrapper ${textColor}">${text} <span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span></span>`;
            }
        }
    );
    
    return processedContent;
}

