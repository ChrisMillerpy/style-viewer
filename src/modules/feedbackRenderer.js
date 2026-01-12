/**
 * Feedback Renderer Module
 * Handles rendering the feedback sidebar with chips and grade controls
 * Colors are derived from criterion/section index
 */

import { 
    getCurrentData,
    getAiSuggestedFinalGrade, getAiSuggestedSacGrade,
    getTeacherFinalGrade, getTeacherSacGrade
} from '../state/appState.js';
import { 
    getEditedFeedbackText, getEditedContent, getTeacherFeedback, getTeacherGrades
} from '../state/editState.js';
import { getCriterionColorName } from '../utils/helpers.js';

// ============= HELPER FUNCTIONS =============

/**
 * Get chip class from section index
 */
export function getChipClassFromSection(sectionIndex) {
    const colorName = getCriterionColorName(sectionIndex);
    return `feedback-chip-${colorName}`;
}

/**
 * Update chip color based on section
 */
export function updateChipColorFromHighlights(citeId) {
    const chip = document.querySelector(`.feedback-chip[data-cite="${citeId}"]`);
    if (!chip) return;
    
    const sectionIndex = parseInt(chip.getAttribute('data-section') || '0', 10);
    const colorName = getCriterionColorName(sectionIndex);
    
    // Remove old color classes and add new one
    chip.className = chip.className.replace(/feedback-chip-\w+/g, '').trim();
    chip.classList.add(`feedback-chip-${colorName}`);
}

// ============= FEEDBACK RENDERING =============

/**
 * Render the sidebar key (criterion titles with colors only)
 * Used in Stage 1 (Reading) - shows colors as a legend
 * @param {Array} feedbackSections - Feedback sections from data
 */
export function renderFeedbackKey(feedbackSections) {
    const feedbackContent = document.getElementById('feedback-content');
    if (!feedbackContent) return;
    
    let html = '<div class="reading-sidebar">';
    
    // Header
    html += '<div class="reading-sidebar-header">';
    html += '<span class="reading-sidebar-icon">📖</span>';
    html += '<h3 class="reading-sidebar-title">Reading Mode</h3>';
    html += '</div>';
    
    // Annotation key section
    html += '<div class="reading-key-section">';
    html += '<p class="reading-key-label">Annotation Key</p>';
    html += '<div class="reading-key-items">';
    
    feedbackSections.forEach((section, index) => {
        // Skip "Next Steps" - it's not a criterion, just summary/advice
        if (section.title && section.title.toLowerCase() !== 'next steps') {
            const colorName = getCriterionColorName(index);
            html += `<div class="reading-key-item" data-section="${index}">`;
            html += `<span class="reading-key-color reading-key-color-${colorName}"></span>`;
            html += `<span class="reading-key-text">${section.title}</span>`;
            html += `</div>`;
        }
    });
    
    html += '</div>'; // reading-key-items
    html += '</div>'; // reading-key-section
    
    // Reveal button and tip at bottom
    html += '<div class="reading-reveal-section">';
    html += '<button id="reveal-feedback-btn-sidebar" class="reading-reveal-btn">';
    html += '<span class="reveal-sparkle">✨</span>';
    html += '<span>Reveal Feedback</span>';
    html += '</button>';
    html += '<p class="reading-reveal-tip">Click after reading the essay</p>';
    html += '</div>';
    
    html += '</div>'; // reading-sidebar
    
    feedbackContent.innerHTML = html;
}

/**
 * Render feedback with citation circles and grade controls
 * @param {Array} feedbackSections - Feedback sections from data
 * @param {Object} justification - Justification data (may be null)
 * @param {Object} options - Render options
 * @param {boolean} options.hideAiGrades - Whether to hide AI grade suggestions (Stage 2)
 */
export function renderFeedback(feedbackSections, justification, options = {}) {
    const feedbackContent = document.getElementById('feedback-content');
    if (!feedbackContent) return;
    
    const { hideAiGrades = false } = options;
    
    // Get teacher grades (from state or localStorage) - null means not entered yet
    const savedGrades = getTeacherGrades();
    const teacherFinal = savedGrades?.finalGrade ?? getTeacherFinalGrade();
    const teacherSac = savedGrades?.sacGrade ?? getTeacherSacGrade();
    
    // Display "-" if no grade entered yet
    const finalDisplay = teacherFinal !== null && teacherFinal !== undefined ? teacherFinal : '-';
    const sacDisplay = teacherSac !== null && teacherSac !== undefined ? teacherSac : '-';
    const finalIsEmpty = finalDisplay === '-';
    const sacIsEmpty = sacDisplay === '-';
    
    // Get AI suggested grades
    const aiSuggestedFinal = getAiSuggestedFinalGrade();
    const aiSuggestedSac = getAiSuggestedSacGrade();
    
    let html = '';
    
    // Grade controls at top
    html += '<div class="grade-row-wrapper">';
    
    // Grade /10 card (External exam)
    html += '<div class="grade-card">';
    html += '<span class="grade-card-label">External</span>';
    html += '<div class="grade-card-main">';
    html += '<div class="grade-input-area">';
    html += `<button id="grade-final-down" class="grade-btn-adjust grade-btn-minus ${finalIsEmpty ? 'hidden' : ''}" ${finalIsEmpty ? 'disabled' : ''}>−</button>`;
    html += '<div class="grade-value-area">';
    html += `<span id="grade-final-display" class="grade-display-number ${finalIsEmpty ? 'grade-empty' : ''}" data-editable="true" title="Click to enter grade">${finalIsEmpty ? '' : finalDisplay}</span>`;
    html += `<span class="grade-placeholder ${finalIsEmpty ? '' : 'hidden'}">Enter</span>`;
    html += '<span class="grade-denominator">/10</span>';
    html += '</div>';
    html += `<button id="grade-final-up" class="grade-btn-adjust grade-btn-plus ${finalIsEmpty ? 'hidden' : ''}">+</button>`;
    html += '</div>';
    html += '<button id="rubric-btn-final" class="grade-rubric-link">View rubric →</button>';
    html += '</div>';
    // AI section inside the card
    html += '<div class="grade-card-ai">';
    const finalRevealedClass = hideAiGrades ? '' : 'revealed';
    html += `<span class="grade-ai-badge ${finalRevealedClass}" id="edexia-final-suggestion">✨ ${aiSuggestedFinal}/10</span>`;
    if (hideAiGrades) {
        // Disable button until teacher enters a grade
        const finalBtnDisabled = finalIsEmpty ? 'disabled' : '';
        html += `<button class="grade-reveal-btn" id="reveal-final-grade-btn" ${finalBtnDisabled}>Reveal AI Grade</button>`;
    }
    html += '</div>';
    html += '</div>'; // End grade-card
    
    // Grade /40 card (SAC)
    html += '<div class="grade-card">';
    html += '<span class="grade-card-label">SAC</span>';
    html += '<div class="grade-card-main">';
    html += '<div class="grade-input-area">';
    html += `<button id="grade-sac-down" class="grade-btn-adjust grade-btn-minus ${sacIsEmpty ? 'hidden' : ''}" ${sacIsEmpty ? 'disabled' : ''}>−</button>`;
    html += '<div class="grade-value-area">';
    html += `<span id="grade-sac-display" class="grade-display-number ${sacIsEmpty ? 'grade-empty' : ''}" data-editable="true" title="Click to enter grade">${sacIsEmpty ? '' : sacDisplay}</span>`;
    html += `<span class="grade-placeholder ${sacIsEmpty ? '' : 'hidden'}">Enter</span>`;
    html += '<span class="grade-denominator">/40</span>';
    html += '</div>';
    html += `<button id="grade-sac-up" class="grade-btn-adjust grade-btn-plus ${sacIsEmpty ? 'hidden' : ''}">+</button>`;
    html += '</div>';
    html += '<button id="rubric-btn" class="grade-rubric-link">View rubric →</button>';
    html += '</div>';
    // AI section inside the card
    html += '<div class="grade-card-ai">';
    const sacRevealedClass = hideAiGrades ? '' : 'revealed';
    html += `<span class="grade-ai-badge ${sacRevealedClass}" id="edexia-sac-suggestion">✨ ${aiSuggestedSac}/40</span>`;
    if (hideAiGrades) {
        // Disable button until teacher enters a grade
        const sacBtnDisabled = sacIsEmpty ? 'disabled' : '';
        html += `<button class="grade-reveal-btn" id="reveal-sac-grade-btn" ${sacBtnDisabled}>Reveal AI Grade</button>`;
    }
    html += '</div>';
    html += '</div>'; // End grade-card
    
    html += '</div>'; // End grade-row-wrapper
    
    // Render feedback sections
    feedbackSections.forEach((section, index) => {
        const colorName = getCriterionColorName(index);
        const isNextSteps = section.title && section.title.toLowerCase() === 'next steps';
        
        html += `<div class="feedback-subsection mb-4" data-section="${index}">`;
        
        if (section.subtitle) {
            html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
        }
        
        if (section.title) {
            html += `<h4 class="text-sm font-bold text-gray-900 mb-1 feedback-section-title">`;
            // Only show color indicator for actual criteria, not "Next Steps"
            if (!isNextSteps) {
                html += `<span class="feedback-section-color feedback-section-color-${colorName}"></span>`;
            }
            html += `${section.title}`;
            html += `</h4>`;
        }
        
        if (section.points && section.points.length > 0) {
            html += '<div class="feedback-chips-container">';
            section.points.forEach((point, pointIndex) => {
                const citeId = point.citeId !== undefined ? point.citeId : `${index}-${pointIndex}`;
                const chipClass = getChipClassFromSection(index);
                const chipColor = getCriterionColorName(index);
                let displayText = getEditedFeedbackText(citeId) || point.text;

                html += `<div class="feedback-chip ${chipClass}" data-cite="${citeId}" data-section="${index}" data-color="${chipColor}" data-point="${pointIndex}">`;
                html += `<span class="feedback-chip-text" contenteditable="true" spellcheck="false">${displayText}</span>`;
                html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                html += '</div>';
            });

            html += `<button class="feedback-add-btn" data-section="${index}" title="Add custom feedback">+</button>`;
            html += '</div>';
        } else if (section.content) {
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
 */
export function processCiteTags(content) {
    if (!/<cite/.test(content) && !/<span class="text-/.test(content)) {
        return content;
    }

    let processedContent = content.replace(
        /<cite data-cite="([\w]+)" data-type="(green|amber|yellow|red)">(.*?)<\/cite>/g,
        (match, citeId, type, text) => {
            const color = type === 'green' ? 'bg-emerald-500' :
                          type === 'red' ? 'bg-red-500' :
                          'bg-amber-500';
            if (text === '') {
                return `<span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span>`;
            } else {
                const textColor = type === 'green' ? 'citation-text-green' :
                                  type === 'red' ? 'citation-text-red' :
                                  'citation-text-amber';
                return `<span class="citation-wrapper ${textColor}">${text} <span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span></span>`;
            }
        }
    );

    return processedContent;
}
