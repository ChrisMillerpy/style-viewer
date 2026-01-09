/**
 * Feedback Renderer Module
 * Handles rendering the feedback sidebar with chips
 */

import { 
    getCurrentExample, 
    getTeacherFinalGrade, getTeacherSacGrade,
    getEdexiaFinalGrade, getEdexiaSacGrade 
} from '../state/appState.js';
import { 
    editState, 
    isFeedbackDeleted, 
    getEditedFeedbackText,
    getCustomFeedbackForSection,
    getEditedContent 
} from '../state/editState.js';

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
    const teacherFinal = getTeacherFinalGrade() || 5;
    const teacherSac = getTeacherSacGrade() || 20;
    const edexiaFinal = getEdexiaFinalGrade();
    const edexiaSac = getEdexiaSacGrade();
    
    let html = '';
    
    // Render dual grade comparison UI at the top
    html += '<div class="grade-row dual">';
    
    // Grade /10
    html += '<div class="grade-block">';
    html += '<div class="grade-controls">';
    html += '<button id="grade-final-down" class="grade-btn">−</button>';
    html += '<div class="grade-value-wrapper">';
    html += `<span id="grade-final-display" class="grade-value">${teacherFinal}</span>`;
    html += '<span class="grade-max">/10</span>';
    html += '</div>';
    html += '<button id="grade-final-up" class="grade-btn">+</button>';
    html += '</div>';
    html += `<span class="edexia-suggestion diff-match has-tooltip" id="edexia-final-suggestion" data-tooltip="Predicted AI Grade">✨${edexiaFinal}</span>`;
    html += '</div>';
    
    // Grade /40 with rubric link
    html += '<div class="grade-block">';
    html += '<div class="grade-controls-wrapper">';
    html += '<div class="grade-controls">';
    html += '<button id="grade-sac-down" class="grade-btn">−</button>';
    html += '<div class="grade-value-wrapper">';
    html += `<span id="grade-sac-display" class="grade-value">${teacherSac}</span>`;
    html += '<span class="grade-max">/40</span>';
    html += '</div>';
    html += '<button id="grade-sac-up" class="grade-btn">+</button>';
    html += '</div>';
    html += '<button id="rubric-btn" class="rubric-link">View rubric →</button>';
    html += '</div>';
    html += `<span class="edexia-suggestion diff-match has-tooltip" id="edexia-sac-suggestion" data-tooltip="Predicted AI Grade">✨${edexiaSac}</span>`;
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
                
                let chipClass = 'feedback-chip-amber';
                if (point.type === 'green') chipClass = 'feedback-chip-green';
                else if (point.type === 'yellow') chipClass = 'feedback-chip-yellow';
                else if (point.type === 'amber' || point.type === 'red') chipClass = 'feedback-chip-amber';
                
                // Check for edited text
                let displayText = getEditedFeedbackText(citeId) || point.text;
                
                html += `<div class="feedback-chip ${chipClass}" data-cite="${citeId}" data-type="${point.type}" data-section="${index}" data-point="${pointIndex}">`;
                html += `<span class="feedback-chip-text">${displayText}</span>`;
                html += `<button class="feedback-chip-edit" title="Edit">✎</button>`;
                html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                html += '</div>';
            });
            
            // Add custom feedback chips
            const customItems = getCustomFeedbackForSection(index);
            customItems.forEach((customItem) => {
                let chipClass = 'feedback-chip-amber';
                if (customItem.type === 'green') chipClass = 'feedback-chip-green';
                else if (customItem.type === 'yellow') chipClass = 'feedback-chip-yellow';
                
                html += `<div class="feedback-chip ${chipClass}" data-cite="${customItem.id}" data-type="${customItem.type || 'amber'}" data-section="${index}" data-custom="true">`;
                html += `<span class="feedback-chip-text">${customItem.text}</span>`;
                html += `<button class="feedback-chip-edit" title="Edit">✎</button>`;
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
        /<cite data-cite="(\d+)" data-type="(green|amber)">(.*?)<\/cite>/g,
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

