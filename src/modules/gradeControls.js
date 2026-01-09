/**
 * Grade Controls Module
 * Handles grade adjustment buttons and comparison display
 */

import {
    getCurrentFinalGrade, setCurrentFinalGrade,
    getCurrentSacGrade, setCurrentSacGrade,
    getEdexiaFinalGrade, getEdexiaSacGrade,
    getTeacherFinalGrade, getTeacherSacGrade,
    setTeacherFinalGrade, setTeacherSacGrade
} from '../state/appState.js';
import { saveGradeEdit, getSavedGrade } from '../state/editState.js';
import { openRubricModal } from './rubricModal.js';

// ============= GRADE BAR (PRE-REVEAL) =============

/**
 * Render the grade bar with dual inputs
 */
export function renderGradeBar() {
    const gradeBarContent = document.getElementById('grade-bar-content');
    if (!gradeBarContent) return;
    
    let html = '';
    
    // Grade input (/10)
    html += '<div class="grade-input-group">';
    html += '<div class="grade-input-wrapper">';
    html += '<input type="text" class="grade-input" id="grade-final-input" placeholder="—" maxlength="2">';
    html += '<span class="grade-input-max">/10</span>';
    html += '</div>';
    html += '</div>';
    
    // Grade input (/40)
    html += '<div class="grade-input-group">';
    html += '<div class="grade-input-wrapper">';
    html += '<input type="text" class="grade-input" id="grade-sac-input" placeholder="—" maxlength="2">';
    html += '<span class="grade-input-max">/40</span>';
    html += '</div>';
    html += '</div>';
    
    gradeBarContent.innerHTML = html;
    setupGradeInputHandlers();
}

/**
 * Setup grade input handlers (pre-reveal)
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
                setTeacherFinalGrade(value);
            } else {
                setTeacherFinalGrade(null);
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
                setTeacherSacGrade(value);
            } else {
                setTeacherSacGrade(null);
            }
        });
        sacInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sacInput.blur();
        });
    }
}

// ============= GRADE CONTROLS (POST-REVEAL) =============

/**
 * Setup grade adjustment button handlers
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
                saveGradeEdit('final', grade);
            }
        };
        
        finalDown.onclick = () => {
            let grade = getCurrentFinalGrade();
            if (grade > 1) {
                grade--;
                setCurrentFinalGrade(grade);
                finalDisplay.textContent = grade;
                updateGradeComparison();
                saveGradeEdit('final', grade);
            }
        };
        
        makeGradeEditable(finalDisplay, 10, (newGrade) => {
            setCurrentFinalGrade(newGrade);
            finalDisplay.textContent = newGrade;
            updateGradeComparison();
            saveGradeEdit('final', newGrade);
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
                saveGradeEdit('sac', grade);
            }
        };
        
        sacDown.onclick = () => {
            let grade = getCurrentSacGrade();
            if (grade > 1) {
                grade--;
                setCurrentSacGrade(grade);
                sacDisplay.textContent = grade;
                updateGradeComparison();
                saveGradeEdit('sac', grade);
            }
        };
        
        makeGradeEditable(sacDisplay, 40, (newGrade) => {
            setCurrentSacGrade(newGrade);
            sacDisplay.textContent = newGrade;
            updateGradeComparison();
            saveGradeEdit('sac', newGrade);
        });
    }
    
    // Setup rubric button handler
    const rubricBtn = document.getElementById('rubric-btn');
    if (rubricBtn) {
        rubricBtn.addEventListener('click', openRubricModal);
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
 */
export function updateGradeComparisonOnReveal() {
    // Default if no grade selected
    let teacherFinal = getTeacherFinalGrade();
    let teacherSac = getTeacherSacGrade();
    
    if (teacherFinal === null) teacherFinal = 5;
    if (teacherSac === null) teacherSac = 20;
    
    setCurrentFinalGrade(teacherFinal);
    setCurrentSacGrade(teacherSac);
    
    // Apply any saved edits from localStorage
    const savedFinal = getSavedGrade('final');
    const savedSac = getSavedGrade('sac');
    
    if (savedFinal !== undefined) {
        setCurrentFinalGrade(savedFinal);
    }
    if (savedSac !== undefined) {
        setCurrentSacGrade(savedSac);
    }
    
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
    const edexiaFinal = getEdexiaFinalGrade();
    const edexiaSac = getEdexiaSacGrade();
    
    // Update Final grade comparison
    const finalDiff = Math.abs(currentFinal - edexiaFinal);
    const finalSuggestion = document.getElementById('edexia-final-suggestion');
    
    if (finalSuggestion) {
        finalSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
        if (finalDiff === 0) finalSuggestion.classList.add('diff-match');
        else if (finalDiff <= 2) finalSuggestion.classList.add('diff-close');
        else finalSuggestion.classList.add('diff-far');
    }
    
    // Update SAC grade comparison
    const sacDiff = Math.abs(currentSac - edexiaSac);
    const sacSuggestion = document.getElementById('edexia-sac-suggestion');
    
    if (sacSuggestion) {
        sacSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
        if (sacDiff === 0) sacSuggestion.classList.add('diff-match');
        else if (sacDiff <= 5) sacSuggestion.classList.add('diff-close');
        else sacSuggestion.classList.add('diff-far');
    }
}

