/**
 * Grade Controls Module
 * Handles grade adjustment buttons and comparison display
 */

import {
    getCurrentFinalGrade, setCurrentFinalGrade,
    getCurrentSacGrade, setCurrentSacGrade,
    getAiSuggestedFinalGrade, getAiSuggestedSacGrade,
    getTeacherPreRevealFinalGrade, getTeacherPreRevealSacGrade,
    setTeacherPreRevealFinalGrade, setTeacherPreRevealSacGrade,
    getCurrentExample,
    // Legacy aliases
    getEdexiaFinalGrade, getEdexiaSacGrade,
    setTeacherFinalGrade, setTeacherSacGrade
} from '../state/appState.js';
import { 
    saveTeacherFinalGrade, getTeacherFinalGrade, getTeacherFinal
} from '../state/editState.js';
import { openRubricModal, openSacRubricModal, openFinalRubricModal } from './rubricModal.js';

// ============= GRADE BAR (PRE-REVEAL) =============

/**
 * Render the grade bar with dual inputs (pre-reveal)
 */
export function renderGradeBar() {
    const gradeBarContent = document.getElementById('grade-bar-content');
    if (!gradeBarContent) return;
    
    // Pre-reveal: Check for teacher's pre-reveal grades in app state
    // These are temporary until reveal is clicked
    const preRevealFinal = getTeacherPreRevealFinalGrade();
    const preRevealSac = getTeacherPreRevealSacGrade();
    const finalValue = preRevealFinal !== null ? preRevealFinal : '';
    const sacValue = preRevealSac !== null ? preRevealSac : '';
    
    let html = '';
    
    // Grade input (/10) with rubric link
    html += '<div class="grade-input-group">';
    html += '<div class="grade-input-wrapper grade-input-wrapper--with-rubric">';
    html += '<div class="grade-input-row">';
    html += `<input type="text" class="grade-input" id="grade-final-input" placeholder="—" maxlength="2" value="${finalValue}">`;
    html += '<span class="grade-input-max">/10</span>';
    html += '</div>';
    html += '<button id="rubric-btn-final-prereview" class="rubric-link">View rubric →</button>';
    html += '</div>';
    html += '</div>';
    
    // Grade input (/40) with rubric link inside
    html += '<div class="grade-input-group">';
    html += '<div class="grade-input-wrapper grade-input-wrapper--with-rubric">';
    html += '<div class="grade-input-row">';
    html += `<input type="text" class="grade-input" id="grade-sac-input" placeholder="—" maxlength="2" value="${sacValue}">`;
    html += '<span class="grade-input-max">/40</span>';
    html += '</div>';
    html += '<button id="rubric-btn-prereview" class="rubric-link">View rubric →</button>';
    html += '</div>';
    html += '</div>';
    
    gradeBarContent.innerHTML = html;
    
    setupGradeInputHandlers();
    setupPreRevealRubricButton();
}

/**
 * Setup rubric button handlers for pre-reveal state
 */
function setupPreRevealRubricButton() {
    // SAC rubric button (/40)
    const sacRubricBtn = document.getElementById('rubric-btn-prereview');
    if (sacRubricBtn) {
        sacRubricBtn.addEventListener('click', openSacRubricModal);
    }
    
    // Final rubric button (/10)
    const finalRubricBtn = document.getElementById('rubric-btn-final-prereview');
    if (finalRubricBtn) {
        finalRubricBtn.addEventListener('click', openFinalRubricModal);
    }
}

/**
 * Setup grade input handlers (pre-reveal)
 * These update temporary app state - will be captured as teacherInitial on reveal
 */
function setupGradeInputHandlers() {
    const finalInput = document.getElementById('grade-final-input');
    const sacInput = document.getElementById('grade-sac-input');
    
    if (finalInput) {
        finalInput.addEventListener('input', () => {
            finalInput.value = finalInput.value.replace(/[^0-9]/g, '');
            let value = parseInt(finalInput.value);
            if (!isNaN(value)) {
                if (value > 10) { finalInput.value = 10; value = 10; }
                if (value < 1 && finalInput.value !== '') { finalInput.value = 1; value = 1; }
                // Update temporary pre-reveal state (NOT saved to localStorage yet)
                setTeacherPreRevealFinalGrade(value);
            } else {
                setTeacherPreRevealFinalGrade(null);
            }
        });
        finalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') finalInput.blur();
        });
    }
    
    if (sacInput) {
        sacInput.addEventListener('input', () => {
            sacInput.value = sacInput.value.replace(/[^0-9]/g, '');
            let value = parseInt(sacInput.value);
            if (!isNaN(value)) {
                if (value > 40) { sacInput.value = 40; value = 40; }
                if (value < 1 && sacInput.value !== '') { sacInput.value = 1; value = 1; }
                // Update temporary pre-reveal state (NOT saved to localStorage yet)
                setTeacherPreRevealSacGrade(value);
            } else {
                setTeacherPreRevealSacGrade(null);
            }
        });
        sacInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sacInput.blur();
        });
    }
}

// ============= GRADE CONTROLS (POST-REVEAL) =============

/**
 * Setup grade adjustment button handlers (post-reveal)
 * These update teacherFinal grades in localStorage
 */
export function setupGradeButtons() {
    // Final grade buttons
    const finalUp = document.getElementById('grade-final-up');
    const finalDown = document.getElementById('grade-final-down');
    const finalDisplay = document.getElementById('grade-final-display');
    
    if (finalUp && finalDown && finalDisplay) {
        finalUp.onclick = () => {
            let grade = getCurrentFinalGrade();
            if (grade < 10) {
                grade++;
                setCurrentFinalGrade(grade);
                finalDisplay.textContent = grade;
                updateGradeComparison();
                // Save to teacherFinal (post-reveal changes)
                saveTeacherFinalGrade('final', grade);
            }
        };
        
        finalDown.onclick = () => {
            let grade = getCurrentFinalGrade();
            if (grade > 1) {
                grade--;
                setCurrentFinalGrade(grade);
                finalDisplay.textContent = grade;
                updateGradeComparison();
                // Save to teacherFinal (post-reveal changes)
                saveTeacherFinalGrade('final', grade);
            }
        };
        
        makeGradeEditable(finalDisplay, 10, (newGrade) => {
            setCurrentFinalGrade(newGrade);
            finalDisplay.textContent = newGrade;
            updateGradeComparison();
            // Save to teacherFinal (post-reveal changes)
            saveTeacherFinalGrade('final', newGrade);
        });
    }
    
    // SAC grade buttons
    const sacUp = document.getElementById('grade-sac-up');
    const sacDown = document.getElementById('grade-sac-down');
    const sacDisplay = document.getElementById('grade-sac-display');
    
    if (sacUp && sacDown && sacDisplay) {
        sacUp.onclick = () => {
            let grade = getCurrentSacGrade();
            if (grade < 40) {
                grade++;
                setCurrentSacGrade(grade);
                sacDisplay.textContent = grade;
                updateGradeComparison();
                // Save to teacherFinal (post-reveal changes)
                saveTeacherFinalGrade('sac', grade);
            }
        };
        
        sacDown.onclick = () => {
            let grade = getCurrentSacGrade();
            if (grade > 1) {
                grade--;
                setCurrentSacGrade(grade);
                sacDisplay.textContent = grade;
                updateGradeComparison();
                // Save to teacherFinal (post-reveal changes)
                saveTeacherFinalGrade('sac', grade);
            }
        };
        
        makeGradeEditable(sacDisplay, 40, (newGrade) => {
            setCurrentSacGrade(newGrade);
            sacDisplay.textContent = newGrade;
            updateGradeComparison();
            // Save to teacherFinal (post-reveal changes)
            saveTeacherFinalGrade('sac', newGrade);
        });
    }
    
    // Setup rubric button handlers
    const sacRubricBtn = document.getElementById('rubric-btn');
    if (sacRubricBtn) {
        sacRubricBtn.addEventListener('click', openSacRubricModal);
    }
    
    const finalRubricBtn = document.getElementById('rubric-btn-final');
    if (finalRubricBtn) {
        finalRubricBtn.addEventListener('click', openFinalRubricModal);
    }
}

/**
 * Make a grade display element editable on click
 * @param {HTMLElement} element - The grade display element
 * @param {number} maxGrade - Maximum grade value
 * @param {Function} onUpdate - Callback when grade is updated
 */
function makeGradeEditable(element, maxGrade, onUpdate) {
    element.style.cursor = 'pointer';
    element.title = 'Click to edit';
    
    element.addEventListener('click', () => {
        const currentValue = parseInt(element.textContent);
        const input = document.createElement('input');
        input.type = 'number';
        input.min = '1';
        input.max = maxGrade.toString();
        input.value = currentValue;
        input.className = 'grade-edit-input';
        
        const originalDisplay = element.style.display;
        element.style.display = 'none';
        element.parentNode.insertBefore(input, element.nextSibling);
        input.focus();
        input.select();
        
        const finishEditing = () => {
            let newValue = parseInt(input.value);
            if (isNaN(newValue) || newValue < 1) newValue = 1;
            if (newValue > maxGrade) newValue = maxGrade;
            
            input.remove();
            element.style.display = originalDisplay || '';
            onUpdate(newValue);
        };
        
        input.addEventListener('blur', finishEditing);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                finishEditing();
            }
            if (e.key === 'Escape') {
                input.value = currentValue;
                finishEditing();
            }
        });
    });
}

// ============= GRADE COMPARISON =============

/**
 * Update grade comparison UI on reveal
 * Uses teacherFinal from localStorage (which was initialized from teacherInitial on reveal)
 */
export function updateGradeComparisonOnReveal() {
    // Get teacher final grades (set during reveal from teacherInitial)
    const teacherFinalData = getTeacherFinal();
    
    let displayFinal = teacherFinalData?.finalGrade;
    let displaySac = teacherFinalData?.sacGrade;
    
    // Default if no grade selected
    if (displayFinal === null || displayFinal === undefined) displayFinal = 5;
    if (displaySac === null || displaySac === undefined) displaySac = 20;
    
    setCurrentFinalGrade(displayFinal);
    setCurrentSacGrade(displaySac);
    
    const finalDisplay = document.getElementById('grade-final-display');
    const sacDisplay = document.getElementById('grade-sac-display');
    
    if (finalDisplay) finalDisplay.textContent = getCurrentFinalGrade();
    if (sacDisplay) sacDisplay.textContent = getCurrentSacGrade();
    
    updateGradeComparison();
}

/**
 * Update grade comparison UI when grade changes
 */
export function updateGradeComparison() {
    const currentFinal = getCurrentFinalGrade();
    const currentSac = getCurrentSacGrade();
    const aiSuggestedFinal = getAiSuggestedFinalGrade();
    const aiSuggestedSac = getAiSuggestedSacGrade();
    
    // Update Final grade comparison
    const finalDiff = Math.abs(currentFinal - aiSuggestedFinal);
    const finalSuggestion = document.getElementById('edexia-final-suggestion');
    
    if (finalSuggestion) {
        finalSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
        if (finalDiff === 0) finalSuggestion.classList.add('diff-match');
        else if (finalDiff <= 2) finalSuggestion.classList.add('diff-close');
        else finalSuggestion.classList.add('diff-far');
    }
    
    // Update SAC grade comparison
    const sacDiff = Math.abs(currentSac - aiSuggestedSac);
    const sacSuggestion = document.getElementById('edexia-sac-suggestion');
    
    if (sacSuggestion) {
        sacSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
        if (sacDiff === 0) sacSuggestion.classList.add('diff-match');
        else if (sacDiff <= 5) sacSuggestion.classList.add('diff-close');
        else sacSuggestion.classList.add('diff-far');
    }
}

