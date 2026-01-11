/**
 * Rubric Modal Module
 * Handles the VCAA SAC rubric assessment modal
 */

import { vcaaRubric, criterionTitles, bandNames, bandRanges } from '../data/vcaaRubric.js';
import { 
    getCurrentExample, getCurrentSacGrade, setCurrentSacGrade, 
    getAiSuggestedSacGrade, isFeedbackRevealed, setTeacherPreRevealSacGrade
} from '../state/appState.js';
import { 
    saveTeacherFinalGrade, saveTeacherFinalRubric, 
    getTeacherFinalRubric, getTeacherFinal,
    savePreRevealRubricBands, getPreRevealRubricBands, savePreRevealGrade
} from '../state/editState.js';
import { updateGradeComparison } from './gradeControls.js';

// ============= MODULE STATE =============

// Track individual row band selections (0-8 scale)
// 0=VL, 2=L, 4=M, 6=H, 8=VH, odd numbers are "on the line"
// null = not selected yet
let rowBandSelections = [null, null, null, null, null]; // Default to empty (no selection)

// Store original selections for cancel
let originalRowBandSelections = [];

// Track if bands have been modified in current session
let rubricBandsModified = false;

// ============= SETUP =============

/**
 * Setup rubric modal handlers
 */
export function setupRubricModal() {
    const modal = document.getElementById('rubric-modal');
    const closeBtn = document.getElementById('rubric-modal-close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            // Restore original selections on close (acts like cancel)
            rowBandSelections = [...originalRowBandSelections];
            rubricBandsModified = false;
            closeRubricModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                // Clicking outside acts like cancel
                rowBandSelections = [...originalRowBandSelections];
                rubricBandsModified = false;
                closeRubricModal();
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            // Escape acts like cancel
            rowBandSelections = [...originalRowBandSelections];
            rubricBandsModified = false;
            closeRubricModal();
        }
    });
}

// ============= BAND UTILITIES =============

/**
 * Convert band name to numeric value (0-8 scale)
 * @param {string} bandName 
 * @returns {number}
 */
function bandToValue(bandName) {
    const bandMap = {
        'Very Low': 0,
        'Low': 2,
        'Medium': 4,
        'High': 6,
        'Very High': 8
    };
    return bandMap[bandName] !== undefined ? bandMap[bandName] : 4;
}

/**
 * Initialize rowBandSelections based on reveal state
 * - Pre-reveal: Load from temporary pre-reveal state, or empty
 * - Post-reveal: Load from teacherFinal in localStorage
 * 
 * IMPORTANT: We never load from AI suggestions. Rubric is teacher-only.
 * Returns true if we found saved selections, false if using defaults.
 */
function initializeRowBandSelectionsFromCriteria() {
    const isRevealed = isFeedbackRevealed();
    
    // Reset to empty (no selection) - teacher must make selections
    rowBandSelections = [null, null, null, null, null];
    
    if (isRevealed) {
        // Post-reveal: Load from teacherFinal rubricBands
        const savedBands = getTeacherFinalRubric();
        if (savedBands && Object.keys(savedBands).length > 0) {
            criterionTitles.forEach((title, index) => {
                if (savedBands[title]) {
                    rowBandSelections[index] = bandToValue(savedBands[title]);
                }
            });
            return true;
        }
    } else {
        // Pre-reveal: Load from temporary app state (teacher's own selections)
        const preRevealBands = getPreRevealRubricBands();
        if (preRevealBands && Object.keys(preRevealBands).length > 0) {
            criterionTitles.forEach((title, index) => {
                if (preRevealBands[title]) {
                    rowBandSelections[index] = bandToValue(preRevealBands[title]);
                }
            });
            return true;
        }
    }
    
    return false; // No saved selections, using defaults
}

/**
 * Get CSS class for band level
 * @param {string} band 
 * @returns {string}
 */
export function getBandClass(band) {
    switch(band) {
        case 'Very Low': return 'band-very-low';
        case 'Low': return 'band-low';
        case 'Medium': return 'band-medium';
        case 'High': return 'band-high';
        case 'Very High': return 'band-very-high';
        default: return '';
    }
}

// ============= MODAL OPERATIONS =============

/**
 * Open the rubric modal
 */
export function openRubricModal() {
    const modal = document.getElementById('rubric-modal');
    const content = document.getElementById('rubric-modal-content');
    
    if (!modal || !content) return;
    
    const isRevealed = isFeedbackRevealed();
    const aiSuggestedSacGrade = getAiSuggestedSacGrade();
    
    // Get teacher's SAC grade (if they've entered one)
    // Pre-reveal: from input field or null
    // Post-reveal: from teacherFinal or null
    let teacherSacGrade = null;
    if (isRevealed) {
        const teacherFinal = getTeacherFinal();
        teacherSacGrade = teacherFinal?.sacGrade ?? null;
    } else {
        // Pre-reveal: check the input field value
        const preRevealInput = document.getElementById('grade-sac-input');
        if (preRevealInput && preRevealInput.value && preRevealInput.value !== '—') {
            teacherSacGrade = parseInt(preRevealInput.value);
            if (isNaN(teacherSacGrade)) teacherSacGrade = null;
        }
    }
    
    // Initialize row selections from stored data (returns true if found saved selections)
    const hasSavedSelections = initializeRowBandSelectionsFromCriteria();
    
    // NO FALLBACK from grades - rubric starts empty/default until teacher selects
    
    // Store original selections for cancel
    originalRowBandSelections = [...rowBandSelections];
    rubricBandsModified = false;
    
    let html = '<table class="vcaa-rubric-table">';
    
    // Header row
    html += '<thead><tr>';
    html += '<th class="vcaa-th-skills">Key skills</th>';
    bandNames.forEach((band, i) => {
        html += `<th class="vcaa-th-band" data-band-index="${i}">`;
        html += `<div class="vcaa-band-name">${band}</div>`;
        html += `<div class="vcaa-band-range">${bandRanges[i]}</div>`;
        html += '</th>';
    });
    html += '</tr></thead>';
    
    // Body rows
    html += '<tbody>';
    vcaaRubric.forEach((row, rowIndex) => {
        html += `<tr data-row="${rowIndex}">`;
        html += `<td class="vcaa-td-skills">${row.keySkills}</td>`;
        bandNames.forEach((band, bandIndex) => {
            const cellValue = bandIndex * 2;
            const isSelected = rowBandSelections[rowIndex] === cellValue || rowBandSelections[rowIndex] === cellValue + 1;
            
            html += `<td class="vcaa-td-band ${isSelected ? 'vcaa-selected' : ''}" data-row="${rowIndex}" data-band-index="${bandIndex}" data-value="${cellValue}">`;
            html += `<div class="vcaa-cell-content">${row.bands[band]}</div>`;
            html += '</td>';
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    
    // Footer - show teacher's grade if entered, otherwise empty placeholder
    html += '<div class="rubric-footer">';
    html += '<div class="rubric-footer-left">';
    html += '<label class="rubric-grade-label">SAC Grade</label>';
    html += '<div class="rubric-grade-input-wrapper">';
    const sacInputValue = teacherSacGrade !== null ? teacherSacGrade : '';
    html += `<input type="number" id="rubric-sac-input" class="rubric-sac-input" value="${sacInputValue}" min="1" max="40" placeholder="—">`;
    html += '<span class="rubric-grade-max">/40</span>';
    html += '</div>';
    html += `<span class="edexia-suggestion" id="rubric-edexia-suggestion">✨${aiSuggestedSacGrade}</span>`;
    html += '</div>';
    html += '<div class="rubric-footer-right">';
    html += '<button id="rubric-cancel-btn" class="rubric-cancel-btn">Cancel</button>';
    html += '<div class="rubric-save-wrapper">';
    html += '<button id="rubric-save-btn" class="rubric-save-btn" disabled>Save <kbd>↵</kbd></button>';
    html += '<div class="rubric-save-tooltip">Enter SAC grade first</div>';
    html += '</div></div></div>';
    
    content.innerHTML = html;
    modal.classList.remove('hidden');
    
    // Setup click handlers for cells
    content.querySelectorAll('.vcaa-td-band').forEach(td => {
        td.addEventListener('click', () => {
            const rowIndex = parseInt(td.getAttribute('data-row'));
            const value = parseInt(td.getAttribute('data-value'));
            selectRowBand(rowIndex, value);
        });
    });
    
    // Border zones ("on the line") are disabled - no click handlers
    
    // Setup SAC grade input
    const sacInput = document.getElementById('rubric-sac-input');
    if (sacInput) {
        sacInput.addEventListener('input', updateRubricSaveButton);
        sacInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const saveBtn = document.getElementById('rubric-save-btn');
                if (saveBtn && !saveBtn.disabled) {
                    saveRubricChanges();
                }
            }
        });
    }
    
    // Cancel button
    const cancelBtn = document.getElementById('rubric-cancel-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            rowBandSelections = [...originalRowBandSelections];
            rubricBandsModified = false;
            closeRubricModal();
        });
    }
    
    // Save button
    const saveBtn = document.getElementById('rubric-save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveRubricChanges);
    }
    
    updateRubricSaveButton();
}

/**
 * Close the rubric modal
 */
export function closeRubricModal() {
    const modal = document.getElementById('rubric-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

/**
 * Select a band for a specific row
 * @param {number} rowIndex 
 * @param {number} value 
 */
function selectRowBand(rowIndex, value) {
    rowBandSelections[rowIndex] = value;
    rubricBandsModified = true;
    
    const content = document.getElementById('rubric-modal-content');
    const row = content.querySelector(`tr[data-row="${rowIndex}"]`);
    
    if (row) {
        // Clear all selections in this row
        row.querySelectorAll('.vcaa-td-band').forEach(td => {
            td.classList.remove('vcaa-selected');
        });
        
        // Add new selection (only even values - full bands)
        const bandIndex = Math.floor(value / 2);
        const cell = row.querySelector(`.vcaa-td-band[data-band-index="${bandIndex}"]`);
        if (cell) cell.classList.add('vcaa-selected');
    }
    
    // Clear SAC grade input when bands change
    const sacInput = document.getElementById('rubric-sac-input');
    if (sacInput) {
        sacInput.value = '';
        sacInput.placeholder = '—';
    }
    
    updateRubricSaveButton();
}

/**
 * Update save button enabled state
 */
function updateRubricSaveButton() {
    const saveBtn = document.getElementById('rubric-save-btn');
    const sacInput = document.getElementById('rubric-sac-input');
    
    if (saveBtn && sacInput) {
        const hasValidGrade = sacInput.value !== '' && !isNaN(parseInt(sacInput.value));
        saveBtn.disabled = rubricBandsModified && !hasValidGrade;
    }
}

/**
 * Save rubric changes
 * Saves to different locations based on reveal state
 */
function saveRubricChanges() {
    const sacInput = document.getElementById('rubric-sac-input');
    const isRevealed = isFeedbackRevealed();
    
    // Build rubric bands object - only include selections that have been made
    const bandNamesList = ['Very Low', 'Very Low', 'Low', 'Low', 'Medium', 'Medium', 'High', 'High', 'Very High'];
    const rubricBands = {};
    rowBandSelections.forEach((value, index) => {
        // Only save if a selection has been made (not null)
        if (value !== null) {
            const bandName = bandNamesList[value];
            rubricBands[criterionTitles[index]] = bandName;
        }
    });
    
    if (sacInput && sacInput.value !== '') {
        const newGrade = parseInt(sacInput.value);
        if (!isNaN(newGrade) && newGrade >= 1 && newGrade <= 40) {
            setCurrentSacGrade(newGrade);
            
            if (isRevealed) {
                // Post-reveal: Save to teacherFinal
                saveTeacherFinalGrade('sac', newGrade);
                saveTeacherFinalRubric(rubricBands);
                
                // Update post-reveal display (sidebar)
                const sacDisplay = document.getElementById('grade-sac-display');
                if (sacDisplay) {
                    sacDisplay.textContent = newGrade;
                }
                
                updateGradeComparison();
            } else {
                // Pre-reveal: Save to localStorage so it persists
                setTeacherPreRevealSacGrade(newGrade);
                savePreRevealGrade('sac', newGrade);
                savePreRevealRubricBands(rubricBands);
                
                // Update pre-reveal input (grade bar)
                const preRevealSacInput = document.getElementById('grade-sac-input');
                if (preRevealSacInput) {
                    preRevealSacInput.value = newGrade;
                }
            }
        }
    } else {
        // No grade entered, just save rubric bands
        if (isRevealed) {
            saveTeacherFinalRubric(rubricBands);
        } else {
            savePreRevealRubricBands(rubricBands);
        }
    }
    
    rubricBandsModified = false;
    closeRubricModal();
}

