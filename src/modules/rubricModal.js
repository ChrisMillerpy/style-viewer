/**
 * Rubric Modal Module
 * Handles the VCAA SAC rubric assessment modal
 */

import { vcaaRubric, criterionTitles, bandNames, bandRanges } from '../data/vcaaRubric.js';
import { 
    getCurrentSacGrade, setCurrentSacGrade, 
    getEdexiaSacGrade, getCriteriaBands 
} from '../state/appState.js';
import { saveGradeEdit, saveRubricBandEdit } from '../state/editState.js';
import { updateGradeComparison } from './gradeControls.js';

// ============= MODULE STATE =============

// Track individual row band selections (0-8 scale)
// 0=VL, 2=L, 4=M, 6=H, 8=VH, odd numbers are "on the line"
let rowBandSelections = [4, 4, 4, 4, 4]; // Default to Medium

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
 * Initialize rowBandSelections from criteriaBands data
 */
function initializeRowBandSelectionsFromCriteria() {
    const criteriaBands = getCriteriaBands();
    if (criteriaBands && Object.keys(criteriaBands).length > 0) {
        criterionTitles.forEach((title, index) => {
            if (criteriaBands[title]) {
                rowBandSelections[index] = bandToValue(criteriaBands[title]);
            }
        });
    }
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
    
    const currentSacGrade = getCurrentSacGrade();
    const edexiaSacGrade = getEdexiaSacGrade();
    const criteriaBands = getCriteriaBands();
    
    // Initialize row selections from criteriaBands if available
    initializeRowBandSelectionsFromCriteria();
    
    // Fallback: if no criteriaBands, initialize based on current SAC grade
    if (!criteriaBands || Object.keys(criteriaBands).length === 0) {
        const avgValue = Math.round((currentSacGrade - 4) / 4.5);
        const clampedValue = Math.max(0, Math.min(8, avgValue));
        rowBandSelections = [clampedValue, clampedValue, clampedValue, clampedValue, clampedValue];
    }
    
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
            const isSelected = rowBandSelections[rowIndex] === cellValue;
            const isLineSelected = rowBandSelections[rowIndex] === cellValue + 1 && bandIndex < 4;
            
            html += `<td class="vcaa-td-band ${isSelected ? 'vcaa-selected' : ''}" data-row="${rowIndex}" data-band-index="${bandIndex}" data-value="${cellValue}">`;
            html += `<div class="vcaa-cell-content">${row.bands[band]}</div>`;
            if (bandIndex < 4) {
                html += `<div class="vcaa-border-zone ${isLineSelected ? 'vcaa-line-selected' : ''}" data-row="${rowIndex}" data-value="${cellValue + 1}" title="Between ${band} and ${bandNames[bandIndex + 1]}"></div>`;
            }
            html += '</td>';
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    
    // Footer
    html += '<div class="rubric-footer">';
    html += '<div class="rubric-footer-left">';
    html += '<label class="rubric-grade-label">SAC Grade</label>';
    html += '<div class="rubric-grade-input-wrapper">';
    html += `<input type="number" id="rubric-sac-input" class="rubric-sac-input" value="${currentSacGrade}" min="1" max="40" placeholder="—">`;
    html += '<span class="rubric-grade-max">/40</span>';
    html += '</div>';
    html += `<span class="edexia-suggestion" id="rubric-edexia-suggestion">✨${edexiaSacGrade}</span>`;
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
        td.addEventListener('click', (e) => {
            if (e.target.classList.contains('vcaa-border-zone')) return;
            const rowIndex = parseInt(td.getAttribute('data-row'));
            const value = parseInt(td.getAttribute('data-value'));
            selectRowBand(rowIndex, value);
        });
    });
    
    // Setup click handlers for border zones
    content.querySelectorAll('.vcaa-border-zone').forEach(zone => {
        zone.addEventListener('click', (e) => {
            e.stopPropagation();
            const rowIndex = parseInt(zone.getAttribute('data-row'));
            const value = parseInt(zone.getAttribute('data-value'));
            selectRowBand(rowIndex, value);
        });
    });
    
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
        row.querySelectorAll('.vcaa-border-zone').forEach(zone => {
            zone.classList.remove('vcaa-line-selected');
        });
        
        // Add new selection
        if (value % 2 === 0) {
            const bandIndex = value / 2;
            const cell = row.querySelector(`.vcaa-td-band[data-band-index="${bandIndex}"]`);
            if (cell) cell.classList.add('vcaa-selected');
        } else {
            const zone = row.querySelector(`.vcaa-border-zone[data-value="${value}"]`);
            if (zone) zone.classList.add('vcaa-line-selected');
        }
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
 */
function saveRubricChanges() {
    const sacInput = document.getElementById('rubric-sac-input');
    
    if (sacInput && sacInput.value !== '') {
        const newGrade = parseInt(sacInput.value);
        if (!isNaN(newGrade) && newGrade >= 1 && newGrade <= 40) {
            setCurrentSacGrade(newGrade);
            
            // Update main page display
            const sacDisplay = document.getElementById('grade-sac-display');
            if (sacDisplay) {
                sacDisplay.textContent = newGrade;
            }
            
            updateGradeComparison();
            saveGradeEdit('sac', newGrade);
        }
    }
    
    // Save band selections
    const bandNamesList = ['Very Low', 'Very Low', 'Low', 'Low', 'Medium', 'Medium', 'High', 'High', 'Very High'];
    rowBandSelections.forEach((value, index) => {
        const bandName = bandNamesList[value] || 'Medium';
        saveRubricBandEdit(index, criterionTitles[index], bandName);
    });
    
    rubricBandsModified = false;
    closeRubricModal();
}

