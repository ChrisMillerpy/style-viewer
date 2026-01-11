/**
 * Rubric Modal Module
 * Handles rubric assessment modals for both SAC and Final grades
 * Supports Section A and Section B rubrics
 */

import { 
    sectionASacRubric, sectionASacCriterionTitles,
    sectionBSacRubric, sectionBSacCriterionTitles,
    sectionAFinalRubric, sectionBFinalRubric,
    bandNames, bandRanges
} from '../data/rubrics.js';
import { 
    getCurrentExample, getCurrentSectionType,
    getAiSuggestedSacGrade, isFeedbackRevealed, isGradesRevealed,
    getTeacherSacGrade, setTeacherSacGrade
} from '../state/appState.js';
import { 
    saveTeacherGrade, saveTeacherRubricBands, getTeacherRubricBands, getTeacherGrades
} from '../state/editState.js';
import { updateGradeComparison } from './gradeControls.js';

// ============= MODULE STATE =============

let rowBandSelections = [null, null, null, null, null];
let originalRowBandSelections = [];
let rubricBandsModified = false;
let currentRubricType = 'sac';

// ============= SETUP =============

export function setupRubricModal() {
    const modal = document.getElementById('rubric-modal');
    const closeBtn = document.getElementById('rubric-modal-close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            rowBandSelections = [...originalRowBandSelections];
            rubricBandsModified = false;
            closeRubricModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                rowBandSelections = [...originalRowBandSelections];
                rubricBandsModified = false;
                closeRubricModal();
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            rowBandSelections = [...originalRowBandSelections];
            rubricBandsModified = false;
            closeRubricModal();
        }
    });
}

// ============= BAND UTILITIES =============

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

function getRubricForSection(rubricType) {
    const sectionType = getCurrentSectionType();
    
    if (rubricType === 'final') {
        return {
            rubric: sectionType === 'B' ? sectionBFinalRubric : sectionAFinalRubric,
            criterionTitles: null
        };
    } else {
        return {
            rubric: sectionType === 'B' ? sectionBSacRubric : sectionASacRubric,
            criterionTitles: sectionType === 'B' ? sectionBSacCriterionTitles : sectionASacCriterionTitles
        };
    }
}

function initializeRowBandSelectionsFromCriteria() {
    const { criterionTitles } = getRubricForSection('sac');
    
    rowBandSelections = [null, null, null, null, null];
    
    const savedBands = getTeacherRubricBands();
    if (savedBands && Object.keys(savedBands).length > 0) {
        criterionTitles.forEach((title, index) => {
            if (savedBands[title]) {
                rowBandSelections[index] = bandToValue(savedBands[title]);
            }
        });
        return true;
    }
    
    return false;
}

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

export function openRubricModal(rubricType = 'sac') {
    const modal = document.getElementById('rubric-modal');
    const content = document.getElementById('rubric-modal-content');
    const title = document.getElementById('rubric-modal-title');
    
    if (!modal || !content) return;
    
    currentRubricType = rubricType;
    const sectionType = getCurrentSectionType();
    
    if (title) {
        if (rubricType === 'final') {
            title.textContent = `Section ${sectionType} Final Rubric`;
        } else {
            title.textContent = `Section ${sectionType} SAC Rubric`;
        }
    }
    
    if (rubricType === 'final') {
        renderFinalRubric(content);
    } else {
        renderSacRubric(content);
    }
    
    modal.classList.remove('hidden');
}

function renderFinalRubric(content) {
    const { rubric } = getRubricForSection('final');
    
    let html = '<div class="final-rubric-container">';
    html += '<table class="final-rubric-table">';
    
    html += '<thead><tr>';
    html += '<th class="final-th-mark">Mark(s)</th>';
    html += '<th class="final-th-qualities">Expected Qualities</th>';
    html += '</tr></thead>';
    
    html += '<tbody>';
    rubric.forEach((row) => {
        html += '<tr>';
        html += `<td class="final-td-mark">${row.mark}</td>`;
        html += '<td class="final-td-qualities"><ul>';
        row.qualities.forEach(q => {
            html += `<li>${q}</li>`;
        });
        html += '</ul></td>';
        html += '</tr>';
    });
    html += '</tbody></table>';
    html += '</div>';
    
    html += '<div class="rubric-footer rubric-footer-readonly">';
    html += '<div class="rubric-footer-info">This rubric is for reference only.</div>';
    html += '<button id="rubric-close-btn" class="rubric-close-btn">Close</button>';
    html += '</div>';
    
    content.innerHTML = html;
    
    const closeBtn = document.getElementById('rubric-close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeRubricModal);
    }
}

function renderSacRubric(content) {
    const aiSuggestedSacGrade = getAiSuggestedSacGrade();
    const { rubric, criterionTitles } = getRubricForSection('sac');
    
    // Get teacher's current SAC grade
    const savedGrades = getTeacherGrades();
    let teacherSacGrade = savedGrades?.sacGrade ?? getTeacherSacGrade() ?? null;
    
    const hasSavedSelections = initializeRowBandSelectionsFromCriteria();
    originalRowBandSelections = [...rowBandSelections];
    rubricBandsModified = false;
    
    let html = '<table class="vcaa-rubric-table">';
    
    html += '<thead><tr>';
    html += '<th class="vcaa-th-skills">Key skills</th>';
    bandNames.forEach((band, i) => {
        html += `<th class="vcaa-th-band" data-band-index="${i}">`;
        html += `<div class="vcaa-band-name">${band}</div>`;
        html += `<div class="vcaa-band-range">${bandRanges[i]}</div>`;
        html += '</th>';
    });
    html += '</tr></thead>';
    
    html += '<tbody>';
    rubric.forEach((row, rowIndex) => {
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
    
    html += '<div class="rubric-footer">';
    html += '<div class="rubric-footer-left">';
    html += '<label class="rubric-grade-label">SAC Grade</label>';
    html += '<div class="rubric-grade-input-wrapper">';
    const sacInputValue = teacherSacGrade !== null ? teacherSacGrade : '';
    html += `<input type="number" id="rubric-sac-input" class="rubric-sac-input" value="${sacInputValue}" min="1" max="40" placeholder="—">`;
    html += '<span class="rubric-grade-max">/40</span>';
    html += '</div>';
    // Only show AI suggestion after grades revealed (Stage 3)
    if (isGradesRevealed()) {
        html += `<span class="edexia-suggestion" id="rubric-edexia-suggestion">✨${aiSuggestedSacGrade}</span>`;
    }
    html += '</div>';
    html += '<div class="rubric-footer-right">';
    html += '<button id="rubric-cancel-btn" class="rubric-cancel-btn">Cancel</button>';
    html += '<div class="rubric-save-wrapper">';
    html += '<button id="rubric-save-btn" class="rubric-save-btn" disabled>Save <kbd>↵</kbd></button>';
    html += '<div class="rubric-save-tooltip">Enter SAC grade first</div>';
    html += '</div></div></div>';
    
    content.innerHTML = html;
    
    content.querySelectorAll('.vcaa-td-band').forEach(td => {
        td.addEventListener('click', () => {
            const rowIndex = parseInt(td.getAttribute('data-row'));
            const value = parseInt(td.getAttribute('data-value'));
            selectRowBand(rowIndex, value);
        });
    });
    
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
    
    const cancelBtn = document.getElementById('rubric-cancel-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            rowBandSelections = [...originalRowBandSelections];
            rubricBandsModified = false;
            closeRubricModal();
        });
    }
    
    const saveBtn = document.getElementById('rubric-save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveRubricChanges);
    }
    
    updateRubricSaveButton();
}

export function closeRubricModal() {
    const modal = document.getElementById('rubric-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function selectRowBand(rowIndex, value) {
    rowBandSelections[rowIndex] = value;
    rubricBandsModified = true;
    
    const content = document.getElementById('rubric-modal-content');
    const row = content.querySelector(`tr[data-row="${rowIndex}"]`);
    
    if (row) {
        row.querySelectorAll('.vcaa-td-band').forEach(td => {
            td.classList.remove('vcaa-selected');
        });
        
        const bandIndex = Math.floor(value / 2);
        const cell = row.querySelector(`.vcaa-td-band[data-band-index="${bandIndex}"]`);
        if (cell) cell.classList.add('vcaa-selected');
    }
    
    updateRubricSaveButton();
}

function updateRubricSaveButton() {
    const saveBtn = document.getElementById('rubric-save-btn');
    const sacInput = document.getElementById('rubric-sac-input');
    
    if (saveBtn && sacInput) {
        const hasValidGrade = sacInput.value !== '' && !isNaN(parseInt(sacInput.value));
        saveBtn.disabled = rubricBandsModified && !hasValidGrade;
    }
}

function saveRubricChanges() {
    const sacInput = document.getElementById('rubric-sac-input');
    const { criterionTitles } = getRubricForSection('sac');
    
    // Build rubric bands object
    const bandNamesList = ['Very Low', 'Very Low', 'Low', 'Low', 'Medium', 'Medium', 'High', 'High', 'Very High'];
    const rubricBands = {};
    rowBandSelections.forEach((value, index) => {
        if (value !== null) {
            const bandName = bandNamesList[value];
            rubricBands[criterionTitles[index]] = bandName;
        }
    });
    
    // Save rubric bands
    saveTeacherRubricBands(rubricBands);
    
    // Save grade if entered
    if (sacInput && sacInput.value !== '') {
        const newGrade = parseInt(sacInput.value);
        if (!isNaN(newGrade) && newGrade >= 1 && newGrade <= 40) {
            setTeacherSacGrade(newGrade);
            saveTeacherGrade('sac', newGrade);
            
            // Update sidebar display
            const sacDisplay = document.getElementById('grade-sac-display');
            if (sacDisplay) {
                sacDisplay.textContent = newGrade;
            }
            
            updateGradeComparison();
        }
    }
    
    rubricBandsModified = false;
    closeRubricModal();
}

export function openSacRubricModal() {
    openRubricModal('sac');
}

export function openFinalRubricModal() {
    openRubricModal('final');
}
